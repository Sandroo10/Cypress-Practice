Feature: Shopping at the Toolshop

  @profile
  Scenario: View the account profile
    Given a registered customer has a first name and last name saved in their profile
    And the customer is signed in
    When the customer opens their profile
    Then the profile shows their saved first name
    And it shows their saved last name

  @favorites
  Scenario: Save a product as a favorite
    Given a signed-in customer has not saved "Combination Pliers" as a favorite
    When the customer adds "Combination Pliers" to their favorites
    Then the shop confirms the product was added
    And the customer's favorites list includes "Combination Pliers"

  @category
  Scenario: Browse the Hand Tools category
    Given the catalog includes a Hand Tools category
    And "Combination Pliers" belongs to Hand Tools
    When a shopper browses the Hand Tools category
    Then the shop identifies the current category as Hand Tools
    And the catalog listing includes "Combination Pliers"

  @sorting
  Scenario: Sort the catalog by name ascending
    Given the catalog contains products with different names
    And the shopper is viewing the catalog with no active sorting
    When a shopper sorts by name from A to Z
    Then the visible products are ordered alphabetically by name