import {logIn} from '../PageObject/loginPage';
import {signUp} from '../PageObject/registerUser';
import {product} from '../PageObject/addCart';
import { basePage, alert } from '../PageObject/basePage';


let generalData;
let userData;
let generatedUser; 
let data;

before(() => {
  cy.fixture('GeneralData').then((d) => { generalData = d; });
  cy.fixture('data').then((purchasingdata) => { data = purchasingdata; });
  cy.fixture('UserData').then((cred) => { 
    userData = cred; 
    generatedUser = userData.user + Math.floor(Math.random() * 10000) + '@yopmail.com';
  });
});

beforeEach(() => {
  cy.viewport(1280, 1080);
});

describe('Register Tests', () => {

beforeEach ('Visit Hompage', function(){
         cy.visit(generalData.url);
    });

  it('registers with existing user', () => {
    signUp.clickOnSignUp();
    signUp.typeUser(userData.existingUser);
    signUp.typePassword(userData.password);
    signUp.clickOnSignUpButton();
    basePage.wait();
    alert.textEqualsTo('This user already exist.');
  });
    
  it('registers a new user', () => {
    signUp.clickOnSignUp();
    signUp.typeUser(generatedUser);
    signUp.typePassword(userData.password);
    signUp.clickOnSignUpButton();
    basePage.wait();
    alert.textEqualsTo('Sign up successful.');
  });


 it('login with Invalid Credientials', function () {
     logIn.loginLinkVisible();
     logIn.clickOnLogIn();
     logIn.typeUser(generatedUser);
     logIn.typePassword(userData.incorrectPassword);
     alert.textEqualsTo('Wrong Password.');
     logIn.clickOnLogInButton();
});


it('login with Empty Credientials', function () {
     logIn.clickOnLogIn();
     logIn.typeUser(generatedUser);
     logIn.typePassword(userData.emptyPassword);
     alert.textEqualsTo('Please fill out Username and Password.');
     logIn.clickOnLogInButton();
});

 it('login with valid credientials', function () {
     logIn.clickOnLogIn();
     logIn.typeUser(generatedUser);
     logIn.typePassword(userData.password);
     logIn.clickOnLogInButton();
     logIn.successMessage('Welcome ' +generatedUser);
  });
   
});



describe('Cart Tests', () => {

  beforeEach(() => {
    cy.visit(generalData.url);
    logIn.clickOnLogIn();
    logIn.typeUser(generatedUser);
    logIn.typePassword(userData.password);
    logIn.clickOnLogInButton();
    logIn.clickOnLogInButton();
    logIn.successMessage('Welcome ' +generatedUser);
  });
    
  it('add product to cart', () => {
    product.clickOnProduct();
      alert.textEqualsTo('Product added');
    // Click the product 3 times
    Cypress._.times(3, () => {
      product.addProductToCart();
      basePage.wait();
    });

    product.productTitleShouldBeVisible();
    product.goToCartPage();
    product.totalPriceShoulBeVisible();
    basePage.wait();
    product.goToPurchaseForm();
    product.comparePrice();
    product.closePurchaseForm(); 
    logIn.clickOnLogOut(); 
  });

  it('delete product', () => {
    product.goToCartPage();
    basePage.wait();
    product.deleteProductFromCart();
    product.goToPurchaseForm();
    product.totalPriceShouldBeSame1();
  });

  it('purchase product without cardnumber', () => {
    product.goToCartPage();
    basePage.wait();
    product.goToPurchaseForm();
    product.typeName(data.name);
    product.typeCard();
    product.order();
    alert.textEqualsTo('Please fill out Name and Creditcard.');
  });

   it('purchase product', () => {
    product.goToCartPage();
    basePage.wait();
    product.goToPurchaseForm();
    product.typeName(data.name);
    product.typeCard(data.cardNumber);
    product.order();
    product.orderTextShouldHavePrice();
  });



});