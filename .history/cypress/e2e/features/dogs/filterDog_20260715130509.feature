Feature: Dog breeds filtering
  En tant qu'utilisateur de la Dog API
  Je veux filtrer les races de chiens par nom, poids et âge
  Afin d'exporter les résultats dans des fichiers CSV

  Background:
    Given the Dog API endpoint is available for filtering
    When I retrieve dog breeds for filtering with page size 1000

  Scenario: Filtrer les breeds par poids maximum supérieur à 50 kg
    Then I filter breeds where maxWeight is greater than 50

  Scenario: Filtrer les breeds par durée de vie moyenne supérieure à 12 ans
    Then I filter breeds where avgLifespan is greater than 12

  Scenario: Filtrer les breeds par nom contenant "Terrier"
    Then I filter breeds where name contains "Terrier"

  Scenario: Exporter toutes les breeds dans un seul fichier CSV, triées par poids
    Then I export all breeds to "dogs_summary.csv" sorted by "maxWeight"


