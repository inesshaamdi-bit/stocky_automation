import { Given, When, Then, DataTable } from "cypress-cucumber-preprocessor/steps";
import  LoginObject from '../PageObject/LoginObject'

Given(`I am on the login page`, () => {
    
    cy.visit(LoginObject.url)
    cy.wait(1000)
    cy.get(LoginObject.loginCard).should('be.visible').invoke('text').then(t =>{
        const text = t.trim()
        const allowed = ['Welcome Back', 'Bon retour', 'Another']
        expect (allowed.some(a => text.includes(a))).to.be.true

    })
});

When(`I enter valid credentials`, () => {
    
    cy.get(LoginObject.IdentifierInput).invoke('attr' , 'type' , 'email').should('be.visible').type(Cypress.env('USERNAME'),{ log:false})
    cy.get(LoginObject.PasswordInput).invoke('attr' , 'type' , 'password').should('be.visible').type(Cypress.env('PASSWORD'),{log:false})
        
    cy.get(LoginObject.SubmitBtn).should('be.visible').and('not.be.disabled').click()

    })
;

Then(`I should be redirected to the dashboard page`, () => {
    // [Then] Describes the expected outcome or result of the scenario.
    cy.get(LoginObject.DashboardHeader).should('be.visible').invoke('text').then(t =>{
        const txt = t.trim()
        const allowed = ['Dashboard', 'Tableau', 'Another']
        cy.wait(2000)
        expect(allowed.some(a => txt.includes(a))).to.be.true
cy.screenshot()
    })
});