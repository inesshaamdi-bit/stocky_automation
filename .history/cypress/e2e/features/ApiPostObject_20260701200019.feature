Feature: post object

Scenario:add a new object 
Given i have the Api endpoint ""https://api.restful-api.dev/objects"
When i send a post request
Then the response status should be "200"
