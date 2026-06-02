const homePageHeader = {
    url: 'https://www.flashscore.fr/',

 userMenuVisible() {
cy.get('body').should('be.visible');
 }
 };
export default homePageHeader;