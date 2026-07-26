import { Given, When, Then, DataTable } from "cypress-cucumber-preprocessor/steps";
import LoginObject from '../PageObject/LoginObject'

Given(`I am on the login page`, () => {
    // [Given] Sets up the initial state of the system.
    cy.visit(LoginObject.url)

    cy.get(LoginObject.loginCard)
        .should('be.visible')
        .should(($el) => {
            const txt = $el.text().trim()
            const allowed = ['Welcome Back', 'Bon retour', 'Another']
            expect(allowed.some(a => txt.includes(a)), `Texte trouvé: "${txt}"`).to.be.true
        })
});

When(`I enter valid credentials`, () => {
    // [When] Describes the action or event that triggers the scenario.
    cy.get(LoginObject.IdentifierInput).invoke('attr', 'type', 'email').should('be.visible').type(Cypress.env('USERNAME'), { log: false })
    cy.get(LoginObject.PasswordInput).invoke('attr', 'type', 'password').should('be.visible').type(Cypress.env('PASSWORD'), { log: false })
    cy.get(LoginObject.SubmitBtn).should('be.visible').and('not.be.disabled').click()
});

Then(`I should be redirected to the dashboard page`, () => {
    // [Then] Describes the expected outcome or result of the scenario.
    cy.get(LoginObject.DashboardHeader)
        .should('be.visible')
        .should(($el) => {
            const txt = $el.text().trim()
            const allowed = ['Dashboard', 'Tableau', 'Another']
            expect(allowed.some(a => txt.includes(a)), `Texte trouvé: "${txt}"`).to.be.true
        })
    cy.screenshot()
});

When(`I enter {string} in the username fieled`, (username) => {
    // [When] Describes the action or event that triggers the scenario.
    if (username) {
        cy.get(LoginObject.IdentifierInput).type(username)
    } else {
        cy.get(LoginObject.IdentifierInput).clear()
    }
});

When(`I enter {string} in the password fieled`, (password) => {
    // [When] Describes the action or event that triggers the scenario.
    if (password) {
        cy.get(LoginObject.PasswordInput).type(password)
    } else {
        cy.get(LoginObject.PasswordInput).clear()
    }
});

When(`i click the login button`, () => {
    // [When] Describes the action or event that triggers the scenario.
    cy.get(LoginObject.SubmitBtn).should('be.visible').click()
});

Then(`I should see an error message {string}"`, (message) => {
    // [Then] Describes the expected outcome or result of the scenario.
    cy.get(LoginObject.Errormessage).should('be.visible').and('contain', message)
});

//const prenom = testauto_${Math.random().toString(36).replace(/'[^a-z]+/g, '').substring(0, 7)}



