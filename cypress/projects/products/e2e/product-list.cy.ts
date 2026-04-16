describe('Product Details Flow', () => {
    beforeEach(() => {  
        cy.log('Setting up test environment');
        cy.visit('/products');
    });

    it('should display the product list', () => {
        cy.get('.product-list').should('be.visible');
        cy.get('.card').should('have.length.greaterThan', 0);
    });

    it('should navigate to product details page on clicking a product', () => {
        cy.get('.card').first().click();
        cy.url().should('include', '/products/');
        cy.get('.product-details').should('be.visible');
    });

    // it('should display correct product details', () => {
    //     cy.get('.product-item').first().click();
    //     cy.get('.product-title').should('not.be.empty');
    //     cy.get('.product-description').should('not.be.empty');
    //     cy.get('.product-price').should('match', /^\$\d+(\.\d{2})?$/);
    // });
});