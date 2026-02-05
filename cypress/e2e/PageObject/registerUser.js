const signUpLocators = {
    signUpLink: () => cy.get('#signin2'),
    userName: () => cy.get('#sign-username'),
    userPassword: () => cy.get('#sign-password'),
   // signUpButton: () => cy.findByRole('button', {  name: /sign up/i}),
    signUpButton: () => cy.contains('button', 'Sign up'),
}

export const signUp = {
    clickOnSignUp () {signUpLocators.signUpLink().click();},
    clickOnSignUpButton () {signUpLocators.signUpButton().click();},
    typeUser (user) {signUpLocators.userName().invoke('val', user)},
    typePassword (password) {signUpLocators.userPassword().invoke('val', password);},

}
