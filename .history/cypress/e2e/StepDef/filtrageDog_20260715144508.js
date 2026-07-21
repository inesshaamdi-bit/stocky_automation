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

  expect(dogsResponse.body).to.be.an("object");

  expect(dogsResponse.body).to.have.property("data");

  expect(dogsResponse.body.data).to.be.an("array");

  expect(dogsResponse.body.data).to.not.be.empty;
});

Then(
  "I extract the dog breed name maximum weight and average lifespan",
  () => {
    dogsTable = dogsResponse.body.data.map((dog) => {
      const attributes = dog.attributes;

      expect(attributes).to.exist;
      expect(attributes).to.have.property("name");

      const maleMaxWeight = Number(
        attributes.male_weight?.max ?? 0
      );

      const femaleMaxWeight = Number(
        attributes.female_weight?.max ?? 0
      );

      const minimumLifespan = Number(
        attributes.life?.min ?? 0
      );

      const maximumLifespan = Number(
        attributes.life?.max ?? 0
      );

      const maximumWeight = Math.max(
        maleMaxWeight,
        femaleMaxWeight
      );

      const averageLifespan = Number(
        (
          (minimumLifespan + maximumLifespan) /
          2
        ).toFixed(1)
      );

      return {
        "Breed Name": attributes.name,
        "Max Weight (kg)": maximumWeight,
        "Avg Lifespan (Years)": averageLifespan
      };
    });

    expect(dogsTable).to.be.an("array");
    expect(dogsTable).to.not.be.empty;

    dogsTable.forEach((dog) => {
      expect(dog).to.have.all.keys(
        "Breed Name",
        "Max Weight (kg)",
        "Avg Lifespan (Years)"
      );

      expect(dog["Breed Name"]).to.be.a("string");
      expect(dog["Breed Name"]).to.not.be.empty;

      expect(dog["Max Weight (kg)"]).to.be.a("number");

      expect(
        dog["Avg Lifespan (Years)"]
      ).to.be.a("number");
    });

    cy.log(`${dogsTable.length} dog breeds extracted`);
  }
);

Then(
  "I sort the dogs by maximum weight from highest to lowest",
  () => {
    expect(dogsTable).to.be.an("array");
    expect(dogsTable).to.not.be.empty;

    dogsTable = [...dogsTable].sort(
      (firstDog, secondDog) => {
        return (
          secondDog["Max Weight (kg)"] -
          firstDog["Max Weight (kg)"]
        );
      }
    );

    for (
      let index = 0;
      index < dogsTable.length - 1;
      index++
    ) {
      const currentWeight =
        dogsTable[index]["Max Weight (kg)"];

      const nextWeight =
        dogsTable[index + 1]["Max Weight (kg)"];

      expect(currentWeight).to.be.at.least(nextWeight);
    }

    cy.log(
      "Dogs sorted from highest weight to lowest weight"
    );
  }
);

Then("I save the dogs table into {string}", (filePath) => {
  excelFilePath = filePath;

  expect(dogsTable).to.be.an("array");
  expect(dogsTable).to.not.be.empty;

  cy.task("createDogsExcelReport", {
    filePath: excelFilePath,
    dogs: dogsTable
  }).then((result) => {
    expect(result).to.exist;

    expect(result.success).to.eq(true);

    expect(result.filePath).to.eq(excelFilePath);

    cy.log(`Excel file created: ${result.filePath}`);
  });
});

Then("the Excel file should be created successfully", () => {
  expect(excelFilePath).to.be.a("string");
  expect(excelFilePath).to.not.be.empty;

  cy.task("verifyExcelFile", excelFilePath).then((result) => {
    expect(result).to.exist;

    expect(result.exists).to.eq(true);

    expect(result.size).to.be.greaterThan(0);

    cy.log(`Excel file size: ${result.size} bytes`);
  });
});