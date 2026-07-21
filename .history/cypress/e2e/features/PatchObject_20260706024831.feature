Feature: Patch object

  Background:
    Given the object endpoint is "/objects"
    When I send a POST request
    Then the POST response status should be 200

  Scenario: Patch an existing object
    When I send a PATCH request
    Then the PATCH response should have status 200 and return the patched object