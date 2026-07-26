import { Given, When, Then } from "cypress-cucumber-preprocessor/steps";
import LoginObject from '../PageObject/LoginObject';

Given(`I am on the login page`, () => {
    cy.visit(LoginObject.url);

    cy.get(LoginObject.loginCard)
        .should('be.visible')
        .and('contain.text', 'Welcome Back');
});

When(`I enter valid credentials`, () => {
    cy.get(LoginObject.IdentifierInput)
        .should('be.visible')
        .type(Cypress.env('USERNAME'), { log: false });

    cy.get(LoginObject.PasswordInput)
        .should('be.visible')
        .type(Cypress.env('PASSWORD'), { log: false });

    cy.get(LoginObject.SubmitBtn)
        .should('be.visible')
        .and('not.be.disabled')
        .click();
});

Then(`I should be redirected to the dashboard page`, () => {
    cy.url().should('include', '/dashboard');

    cy.get(LoginObject.DashboardHeader)
        .should('be.visible')
        .and('contain.text', 'Dashboard');

    cy.screenshot();
});