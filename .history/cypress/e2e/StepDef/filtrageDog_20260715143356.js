const {
  Given,
  When,
  Then
} = require("cypress-cucumber-preprocessor/steps");

let dogsEndpoint;
let dogsResponse;
let dogsTable;
let excelFilePath;

Given("the dogs endpoint is {string}", (endpoint) => {
  dogsEndpoint = endpoint;

  cy.log(`Dogs endpoint: ${dogsEndpoint}`);
});

When("I send a GET request to the dogs endpoint", () => {
  cy.request({
    method: "GET",
    url: dogsEndpoint
  }).then((response) => {
    dogsResponse = response;

    cy.log(`Dogs API status: ${response.status}`);
  });
});

Then("the response status code should be {int}", (statusCode) => {
  expect(dogsResponse).to.exist;

    expect(dogsResponse.status).to.eq(statusCode);

    expect(dogsResponse.body).to.have.property("data");

    expect(dogsResponse.body.data).to.be.an("array");

    expect(dogsResponse.body.data).to.not.be.empty;
});

Then(
  "I extract the dog breed name maximum weight and average lifespan",
  () => {
    dogsTable = dogsResponse.body.map((dog) => {
      const averageLifespan =
        (dog.min_life_expectancy +
          dog.max_life_expectancy) /
        2;

      return {
        "Breed Name": dog.name,
        "Max Weight (kg)": dog.max_weight,
        "Avg Lifespan (Years)": averageLifespan
      };
    });

    expect(dogsTable).to.be.an("array");

    expect(dogsTable).to.not.be.empty;

    dogsTable.forEach((dog) => {
      expect(dog).to.have.property("Breed Name");
      expect(dog).to.have.property("Max Weight (kg)");
      expect(dog).to.have.property(
        "Avg Lifespan (Years)"
      );
    });

    cy.log(`${dogsTable.length} dog breeds extracted`);
  }
);

Then(
  "I sort the dogs by maximum weight from highest to lowest",
  () => {
    dogsTable = [...dogsTable].sort(
      (firstDog, secondDog) => {
        return (
          secondDog["Max Weight (kg)"] -
          firstDog["Max Weight (kg)"]
        );
      }
    );

    expect(dogsTable).to.not.be.empty;

    for (let index = 0; index < dogsTable.length - 1; index++) {
      const currentWeight =
        dogsTable[index]["Max Weight (kg)"];

      const nextWeight =
        dogsTable[index + 1]["Max Weight (kg)"];

      expect(currentWeight).to.be.at.least(nextWeight);
    }

    cy.log("Dogs sorted from highest weight to lowest weight");
  }
);

Then("I save the dogs table into {string}", (filePath) => {
  excelFilePath = filePath;

  cy.task("createDogsExcelReport", {
    filePath: excelFilePath,
    dogs: dogsTable
  }).then((result) => {
    expect(result.success).to.eq(true);

    expect(result.filePath).to.eq(excelFilePath);

    cy.log(`Excel file created: ${result.filePath}`);
  });
});

Then("the Excel file should be created successfully", () => {
  cy.task("verifyExcelFile", excelFilePath).then((result) => {
    expect(result.exists).to.eq(true);

    expect(result.size).to.be.greaterThan(0);

    cy.log(`Excel file size: ${result.size} bytes`);
  });
});