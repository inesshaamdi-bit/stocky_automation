Feature: Dog Breeds Filter by Age/Lifespan

    Filter and sort dog breeds by lifespan (age)
    
    Scenario: Get dog breeds sorted by lifespan
        Given the Dog API endpoint is available
        When I retrieve all dog breeds with page size 15
        Then the response should contain breed data with life span information
        And each breed should have life.min and life.max attributes
        And I should sort breeds by average lifespan in descending order
        And I should generate a CSV file with results sorted by age
        
    Scenario: Filter dog breeds by lifespan range
        Given the Dog API endpoint is available
        When I retrieve all dog breeds
        Then the response should contain lifespan data for each breed
        And I should be able to identify breeds with average lifespan greater than 12 years
        And I should identify breeds with average lifespan less than 10 years
        And I should display a sorted table with Breed Name, Max Weight (kg), and Avg Lifespan
        And I should generate a CSV file with results sorted by age
