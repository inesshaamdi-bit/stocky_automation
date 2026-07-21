Feature: Delete object

  Background:
    Given the object endpoint is "/objects"
    When I send a POST request
    Then the POST response status should be 200

  Scenario: Delete an existing object

    When I send a DELETE request

    Then the DELETE response should have status 200 and confirm the object deletion