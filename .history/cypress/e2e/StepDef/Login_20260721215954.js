const { Given, When, Then } = require(
  'cypress-cucumber-preprocessor/steps'
);

const LoginObject = require('../PageObject/LoginObject');

Given('I am on the login page', () => {
  cy.visit(LoginObject.url);

  cy.get(LoginObject.loginCard, { timeout: 15000 })
    .should('be.visible')
    .should(($element) => {
      const text = $element.text().trim();

      const allowedTexts = [
        'Welcome Back',
        'Bon retour',
        'Another'
      ];

      expect(
        allowedTexts.some((allowedText) =>
          text.includes(allowedText)
        ),
        `Texte affiché sur la page de connexion : "${text}"`
      ).to.be.true;
    });
});

When('I enter valid credentials', () => {
  cy.get(LoginObject.IdentifierInput, { timeout: 10000 })
    .should('be.visible')
    .and('not.be.disabled')
    .clear()
    .type(Cypress.env('USERNAME'), { log: false });

  cy.get(LoginObject.PasswordInput, { timeout: 10000 })
    .should('be.visible')
    .and('not.be.disabled')
    .clear()
    .type(Cypress.env('PASSWORD'), { log: false });

  cy.get(LoginObject.SubmitBtn, { timeout: 10000 })
    .should('be.visible')
    .and('be.enabled')
    .click();
});

Then('I should be redirected to the dashboard page', () => {
  cy.get(LoginObject.DashboardHeader, { timeout: 20000 })
    .should('be.visible')
    .should(($element) => {
      const text = $element.text().trim();

      const allowedTexts = [
        'Dashboard',
        'Tableau',
        'Another'
      ];

      expect(
        allowedTexts.some((allowedText) =>
          text.includes(allowedText)
        ),
        `Texte affiché dans le dashboard : "${text}"`
      ).to.be.true;
    });

  cy.screenshot('dashboard-after-login');
});

When('I enter {string} in the username field', (username) => {
  cy.get(LoginObject.IdentifierInput, { timeout: 10000 })
    .should('be.visible')
    .clear();

  if (username) {
    cy.get(LoginObject.IdentifierInput)
      .type(username);
  }
});

When('I enter {string} in the password field', (password) => {
  cy.get(LoginObject.PasswordInput, { timeout: 10000 })
    .should('be.visible')
    .clear();

  if (password) {
    cy.get(LoginObject.PasswordInput)
      .type(password, { log: false });
  }
});

When('I click the login button', () => {
  cy.get(LoginObject.SubmitBtn, { timeout: 10000 })
    .should('be.visible')
    .and('be.enabled')
    .click();
});

Then('I should see an error {string}', (message) => {
  cy.get(LoginObject.ErrorMessage, { timeout: 10000 })
    .should('be.visible')
    .and('contain.text', message);
});