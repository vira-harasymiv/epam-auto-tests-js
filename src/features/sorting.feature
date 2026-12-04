@sorting
@regression
Feature: Users should be able to sort products by price and name

    Background:
        Given the user is logged in as "standard_user"

    Scenario Outline: Products should be sorted by the selected option
        When the user selects "<option>" option
        Then the products are sorted by "<option>"

        Examples:
            | option              |
            | Price (low to high) |
            | Price (high to low) |
            | Name (A to Z)       |
            | Name (Z to A)       |