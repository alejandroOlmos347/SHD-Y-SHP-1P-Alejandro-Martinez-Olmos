import { useState } from 'react';
import { Image, Modal, Pressable, ScrollView, StyleSheet, Text, View, useColorScheme } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '../../constants/Colors';

interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  imagen: any;
}

export default function Carrito() {
  const colorScheme = useColorScheme();
  const colors = colorScheme === 'dark' ? Colors.dark : Colors.light;

  const [productos, setProductos] = useState<Producto[]>([
    {
      id: 1,
      nombre: 'Anillo Oro',
      descripcion: 'Descripción del producto 1',
      precio: 29.99,
      imagen: require('../../assets/images/producto1.jpeg')
    },
    {
      id: 2,
      nombre: 'Cadena dorada',
      descripcion: 'Descripción del producto 2',
      precio: 49.99,
      imagen: require('../../assets/images/producto2.jpeg')
    },
    {
      id: 3,
      nombre: 'Pulseras acero',
      descripcion: 'Descripción del producto 3',
      precio: 19.99,
      imagen: require('../../assets/images/producto3.jpeg')
    }
  ]);

  const [modalVisible, setModalVisible] = useState(false);
  const [productoSeleccionado, setProductoSeleccionado] = useState<Producto | null>(null);

  const mostrarDetalles = (producto: Producto) => {
    setProductoSeleccionado(producto);
    setModalVisible(true);
  };

  const calcularTotal = () => {
    return productos.reduce((total, producto) => total + producto.precio, 0).toFixed(2);
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>

        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => setModalVisible(false)}
        >
          <View style={styles.centeredView}>
            <View style={styles.modalView}>
              {productoSeleccionado && (
                <>
                  <Text style={styles.modalText}>Detalles del producto</Text>

                  <ScrollView style={{ maxHeight: 300, marginBottom: 15 }}>
                    <Image source={productoSeleccionado.imagen} style={styles.productImage} />
                    <Text style={styles.modalText}>{productoSeleccionado.nombre}</Text>
                    <Text style={styles.productDescription}>{productoSeleccionado.descripcion}</Text>
                    <Text style={styles.productPrice}>${productoSeleccionado.precio.toFixed(2)}</Text>
                    <View style={{ height: 20 }}>
                      <Text> Información adicional </Text>
                      <Text> Envíos a  el país </Text>
                      <Text> Formas de pago: Efectivo, Tarjetas, Transferencias </Text>
                      <Text> Contacto: +54 9 11 1234-5678 </Text>
                    </View>
                  </ScrollView>
                  <Pressable
                    style={[styles.button, styles.buttonClose]}
                    onPress={() => setModalVisible(false)}>
                    <Text style={styles.textStyle}>Cerrar</Text>
                  </Pressable>
                </>
              )}

            </View>

          </View>
        </Modal>

        <ScrollView>
          <View style={styles.ViewTop}>
            <Text style={{ color: colors.text, fontSize: 52, textAlign: 'center' }}>Lista de productos</Text>
            {productos.length > 0 && (
              <Text style={{ color: colors.text, fontSize: 18, marginTop: 10 }}>
                Total: ${calcularTotal()}
              </Text>
            )}
          </View>

          {productos.length === 0 ? (
            <View style={styles.emptyCart}>
              <Text style={{ color: colors.text, fontSize: 18, textAlign: 'center' }}>No hay productos para mostrar</Text>
            </View>
          ) : (
            productos.map((producto) => (
              <View key={producto.id} style={[styles.viewCard, { backgroundColor: colors.background }]}>
                <Image source={producto.imagen} style={styles.productImage} />
                <View style={styles.productDetails}>
                  <Text style={[styles.productName, { color: colors.text }]}>{producto.nombre}</Text>
                  <Text style={[styles.productDescription, { color: colors.text }]}>{producto.descripcion}</Text>
                  <Text style={[styles.productPrice, { color: colors.text }]}>${producto.precio.toFixed(2)}</Text>
                  <View style={styles.buttonContainer}>
                    <Pressable
                      style={({ pressed }) => [
                        styles.buttonDelete,
                        { backgroundColor: pressed ? '#2faad3ff' : '#0f14b7ff' }
                      ]}
                      onPress={() => mostrarDetalles(producto)}>
                      <Text style={styles.buttonText}>Ver detalles</Text>
                    </Pressable>
                  </View>
                </View>
              </View>
            ))
          )}
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  ViewTop: {
    marginTop: 100,
    marginLeft: 25,
    marginRight: 25
  },
  emptyCart: {
    marginTop: 50,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20
  },
  viewCard: {
    marginTop: 20,
    borderRadius: 10,
    marginLeft: 20,
    marginRight: 20,
    backgroundColor: 'Red',
    height: "auto",
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5
  },
  imageContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  productImage: {
    width: 100,
    height: 100,
    borderRadius: 8,
    alignSelf: 'center'
  },
  productDetails: {
    flex: 2,
    paddingLeft: 15,
    justifyContent: 'space-between'
  },
  productName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5
  },
  productDescription: {
    fontSize: 14,
    opacity: 0.8,
    marginBottom: 8,
    lineHeight: 20
  },
  productPrice: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10
  },
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  buttonDelete: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 40,
    paddingHorizontal: 15,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 2.22,
    elevation: 3,
  },
  deleteIcon: {
    fontSize: 16,
    marginRight: 5
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600'
  },
  buttonAdd: {
    height: 40,
    padding: 10,
    borderRadius: 5,
    marginTop: 10,
    marginLeft: 10,
    marginRight: 10,
    alignItems: 'center',
    justifyContent: 'center'
  },
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  button: {
    borderRadius: 20,
    padding: 10,
    elevation: 2,
  },
  buttonOpen: {
    backgroundColor: '#F194FF',
  },
  buttonClose: {
    backgroundColor: '#2196F3',
    marginTop: 10,
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 18,
  },
});