/* global cy, describe, it */

describe('ActivaFit - Pruebas E2E', () => {

  // Prueba 1: Inicio y navegación

  it('visualiza la página de inicio y navega a entrenamientos', () => {
    cy.visit('/#/');

    cy.contains(
      'h1',
      'Supera tus límites con ActivaFit'
    ).should('be.visible');

    cy.contains(
      'a',
      'Explorar entrenamientos'
    ).click();

    cy.location('hash').should(
      'eq',
      '#/entrenamientos'
    );

    cy.contains(
      'h1',
      'Entrenamientos'
    ).should('be.visible');

    cy.get('article').should('have.length', 6);
  });

  // Prueba 2: Listado REST y filtrado

  it('lista los entrenamientos y permite filtrar por categoría', () => {
    cy.visit('/#/entrenamientos');

    cy.get('article').should('have.length', 6);

    cy.get('#categoria').select('Cardio');

    cy.get('article').should('have.length', 2);

    cy.contains(
      'h3',
      'Cardio inicial'
    ).should('be.visible');

    cy.contains(
      'h3',
      'Fuerza de tren superior'
    ).should('not.exist');

    cy.get('#categoria').select('Fuerza');

    cy.get('article').should('have.length', 2);

    cy.get('#categoria').select('Flexibilidad');

    cy.get('article').should('have.length', 2);

    cy.get('#categoria').select('Todas');

    cy.get('article').should('have.length', 6);
  });

  // Prueba 3: Detalle mediante GraphQL

  it('consulta el detalle y los ejercicios de un entrenamiento', () => {
    cy.visit('/#/entrenamientos');

    cy.get(
      'a[aria-label="Ver detalle de Cardio inicial"]'
    ).click();

    cy.location('hash').should(
      'eq',
      '#/entrenamientos/1'
    );

    cy.contains(
      'h1',
      'Cardio inicial'
    ).should('be.visible');

    cy.contains('dd', '30 min')
      .should('be.visible');

    cy.contains('dd', '220 kcal')
      .should('be.visible');

    cy.get('.tarjeta-ejercicio')
      .should('have.length', 3);

    cy.contains(
      'h3',
      'Saltos de tijera'
    ).should('be.visible');

    cy.contains(
      'Repeticiones o tiempo: 20 repeticiones'
    ).should('be.visible');

    cy.contains(
      'a',
      'Volver a entrenamientos'
    ).click();

    cy.get('article').should('have.length', 6);
  });

  // Prueba 4: Registro en el plan personal

  it('registra un entrenamiento y evita duplicados', () => {
    cy.visit('/#/entrenamientos/1');

    cy.contains(
      'button',
      'Agregar a mi plan'
    ).click();

    cy.contains(
      'button',
      'Entrenamiento agregado'
    ).should('be.disabled');

    cy.contains(
      'Este entrenamiento forma parte de tu plan personal.'
    ).should('be.visible');

    cy.contains('a', 'Ver mi plan').click();

    cy.location('hash').should(
      'eq',
      '#/mi-plan'
    );

    cy.get('article').should('have.length', 1);

    cy.contains(
      'h3',
      'Cardio inicial'
    ).should('be.visible');

    cy.contains(
      '.estado-plan',
      'Pendiente'
    ).should('be.visible');

    cy.get('progress').should(
      'have.attr',
      'value',
      '0'
    );
  });

  // Prueba 5: Seguimiento, persistencia y eliminación

  it('actualiza el progreso y conserva el plan al recargar', () => {
    cy.visit('/#/entrenamientos/1');

    cy.contains(
      'button',
      'Agregar a mi plan'
    ).click();

    cy.contains(
      'a',
      'Volver a entrenamientos'
    ).click();

    cy.get(
      'a[aria-label="Ver detalle de Fuerza de tren superior"]'
    ).click();

    cy.contains(
      'button',
      'Agregar a mi plan'
    ).click();

    cy.contains('a', 'Ver mi plan').click();

    cy.get('article').should('have.length', 2);

    cy.get(
      'button[aria-label="Marcar completado: Cardio inicial"]'
    ).click();

    cy.get('progress').should(
      'have.attr',
      'value',
      '50'
    );

    cy.contains(
      '1 de 2 entrenamientos completados'
    ).should('be.visible');

    cy.reload();

    cy.get('article').should('have.length', 2);

    cy.get('progress').should(
      'have.attr',
      'value',
      '50'
    );

    cy.get(
      'button[aria-label="Marcar pendiente: Cardio inicial"]'
    ).should('be.visible').click();

    cy.get('progress').should(
      'have.attr',
      'value',
      '0'
    );

    cy.get(
      'button[aria-label="Eliminar Cardio inicial"]'
    ).click();

    cy.get('article').should('have.length', 1);

    cy.get(
      'button[aria-label="Eliminar Fuerza de tren superior"]'
    ).click();

    cy.contains(
      'h3',
      'Tu plan está vacío'
    ).should('be.visible');
  });

  // Prueba 6: Error REST y recuperación

  it('muestra un error REST y permite reintentar', () => {
    cy.visit('/#/entrenamientos', {
      onBeforeLoad(ventana) {
        ventana.sessionStorage.setItem(
          'activafit-error-rest',
          '1'
        );
      },
    });

    cy.get('[role="alert"]').should(
      'contain.text',
      'El servidor presenta problemas. Intenta nuevamente.'
    );

    cy.contains(
      'button',
      'Reintentar'
    ).should('be.visible');

    cy.window().then((ventana) => {
      ventana.sessionStorage.removeItem(
        'activafit-error-rest'
      );
    });

    cy.contains('button', 'Reintentar').click();

    cy.get('article').should('have.length', 6);

    cy.get('[role="alert"]').should('not.exist');
  });

  // Prueba 7: Error GraphQL y recuperación

  it('muestra un error GraphQL y permite reintentar', () => {
    cy.visit('/#/entrenamientos/1', {
      onBeforeLoad(ventana) {
        ventana.sessionStorage.setItem(
          'activafit-error-graphql',
          '1'
        );
      },
    });

    cy.get('[role="alert"]').should(
      'contain.text',
      'No fue posible obtener el detalle del entrenamiento.'
    );

    cy.contains(
      'button',
      'Reintentar'
    ).should('be.visible');

    cy.window().then((ventana) => {
      ventana.sessionStorage.removeItem(
        'activafit-error-graphql'
      );
    });

    cy.contains('button', 'Reintentar').click();

    cy.contains(
      'h1',
      'Cardio inicial'
    ).should('be.visible');

    cy.get('.tarjeta-ejercicio')
      .should('have.length', 3);

    cy.get('[role="alert"]').should('not.exist');
  });

  // Prueba 8: Ruta inexistente

  it('controla una ruta inexistente y permite volver al inicio', () => {
    cy.visit('/#/ruta-inexistente');

    cy.contains(
      'h1',
      'Página no encontrada'
    ).should('be.visible');

    cy.contains(
      'a',
      'Volver al inicio'
    ).click();

    cy.location('hash').should('eq', '#/');

    cy.contains(
      'h1',
      'Supera tus límites con ActivaFit'
    ).should('be.visible');
  });
});