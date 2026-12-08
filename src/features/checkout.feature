@checkout
@regression
Feature: Users should be able to successfully buy products

    Background:
        Given the user is logged in as "standard_user"
        And all products are added to the cart
        And the user opens the cart
        And the user clicks on the "Checkout" button on the "Cart" page

    @smoke
    Scenario: Overview shows all added products with the correct total price
        Given the user is on the "Checkout" page
        When the user fills in the checkout form with valid data
        And the user clicks on the "Continue" button on the "Checkout" page
        Then the user should see all added products with the correct total price

    @smoke
    Scenario: Order completes with a success message
        Given the user fills in the checkout form with valid data
        And the user clicks on the "Continue" button on the "Checkout" page
        And the user is on the "Overview" page
        When the user clicks on the "Finish" button on the "Overview" page
        Then the user should see the success message: "Thank you for your order!"
        And the cart should be empty

    @negative
    Scenario Outline: The "<error>" should be shown after filling the checkout form with "<first>", "<last>" and "<zip>" values
        Given the user is on the "Checkout" page
        When the user fills in the checkout form with "<first>", "<last>" and "<zip>"
        And the user clicks on the "Continue" button on the "Checkout" page
        Then the user should see the error message: "<error>"

        Examples:
            | first | last  | zip   | error                          |
            |       | User  | 12345 | Error: First Name is required  |
            | Test  |       | 12345 | Error: Last Name is required   |
            | Test  | User  |       | Error: Postal Code is required |
            |       |       |       | Error: First Name is required  |

