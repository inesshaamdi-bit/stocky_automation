Feature:Crud API tests

    Scenario:CRUD operations on an object

        Given the object endpoint is "/objects"
        When I send a POST request the POST response status should be 200 and the object should be created
        Then the POST response status should be 200 and the object should be created
        When I send a GET request
        Then the GET response should return status 200 and match the created object
        When I send a PUT request
        Then the PUT response should have status 200 and return the updated object
        When I send a PATCH request
        Then the PATCH response should have status 200 and return the patched object
        When I send a DELETE request
        Then the DELETE response should have status 200 and confirm the object deletion