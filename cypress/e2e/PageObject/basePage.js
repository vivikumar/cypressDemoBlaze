
export const basePage = {
  wait() {
    cy.wait(2500);
  },
};

export const alert = {
  textEqualsTo(expectedText) {
    cy.on('window:alert', (message) => {
      expect(message).to.contain(expectedText);
    });
  },
};