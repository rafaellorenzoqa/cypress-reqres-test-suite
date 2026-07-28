/// <reference types="cypress" />

describe('/users', () => {
    describe('GET', () => {
        it('Must return 200 when hitting GET /users', () => {
            cy.request({
                url: '/users?page=1&per_page=6',
                method: 'GET',
                headers: {
                    'x-api-key': Cypress.env('API_KEY')
                }
            }).then((response) => {
                expect(response.body.page).to.eq(1);
                expect(response.body.per_page).to.eq(6);
                expect(response.status).to.eq(200);
            })
        })

        it('Must return 200 when hitting GET /users/{id}', () => {
            cy.request({
                url: '/users/2',
                method: 'GET',
                headers: {
                    'x-api-key': Cypress.env('API_KEY')
                }
            }).then((response) => {
                expect(response.status).to.eq(200);
                expect(response.body.data.id).to.eq(2);
                expect(response.body.data).to.have.property('first_name');
            })
        })

        it('Must return 404 if GET /users/{id} has an invalid id', () => {
            cy.request({
                url: '/users/13',
                method: 'GET',
                headers: {
                    'x-api-key': Cypress.env('API_KEY')
                },
                failOnStatusCode: false
            }).then((response) => {
                expect(response.status).to.eq(404);
            })
        })
    })

    describe('POST', () => {
        it('Must return 201 when hitting POST /users', () => {
            cy.request({
                url: '/users',
                method: 'POST',
                headers: {
                    'x-api-key': Cypress.env('API_KEY')
                },
                body: {
                    'name': 'Rafael Lorenzo',
                    'job': 'QA',
                }
            }).then((response) => {
                expect(response.status).to.eq(201);
                expect(response.body.name).to.eq('Rafael Lorenzo');
                expect(response.body.job).to.eq('QA');
                expect(response.body).to.have.property('id');
                expect(response.body).to.have.property('createdAt');
            })
        })
    })

    describe('PUT', () => {
        it('Must return 200 when hitting PUT /users{id}', () => { //ReqRes does not persist updates. This test validates response shape only.
            cy.request({
                url: '/users/2',
                method: 'PUT',
                headers: {
                    'x-api-key': Cypress.env('API_KEY')
                },
                body: {
                    'name': 'Marcus Maia',
                    'job': 'Baker',
                }
            }).then((response) => {
                expect(response.status).to.eq(200);
                expect(response.body.name).to.eq('Marcus Maia');
                expect(response.body.job).to.eq('Baker');
                expect(response.body).to.have.property('updatedAt');
            })
        })
    })

    describe('PATCH', () => {
        it('Must return 200 when hitting PATCH /users/{id}', () => {
            cy.request({
                url: '/users/2',
                method: 'PATCH',
                headers: {
                    'x-api-key': Cypress.env('API_KEY')
                },
                body: {
                    'job': 'Rocket Scientist'
                }
            }).then((response) => {
                expect(response.status).to.eq(200);
                expect(response.body.job).to.eq('Rocket Scientist');
                expect(response.body).to.have.property('updatedAt');
            })
        })
    })

    describe('DELETE', () => {
        it('Must return 204 when hitting DELETE /users/{id}', () => {
            cy.request({
                url: '/users/2',
                method: 'DELETE',
                headers: {
                    'x-api-key': Cypress.env('API_KEY')
                }
            }).then((response) => {
                expect(response.status).to.eq(204);
            })
        })
    })
})