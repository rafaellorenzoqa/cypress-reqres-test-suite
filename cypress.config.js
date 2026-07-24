const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: true,

  e2e: {
    baseUrl: 'https://reqres.in/api',
    specPattern: 'cypress/e2e/**/*.cy.js',
  },
});
