const { Given, When, Then, DataTable } = require("cypress-cucumber-preprocessor/steps");
const AuthentificationObject = require('../PageObject/AuthentificationObject')

Given(`I am on the login page`, () => {

    cy.visit(AuthentificationObject.url)
    cy.wait(1000)
    cy.get(AuthentificationObject.loginCard).should('be.visible').invoke('text').then(t => {
        const text = t.trim()
        const allowed = ['Welcome Back', 'Bon retour', 'Another']
        expect(allowed.some(a => text.includes(a))).to.be.true

    })
});

When(`I enter valid credentials`, () => {

    cy.get(AuthentificationObject.IdentifierInput).invoke('attr', 'type', 'email').should('be.visible').type(Cypress.env('USERNAME'), { log: false })
    cy.get(AuthentificationObject.PasswordInput).invoke('attr', 'type', 'password').should('be.visible').type(Cypress.env('PASSWORD'), { log: false })

    cy.get(AuthentificationObject.SubmitBtn).should('be.visible').and('not.be.disabled').click()

})
    ;

Then(`I should be redirected to the dashboard page`, () => {
    // [Then] Describes the expected outcome or result of the scenario.
    cy.get(AuthentificationObject.DashboardHeader).should('be.visible').invoke('text').then(t => {
        const txt = t.trim()
        const allowed = ['Dashboard', 'Tableau', 'Another']
        cy.wait(2000)
        expect(allowed.some(a => txt.includes(a))).to.be.true
        cy.screenshot()
        })
    });

   When(`I enter {string} and {string}`, (username, password) => {

   if (username) {
    cy.get(AuthentificationObject.IdentifierInput).invoke('attr', 'type', 'email').should('be.visible').type(username, { log: false });
} else {
    cy.get(AuthentificationObject.IdentifierInput).should('be.visible').click();
}

    if (password) {
    cy.get(AuthentificationObject.PasswordInput).invoke('attr', 'type', 'password').should('be.visible').type(password, { log: false });
}
 else {
  
    cy.get(AuthentificationObject.PasswordInput).should('be.visible').click();
      
}

    cy.get(AuthentificationObject.SubmitBtn).should('be.visible') .and('not.be.disabled').click();
});

    Then(`I should see login errors {string} {string} {string}`, (usernameError, passwordError, globalError) => {

    if (usernameError) {
        cy.get(AuthentificationObject.usernameError).should('be.visible').and('contain.text', usernameError);
    } else {
        cy.get(AuthentificationObject.usernameError).should('not.exist');
    }

    if (passwordError) {
        cy.get(AuthentificationObject.passwordError).should('be.visible').and('contain.text', passwordError);
    } else {
        cy.get(AuthentificationObject.passwordError).should('not.exist');
    }

    if (globalError) {
        cy.get(AuthentificationObject.globalError).should('be.visible').and('contain.text', globalError);
    } else {
        cy.get(AuthentificationObject.globalError).should('not.exist');
    }

});








