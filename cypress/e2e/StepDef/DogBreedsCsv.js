const { Given, When, Then } = require('cypress-cucumber-preprocessor/steps');

let breedsResponse;
let csvPath;

When('I request all dog breeds from The Dog API', () => {
  cy.request({
    method: 'GET',
    url: 'https://dogapi.dog/api/v2/breeds',
    headers: {
      Accept: 'application/json',
    },
  }).then((response) => {
    expect(response.status).to.eq(200);
    expect(response.body).to.have.property('data').that.is.an('array');
    breedsResponse = response.body.data;
  });
});

When('I save dog breeds to {string}', (path) => {
  csvPath = path;
  const headers = [
    'id',
    'name',
    'description',
    'life_min',
    'life_max',
    'male_weight_min',
    'male_weight_max',
    'female_weight_min',
    'female_weight_max',
    'hypoallergenic',
  ];

  const rows = breedsResponse.map((breed) => {
    const attrs = breed.attributes || {};
    const values = [
      breed.id || '',
      attrs.name || '',
      attrs.description || '',
      attrs.life?.min ?? '',
      attrs.life?.max ?? '',
      attrs.male_weight?.min ?? '',
      attrs.male_weight?.max ?? '',
      attrs.female_weight?.min ?? '',
      attrs.female_weight?.max ?? '',
      attrs.hypoallergenic ?? '',
    ];

    return values
      .map((value) => String(value).replace(/"/g, '""'))
      .join(',');
  });

  const csv = [headers.join(','), ...rows].join('\n');
  cy.writeFile(csvPath, csv, { encoding: 'utf8' });
});

Then('the dog breed CSV file should contain all breeds', () => {
  cy.readFile(csvPath, 'utf8').then((content) => {
    const lines = content.trim().split(/\r?\n/);
    expect(lines.length).to.eq(breedsResponse.length + 1);
    expect(lines[0]).to.eq(
      'id,name,description,life_min,life_max,male_weight_min,male_weight_max,female_weight_min,female_weight_max,hypoallergenic'
    );
  });
});
