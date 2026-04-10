Cypress.Commands.add("clearCart", () => {
  localStorage.removeItem("cart");
});

export {};
