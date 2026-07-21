const { Given, When, Then, DataTable } = require("cypress-cucumber-preprocessor/steps");
const addProductObject = require('../PageObject/addProductObject')

let title;
let descrip;
let ref;
let marq;


Given(`I navigate to Add product page`, () => {

    cy.get(addProductObject.listeProduit).should('be.visible').click()
    cy.get(addProductObject.btnProduct).should('be.visible').click()

    const randomString = Math.random().toString(36).replace(/[^a-z]+/g, '').substring(0, 7);
    const randomId = Math.floor(Math.random() * 10000)

     title = `autoTest_${randomString}`;
     descrip = `description_${randomString}`;
     ref = `RF_0_${randomId}`;
     marq = `marque_${randomString}`;
    const price = Math.floor(Math.random() * 1000) + 1;
    const TVA = Math.floor(Math.random() * 21);

    const Images = [
        'cypress/fixtures/images/produit1.png',
        'cypress/fixtures/images/produit2.png',
        'cypress/fixtures/images/produit3.png',
        'cypress/fixtures/images/produit4.png',
        'cypress/fixtures/images/produit5.png',
        'cypress/fixtures/images/produit6.png'
    ];

    const randomImage = Images[Math.floor(Math.random() * Images.length)];

    cy.get(addProductObject.Titre).type(title);
    cy.get(addProductObject.Description).type(descrip);
    cy.get(addProductObject.Reference).type(ref);
    cy.get(addProductObject.Marque).type(marq);



    let ProductCategoryValue
    let UnitProductValue
    let DeviseValue

    cy.get(addProductObject.selectCategorie).click()
    cy.get(addProductObject.listCatégorie).find('li').then(options => {

        const randomindex = Math.floor(Math.random() * options.length)
        ProductCategoryValue = options[randomindex].innerText
        cy.wrap(options[randomindex]).click()
        cy.wrap(ProductCategoryValue).as('ProductCat')
    })
    cy.get(addProductObject.selectUnité).click()
    cy.get(addProductObject.listUnité).find('li').then(options => {

        const randomindex = Math.floor(Math.random() * options.length)
        UnitProductValue = options[randomindex].innerText
        cy.wrap(options[randomindex]).click()
        cy.wrap(UnitProductValue).as('ProductUnit')
    })
    cy.get(addProductObject.prix).click().clear().type(`${price}`).blur();
    cy.get(addProductObject.tva).clear().type(`${TVA}`).blur();

    cy.get(addProductObject.selectDevise).click()
    cy.get(addProductObject.listDevise).find('li').then(options => {

        const randomindex = Math.floor(Math.random() * options.length)
        DeviseValue = options[randomindex].innerText
        cy.wrap(options[randomindex]).click()
        cy.wrap(DeviseValue).as('ProductDevise')
    })


    cy.get(addProductObject.image).selectFile(randomImage)
    cy.wait(1000);
    cy.get(addProductObject.btnCreate).click()







});



Then(`I should be able to add a new product with valid details`, () => {


    cy.get(addProductObject.newProductDetails).should('be.visible').should('contain', title,);
    cy.get(addProductObject.newProductDetails).should('contain', descrip,);
    cy.get(addProductObject.newProductDetails).should('contain', ref,);
    cy.get(addProductObject.newProductDetails).should('contain', marq,);



});