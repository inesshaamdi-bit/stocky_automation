Feature: put object

Scenario:put a object 
Given i have the Api endpoint ""https://api.restful-api.dev/objectsff8081819d82fab6019f1fcdd58207aa"
When i send a put request
Then the response status should be 200