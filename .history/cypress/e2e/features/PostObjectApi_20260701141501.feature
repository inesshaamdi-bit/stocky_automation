Feature: Post Object Api

    Scenario: Add new object to the database
        Given I have the api endpoint "https://api.restful-api.dev/objects"
        When I send a post request it should return a status code of 200
        