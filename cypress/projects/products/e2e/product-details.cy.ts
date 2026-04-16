describe('Product Details Flow', () => {
    beforeEach(() => {  
        cy.visit('/products');
        cy.get('.product-list').should('be.visible');
        cy.get('.product-item').should('have.length.greaterThan', 0);
        cy.get('.product-item').first().click();
        cy.url().should('include', '/products/');
        cy.get('.product-details').should('be.visible');
    });

    it('should display correct product details', () => {
        cy.get('.product-item').first().click();
        cy.get('.product-title').should('not.be.empty');
        cy.get('.product-description').should('not.be.empty');
        cy.get('.product-price').should('match', /^\$\d+(\.\d{2})?$/);
    });
});