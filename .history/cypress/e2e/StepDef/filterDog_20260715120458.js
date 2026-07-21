const { Given, When, Then } = require("cypress-cucumber-preprocessor/steps");

const DOG_API_BASE_URL = "https://dogapi.dog/api/v2";

// ---------- Helpers ----------

function round1(num) {
  return parseFloat(num.toFixed(1));
}

function getMaxWeight(breed) {
  const maleMax = breed.attributes.male_weight?.max || 0;
  const femaleMax = breed.attributes.female_weight?.max || 0;
  return Math.max(maleMax, femaleMax);
}

function getAvgLifespan(breed) {
  const min = breed.attributes.life?.min || 0;
  const max = breed.attributes.life?.max || 0;
  return round1((min + max) / 2);
}

// Transforme un breed brut de l'API en objet simple {name, maxWeight, avgLifespan}
function toSimpleBreed(breed) {
  return {
    name: breed.attributes.name,
    maxWeight: round1(getMaxWeight(breed)),
    avgLifespan: getAvgLifespan(breed)
  };
}

// Écrit un tableau de breeds simples dans un fichier CSV, triés par une clé donnée
function writeBreedsToCsv(breeds, filename, sortKey = "maxWeight") {
  const sorted = [...breeds].sort((a, b) => b[sortKey] - a[sortKey]);

  const rows = sorted.map(b => {
    const name = b.name.includes(",") ? `"${b.name}"` : b.name;
    return `${name},${b.maxWeight},${b.avgLifespan}`;
  });

  const csvContent = ["Breed Name,Max Weight (kg),Avg Lifespan (years)", ...rows].join("\n") + "\n";

  cy.writeFile(`cypress/results/${filename}`, csvContent);
  cy.log(`✓ ${filename} généré avec ${sorted.length} breeds (trié par ${sortKey})`);
}

// ---------- Steps ----------

Given(`the Dog API endpoint is available`, () => {
  cy.request(`${DOG_API_BASE_URL}/breeds?page[size]=1`).then(response => {
    expect(response.status).to.equal(200);
  });
});

When(`I retrieve all dog breeds with page size {int}`, (pageSize) => {
  cy.request(`${DOG_API_BASE_URL}/breeds?page[size]=${pageSize}`).then(response => {
    expect(response.status).to.equal(200);
    expect(response.body.data).to.be.an("array");
    cy.wrap(response.body.data.map(toSimpleBreed)).as("breeds");
  });
});

// Filtre générique : name / weight / age
// Exemples :
//   I filter breeds where name contains "Terrier"
//   I filter breeds where maxWeight is greater than 50
//   I filter breeds where avgLifespan is less than 10
Then(`I filter breeds where {word} is greater than {float}`, function(field, value) {
  cy.get("@breeds").then(breeds => {
    const filtered = breeds.filter(b => b[field] > value);
    cy.wrap(filtered).as("filteredBreeds");
    cy.log(`✓ ${filtered.length} breeds avec ${field} > ${value}`);
  });
});

Then(`I filter breeds where {word} is less than {float}`, function(field, value) {
  cy.get("@breeds").then(breeds => {
    const filtered = breeds.filter(b => b[field] < value);
    cy.wrap(filtered).as("filteredBreeds");
    cy.log(`✓ ${filtered.length} breeds avec ${field} < ${value}`);
  });
});

Then(`I filter breeds where name contains {string}`, function(namePattern) {
  cy.get("@breeds").then(breeds => {
    const filtered = breeds.filter(b =>
      b.name.toLowerCase().includes(namePattern.toLowerCase())
    );
    cy.wrap(filtered).as("filteredBreeds");
    cy.log(`✓ ${filtered.length} breeds contenant "${namePattern}"`);
  });
});

// Export du résultat filtré (ou de la liste complète si pas de filtre appliqué) vers un CSV
// Exemple : I export the filtered breeds to "breeds_by_weight.csv" sorted by "maxWeight"
Then(`I export the filtered breeds to {string} sorted by {string}`, function(filename, sortKey) {
  cy.get("@filteredBreeds").then(breeds => {
    writeBreedsToCsv(breeds, filename, sortKey);
  });
});

Then(`I export all breeds to {string} sorted by {string}`, function(filename, sortKey) {
  cy.get("@breeds").then(breeds => {
    writeBreedsToCsv(breeds, filename, sortKey);
  });
});
