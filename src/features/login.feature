@login
@regression
Feature: Users should be able to successfully login

    @smoke
    Scenario Outline: Users should be able to successfully logged in by using "<username>" and "<password>"
        Given the "Login" page is opened 
        When the user enters the "<username>" in the "Username" field
        And the user enters the "<password>" in the "Password" field
        And the user clicks on the "Login" button on the "Login" page
        Then the "Products" page should be opened

        Examples:
            | username    | password   |
            |standard_user|secret_sauce|    
            |problem_user |secret_sauce|   
            |error_user   |secret_sauce|
            |visual_user  |secret_sauce|