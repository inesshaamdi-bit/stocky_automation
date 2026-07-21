Feature: Create object

  Scenario: Create a new object

    Given the object endpoint is "/objects"

    When I send a POST request

    Then the POST response status should be 200