import React, { useState } from 'react';
import {
    Alert,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

export default function ProfileScreen() {
  const [usuario, setUsuario] = useState({
    nombre: 'Juan Pérez',
    objetivo: 'Ganar masa muscular',
    peso: '75 kg',
    altura: '1.75 m',
    experiencia: 'Intermedio',
  });

  const [modalVisible, setModalVisible] = useState(false);
  const [editandoCampo, setEditandoCampo] = useState('');
  const [valorTemporal, setValorTemporal] = useState('');

  const [estadisticas] = useState([
    { titulo: 'Rutinas completadas', valor: '24', icono: '✅' },
    { titulo: 'Días activos', valor: '18', icono: '🔥' },
    { titulo: 'Ejercicios favoritos', valor: '8', icono: '⭐' },
    { titulo: 'Tiempo total', valor: '36h', icono: '⏱️' },
  ]);

  const editarCampo = (campo: string, valorActual: string) => {
    setEditandoCampo(campo);
    setValorTemporal(valorActual);
    setModalVisible(true);
  };

  const guardarCambio = () => {
    if (valorTemporal.trim()) {
      setUsuario(prev => ({
        ...prev,
        [editandoCampo]: valorTemporal
      }));
      setModalVisible(false);
      setValorTemporal('');
      setEditandoCampo('');
      Alert.alert('¡Éxito!', 'Perfil actualizado correctamente');
    } else {
      Alert.alert('Error', 'Por favor ingresa un valor válido');
    }
  };

  const obtenerTituloModal = () => {
    const titulos: Record<string, string> = {
      nombre: 'Editar Nombre',
      objetivo: 'Editar Objetivo',
      peso: 'Editar Peso',
      altura: 'Editar Altura',
      experiencia: 'Editar Experiencia'
    };
    return titulos[editandoCampo] || 'Editar';
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Header del perfil */}
        <View style={styles.profileHeader}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatarText}>
              {usuario.nombre.split(' ').map(n => n[0]).join('').toUpperCase()}
            </Text>
          </View>
          <Text style={styles.nombreUsuario}>{usuario.nombre}</Text>
          <Text style={styles.objetivoUsuario}>{usuario.objetivo}</Text>
        </View>

        {/* Estadísticas */}
        <View style={styles.seccionTitulo}>
          <Text style={styles.tituloSeccion}>Estadísticas</Text>
        </View>
        
        <View style={styles.estadisticasContainer}>
          {estadisticas.map((stat, index) => (
            <View key={index} style={styles.estadisticaCard}>
              <Text style={styles.estadisticaIcono}>{stat.icono}</Text>
              <Text style={styles.estadisticaValor}>{stat.valor}</Text>
              <Text style={styles.estadisticaTitulo}>{stat.titulo}</Text>
            </View>
          ))}
        </View>

        {/* Información personal */}
        <View style={styles.seccionTitulo}>
          <Text style={styles.tituloSeccion}>Información Personal</Text>
        </View>

        <View style={styles.infoContainer}>
          <TouchableOpacity 
            style={styles.infoItem}
            onPress={() => editarCampo('nombre', usuario.nombre)}
          >
            <View style={styles.infoItemLeft}>
              <Text style={styles.infoLabel}>Nombre completo</Text>
              <Text style={styles.infoValue}>{usuario.nombre}</Text>
            </View>
            <Text style={styles.editIcon}>✏️</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.infoItem}
            onPress={() => editarCampo('peso', usuario.peso)}
          >
            <View style={styles.infoItemLeft}>
              <Text style={styles.infoLabel}>Peso actual</Text>
              <Text style={styles.infoValue}>{usuario.peso}</Text>
            </View>
            <Text style={styles.editIcon}>✏️</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.infoItem}
            onPress={() => editarCampo('altura', usuario.altura)}
          >
            <View style={styles.infoItemLeft}>
              <Text style={styles.infoLabel}>Altura</Text>
              <Text style={styles.infoValue}>{usuario.altura}</Text>
            </View>
            <Text style={styles.editIcon}>✏️</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.infoItem}
            onPress={() => editarCampo('experiencia', usuario.experiencia)}
          >
            <View style={styles.infoItemLeft}>
              <Text style={styles.infoLabel}>Nivel de experiencia</Text>
              <Text style={styles.infoValue}>{usuario.experiencia}</Text>
            </View>
            <Text style={styles.editIcon}>✏️</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.infoItem}
            onPress={() => editarCampo('objetivo', usuario.objetivo)}
          >
            <View style={styles.infoItemLeft}>
              <Text style={styles.infoLabel}>Objetivo fitness</Text>
              <Text style={styles.infoValue}>{usuario.objetivo}</Text>
            </View>
            <Text style={styles.editIcon}>✏️</Text>
          </TouchableOpacity>
        </View>

        {/* Configuración */}
        <View style={styles.seccionTitulo}>
          <Text style={styles.tituloSeccion}>Configuración</Text>
        </View>

        <View style={styles.configContainer}>
          <TouchableOpacity style={styles.configItem}>
            <Text style={styles.configLabel}>Notificaciones</Text>
            <Text style={styles.configIcon}>🔔</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.configItem}>
            <Text style={styles.configLabel}>Unidades de medida</Text>
            <Text style={styles.configIcon}>📏</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.configItem}>
            <Text style={styles.configLabel}>Exportar datos</Text>
            <Text style={styles.configIcon}>📊</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.configItem}>
            <Text style={styles.configLabel}>Acerca de</Text>
            <Text style={styles.configIcon}>ℹ️</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Modal de edición */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{obtenerTituloModal()}</Text>
            
            <TextInput
              style={styles.input}
              placeholder="Ingresa el nuevo valor"
              value={valorTemporal}
              onChangeText={setValorTemporal}
              autoFocus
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
                onPress={guardarCambio}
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
  },
  profileHeader: {
    backgroundColor: '#4A90E2',
    paddingVertical: 30,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  avatarText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4A90E2',
  },
  nombreUsuario: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  objetivoUsuario: {
    fontSize: 16,
    color: '#e6f2ff',
  },
  seccionTitulo: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  tituloSeccion: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  estadisticasContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 10,
    backgroundColor: '#fff',
  },
  estadisticaCard: {
    width: '48%',
    backgroundColor: '#f8f8f8',
    borderRadius: 10,
    padding: 15,
    margin: '1%',
    alignItems: 'center',
    elevation: 1,
  },
  estadisticaIcono: {
    fontSize: 24,
    marginBottom: 8,
  },
  estadisticaValor: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#4A90E2',
    marginBottom: 5,
  },
  estadisticaTitulo: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
  infoContainer: {
    backgroundColor: '#fff',
  },
  infoItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  infoItemLeft: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 3,
  },
  infoValue: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  editIcon: {
    fontSize: 16,
    color: '#4A90E2',
  },
  configContainer: {
    backgroundColor: '#fff',
    marginBottom: 20,
  },
  configItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  configLabel: {
    fontSize: 16,
    color: '#333',
  },
  configIcon: {
    fontSize: 20,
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