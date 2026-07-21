const { Given, When, Then } = require('cypress-cucumber-preprocessor/steps');

let breedsResponse;
let csvPath;

When('I request all dog breeds from The Dog API', () => {
  cy.request({
    method: 'GET',
    url: 'https://api.thedogapi.com/v1/breeds',
  }).then((response) => {
    expect(response.status).to.eq(200);
    expect(response.body).to.be.an('array');
    breedsResponse = response.body;
  });
});

When('I save dog breeds to {string}', (path) => {
  csvPath = path;
  const headers = ['id', 'name', 'breed_group', 'life_span', 'origin', 'temperament'];
  const rows = breedsResponse.map((breed) => {
    return headers.map((header) => {
      const value = breed[header] || '';
      return String(value).replace(/"/g, '""');
    }).join(',');
  });
  const csv = [headers.join(','), ...rows].join('\n');
  cy.writeFile(csvPath, csv, { encoding: 'utf8' });
});

Then('the dog breed CSV file should contain all breeds', () => {
  cy.readFile(csvPath, 'utf8').then((content) => {
    const lines = content.trim().split(/\r?\n/);
    expect(lines.length).to.eq(breedsResponse.length + 1);
    expect(lines[0]).to.eq('id,name,breed_group,life_span,origin,temperament');
  });
});
