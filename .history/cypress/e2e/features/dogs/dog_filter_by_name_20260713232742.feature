Feature: Dog Breeds Filter by Name

    Filter dog breeds by name/race
    
    Scenario: Search dog breeds by name pattern
        Given the Dog API endpoint is available
        When I retrieve all dog breeds with page size 20
        Then the response should contain breed data with names
        And I should be able to filter breeds by name containing "Shepherd"
        And the filtered list should display only breeds matching the search criteria
        And I should generate a CSV file with results sorted by name
        
    Scenario: Verify specific breed information by name
        Given the Dog API endpoint is available
        When I retrieve all dog breeds
        Then I should be able to find breeds by exact name like "Labrador Retriever"
        And the breed information should include name, weight, and lifespan data
        And I should display a summary table with matched breeds
        And I should generate a CSV file with results sorted by name
