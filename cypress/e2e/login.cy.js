describe('/login', () => {
    it('Must return status code 200', () => {
        
        cy.request({
            url: '/login',
            method: 'POST',
            body: {
                'email': Cypress.env('EMAIL'),
                'password': Cypress.env('PASSWORD')
            },
            headers: {
                'x-api-key': Cypress.env('API_KEY')
            }
        })
            .then((response) => {
                expect(response.status).to.eq(200);
                expect(response.body.token).to.be.a('string');
            })
    })

    it('Must return 400 if password is missing', () => { //reqres API does not validate password. It only checks if there is a password.
        const body = {
            'email': Cypress.env('EMAIL')
        };

        cy.request({
            failOnStatusCode: false,
            url: '/login',
            method: 'POST',
            body: body,
            headers: {
                'x-api-key': Cypress.env('API_KEY')
            }
        })
        .then((response) => {
            expect(response.status).to.eq(400);
        })
    })

    it('Must return 400 if email is missing', () => {
        const body = {
            'password': Cypress.env('PASSWORD')
        };

        cy.request({
            failOnStatusCode: false,
            url: '/login',
            method: 'POST',
            body: body,
            headers: {
                'x-api-key': Cypress.env('API_KEY')
            }
        })
            .then((response) => {
                expect(response.status).to.eq(400);
            })
    })

    it('Must return 400 if email and password are misssing', () => {
        const body = {};
        cy.request({
            failOnStatusCode: false,
            url: '/login',
            method: 'POST',
            body: body,
            headers: {
                'x-api-key': Cypress.env('API_KEY')
            }
        })
            .then((response) => {
                expect(response.status).to.eq(400);
            })
    })
})