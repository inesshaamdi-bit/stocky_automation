Feature: Get object Api

Scenario: Get an object by ID
    Given i have the Api endpoint "https://api.restful-api.dev/objects/ff8081819d82fab6019f1fcdd58207aa"
    When i send a GET request
    Then the response status should be 200
