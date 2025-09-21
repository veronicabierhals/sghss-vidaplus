import { defineConfig } from 'cypress'

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:3000', // ajuste se necessário
    setupNodeEvents (on, config) {
      // implement node event listeners here
    }
  }
})
