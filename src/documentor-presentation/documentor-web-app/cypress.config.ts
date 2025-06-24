import { defineConfig } from 'cypress';

export default defineConfig({
  component: {
    devServer: {
      framework: 'angular',
      bundler: 'webpack',

      options: {
        projectConfig: {
          root: '',
          sourceRoot: 'src',
          buildOptions: {
            tsConfig: 'tsconfig.app.json', // <======== this option
          },
        },
      },
    },
    specPattern: '**/*.cy.ts',
  },

  e2e: {
    baseUrl: 'http://localhost:4200',
    defaultCommandTimeout: 20000,
    execTimeout: 20000,
    taskTimeout: 20000,
    requestTimeout: 20000,
    pageLoadTimeout: 20000,
    responseTimeout: 20000,

    retries: {
      runMode: 3,
    },

    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
