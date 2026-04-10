describe("basic app tests", () => {
  
  beforeEach(() => {
    // intercept API (important for stability)
    cy.intercept("GET", "**/products*").as("getProducts");
    cy.visit("/");
    cy.wait("@getProducts");
  });

  it("loads the home page and shows products", () => {
    cy.contains(/products/i).should("be.visible");

    cy.get(".product-card", { timeout: 10000 })
      .should("exist")
      .its("length")
      .should("be.greaterThan", 0);
  });

  it("can navigate to a product detail page", () => {
    cy.get(".product-card", { timeout: 10000 })
      .should("exist")
      .first()
      .click();

    cy.url().should("include", "/product");

    cy.get(".add-cart-btn", { timeout: 5000 })
      .should("exist")
      .and("be.visible");
  });

  it("adds a product to cart and shows badge", () => {
    cy.get(".product-card", { timeout: 10000 })
      .should("exist")
      .first()
      .click();

    cy.get(".add-cart-btn")
      .should("exist")
      .click();

    cy.get(".cart-badge", { timeout: 5000 })
      .should("be.visible")
      .and("contain", "1");
  });

  it("can filter products by category", () => {
    cy.get(".filter-group select")
      .first()
      .should("exist")
      .select("electronics");

    cy.url().should("include", "electronics");

    cy.get(".product-card", { timeout: 10000 })
      .should("exist")
      .its("length")
      .should("be.greaterThan", 0);
  });

});