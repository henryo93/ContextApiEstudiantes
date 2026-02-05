import { EstudiantesProvider } from './src/estudiantes/EstudiantesContext';
import PantallaInicio from './src/pantallas/PantallaInicio';

export default function App() {
  return (
    <EstudiantesProvider>
      <PantallaInicio />
    </EstudiantesProvider>
  );
}
