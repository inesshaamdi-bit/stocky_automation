Feature:Get object Api
Scenario:Get an object by ID
Given i have the Api endpoint ""https://api.restful-api.dev/objects/${createdPostId}"
When i send a GET request  
Then the reponse status should be 200 
