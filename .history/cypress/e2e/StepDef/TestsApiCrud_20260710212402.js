import { Given, When, Then } from 'cypress-cucumber-preprocessor/steps'

let createdPostId;
let nameD, yearD, priceD, modelD, sizeDiskD;
let putNameD, putYearD, putPriceD, putModelD, putSizeDiskD;

Given(`I have the api endpoint {string}`, (arg0) => {
    cy.log('Given] Sets up the initial state of the system.')
    // [Given] Sets up the initial state of the system.

});

When(`I send a post request it should return status code {int}`, (arg0) => {
    cy.log('When] Sends a POST request and checks the response.')
    // [When] Describes the action or event that triggers the scenario.

    nameD = `testAPI${Math.random().toString(36).replace(/[^a-z]+/g, '').substring(0, 7)}`;
    yearD = 2020 + Math.floor(Math.random() * 7);
    priceD = parseFloat((Math.random() * 1000).toFixed(2));
    modelD = `testAPI_${Math.random().toString(36).replace(/[^a-z]+/g, '').substring(0, 7).toUpperCase()}`;
    sizeDiskD = Math.random() > 0.5 ? "1 TB" : "2 TB";

    cy.request({
        method: 'POST',
        url: "https://api.restful-api.dev/objects",
        body: {
            "name": nameD,
            "data": {
                "year": yearD,
                "price": priceD,
                "CPU model": modelD,
                "Hard disk size": sizeDiskD
            }
        },
        headers: {
            'Content-Type': 'application/json'
        }
    }).then((response) => {
        expect(response.status).to.eq(200)
        expect(response.body).to.have.property('id')
        expect(response.body).to.have.property('createdAt')
        createdPostId = response.body.id
        cy.log(`Created post with ID: ${createdPostId}`)
    });
});

When(`I send a get request it should return status code {int}`, (arg0) => {
    cy.request({
        method: 'GET',
        url: `https://api.restful-api.dev/objects/${createdPostId}`
    }).then((getResponse) => {
        expect(getResponse.status).to.eq(200);
        expect(getResponse.body.name).to.eq(nameD);
        expect(getResponse.body.data.year).to.eq(yearD);
        expect(getResponse.body.data.price).to.eq(priceD);
        expect(getResponse.body.data["CPU model"]).to.eq(modelD);
        expect(getResponse.body.data["Hard disk size"]).to.eq(sizeDiskD);
        cy.log(`[GET SUCCÈS] Toutes les assertions dynamiques concordent.`);
    });
});

When(`I send a put request it should return status code {int}`, (arg0) => {
    // 2. Génération des NOUVELLES données dynamiques pour la mise à jour (PUT)
    putNameD = `${nameD}-UPDATED-${Math.random().toString(36).replace(/[^a-z]+/g, '').substring(0, 3)}`;
    putYearD = 2027 + Math.floor(Math.random() * 5);
    putPriceD = parseFloat((1000 + Math.random() * 500).toFixed(2));
    putModelD = `Apple-M-${Math.random().toString(36).replace(/[^a-z]+/g, '').substring(0, 4).toUpperCase()}`;
    putSizeDiskD = Math.random() > 0.5 ? "4 TB" : "8 TB";

    // requete PUT
    cy.request({
        method: 'PUT',
        url: `https://api.restful-api.dev/objects/${createdPostId}`,
        headers: { 'Content-Type': 'application/json' },
        body: {
            "name": putNameD,
            "data": {
                "year": putYearD,
                "price": putPriceD,
                "CPU model": putModelD,
                "Hard disk size": putSizeDiskD
            }
        }
    }).then((putResponse) => {
        expect(putResponse.status).to.eq(200);
        expect(putResponse.body.name).to.eq(putNameD);
        expect(putResponse.body.data.year).to.eq(putYearD);
        expect(putResponse.body.data["CPU model"]).to.eq(putModelD);
        expect(putResponse.body.data["Hard disk size"]).to.eq(putSizeDiskD);
        cy.log(`[PUT SUCCÈS] Objet mis à jour entièrement.`);
    });
});

When(`I send a patch request it should return status code {int}`, (arg0) => {
    //REQUÊTE PATCH (Mise à jour partielle)
    cy.request({
        method: 'PATCH',
        url: `https://api.restful-api.dev/objects/${createdPostId}`,
        headers: { 'Content-Type': 'application/json' },
        body: { "name": `${nameD}-PATCHED` }
    }).then((patchResponse) => {
        expect(patchResponse.status).to.eq(200);
        expect(patchResponse.body.name).to.eq(`${nameD}-PATCHED`);
        cy.log(`[PATCH SUCCÈS] Nom modifié partiellement.`);
    });
});

When(`I send a delete request it should return status code {int}`, (arg0) => {
    //REQUÊTE DELETE
    cy.request({
        method: 'DELETE',
        url: `https://api.restful-api.dev/objects/${createdPostId}`
    }).then((deleteResponse) => {
        expect(deleteResponse.status).to.eq(200);
        expect(deleteResponse.body.message).to.contain(createdPostId);
        cy.log(`[DELETE SUCCÈS] Objet ${createdPostId} supprimé avec succès.`);
    });
});