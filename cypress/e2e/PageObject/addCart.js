const productLocators = {
    product: () => cy.get('.card-block a').eq(3),
    productTitle: () => cy.get('#tbodyid .name'),
    productDescription: () => cy.get('div.description'),
    addToCartButton: () => cy.contains('a', 'Add to cart'),  
    cartButton: () => cy.get('#cartur'),
    totalPrice: () => cy.get('#totalp'),
    cartPageTitle: () => cy.get('.col-lg-8 h2'),
    placeOrderButton: () => cy.get('#orderModal .btn-primary'),
    purchaseButton: () => cy.findByRole('button', { name: /Place Order/i}),
    inputName: () => cy.get('#name'),
    inputCreditCard: () => cy.get('#card'),
    okButton: () => cy.findByRole('button', {name: /ok/i}),
    totalPrice1: () => cy.get('#totalm'),
    closePurchaseFormButton:()=> cy.get('#orderModal .btn-secondary'),
    deleteButton: () => cy.contains('#tbodyid a', 'Delete'),
    orderText: () => cy.findByText(/Amount:/i),
}
export const product = {
    clickOnProduct () {productLocators.product().click();},
    addProductToCart () {productLocators.addToCartButton().click();},
    goToCartPage (){productLocators.cartButton().click();},
    productTitleShouldBeVisible(){productLocators.productTitle().should('be.visible')},
    totalPriceShoulBeVisible(){productLocators.totalPrice().should('be.visible')},
    order(){productLocators.placeOrderButton().click({ force: true });},
    goToPurchaseForm(){productLocators.purchaseButton().click();},
    typeName(text) {productLocators.inputName().invoke('val', text);},
    typeCard(text) {productLocators.inputCreditCard().invoke('val', text);},
    okButton () {productLocators.okButton().click()},
    closePurchaseForm(){productLocators.closePurchaseFormButton().click({ force: true });},
    deleteProductFromCart(){productLocators.deleteButton().first().should('be.visible').click()},  

orderTextShouldHavePrice(){
        productLocators.totalPrice().invoke('text').then((text)=>{
            console.log('Total Price:', text);
            productLocators.orderText().should('contain', text);
        })
    },
 
comparePrice() {
  productLocators.totalPrice().invoke('text').then((priceText) => {
    productLocators.totalPrice1().invoke('text').then((price1Text) => {
      console.log('Total Price:', priceText.trim());
      console.log('Total1 Price:', price1Text.trim());
      expect(price1Text.trim()).to.contain(priceText.trim());
    });
  });
},
}
   
