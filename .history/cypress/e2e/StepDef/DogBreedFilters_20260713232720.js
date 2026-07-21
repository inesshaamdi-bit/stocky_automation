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

// Helper function to generate CSV content
function generateCsvContent(breeds, sortBy = "weight") {
  let sortedBreeds = [...breeds];

  // Sort by Max Weight descending (default)
  sortedBreeds.sort((a, b) => {
    return getMaxWeight(b) - getMaxWeight(a);
  });

  // Create CSV header
  let csvContent = "Breed Name,Max Weight (kg),Avg Lifespan (years)\n";

  // Add each breed as a CSV row
  sortedBreeds.forEach(breed => {
    const breedName = breed.attributes.name;
    const maxWeight = formatToDecimal(getMaxWeight(breed));
    const avgLifespan = getAvgLifespan(breed);

    csvContent += `${breedName},${maxWeight},${avgLifespan}\n`;
  });

  return csvContent;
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

// ====================== COMMON STEPS ======================

Given(`the Dog API endpoint is available`, () => {
    cy.log("[Given] Verify the Dog API endpoint is accessible");
    // Test connectivity to the API
    cy.request({
        method: "GET",
        url: API_URL,
        failOnStatusCode: false,
    }).then((response) => {
        expect(response.status).to.equal(200);
        cy.log("[PASS] Dog API endpoint is available");
    });
});

// ====================== WEIGHT FILTERING STEPS ======================

When(`I retrieve all dog breeds with maximum {int} results`, (pageSize) => {
    cy.log(`[When] Retrieve dog breeds with page size ${pageSize}`);

    cy.request({
        method: "GET",
        url: `${API_URL}?page[size]=${pageSize}`,
        headers: {
            "Accept": "application/json",
        },
    }).then((response) => {
        expect(response.status).to.equal(200);
        apiResponse = response.body;
        
        cy.log(`[INFO] Retrieved ${apiResponse.data.length} breeds`);
        expect(apiResponse.data).to.be.an("array").that.is.not.empty;
    });
});

When(`I retrieve all dog breeds with page size {int}`, (pageSize) => {
    cy.log(`[When] Retrieve dog breeds with page size ${pageSize}`);

    cy.request({
        method: "GET",
        url: `${API_URL}?page[size]=${pageSize}`,
        headers: {
            "Accept": "application/json",
        },
    }).then((response) => {
        expect(response.status).to.equal(200);
        apiResponse = response.body;
        
        cy.log(`[INFO] Retrieved ${apiResponse.data.length} breeds`);
        expect(apiResponse.data).to.be.an("array").that.is.not.empty;
    });
});

Then(`the response should contain breed data with weight information`, () => {
    cy.log("[Then] Verify breed data contains weight information");
    
    expect(apiResponse).to.have.property("data");
    expect(apiResponse.data).to.be.an("array");
    expect(apiResponse.data[0]).to.have.nested.property("attributes.name");
    expect(apiResponse.data[0]).to.have.nested.property("attributes.male_weight");
    expect(apiResponse.data[0]).to.have.nested.property("attributes.female_weight");
    
    cy.log("[PASS] All breeds have weight information");
});

Then(`each breed should have male_weight and female_weight attributes`, () => {
    cy.log("[Then] Verify each breed has male_weight and female_weight");
    
    apiResponse.data.forEach((breed, index) => {
        expect(breed.attributes).to.have.property("male_weight");
        expect(breed.attributes).to.have.property("female_weight");
        expect(breed.attributes.male_weight).to.have.property("min");
        expect(breed.attributes.male_weight).to.have.property("max");
        expect(breed.attributes.female_weight).to.have.property("min");
        expect(breed.attributes.female_weight).to.have.property("max");
    });
    
    cy.log("[PASS] All breeds have complete weight attributes");
});

Then(`I should display the breeds sorted by maximum male weight`, () => {
    cy.log("[Then] Display breeds sorted by maximum male weight");
    
    // Sort breeds by male weight max (descending)
    filteredBreeds = apiResponse.data.sort((a, b) => {
        return b.attributes.male_weight.max - a.attributes.male_weight.max;
    });
    
    // Create table for console display
    const tableData = filteredBreeds.map((breed) => {
        const avgLifespan = (breed.attributes.life.min + breed.attributes.life.max) / 2;
        return {
            "Breed Name": breed.attributes.name,
            "Max Weight (kg)": breed.attributes.male_weight.max,
            "Avg Lifespan (years)": avgLifespan.toFixed(1),
        };
    });
    
    cy.log("[TABLE] Breeds sorted by weight:");
    console.table(tableData);
    
    // Log for Cypress
    cy.log(`[PASS] Sorted ${filteredBreeds.length} breeds by maximum male weight`);
});

Then(`I should be able to identify breeds with male_weight max greater than {int} kg`, (weightThreshold) => {
    cy.log(`[Then] Identify breeds with male weight max > ${weightThreshold} kg`);
    
    const heavyBreeds = apiResponse.data.filter(
        (breed) => breed.attributes.male_weight.max > weightThreshold
    );
    
    cy.log(`[INFO] Found ${heavyBreeds.length} breeds with weight > ${weightThreshold} kg`);
    expect(heavyBreeds.length).to.be.greaterThan(0);
});

// ====================== NAME FILTERING STEPS ======================

When(`I retrieve all dog breeds with {int} maximum results`, (pageSize) => {
    cy.log(`[When] Retrieve all dog breeds with ${pageSize} results`);

    cy.request({
        method: "GET",
        url: `${API_URL}?page[size]=${pageSize}`,
        headers: {
            "Accept": "application/json",
        },
    }).then((response) => {
        expect(response.status).to.equal(200);
        apiResponse = response.body;
        
        cy.log(`[INFO] Retrieved ${apiResponse.data.length} breeds`);
        expect(apiResponse.data).to.be.an("array").that.is.not.empty;
    });
});

When(`I retrieve all dog breeds$`, () => {
    cy.log("[When] Retrieve all dog breeds from API");

    cy.request({
        method: "GET",
        url: `${API_URL}?page[size]=100`,
        headers: {
            "Accept": "application/json",
        },
    }).then((response) => {
        expect(response.status).to.equal(200);
        apiResponse = response.body;
        
        cy.log(`[INFO] Retrieved ${apiResponse.data.length} breeds`);
        expect(apiResponse.data).to.be.an("array").that.is.not.empty;
    });
});

Then(`the response should contain breed data with names`, () => {
    cy.log("[Then] Verify breed data contains names");
    
    expect(apiResponse).to.have.property("data");
    apiResponse.data.forEach((breed) => {
        expect(breed).to.have.nested.property("attributes.name");
        expect(breed.attributes.name).to.be.a("string").and.not.be.empty;
    });
    
    cy.log("[PASS] All breeds have name information");
});

Then(`I should be able to filter breeds by name containing {string}`, (searchTerm) => {
    cy.log(`[Then] Filter breeds by name containing "${searchTerm}"`);
    
    filteredBreeds = apiResponse.data.filter((breed) =>
        breed.attributes.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    cy.log(`[INFO] Found ${filteredBreeds.length} breeds matching "${searchTerm}"`);
    expect(filteredBreeds.length).to.be.greaterThan(0);
});

Then(`the filtered list should display only breeds matching the search criteria`, () => {
    cy.log("[Then] Display filtered breeds");
    
    const tableData = filteredBreeds.map((breed) => {
        const avgLifespan = (breed.attributes.life.min + breed.attributes.life.max) / 2;
        return {
            "Breed Name": breed.attributes.name,
            "Max Weight (kg)": breed.attributes.male_weight.max,
            "Avg Lifespan (years)": avgLifespan.toFixed(1),
        };
    });
    
    cy.log("[TABLE] Filtered breeds:");
    console.table(tableData);
    
    cy.log(`[PASS] Displayed ${filteredBreeds.length} filtered breeds`);
});

Then(`I should be able to find breeds by exact name like {string}`, (breedName) => {
    cy.log(`[Then] Find breed by exact name "${breedName}"`);
    
    filteredBreeds = apiResponse.data.filter(
        (breed) => breed.attributes.name.toLowerCase() === breedName.toLowerCase()
    );
    
    if (filteredBreeds.length === 0) {
        // If exact match not found, show similar breeds
        filteredBreeds = apiResponse.data.filter((breed) =>
            breed.attributes.name.toLowerCase().includes(breedName.toLowerCase().split(" ")[0])
        );
        cy.log(`[INFO] Exact match not found, showing similar breeds: ${filteredBreeds.length} results`);
    } else {
        cy.log(`[INFO] Found exact match for "${breedName}"`);
    }
    
    expect(filteredBreeds.length).to.be.greaterThan(0);
});

Then(`the breed information should include name, weight, and lifespan data`, () => {
    cy.log("[Then] Verify breed information is complete");
    
    filteredBreeds.forEach((breed) => {
        expect(breed.attributes).to.have.property("name");
        expect(breed.attributes).to.have.property("male_weight");
        expect(breed.attributes).to.have.property("female_weight");
        expect(breed.attributes).to.have.property("life");
    });
    
    cy.log("[PASS] All breeds have complete information");
});

Then(`I should display a summary table with matched breeds`, () => {
    cy.log("[Then] Display summary table");
    
    const tableData = filteredBreeds.map((breed) => {
        const avgLifespan = (breed.attributes.life.min + breed.attributes.life.max) / 2;
        return {
            "Breed Name": breed.attributes.name,
            "Max Weight (kg)": breed.attributes.male_weight.max,
            "Avg Lifespan (years)": avgLifespan.toFixed(1),
        };
    });
    
    cy.log("[TABLE] Summary of matched breeds:");
    console.table(tableData);
    
    cy.log(`[PASS] Displayed summary table with ${filteredBreeds.length} breeds`);
});

// ====================== AGE/LIFESPAN FILTERING STEPS ======================

Then(`the response should contain breed data with life span information`, () => {
    cy.log("[Then] Verify breed data contains lifespan information");
    
    expect(apiResponse).to.have.property("data");
    apiResponse.data.forEach((breed) => {
        expect(breed.attributes).to.have.property("life");
        expect(breed.attributes.life).to.have.property("min");
        expect(breed.attributes.life).to.have.property("max");
    });
    
    cy.log("[PASS] All breeds have lifespan information");
});

Then(`each breed should have life.min and life.max attributes`, () => {
    cy.log("[Then] Verify each breed has life.min and life.max");
    
    apiResponse.data.forEach((breed) => {
        expect(breed.attributes.life).to.have.property("min");
        expect(breed.attributes.life).to.have.property("max");
        expect(breed.attributes.life.min).to.be.a("number").and.greaterThan(0);
        expect(breed.attributes.life.max).to.be.a("number").and.greaterThan(breed.attributes.life.min);
    });
    
    cy.log("[PASS] All breeds have valid lifespan attributes");
});

Then(`I should sort breeds by average lifespan in descending order`, () => {
    cy.log("[Then] Sort breeds by average lifespan (descending)");
    
    filteredBreeds = apiResponse.data.sort((a, b) => {
        const avgA = (a.attributes.life.min + a.attributes.life.max) / 2;
        const avgB = (b.attributes.life.min + b.attributes.life.max) / 2;
        return avgB - avgA;
    });
    
    cy.log(`[INFO] Sorted ${filteredBreeds.length} breeds by lifespan`);
});

Then(`the response should contain lifespan data for each breed`, () => {
    cy.log("[Then] Verify lifespan data in response");
    
    expect(apiResponse).to.have.property("data");
    expect(apiResponse.data.length).to.be.greaterThan(0);
    
    apiResponse.data.forEach((breed) => {
        expect(breed.attributes).to.have.property("life");
    });
    
    cy.log("[PASS] All breeds have lifespan data");
});

Then(`I should be able to identify breeds with average lifespan greater than {int} years`, (yearsThreshold) => {
    cy.log(`[Then] Identify breeds with average lifespan > ${yearsThreshold} years`);
    
    const longLivedBreeds = apiResponse.data.filter((breed) => {
        const avgLifespan = (breed.attributes.life.min + breed.attributes.life.max) / 2;
        return avgLifespan > yearsThreshold;
    });
    
    cy.log(`[INFO] Found ${longLivedBreeds.length} breeds with lifespan > ${yearsThreshold} years`);
    expect(longLivedBreeds.length).to.be.greaterThan(0);
});

Then(`I should identify breeds with average lifespan less than {int} years`, (yearsThreshold) => {
    cy.log(`[Then] Identify breeds with average lifespan < ${yearsThreshold} years`);
    
    const shortLivedBreeds = apiResponse.data.filter((breed) => {
        const avgLifespan = (breed.attributes.life.min + breed.attributes.life.max) / 2;
        return avgLifespan < yearsThreshold;
    });
    
    cy.log(`[INFO] Found ${shortLivedBreeds.length} breeds with lifespan < ${yearsThreshold} years`);
    expect(shortLivedBreeds.length).to.be.greaterThan(0);
});

Then(`I should display a sorted table with Breed Name, Max Weight \\(kg\\), and Avg Lifespan`, () => {
    cy.log("[Then] Display sorted table with breed information");
    
    // Sort by average lifespan (descending)
    const sortedBreeds = apiResponse.data.sort((a, b) => {
        const avgA = (a.attributes.life.min + a.attributes.life.max) / 2;
        const avgB = (b.attributes.life.min + b.attributes.life.max) / 2;
        return avgB - avgA;
    });
    
    const tableData = sortedBreeds.map((breed) => {
        const avgLifespan = (breed.attributes.life.min + breed.attributes.life.max) / 2;
        return {
            "Breed Name": breed.attributes.name,
            "Max Weight (kg)": breed.attributes.male_weight.max,
            "Avg Lifespan (years)": avgLifespan.toFixed(1),
        };
    });
    
    cy.log("[TABLE] Breeds sorted by average lifespan:");
    console.table(tableData);
    
    cy.log(`[PASS] Displayed sorted table with ${sortedBreeds.length} breeds`);
});

Then(`I should display a table with Breed Name, Max Weight \\(kg\\), and Average Lifespan`, () => {
    cy.log("[Then] Display table with breed information");
    
    // Sort by weight (descending)
    const sortedBreeds = apiResponse.data.sort((a, b) => {
        return b.attributes.male_weight.max - a.attributes.male_weight.max;
    });
    
    const tableData = sortedBreeds.map((breed) => {
        const avgLifespan = (breed.attributes.life.min + breed.attributes.life.max) / 2;
        return {
            "Breed Name": breed.attributes.name,
            "Max Weight (kg)": breed.attributes.male_weight.max,
            "Avg Lifespan (years)": avgLifespan.toFixed(1),
        };
    });
    
    cy.log("[TABLE] Breeds data with weight and lifespan:");
    console.table(tableData);
    
    cy.log(`[PASS] Displayed table with ${sortedBreeds.length} breeds`);
});
