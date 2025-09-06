import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Modal,
  TextInput,
  Alert,
} from 'react-native';

interface Rutina {
  id: number;
  nombre: string;
  ejercicios: string[];
  completada: boolean;
  fecha: string;
}

export default function HomeScreen() {
  const [rutinas, setRutinas] = useState<Rutina[]>([
    {
      id: 1,
      nombre: 'Rutina de Pecho',
      ejercicios: ['Press de banca', 'Press inclinado', 'Aperturas'],
      completada: false,
      fecha: new Date().toLocaleDateString(),
    },
    {
      id: 2,
      nombre: 'Rutina de Piernas',
      ejercicios: ['Sentadillas', 'Peso muerto', 'Extensiones'],
      completada: true,
      fecha: new Date().toLocaleDateString(),
    },
  ]);

  const [modalVisible, setModalVisible] = useState(false);
  const [nombreRutina, setNombreRutina] = useState('');
  const [ejercicios, setEjercicios] = useState('');

  const agregarRutina = () => {
    if (nombreRutina.trim() && ejercicios.trim()) {
      const nuevaRutina: Rutina = {
        id: Date.now(),
        nombre: nombreRutina,
        ejercicios: ejercicios.split(',').map(e => e.trim()),
        completada: false,
        fecha: new Date().toLocaleDateString(),
      };
      
      setRutinas([...rutinas, nuevaRutina]);
      setNombreRutina('');
      setEjercicios('');
      setModalVisible(false);
      Alert.alert('¡Éxito!', 'Rutina agregada correctamente');
    } else {
      Alert.alert('Error', 'Por favor completa todos los campos');
    }
  };

  const marcarCompletada = (id: number) => {
    setRutinas(rutinas.map(rutina => 
      rutina.id === id ? { ...rutina, completada: !rutina.completada } : rutina
    ));
  };

  const eliminarRutina = (id: number) => {
    Alert.alert(
      'Confirmar eliminación',
      '¿Estás seguro de que quieres eliminar esta rutina?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Eliminar', style: 'destructive', onPress: () => {
          setRutinas(rutinas.filter(rutina => rutina.id !== id));
        }},
      ]
    );
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.title}>Mis Rutinas de Ejercicio</Text>
          <Text style={styles.subtitle}>
            Tienes {rutinas.filter(r => !r.completada).length} rutinas pendientes
          </Text>
        </View>

        {rutinas.map((rutina) => (
          <TouchableOpacity
            key={rutina.id}
            style={[
              styles.rutinaCard,
              rutina.completada && styles.rutinaCompletada
            ]}
            onLongPress={() => eliminarRutina(rutina.id)}
          >
            <View style={styles.rutinaHeader}>
              <Text style={[
                styles.rutinaNombre,
                rutina.completada && styles.textoCompletado
              ]}>
                {rutina.nombre}
              </Text>
              <TouchableOpacity
                style={[
                  styles.botonCompletar,
                  rutina.completada && styles.botonCompletado
                ]}
                onPress={() => marcarCompletada(rutina.id)}
              >
                <Text style={styles.botonTexto}>
                  {rutina.completada ? '✓' : '○'}
                </Text>
              </TouchableOpacity>
            </View>
            
            <Text style={styles.fecha}>Fecha: {rutina.fecha}</Text>
            
            <View style={styles.ejerciciosContainer}>
              <Text style={styles.ejerciciosTitle}>Ejercicios:</Text>
              {rutina.ejercicios.map((ejercicio, index) => (
                <Text key={index} style={styles.ejercicio}>
                  • {ejercicio}
                </Text>
              ))}
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <TouchableOpacity
        style={styles.botonAgregar}
        onPress={() => setModalVisible(true)}
      >
        <Text style={styles.botonAgregarTexto}>+ Nueva Rutina</Text>
      </TouchableOpacity>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Nueva Rutina</Text>
            
            <TextInput
              style={styles.input}
              placeholder="Nombre de la rutina"
              value={nombreRutina}
              onChangeText={setNombreRutina}
            />
            
            <TextInput
              style={[styles.input, styles.inputMultiline]}
              placeholder="Ejercicios (separados por comas)"
              value={ejercicios}
              onChangeText={setEjercicios}
              multiline
              numberOfLines={4}
            />
            
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={styles.cancelButtonText}>Cancelar</Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[styles.modalButton, styles.saveButton]}
                onPress={agregarRutina}
              >
                <Text style={styles.saveButtonText}>Guardar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  header: {
    marginVertical: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  rutinaCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  rutinaCompletada: {
    backgroundColor: '#e8f5e8',
    borderLeftWidth: 4,
    borderLeftColor: '#4CAF50',
  },
  rutinaHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  rutinaNombre: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  textoCompletado: {
    textDecorationLine: 'line-through',
    color: '#888',
  },
  botonCompletar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  botonCompletado: {
    backgroundColor: '#4CAF50',
  },
  botonTexto: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  fecha: {
    fontSize: 12,
    color: '#888',
    marginBottom: 10,
  },
  ejerciciosContainer: {
    marginTop: 5,
  },
  ejerciciosTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#555',
    marginBottom: 5,
  },
  ejercicio: {
    fontSize: 14,
    color: '#666',
    marginLeft: 10,
    marginBottom: 2,
  },
  botonAgregar: {
    backgroundColor: '#4A90E2',
    margin: 20,
    padding: 15,
    borderRadius: 25,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  botonAgregarTexto: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    margin: 20,
    width: '90%',
    elevation: 5,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
  },
  inputMultiline: {
    height: 100,
    textAlignVertical: 'top',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  modalButton: {
    flex: 1,
    padding: 12,
    borderRadius: 10,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#f0f0f0',
  },
  saveButton: {
    backgroundColor: '#4A90E2',
  },
  cancelButtonText: {
    color: '#666',
    fontWeight: 'bold',
  },
  saveButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});