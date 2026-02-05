const login = {
    logInLink: () => cy.contains('a.nav-link', 'Log in'),
    userInput: () => cy.get('#loginusername'),
    passwordInput: () => cy.get('#loginpassword'),
    loginButton:()=> cy.contains('button', 'Log in'),
    welcomeMessage: () => cy.get('#nameofuser'),
    logOutLink: () => cy.get('#logout2'),
}

export const logIn = {
    clickOnLogIn () {login.logInLink().click();},
    loginLinkVisible(){login.logInLink().should('be.visible')},
    clickOnLogInButton () {login.loginButton().click();},
    typeUser (user) {login.userInput().invoke('val', user)},
    typePassword (password) {login.passwordInput().invoke('val', password);},
    successMessage(text) {
    login.welcomeMessage()
      .should('be.visible')
      .and('have.text', text);
  },

  clickOnLogOut() {
    login.logOutLink().should('be.visible').click({ force: true });}
};