/// <reference types="cypress" />

import {
  TProject,
  TRequirement,
  TUser,
  UserRole,
} from '../../../../documentor-core/documentor-core';

// ***********************************************
// This example commands.ts shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
//-- This is a parent command --
Cypress.Commands.add('mockServer', () => {
  cy.intercept(
    {
      method: 'POST',
      url: '/auth/login',
    },
    'token'
  );

  cy.fixture('users.json').then((usersAll) => {
    cy.fixture('projects.json').then((projectsAll) => {
      cy.fixture('requirements.json').then((reqsAll) => {
        cy.fixture('docplates').then((docplatesAll) => {
          cy.fixture('templates').then((templatesAll) => {
            //Intercepts
            cy.intercept('GET', '/user/userByToken', (request) => {
              request.reply(usersAll);
            });

            cy.intercept(
              {
                method: 'GET',
                url: '/project',
              },
              (request) => {
                request.reply(projectsAll);
              }
            );

            cy.intercept('GET', '/docplate', (request) => {
              request.reply(docplatesAll);
            });

            cy.intercept('GET', '/docplate/*', (request) => {
              const urlSplit = request.url.split('/');
              const id = urlSplit[urlSplit.length - 1];

              for (let index = 0; index < docplatesAll.length; index++) {
                const element = docplatesAll[index];

                if (element.id == id) {
                  request.reply(element);
                  break;
                }
              }
            });

            cy.intercept('PUT', '/docplate/*', (request) => {
              const urlSplit = request.url.split('/');
              const id = urlSplit[urlSplit.length - 1];

              for (let index = 0; index < docplatesAll.length; index++) {
                const element = docplatesAll[index];

                if (element.id == id) {
                  element.docplateModules = request.body.docplateModules;
                  docplatesAll[index] = element;
                  request.reply(element);
                  break;
                }
              }
            });

            cy.intercept('DELETE', '/docplate/*', (request) => {
              const urlSplit = request.url.split('/');
              const id = urlSplit[urlSplit.length - 1];

              for (let index = 0; index < docplatesAll.length; index++) {
                const element = docplatesAll[index];

                if (element.id == id) {
                  docplatesAll.splice(index, 1);
                  request.reply({ success: true });
                  break;
                }
              }
            });

            cy.intercept('GET', '/docplate/*/reqs', (request) => {
              const urlSplit = request.url.split('/');
              const id = urlSplit[1];

              request.reply(reqsAll);
            });

            cy.intercept('GET', '/docplate/req/*', (request) => {
              const urlSplit = request.url.split('/');
              const idReq = urlSplit[urlSplit.length - 1];

              request.reply([docplatesAll[docplatesAll.length - 1]]);
            });

            cy.intercept('GET', '/template', (request) => {
              request.reply(templatesAll);
            });

            cy.intercept('GET', '/template/*', (request) => {
              const urlSplit = request.url.split('/');
              const id = urlSplit[urlSplit.length - 1];

              for (let index = 0; index < templatesAll.length; index++) {
                const element = templatesAll[index];

                if (element.id == id) {
                  request.reply(element);
                  break;
                }
              }
            });

            cy.intercept('POST', '/docplate/template', (request) => {
              console.log(request);

              let template = undefined;

              for (let index = 0; index < templatesAll.length; index++) {
                const element = templatesAll[index];

                if (element.id == request.body.idTemplate) {
                  template = element;
                  break;
                }
              }

              let nameDoc = 'Blanke Document';
              let docplateModules = [];

              if (template != undefined) {
                nameDoc = template.name;
                docplateModules = template.docplateModules;
              }

              docplatesAll.push({
                id: '6842fc7efb4c094ecf815416',
                idProject: request.body.idProject,
                idTemplate: request.body.idTemplate,
                name: nameDoc,
                revisions: [],
                docplateData: {
                  docplateModules: docplateModules,
                  metaData: request.body.metaData,
                },
              });

              console.log(docplatesAll);
              request.reply(docplatesAll[docplatesAll.length - 1]);
            });

            cy.intercept(
              {
                method: 'GET',
                url: '/req',
              },
              (request) => {
                request.reply(reqsAll);
              }
            );

            cy.intercept(
              {
                method: 'GET',
                url: '/req/*',
              },
              (request) => {
                const urlSplit = request.url.split('/');
                const id = urlSplit[urlSplit.length - 1];

                for (let index = 0; index < reqsAll.length; index++) {
                  const element = reqsAll[index];

                  if (element.id == id) {
                    request.reply(element);
                    break;
                  }
                }
              }
            );

            cy.intercept('POST', '/req', (request) => {
              let idHighest = -1;

              for (let index = 0; index < reqsAll.length; index++) {
                const element = reqsAll[index];
                if (element.id >= idHighest) {
                  idHighest = element.id + 1;
                }
              }

              reqsAll.push({
                id: idHighest,
                code: request.body.code,
                description: request.body.description,
                project: request.body.project,
                requirementParent: request.body.requirementParent,
                title: request.body.title,
              });

              request.reply(reqsAll[reqsAll.length - 1]);
            });

            cy.intercept(
              {
                method: 'GET',
                url: '/project/*',
              },
              (request) => {
                const urlSplit = request.url.split('/');
                const id = urlSplit[urlSplit.length - 1];

                for (let index = 0; index < projectsAll.length; index++) {
                  const element = projectsAll[index];

                  if (element.id == id) {
                    request.reply(element);
                    break;
                  }
                }
              }
            );

            cy.intercept(
              {
                method: 'GET',
                url: '/req/project/*',
              },
              (request) => {
                const urlSplit = request.url.split('/');
                const id = urlSplit[urlSplit.length - 1];

                let project = undefined;

                for (let index = 0; index < projectsAll.length; index++) {
                  const proj = projectsAll[index];

                  if (proj.id == id) {
                    project = proj;
                    break;
                  }
                }

                if (project == undefined) {
                  return;
                }

                const reqsInProject: TRequirement[] = [];

                for (let index = 0; index < reqsAll.length; index++) {
                  const req = reqsAll[index];

                  if (req.project.id == project.id) {
                    reqsInProject.push(req);
                  }
                }

                console.log('reqs in proj:');
                console.log(reqsInProject);
                request.reply(reqsInProject);
              }
            );

            cy.intercept('POST', '/textCommando/req', (request) => {
              request.reply({
                commandoPath: ['test', 'commando'],
                commandoPathString: 'test.commando',
                commandoPathStringFull: '{{test.commando}}',
              });
            });

            cy.intercept('GET', '/generator/docx', (request) => {
              request.reply({});
            });

            cy.intercept('POST', '/generator/docx', (request) => {
              request.reply({});
            });

            cy.intercept('POST', '/docplate/*/revision', (request) => {
              const urlSplit = request.url.split('/');
              const idDocplate = urlSplit[4];

              let docplate = undefined;

              for (let index = 0; index < docplatesAll.length; index++) {
                const element = docplatesAll[index];

                if (element.id == idDocplate) {
                  docplate = element;
                  break;
                }
              }

              if (docplate == undefined) {
                return;
              }

              console.log('body:');
              console.log(request.body);

              docplate.revisions.push({
                code: request.body.code,
                description: request.body.description,
                id: 'something',
                revisionType: request.body.revisionType,
                docplateData: docplate.docplateData,
                date: '2025-05-26T09:29:37.675Z',
                isIncluded: request.body.isIncluded,
                index: 2,
                isSystemRevision: false,
              });

              request.reply(reqsAll);
            });

            cy.intercept('PUT', '/docplate/*/revision/*', (request) => {
              const urlSplit = request.url.split('/');
              const idDocplate = urlSplit[4];
              const idRevision = urlSplit[6];

              let docplate = undefined;

              for (let index = 0; index < docplatesAll.length; index++) {
                const element = docplatesAll[index];

                if (element.id == idDocplate) {
                  docplate = element;
                  break;
                }
              }

              if (docplate == undefined) {
                return;
              }

              let revision = undefined;

              for (let index = 0; index < docplate.revisions.length; index++) {
                const element = docplate.revisions[index];

                if (element.id == idRevision) {
                  revision = element;
                  break;
                }
              }

              if (revision == undefined) {
                return;
              }

              revision.code = request.body.code;
              revision.description = request.body.description;
              revision.revisionType = request.body.revisionType;
              revision.isIncluded = request.body.isIncluded;

              request.reply(revision);
            });

            cy.intercept('PUT', '/req', (request) => {
              let req = undefined;

              for (let index = 0; index < reqsAll.length; index++) {
                const element = reqsAll[index];

                if (element.id == request.body.id) {
                  req = element;
                  break;
                }
              }

              if (req == undefined) {
                return;
              }

              req.code = request.body.code;
              req.description = request.body.description;
              req.requirementParent = request.body.requirementParent;
              req.title = request.body.title;

              request.reply(req);
            });
            //
          });
        });
      });
    });
  });
});

Cypress.Commands.add('login', (user: 'ali' | 'pietje') => {
  cy.fixture('users.json').then((usersAll) => {
    if (user == 'ali') {
      cy.intercept('GET', '/user/userByToken', usersAll[0]);
    }

    if (user == 'pietje') {
      cy.intercept(
        {
          method: 'GET',
          url: '/user/userByToken',
        },
        usersAll[1]
      );
    }
  });

  cy.visit('/');
  cy.get('[data-test="btnLoginAli"]').click();
  cy.get('[data-test="liProjectItem"]').should('exist');
});

//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
//
declare global {
  namespace Cypress {
    interface Chainable {
      login(user: 'ali' | 'pietje'): Chainable<void>;
      mockServer(): Chainable<void>;
    }
  }
}
