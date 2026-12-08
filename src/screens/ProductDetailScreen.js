import React, { useContext } from 'react';
import { View, Text, Button, StyleSheet, Alert } from 'react-native';
import { CartContext } from '../context/CartContext';

export default function ProductDetailScreen({ route }) {
  const { product } = route.params;
  const { addToCart } = useContext(CartContext);

  const handleAddToCart = () => {
    addToCart(product);
    Alert.alert('สำเร็จ', `เพิ่ม ${product.name} ลงในตะกร้าเรียบร้อยแล้ว`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.brand}>{product.brand}</Text>
      <Text style={styles.name}>{product.name}</Text>
      <Text style={styles.price}>ราคา: ฿{product.price}</Text>
      <Text style={styles.stock}>สินค้าในคลัง: {product.stock} ชิ้น</Text>

      <View style={styles.specBox}>
        <Text style={styles.specTitle}>สเปกสินค้าเพิ่มเติม:</Text>
        {product.dpi && <Text style={styles.specText}>• DPI/Sensor: {product.dpi}</Text>}
        {product.switchType && <Text style={styles.specText}>• Switch Type: {product.switchType}</Text>}
        {product.connection && <Text style={styles.specText}>• Connection: {product.connection}</Text>}
        {product.warranty && <Text style={styles.specText}>• การรับประกัน: {product.warranty}</Text>}
      </View>

      <Button title="ใส่ตะกร้า" onPress={handleAddToCart} color="#28a745" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  brand: { fontSize: 14, color: '#888' },
  name: { fontSize: 22, fontWeight: 'bold', marginVertical: 5 },
  price: { fontSize: 18, color: '#e44d26', fontWeight: 'bold', marginBottom: 5 },
  stock: { fontSize: 14, color: '#666', marginBottom: 20 },
  specBox: { backgroundColor: '#f8f9fa', padding: 15, borderRadius: 8, marginBottom: 20 },
  specTitle: { fontWeight: 'bold', marginBottom: 8, fontSize: 16 },
  specText: { fontSize: 14, color: '#333', marginBottom: 4 }
});