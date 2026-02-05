import React, { createContext, useState, ReactNode } from 'react';

export interface Estudiante {
  id: string;
  name: string;
}

interface EstudiantesContextType {
  estudiantes: Estudiante[];
  agregarEstudiante: (nombre: string) => void;
}

export const EstudiantesContext =
  createContext<EstudiantesContextType | undefined>(undefined);

const estudiantesIniciales: Estudiante[] = [
  { id: '1', name: 'Juan' },
  { id: '2', name: 'María' },
  { id: '3', name: 'Carlos' },
  { id: '4', name: 'Ana' },
  { id: '5', name: 'Luis' },
];

interface EstudiantesProviderProps {
  children: ReactNode;
}

export const EstudiantesProvider = ({ children }: EstudiantesProviderProps) => {
  const [estudiantes, setEstudiantes] = useState<Estudiante[]>(estudiantesIniciales);
  let contadorId = 6;

  const agregarEstudiante = (nombre: string) => {
    const nuevoEstudiante = {
      id: contadorId.toString(),
      name: nombre,
    };
    contadorId = contadorId + 1;
    setEstudiantes([...estudiantes, nuevoEstudiante]);
  };

  return (
    <EstudiantesContext.Provider value={{ estudiantes, agregarEstudiante }}>
      {children}
    </EstudiantesContext.Provider>
  );
};
