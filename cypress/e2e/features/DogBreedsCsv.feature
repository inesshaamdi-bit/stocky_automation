Feature: Extract dog breeds to CSV

  Scenario: Save all dog breeds from The Dog API into a CSV file
    When I request all dog breeds from The Dog API
    And I save dog breeds to "cypress/fixtures/dog-breeds.csv"
    Then the dog breed CSV file should contain all breeds
