Feature:Get object 
Scenario:
Given i have the api endpoint "https://api.restful-api.dev/objects"
When i send the request Get 
Then the reponse status should be 200 
