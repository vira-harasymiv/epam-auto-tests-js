@cart
@regression
Feature: The user should be able to put products to the cart

    Background:
        Given the user is logged in as "standard_user"
        And all products are added to the cart

    Scenario: Number of added products should appear near the cart icon
        Then the number of added products should appear near the cart icon

    @smoke
    Scenario: The added products should appear in the cart
        When the user opens the cart
        Then all added products should appear in the cart
