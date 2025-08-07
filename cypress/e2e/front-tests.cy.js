

import 'cypress-mochawesome-reporter/register';

describe('Testes criativos de interface - Herokuapp', () => {
  const urlBase = 'https://the-internet.herokuapp.com';

  it('1. Marcar checkbox', () => {
    cy.visit(`${urlBase}/checkboxes`);
    cy.get('input[type="checkbox"]').first().check().should('be.checked');
  });

  it('2. Ver alerta JavaScript', () => {
    cy.visit(`${urlBase}/javascript_alerts`);
    cy.contains('Click for JS Alert').click();
    cy.on('window:alert', (msg) => {
      expect(msg).to.contains('I am a JS Alert');
    });
  });

  it('3. Validação de tabela de dados', () => {
    cy.visit(`${urlBase}/tables`);
    cy.get('table').should('contain', 'Smith').and('contain', '$51.00');
  });

  it('4. Verificação de link quebrado (404)', () => {
    cy.request({
      url: `${urlBase}/pagina-nao-existe`,
      failOnStatusCode: false
    }).then((response) => {
      expect(response.status).to.eq(404);
    });
  });

  it('5. Interação com dropdown', () => {
    cy.visit(`${urlBase}/dropdown`);
    cy.get('#dropdown').select('Option 2').should('have.value', '2');
  });

  it('6. Verifica página de status code 404', () => {
    cy.visit(`${urlBase}/status_codes`);
    cy.contains('404').click();
    cy.url().should('include', '/status_codes/404');
    cy.contains('This page returned a 404 status code').should('be.visible');
  });

  it('7. Valida visibilidade de elementos desaparecendo', () => {
    cy.visit(`${urlBase}/disappearing_elements`);
    cy.get('ul > li').should('have.length.gte', 4); // pelo menos 4 opções visíveis
  });

  it('8. Interação com campo de texto', () => {
    cy.visit(`${urlBase}/inputs`);
    cy.get('input[type="number"]').type('12345').should('have.value', '12345');
  });

  it('9. Simular pressionar teclas', () => {
    cy.visit(`${urlBase}/key_presses`);
    cy.get('body').type('{enter}');
    cy.get('#result').should('contain', 'ENTER');
  });

  it('10. Verifica renderização de elementos flutuantes', () => {
    cy.visit(`${urlBase}/floating_menu`);
    cy.get('#menu').should('be.visible');
  });
});
