const addProductObject = {

    listeProduit: 'a[href="/employee/products"]',
    btnProduct: '[data-testid="btn-new-product"] > .p-ripple',
    btnTest: 'p-button[data-testid="btn-new-product"]',
    Titre: 'input[data-testid="input-title"]',
    Description: '[data-testid="input-description"]',
    Reference: 'input[data-testid="input-ref"]',
    Marque: 'input[data-testid="input-brand"]',
    selectCategorie: '#productCategoryId',
    listCatégorie: '.p-select-list-container',
    selectUnité: '#productUnitId',
    listUnité: '.p-select-list-container',
    prix:'#amount',
    tva: '#tva',
    selectDevise: '#currency',
    listDevise: '.p-select-list-container',
    image:'[data-testid="img-dropzone"]',
    btnCreate:'[data-testid="btn-submit"] > .p-ripple',
    newProductDetails:'.layout-main-container'






}

module.exports = addProductObject;
