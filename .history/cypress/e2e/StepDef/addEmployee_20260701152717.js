const { Given, When, Then, DataTable } = require("cypress-cucumber-preprocessor/steps");
const addEmployeeObject = require('../PageObject/addEmployeeObject')



When(`I click on Employés menu`, () => {
    cy.get(addEmployeeObject.EmployeeMenu).should('be.visible').and('not.be.disabled').click()

});

Then(`I should be redirected to Gestion des employés page`, () => {
    cy.get(addEmployeeObject.pageEmployee).should('be.visible');
});

When(`I click on Nouveau button`, () => {
    cy.get(addEmployeeObject.addBtn).should('be.visible').and('not.be.disabled').click()
});

Then(`Create employee popup should be displayed`, () => {

    cy.get(addEmployeeObject.popup).should('be.visible');
});

When(`I enter valid employee informations`, () => {


const randomString = Math.random().toString(36).replace(/[^a-z]+/g, '').substring(0, 7);
const randomId = Math.floor(Math.random() * 10000)

const prenom = `testauto_${randomString}`;
const nom = `user_${randomString}`;
const email = `test_${randomString}@mail.com`;
const username = `user_${randomString}`;
const job = `QA_${randomString}`;


cy.get(addEmployeeObject.inputFirstname).clear().type(prenom);

cy.get(addEmployeeObject.inputLastname).clear().type(nom);

cy.get(addEmployeeObject.inputEmail).clear().type(email);

cy.get(addEmployeeObject.inputUsername).clear().type(username);

cy.get(addEmployeeObject.inputCountry).clear().type(`+33`);  

cy.get(addEmployeeObject.inputPhone).clear().type(`0612${randomId}`);  

cy.get(addEmployeeObject.inputJob).clear().type(job);


    cy.get(addEmployeeObject.contratType).click()

    cy.contains('CDI').click()

    cy.get(addEmployeeObject.selectCategory).should('be.visible').click()
    cy.contains('.p-select-option', 'Commercial').click();

     //cy.get('.p-select-list .p-select-option').eq(3).click();

    
   



});

When(`I click on Create button`, () => {
    

   cy.get(addEmployeeObject.btnSubmit).should('be.visible').click();


});

Then(`I should see the new employee in the employees list`, () => {
    cy.get(addEmployeeObject.addVerification).should('be.visible');
});