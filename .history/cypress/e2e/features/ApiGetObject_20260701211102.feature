Feature:Get object 
Scenario:Get an object by ID
Given i have the api endpoint "https://api.restful-api.dev/objects"
When i send GET  request Get 
Then the reponse status should be 200 
