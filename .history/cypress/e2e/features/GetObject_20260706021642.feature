Feature: Get object

    Background:

        Given the object endpoint is "/objects"

        When I send a POST request

        Then the POST response status should be 200

    Scenario: Get object by id
        When I send a GET request
       Then the GET response should return status 200 and match the created object