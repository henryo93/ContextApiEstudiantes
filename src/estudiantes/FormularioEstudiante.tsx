import React, { useContext, useState } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';
import { EstudiantesContext } from './EstudiantesContext';

export default function FormularioEstudiante() {
  const contexto = useContext(EstudiantesContext);
  const [nombre, setNombre] = useState<string>('');

  if (!contexto) return null;

  const { agregarEstudiante } = contexto;

  const manejarAgregar = () => {
    if (nombre.trim() === '') return;
    agregarEstudiante(nombre);
    setNombre('');
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Nombre del estudiante"
        value={nombre}
        onChangeText={setNombre}
      />
      <Button title="Agregar estudiante" onPress={manejarAgregar} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginBottom: 10,
    borderRadius: 5,
  },
});
