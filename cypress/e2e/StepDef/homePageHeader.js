import { Given, When, Then, DataTable } from "cypress-cucumber-preprocessor/steps";
import  homePageHeader from '../PageObject/homePageHeader'

Given(`L'utilisateur accède à la page d'accueil Flashscore`, () => {

    cy.visit(homePageHeader.url);
});

Then(`FLASHSCORE doit être affiché`, () => {
     homePageHeader.userMenuVisible();

});