Feature: Dog breeds filtering
  En tant qu'utilisateur de la Dog API
  Je veux filtrer les races de chiens par nom, poids et âge
  Afin d'exporter les résultats dans des fichiers CSV

  Background:
    Given the Dog API endpoint is available for filtering
    When I retrieve dog breeds for filtering with page size 50

  Scenario: Filtrer les breeds par poids maximum et exporter en CSV
    Then I filter breeds where maxWeight is greater than 50
    And I export the filtered breeds to "breeds_by_weight.csv" sorted by "maxWeight"

  Scenario: Filtrer les breeds par durée de vie moyenne et exporter en CSV
    Then I filter breeds where avgLifespan is greater than 12
    And I export the filtered breeds to "breeds_by_age.csv" sorted by "avgLifespan"

  Scenario: Filtrer les breeds ayant une durée de vie courte
    Then I filter breeds where avgLifespan is less than 10
    And I export the filtered breeds to "breeds_short_lifespan.csv" sorted by "avgLifespan"

  Scenario: Filtrer les breeds par nom et exporter en CSV
    Then I filter breeds where name contains "Terrier"
    And I export the filtered breeds to "breeds_by_name.csv" sorted by "name"

  Scenario: Exporter toutes les breeds sans filtre, triées par poids
    Then I export all breeds to "dogs_summary.csv" sorted by "maxWeight"
