Feature: Dog Breeds Filter by Weight

    Filter and sort dog breeds by weight
    
    Scenario: Get all dog breeds and verify weight data
        Given the Dog API endpoint is available
        When I retrieve all dog breeds with maximum 5 results
        Then the response should contain breed data with weight information
        And each breed should have male_weight and female_weight attributes
        And I should display the breeds sorted by maximum male weight
        And I should generate a CSV file with results sorted by weight
        
    Scenario: Filter dog breeds by weight range
        Given the Dog API endpoint is available
        When I retrieve dog breeds with page size 10
        Then the response should contain breeds with weight attributes
        And I should be able to identify breeds with male_weight max greater than 50 kg
        And I should display a table with Breed Name, Max Weight (kg), and Average Lifespan
        And I should generate a CSV file with results sorted by weight
