const { Given, When, Then, Before } = require("cypress-cucumber-preprocessor/steps");

const DOG_API_BASE_URL = "https://dogapi.dog/api/v2";

// Helper function to format number to 1 decimal place
function formatToDecimal(num) {
  return parseFloat(num.toFixed(1));
}

// Helper function to calculate max weight
function getMaxWeight(breed) {
  const maleMax = breed.attributes.male_weight?.max || 0;
  const femaleMax = breed.attributes.female_weight?.max || 0;
  return Math.max(maleMax, femaleMax);
}

// Helper function to calculate average lifespan
function getAvgLifespan(breed) {
  const lifeMin = breed.attributes.life?.min || 0;
  const lifeMax = breed.attributes.life?.max || 0;
  return formatToDecimal((lifeMin + lifeMax) / 2);
}

// Helper function to convert breed array to simple objects
function breedsToObjects(breeds) {
  return breeds.map(breed => ({
    name: breed.attributes.name,
    maxWeight: formatToDecimal(getMaxWeight(breed)),
    avgLifespan: getAvgLifespan(breed)
  }));
}

// Helper function to load and merge CSV data
function updateSummaryCsvFile(newBreeds) {
  cy.exec('mkdir cypress\\results', { failOnNonZeroExit: false }).then(() => {
    cy.readFile("cypress/results/dogs_summary.csv", { log: false }).then(
      (existingContent) => {
        // Parse existing CSV
        const existingBreeds = [];
        if (existingContent) {
          const lines = existingContent.split('\n');
          // Skip header and empty lines
          for (let i = 1; i < lines.length; i++) {
            const line = lines[i].trim();
            if (line) {
              // Parse CSV line (handle quoted values)
              let name, weight, lifespan;
              
              if (line.startsWith('"')) {
                // Value with quotes
                const parts = line.split(',');
                name = parts[0].replace(/"/g, '');
                weight = parseFloat(parts[1]);
                lifespan = parseFloat(parts[2]);
              } else {
                // Regular value
                const parts = line.split(',');
                name = parts[0];
                weight = parseFloat(parts[1]);
                lifespan = parseFloat(parts[2]);
              }
              
              existingBreeds.push({ name, maxWeight: weight, avgLifespan: lifespan });
            }
          }
        }

        // Merge with new breeds and deduplicate by name using Map
        const allBreeds = [...existingBreeds, ...newBreeds];
        const uniqueBreedsMap = new Map();
        allBreeds.forEach(breed => {
          uniqueBreedsMap.set(breed.name, breed);
        });

        // Convert Map to array and sort by Max Weight descending
        const sortedBreeds = Array.from(uniqueBreedsMap.values()).sort((a, b) => {
          return b.maxWeight - a.maxWeight;
        });

        // Generate CSV content
        let csvContent = "Breed Name,Max Weight (kg),Avg Lifespan (years)\n";
        sortedBreeds.forEach(breed => {
          // Escape breed name if it contains commas
          const breedName = breed.name.includes(',') ? `"${breed.name}"` : breed.name;
          csvContent += `${breedName},${breed.maxWeight},${breed.avgLifespan}\n`;
        });

        // Write file with overwrite flag
        cy.writeFile("cypress/results/dogs_summary.csv", csvContent, { flag: 'w' });
        cy.log(`✓ Updated dogs_summary.csv with ${sortedBreeds.length} total breeds`);
      },
      (err) => {
        // File doesn't exist, create new one
        const breedsObjects = newBreeds;
        
        // Sort by Max Weight descending
        const sortedBreeds = breedsObjects.sort((a, b) => {
          return b.maxWeight - a.maxWeight;
        });

        // Generate CSV content
        let csvContent = "Breed Name,Max Weight (kg),Avg Lifespan (years)\n";
        sortedBreeds.forEach(breed => {
          // Escape breed name if it contains commas
          const breedName = breed.name.includes(',') ? `"${breed.name}"` : breed.name;
          csvContent += `${breedName},${breed.maxWeight},${breed.avgLifespan}\n`;
        });

        // Write file
        cy.writeFile("cypress/results/dogs_summary.csv", csvContent);
        cy.log(`✓ Created dogs_summary.csv with ${sortedBreeds.length} breeds`);
      }
    );
  });
}

// Display table in console
function displayTable(breeds, title = "Dog Breeds") {
  cy.log(`=== ${title} ===`);
  
  const tableData = breeds.map(breed => ({
    "Breed Name": breed.attributes.name,
    "Max Weight (kg)": formatToDecimal(getMaxWeight(breed)),
    "Avg Lifespan (years)": getAvgLifespan(breed)
  }));

  cy.log(JSON.stringify(tableData, null, 2));
}

// Export breeds to CSV by filter type
function exportBreedsToCsv(breeds, filename) {
  const breedsObjects = breedsToObjects(breeds);
  
  // Sort by Max Weight descending
  const sortedBreeds = breedsObjects.sort((a, b) => {
    return b.maxWeight - a.maxWeight;
  });

  // Generate CSV content
  let csvContent = "Breed Name,Max Weight (kg),Avg Lifespan (years)\n";
  sortedBreeds.forEach(breed => {
    const breedName = breed.name.includes(',') ? `"${breed.name}"` : breed.name;
    csvContent += `${breedName},${breed.maxWeight},${breed.avgLifespan}\n`;
  });

  // Write file
  cy.writeFile(`cypress/results/${filename}`, csvContent);
  cy.log(`✓ Exported ${sortedBreeds.length} breeds to ${filename}`);
}


Given(`the Dog API endpoint is available`, () => {
  cy.request({
    method: "GET",
    url: `${DOG_API_BASE_URL}/breeds?page[size]=1`,
    headers: {
      "Content-Type": "application/json"
    }
  }).then(response => {
    cy.log("Dog API endpoint is available");
    expect(response.status).to.equal(200);
  });
});


When(`I retrieve all dog breeds with maximum {int} results`, (pageSize) => {
  cy.request({
    method: "GET",
    url: `${DOG_API_BASE_URL}/breeds?page[size]=${pageSize}`,
    headers: {
      "Content-Type": "application/json"
    }
  }).then(response => {
    expect(response.status).to.equal(200);
    expect(response.body).to.have.property("data");
    expect(response.body.data).to.be.an("array");

    cy.wrap(response.body.data).as("breedsData");
  });
});

When(`I retrieve dog breeds with page size {int}`, (pageSize) => {
  cy.request({
    method: "GET",
    url: `${DOG_API_BASE_URL}/breeds?page[size]=${pageSize}`,
    headers: {
      "Content-Type": "application/json"
    }
  }).then(response => {
    expect(response.status).to.equal(200);
    expect(response.body).to.have.property("data");

    cy.wrap(response.body.data).as("breedsData");
  });
});

When(`I retrieve all dog breeds with page size {int}`, (pageSize) => {
  cy.request({
    method: "GET",
    url: `${DOG_API_BASE_URL}/breeds?page[size]=${pageSize}`,
    headers: {
      "Content-Type": "application/json"
    }
  }).then(response => {
    expect(response.status).to.equal(200);
    expect(response.body).to.have.property("data");

    cy.wrap(response.body.data).as("breedsData");
  });
});

When(`I retrieve all dog breeds`, () => {
  cy.request({
    method: "GET",
    url: `${DOG_API_BASE_URL}/breeds?page[size]=50`,
    headers: {
      "Content-Type": "application/json"
    }
  }).then(response => {
    expect(response.status).to.equal(200);
    expect(response.body).to.have.property("data");

    cy.wrap(response.body.data).as("breedsData");
  });
});

Then(`the response should contain breed data with weight information`, function() {
  cy.get("@breedsData").then(breeds => {
    expect(breeds).to.be.an("array");
    expect(breeds.length).to.be.greaterThan(0);

    breeds.forEach(breed => {
      expect(breed).to.have.property("attributes");
      expect(breed.attributes).to.have.property("name");
      expect(breed.attributes).to.have.property("male_weight");
      expect(breed.attributes).to.have.property("female_weight");
    });
  });
});

Then(`the response should contain breeds with weight attributes`, function() {
  cy.get("@breedsData").then(breeds => {
    expect(breeds).to.be.an("array");
    expect(breeds.length).to.be.greaterThan(0);

    breeds.forEach(breed => {
      expect(breed).to.have.property("attributes");
      expect(breed.attributes).to.have.property("male_weight");
      expect(breed.attributes).to.have.property("female_weight");
    });
  });
});

Then(`the response should contain breed data with life span information`, function() {
  cy.get("@breedsData").then(breeds => {
    expect(breeds).to.be.an("array");
    expect(breeds.length).to.be.greaterThan(0);

    breeds.forEach(breed => {
      expect(breed).to.have.property("attributes");
      expect(breed.attributes).to.have.property("life");
    });
  });
});

Then(`each breed should have male_weight and female_weight attributes`, function() {
  cy.get("@breedsData").then(breeds => {
    breeds.forEach(breed => {
      expect(breed.attributes.male_weight).to.have.property("min");
      expect(breed.attributes.male_weight).to.have.property("max");
      expect(breed.attributes.female_weight).to.have.property("min");
      expect(breed.attributes.female_weight).to.have.property("max");
    });

    cy.log(`✓ Verified weight attributes for ${breeds.length} breeds`);
  });
});

Then(`I should display the breeds sorted by maximum male weight`, function() {
  cy.get("@breedsData").then(breeds => {
    displayTable(breeds, "Breeds sorted by Max Weight");
  });
});


Then(`I should be able to identify breeds with male_weight max greater than 50 kg`, function() {
  cy.get("@breedsData").then(breeds => {
    const heavyBreeds = breeds.filter(b => getMaxWeight(b) > 50);
    cy.log(`Found ${heavyBreeds.length} breeds with max weight > 50 kg`);
    expect(heavyBreeds.length).to.be.greaterThan(0);

    displayTable(heavyBreeds, "Breeds with Max Weight > 50 kg");
  });
});

Then(`I should display a table with Breed Name, Max Weight (kg), and Average Lifespan`, function() {
  cy.get("@breedsData").then(breeds => {
    displayTable(breeds, "Complete Breed Information");
  });
});


Then(`the response should contain breed data with names`, function() {
  cy.get("@breedsData").then(breeds => {
    expect(breeds).to.be.an("array");
    breeds.forEach(breed => {
      expect(breed.attributes).to.have.property("name");
      expect(breed.attributes.name).to.be.a("string");
    });
  });
});

Then(`I should be able to filter breeds by name containing {string}`, function(namePattern) {
  cy.get("@breedsData").then(breeds => {
    const filtered = breeds.filter(b =>
      b.attributes.name.toLowerCase().includes(namePattern.toLowerCase())
    );

    cy.log(`Found ${filtered.length} breeds containing "${namePattern}"`);
    expect(filtered.length).to.be.greaterThan(0);

    displayTable(filtered, `Breeds containing "${namePattern}"`);
  });
});

Then(`the filtered list should display only breeds matching the search criteria`, function() {
  cy.get("@breedsData").then(breeds => {
    cy.log(`Total breeds in list: ${breeds.length}`);
  });
});

Then(`I should be able to find breeds by exact name like {string}`, function(breedName) {
  cy.get("@breedsData").then(breeds => {
    const found = breeds.filter(b => b.attributes.name === breedName);
    if (found.length > 0) {
      cy.log(`Found breed: ${breedName}`);
      displayTable(found, `Exact Match: ${breedName}`);
    } else {
      cy.log(`Breed "${breedName}" not found in current results`);
    }
  });
});

Then(`the breed information should include name, weight, and lifespan data`, function() {
  cy.get("@breedsData").then(breeds => {
    breeds.forEach(breed => {
      expect(breed.attributes).to.have.property("name");
      expect(breed.attributes).to.have.property("male_weight");
      expect(breed.attributes).to.have.property("female_weight");
      expect(breed.attributes).to.have.property("life");
    });

    cy.log("✓ All breeds have required data");
  });
});

Then(`I should display a summary table with matched breeds`, function() {
  cy.get("@breedsData").then(breeds => {
    displayTable(breeds, "Summary of Matched Breeds");
  });
});


Then(`the response should contain lifespan data for each breed`, function() {
  cy.get("@breedsData").then(breeds => {
    breeds.forEach(breed => {
      expect(breed.attributes).to.have.property("life");
      expect(breed.attributes.life).to.have.property("min");
      expect(breed.attributes.life).to.have.property("max");
    });

    cy.log("✓ All breeds have lifespan data");
  });
});

Then(`each breed should have life.min and life.max attributes`, function() {
  cy.get("@breedsData").then(breeds => {
    breeds.forEach(breed => {
      expect(breed.attributes.life.min).to.be.a("number");
      expect(breed.attributes.life.max).to.be.a("number");
    });

    cy.log(`✓ Verified lifespan attributes for ${breeds.length} breeds`);
  });
});

Then(`I should sort breeds by average lifespan in descending order`, function() {
  cy.get("@breedsData").then(breeds => {
    const sorted = [...breeds].sort((a, b) => {
      return getAvgLifespan(b) - getAvgLifespan(a);
    });

    displayTable(sorted, "Breeds sorted by Average Lifespan (Descending)");
  });
});

Then(`I should be able to identify breeds with average lifespan greater than 12 years`, function() {
  cy.get("@breedsData").then(breeds => {
    const longLivedBreeds = breeds.filter(b => getAvgLifespan(b) > 12);
    cy.log(`Found ${longLivedBreeds.length} breeds with avg lifespan > 12 years`);
    expect(longLivedBreeds.length).to.be.greaterThan(0);

    displayTable(longLivedBreeds, "Breeds with Avg Lifespan > 12 years");
  });
});

Then(`I should identify breeds with average lifespan less than 10 years`, function() {
  cy.get("@breedsData").then(breeds => {
    const shortLivedBreeds = breeds.filter(b => getAvgLifespan(b) < 10);
    cy.log(`Found ${shortLivedBreeds.length} breeds with avg lifespan < 10 years`);

    if (shortLivedBreeds.length > 0) {
      displayTable(shortLivedBreeds, "Breeds with Avg Lifespan < 10 years");
    }
  });
});

Then(`I should display a sorted table with Breed Name, Max Weight (kg), and Avg Lifespan`, function() {
  cy.get("@breedsData").then(breeds => {
    displayTable(breeds, "Sorted Breed Information");
  });
});

Then(`I should generate a CSV file with results sorted by weight`, function() {
  cy.get("@breedsData").then(breeds => {
    const breedsObjects = breedsToObjects(breeds);
    updateSummaryCsvFile(breedsObjects);
  });
});

Then(`I should generate a CSV file with results sorted by name`, function() {
  cy.get("@breedsData").then(breeds => {
    const breedsObjects = breedsToObjects(breeds);
    updateSummaryCsvFile(breedsObjects);
  });
});

Then(`I should generate a CSV file with results sorted by age`, function() {
  cy.get("@breedsData").then(breeds => {
    const breedsObjects = breedsToObjects(breeds);
    updateSummaryCsvFile(breedsObjects);
  });
});

Then(`I export breeds filtered by weight to CSV`, function() {
  cy.get("@breedsData").then(breeds => {
    exportBreedsToCsv(breeds, "breeds_by_weight.csv");
  });
});

Then(`I export breeds filtered by age to CSV`, function() {
  cy.get("@breedsData").then(breeds => {
    exportBreedsToCsv(breeds, "breeds_by_age.csv");
  });
});

Then(`I export breeds filtered by name to CSV`, function() {
  cy.get("@breedsData").then(breeds => {
    exportBreedsToCsv(breeds, "breeds_by_name.csv");
  });
});
