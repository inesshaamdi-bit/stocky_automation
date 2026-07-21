
const { Given, When, Then, DataTable } = require("cypress-cucumber-preprocessor/steps");
const LoginObject = require('../PageObject/LoginObject')

Given(`I am on the login page`, () => {

    cy.visit(LoginObject.url)
    cy.wait(1000)
    cy.get(LoginObject.loginCard).should('be.visible').invoke('text').then(t => {
        const text = t.trim()
        const allowed = ['Welcome Back', 'Bon retour', 'Another']
        expect(allowed.some(a => text.includes(a))).to.be.true

    })
});

When(`I enter valid credentials`, () => {

    cy.get(LoginObject.IdentifierInput).invoke('attr', 'type', 'email').should('be.visible').type(Cypress.env('USERNAME'), { log: false })
    cy.get(LoginObject.PasswordInput).invoke('attr', 'type', 'password').should('be.visible').type(Cypress.env('PASSWORD'), { log: false })

    cy.get(LoginObject.SubmitBtn).should('be.visible').and('not.be.disabled').click()

});
    

Then(`I should be redirected to the dashboard page`, () => {
    // [Then] Describes the expected outcome or result of the scenario.
    cy.get(LoginObject.DashboardHeader).should('be.visible').invoke('text').then(t => {
        const txt = t.trim()
        const allowed = ['Dashboard', 'Tableau', 'Another']
        cy.wait(2000)
        expect(allowed.some(a => txt.includes(a))).to.be.true
        cy.screenshot()
        })
    });

When(`I enter {string} in the username field`, (username) => {
   
    if(username){
        cy.get(LoginObject.IdentifierInput).type(username)
    }else{
        cy.get(LoginObject.IdentifierInput).clear()
    
    }
});

When(`I enter {string} in the password field`, (password) => {
   
       if(password){
        cy.get(LoginObject.PasswordInput).type(password)
    }else{
        cy.get(LoginObject.PasswordInput).clear()
    

    }
});

When(`I click the login button`, () => {
    // [When] Describes the action or event that triggers the scenario.
    cy.get(LoginObject.SubmitBtn).should('be.visible').click()
});

Then(`I should see an error {string}`, (message) => {
    // [Then] Describes the expected outcome or result of the scenario.
    cy.get(LoginObject.ErrorMessage).should('be.visible').and('contain', message)
});





   /* When(`I enter {string} and {string}`, (username, password) => {

        cy.get(LoginObject.IdentifierInput).invoke('attr', 'type', 'email').should('be.visible').type(username, { log: false })
        cy.get(LoginObject.PasswordInput).invoke('attr', 'type', 'password').should('be.visible').type(password, { log: false })
        cy.get(LoginObject.SubmitBtn).should('be.visible').and('not.be.disabled').click()
    });
    Then(`I should see an error message`, () => {
        cy.get(LoginObject.ErrorMessage).should('be.visible');
    });
*/

