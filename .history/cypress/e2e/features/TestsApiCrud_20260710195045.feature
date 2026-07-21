Feature:Crud API tests

    Scenario:CRUD operations on an object

        Given the object endpoint is "/objects"
         Given I have the api endpoint "https://api.restful-api.dev/objects"
        When  I send a post request it should return status code 200
        When I send a get request it should return status code 200
        When I send a put request it should return status code 200
        When I send a patch request it should return status code 200
        When I send a delete request it should return status code 200