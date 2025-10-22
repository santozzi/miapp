import { render, screen } from '@testing-library/react';
import TodoApp from '../TodoApp';

describe('TodoApp', () => {
  test('muestra mensaje cuando no hay tareas', () => {
    // Renderiza el componente TodoApp en un entorno de prueba virtual
    render(<TodoApp />);

    // Busca un elemento que contenga el texto "no hay tareas" (ignorando mayúsculas/minúsculas)
    // y verifica que esté presente en el documento.
    expect(screen.getByText(/no hay tareas/i)).toBeInTheDocument();
  });
});