import React, { useContext } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { EstudiantesContext } from '../estudiantes/EstudiantesContext';
import FormularioEstudiante from '../estudiantes/FormularioEstudiante';

export default function PantallaInicio() {
  const contexto = useContext(EstudiantesContext);

  if (!contexto) {
    return (
      <View style={styles.container}>
        <Text style={styles.loading}>Cargando contexto...</Text>
      </View>
    );
  }

  const { estudiantes } = contexto;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista de estudiantes</Text>
      <FlatList
        data={estudiantes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <Text style={styles.item}>{item.name}</Text>}
      />
      <FormularioEstudiante />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  item: {
    fontSize: 16,
    paddingVertical: 6,
  },
  loading: {
    fontSize: 16,
  },
});
