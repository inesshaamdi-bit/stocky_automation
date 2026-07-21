Feature: Update object

  Background:
    Given the object endpoint is "/objects"
    When I send a POST request
    Then the POST response status should be 200

  Scenario: Update an existing object

    When I send a PUT request

    Then the PUT response should have status 200 and return the updated object