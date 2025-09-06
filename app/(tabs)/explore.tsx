import React, { useState } from 'react';
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

interface Ejercicio {
  id: number;
  nombre: string;
  categoria: string;
  descripcion: string;
  series: string;
  repeticiones: string;
  musculo: string;
}

export default function ExploreScreen() {
  const [ejercicios] = useState<Ejercicio[]>([
    {
      id: 1,
      nombre: 'Press de Banca',
      categoria: 'Pecho',
      descripcion: 'Ejercicio básico para desarrollar el pecho, hombros y tríceps.',
      series: '3-4',
      repeticiones: '8-12',
      musculo: 'Pectoral mayor',
    },
    {
      id: 2,
      nombre: 'Sentadillas',
      categoria: 'Piernas',
      descripcion: 'Ejercicio fundamental para fortalecer glúteos y cuádriceps.',
      series: '3-4',
      repeticiones: '10-15',
      musculo: 'Cuádriceps, Glúteos',
    },
    {
      id: 3,
      nombre: 'Peso Muerto',
      categoria: 'Espalda',
      descripcion: 'Ejercicio compuesto que trabaja múltiples grupos musculares.',
      series: '3-4',
      repeticiones: '6-10',
      musculo: 'Espalda baja, Glúteos',
    },
    {
      id: 4,
      nombre: 'Press Militar',
      categoria: 'Hombros',
      descripcion: 'Ejercicio para desarrollar los hombros y core.',
      series: '3-4',
      repeticiones: '8-12',
      musculo: 'Deltoides',
    },
    {
      id: 5,
      nombre: 'Dominadas',
      categoria: 'Espalda',
      descripcion: 'Ejercicio de tracción para fortalecer la espalda.',
      series: '3-4',
      repeticiones: '5-10',
      musculo: 'Dorsal ancho',
    },
    {
      id: 6,
      nombre: 'Flexiones',
      categoria: 'Pecho',
      descripcion: 'Ejercicio básico con peso corporal.',
      series: '3-4',
      repeticiones: '10-20',
      musculo: 'Pectoral, Tríceps',
    },
  ]);

  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('Todos');
  const [ejercicioSeleccionado, setEjercicioSeleccionado] = useState<Ejercicio | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  const categorias = ['Todos', 'Pecho', 'Piernas', 'Espalda', 'Hombros'];

  const ejerciciosFiltrados = categoriaSeleccionada === 'Todos' 
    ? ejercicios 
    : ejercicios.filter(ejercicio => ejercicio.categoria === categoriaSeleccionada);

  const abrirDetalle = (ejercicio: Ejercicio) => {
    setEjercicioSeleccionado(ejercicio);
    setModalVisible(true);
  };

  return (
    <View style={styles.container}>
      {/* Filtros por categoría */}
      <ScrollView horizontal style={styles.filtrosContainer} showsHorizontalScrollIndicator={false}>
        {categorias.map((categoria) => (
          <TouchableOpacity
            key={categoria}
            style={[
              styles.filtroButton,
              categoriaSeleccionada === categoria && styles.filtroActivo
            ]}
            onPress={() => setCategoriaSeleccionada(categoria)}
          >
            <Text style={[
              styles.filtroTexto,
              categoriaSeleccionada === categoria && styles.filtroTextoActivo
            ]}>
              {categoria}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Lista de ejercicios */}
      <ScrollView style={styles.scrollView}>
        <Text style={styles.sectionTitle}>
          {categoriaSeleccionada === 'Todos' ? 'Todos los ejercicios' : `Ejercicios de ${categoriaSeleccionada}`}
        </Text>
        
        {ejerciciosFiltrados.map((ejercicio) => (
          <TouchableOpacity
            key={ejercicio.id}
            style={styles.ejercicioCard}
            onPress={() => abrirDetalle(ejercicio)}
          >
            <View style={styles.ejercicioHeader}>
              <View style={styles.ejercicioInfo}>
                <Text style={styles.ejercicioNombre}>{ejercicio.nombre}</Text>
                <Text style={styles.ejercicioCategoria}>{ejercicio.categoria}</Text>
              </View>
              <View style={styles.ejercicioStats}>
                <Text style={styles.statText}>{ejercicio.series} series</Text>
                <Text style={styles.statText}>{ejercicio.repeticiones} reps</Text>
              </View>
            </View>
            <Text style={styles.ejercicioDescripcion} numberOfLines={2}>
              {ejercicio.descripcion}
            </Text>
            <Text style={styles.musculoText}>Músculo: {ejercicio.musculo}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Modal de detalle */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            {ejercicioSeleccionado && (
              <>
                <TouchableOpacity
                  style={styles.closeButton}
                  onPress={() => setModalVisible(false)}
                >
                  <Text style={styles.closeButtonText}>✕</Text>
                </TouchableOpacity>

                <Text style={styles.modalTitle}>{ejercicioSeleccionado.nombre}</Text>
                
                <View style={styles.categoriaTag}>
                  <Text style={styles.categoriaTagText}>{ejercicioSeleccionado.categoria}</Text>
                </View>

                <View style={styles.detailSection}>
                  <Text style={styles.detailTitle}>Descripción:</Text>
                  <Text style={styles.detailText}>{ejercicioSeleccionado.descripcion}</Text>
                </View>

                <View style={styles.detailSection}>
                  <Text style={styles.detailTitle}>Músculo trabajado:</Text>
                  <Text style={styles.detailText}>{ejercicioSeleccionado.musculo}</Text>
                </View>

                <View style={styles.statsContainer}>
                  <View style={styles.statBox}>
                    <Text style={styles.statNumber}>{ejercicioSeleccionado.series}</Text>
                    <Text style={styles.statLabel}>Series</Text>
                  </View>
                  <View style={styles.statBox}>
                    <Text style={styles.statNumber}>{ejercicioSeleccionado.repeticiones}</Text>
                    <Text style={styles.statLabel}>Repeticiones</Text>
                  </View>
                </View>

                <TouchableOpacity style={styles.addButton}>
                  <Text style={styles.addButtonText}>Agregar a mi rutina</Text>
                </TouchableOpacity>
              </>
            )}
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
  filtrosContainer: {
    backgroundColor: '#fff',
    paddingVertical: 15,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  filtroButton: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginHorizontal: 5,
  },
  filtroActivo: {
    backgroundColor: '#4A90E2',
  },
  filtroTexto: {
    fontSize: 14,
    color: '#666',
    fontWeight: '500',
  },
  filtroTextoActivo: {
    color: '#fff',
  },
  scrollView: {
    flex: 1,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  ejercicioCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  ejercicioHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  ejercicioInfo: {
    flex: 1,
  },
  ejercicioNombre: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 2,
  },
  ejercicioCategoria: {
    fontSize: 12,
    color: '#4A90E2',
    fontWeight: '500',
  },
  ejercicioStats: {
    alignItems: 'flex-end',
  },
  statText: {
    fontSize: 12,
    color: '#666',
  },
  ejercicioDescripcion: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 8,
  },
  musculoText: {
    fontSize: 12,
    color: '#888',
    fontStyle: 'italic',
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
    maxHeight: '80%',
    elevation: 5,
  },
  closeButton: {
    alignSelf: 'flex-end',
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 16,
    color: '#666',
    fontWeight: 'bold',
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginVertical: 10,
  },
  categoriaTag: {
    alignSelf: 'center',
    backgroundColor: '#4A90E2',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    marginBottom: 20,
  },
  categoriaTagText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  detailSection: {
    marginBottom: 15,
  },
  detailTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  detailText: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 20,
  },
  statBox: {
    alignItems: 'center',
    backgroundColor: '#f8f8f8',
    padding: 15,
    borderRadius: 10,
    minWidth: 80,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4A90E2',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
  },
  addButton: {
    backgroundColor: '#4A90E2',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});