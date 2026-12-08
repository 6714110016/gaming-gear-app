import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import QRCode from 'react-native-qrcode-svg';

export default function WarrantyQRScreen() {
  // ข้อมูลจำลองสำหรับสร้าง QR Code ใบรับประกัน
  const warrantyData = JSON.stringify({
    store: 'Gaming Gear Store',
    warrantyId: 'WAR-2026-8899',
    customer: 'นายธนภูมิ กังเจริญ',
    expireDate: '2027-10-06',
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ใบรับประกันสินค้า (Warranty)</Text>
      <Text style={styles.subtitle}>สแกนเพื่อตรวจสอบสถานะการรับประกัน</Text>

      <View style={styles.qrContainer}>
        <QRCode
          value={warrantyData}
          size={200}
          color="#2c3e50"
          backgroundColor="white"
        />
      </View>

      <View style={styles.infoBox}>
        <Text style={styles.infoText}>รหัสการรับประกัน: WAR-2026-8899</Text>
        <Text style={styles.infoText}>ระยะเวลาประกัน: 1 ปี</Text>
        <Text style={styles.infoText}>หมดอายุ: 06 ตุลาคม 2027</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f8f9fa',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#7f8c8d',
    marginBottom: 24,
  },
  qrContainer: {
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    marginBottom: 24,
  },
  infoBox: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    width: '100%',
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  infoText: {
    fontSize: 14,
    color: '#34495e',
    marginBottom: 6,
  },
});