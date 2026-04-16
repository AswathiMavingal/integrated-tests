// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************


//**
//  both below codes work, but import cypress cause error like process is not defined in ci-info file. so added process env before importing cypress and also added exception handling for import.meta issue.
//


// Import commands.js using ES2015 syntax:
import './commands'
// import 'cypress';

// @ts-ignore
window.process = {
  env: {
    NODE_ENV: 'test',
  },
};

// Add this to e2e.ts if you can't change the MFE build
if (!window.import) {
  // @ts-ignore
  window.import = {};
}

Cypress.on('uncaught:exception', (err, runnable) => {
  if (err.message.includes("Cannot use 'import.meta' outside a module")) {
    return false; // Prevents Cypress from failing the test
  }
});


//below linens sorted the import.meta issue . if i use above exception handling importing cypress, it gave errors like process is not defined in ci-info file.
/// <reference types="cypress" />

// import './commands';

// // Fix for "process is not defined" (ci-info error)
// (window as any).process = {
//   env: { NODE_ENV: 'test' },
// };

// // Fix for "import.meta" errors coming from your Microfrontend
// // This is a safety net, but usually requires a bundler change
// Cypress.on('uncaught:exception', (err) => {
//   if (err.message.includes("Cannot use 'import.meta'")) {
//     return false;
//   }
//   return true;
// });