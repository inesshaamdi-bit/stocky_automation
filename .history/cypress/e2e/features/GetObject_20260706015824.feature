Feature: Get object

  Background:
    

  Scenario: Get object by id
    When I send a GET request
    Then the GET response status should be 200
    And the returned object should match the created object