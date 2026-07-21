Feature: Extract dogs information

  Scenario: Extract dog breed name, weight, and age data sorted by breed name
    Given the dogs endpoint is "TON_ENDPOINT_API"
    When I send a get dogs request it should return status code 200
    Then I display the dog breed name weight and age in a table
    And I export the dog breed name weight and age into "cypress/downloads/dogs.csv"
    And the CSV file should contain the dog breed name weight and age