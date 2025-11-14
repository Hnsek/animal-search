// SearchResult.test.tsx
import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryHistory, createRouter, RouterProvider, createRoute, createRootRoute } from '@tanstack/react-router';


test('quando digito no input e clico no botão, a ResultPage exibe o texto', async () => {
  const searchText = 'Texto de busca para teste';

  // Cria rotas para teste
  const rootRoute = createRootRoute();
  const searchRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/search',
    component: SearchPage,
  });
  const resultRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/result',
    component: ResultPage,
  });

  const routeTree = rootRoute.addChildren([searchRoute, resultRoute]);

  // Cria router com histórico de memória para testes
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({
      initialEntries: ['/search'], // começa em /search
    }),
  });

  // Renderiza o provedor de router com seu app de teste
  render(
    <RouterProvider router={router}>
      {/* se tiver providers extras (contexto, query client), coloque aqui */}
    </RouterProvider>
  );

  // Localiza o input e digita
  const input = screen.getByRole('textbox');
  await userEvent.type(input, searchText);

  // Localiza o botão e clica
  const button = screen.getByRole('button');
  await userEvent.click(button);

  // Agora espera que o texto apareça na ResultPage
  const result = await screen.findByText(searchText);
  expect(result).toBeInTheDocument();
});
