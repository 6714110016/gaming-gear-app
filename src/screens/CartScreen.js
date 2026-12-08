import React, { useContext } from 'react';
import { View, Text, FlatList, Button, StyleSheet, Alert } from 'react-native';
import { CartContext } from '../context/CartContext';
import { storeOrder } from '../util/http';

export default function CartScreen({ navigation }) {
  const { cartItems, clearCart } = useContext(CartContext);

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = async () => {
    if (cartItems.length === 0) {
      Alert.alert('ตะกร้าว่างเปล่า', 'กรุณาเลือกสินค้าก่อนสั่งซื้อ');
      return;
    }
    
    try {
      const orderData = {
        items: cartItems,
        totalPrice: totalPrice,
        date: new Date().toISOString()
      };
      
      const orderId = await storeOrder(orderData);
      clearCart();
      navigation.navigate('WarrantyQR', { orderId, date: new Date().toLocaleDateString() });
    } catch (error) {
      Alert.alert('เกิดข้อผิดพลาด', 'ไม่สามารถบันทึกคำสั่งซื้อได้');
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.cartRow}>
            <Text style={styles.itemName}>{item.name}</Text>
            <Text style={styles.itemQty}>x{item.quantity}</Text>
            <Text style={styles.itemPrice}>฿{item.price * item.quantity}</Text>
          </View>
        )}
      />
      <View style={styles.footer}>
        <Text style={styles.totalText}>ราคารวมทั้งสิ้น: ฿{totalPrice}</Text>
        <Button title="ยืนยันการสั่งซื้อ & สร้าง QR ใบรับประกัน" onPress={handleCheckout} color="#28a745" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15, backgroundColor: '#fff' },
  cartRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#eee' },
  itemName: { flex: 2, fontSize: 16 },
  itemQty: { flex: 1, textAlign: 'center', color: '#666' },
  itemPrice: { flex: 1, textAlign: 'right', fontWeight: 'bold' },
  footer: { borderTopWidth: 1, borderTopColor: '#ccc', paddingTop: 15, marginTop: 10 },
  totalText: { fontSize: 18, fontWeight: 'bold', textAlign: 'right', marginBottom: 15, color: '#e44d26' }
});