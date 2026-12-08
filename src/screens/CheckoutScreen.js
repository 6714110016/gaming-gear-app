import React, { useState } from 'react';
import { View, Text, StyleSheet, Button, Alert } from 'react-native';
import InputField from '../components/UI/InputField';

export default function CheckoutScreen({ route, navigation }) {
  const { product } = route.params || {};
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');

  const handleConfirmPayment = () => {
    if (!address || !phone) {
      Alert.alert('กรุณากรอกข้อมูล', 'กรุณากรอกที่อยู่และเบอร์โทรศัพท์');
      return;
    }
    Alert.alert('ชำระเงินสำเร็จ!', 'ขอบคุณที่สั่งซื้อสินค้า', [
      { text: 'ตกลง', onPress: () => navigation.navigate('Drawer') }
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>รายละเอียดการชำระเงิน</Text>
      {product && (
        <View style={styles.summary}>
          <Text style={styles.itemText}>สินค้า: {product.name}</Text>
          <Text style={styles.itemText}>ยอดชำระ: ฿{product.price}</Text>
        </View>
      )}

      <InputField label="ที่อยู่จัดส่ง" value={address} onChangeText={setAddress} placeholder="กรอกที่อยู่จัดส่ง" />
      <InputField label="เบอร์โทรศัพท์" value={phone} onChangeText={setPhone} keyboardType="phone-pad" placeholder="08X-XXX-XXXX" />

      <Button title="ยืนยันการชำระเงิน" onPress={handleConfirmPayment} color="#27ae60" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f8f9fa' },
  header: { fontSize: 20, fontWeight: 'bold', marginBottom: 16 },
  summary: { padding: 12, backgroundColor: '#fff', borderRadius: 8, marginBottom: 16, borderWidth: 1, borderColor: '#ddd' },
  itemText: { fontSize: 16, marginBottom: 4 },
});