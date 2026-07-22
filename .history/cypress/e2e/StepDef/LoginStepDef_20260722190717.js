import { Given, When, Then } from "cypress-cucumber-preprocessor/steps";
import LoginObject from "../PageObject/LoginObject";

Given(`I am on the login page`, () => {
    cy.visit(LoginObject.url);

    cy.get(LoginObject.loginCard)
        .should("be.visible")
        .should(($element) => {
            const txt = $element.text().trim();
            const allowed = ["Welcome Back", "Bon retour", "Another"];

            expect(
                allowed.some((value) => txt.includes(value)),
                `Texte affiché : "${txt}"`
            ).to.be.true;
        });
});

When(`I enter valid credentials`, () => {
    cy.get(LoginObject.IdentifierInput)
        .invoke("attr", "type", "email")
        .should("be.visible")
        .type(Cypress.env("USERNAME"), { log: false });

    cy.get(LoginObject.PasswordInput)
        .invoke("attr", "type", "password")
        .should("be.visible")
        .type(Cypress.env("PASSWORD"), { log: false });

    cy.get(LoginObject.SubmitBtn)
        .should("be.visible")
        .and("not.be.disabled")
        .click();
});

Then(`I should be redirected to the dashboard page`, () => {
    cy.get(LoginObject.DashboardHeader)
        .should("be.visible")
        .should(($element) => {
            const txt = $element.text().trim();
            const allowed = ["Dashboard", "Tableau", "Another"];

            expect(
                allowed.some((value) => txt.includes(value)),
                `Texte affiché : "${txt}"`
            ).to.be.true;
        });

    cy.screenshot();
});

When(`I enter {string} in the username fieled`, (username) => {
    if (username) {
        cy.get(LoginObject.IdentifierInput).type(username);
    } else {
        cy.get(LoginObject.IdentifierInput).clear();
    }
});

When(`I enter {string} in the password fieled`, (password) => {
    if (password) {
        cy.get(LoginObject.PasswordInput).type(password);
    } else {
        cy.get(LoginObject.PasswordInput).clear();
    }
});

When(`i click the login button`, () => {
    cy.get(LoginObject.SubmitBtn)
        .should("be.visible")
        .click();
});

Then(`I should see an error message {string}`, (message) => {
    cy.get(LoginObject.Errormessage)
        .should("be.visible")
        .and("contain", message);
});

