Feature: Export dogs information into an Excel file

  Scenario: Extract dog breed name maximum weight and average lifespan into Excel
    Given the dogs endpoint is "https://dogapi.dog/api/v2/breeds?page[size]=1000"
    When I send a GET request to the dogs endpoint
    Then the response status code should be 200
    And I extract the dog breed name maximum weight and average lifespan
    And I sort the dogs by maximum weight from highest to lowest
    And I save the dogs table into "cypress/Reports/DogsReport.xlsx"
    And the Excel file should be created successfully