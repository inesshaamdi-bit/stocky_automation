@regression
Feature: Login

    Login as a user
    @smoke
    Scenario: Login with valid credentials
        Given I am on the login page
        When I enter valid credentials
        Then I should be redirected to the dashboard page

    Scenario Outline: Login with invalid credentials
        Given I am on the login page
        When I enter "<username>" in the username fieled
        And I enter "<password>" in the password fieled
        And i click the login button
        Then I should see an error message "<message>""

        Examples:
            | username | password | message                                           |
            |          |          | Username or email is required                     |
            |          |          | Password is required                              |
            | 0000     | 123      | An error occurred during login. Please try again. |
            | employee |          | Password is required                              |
            |          | 123      | Username or email is required                     |