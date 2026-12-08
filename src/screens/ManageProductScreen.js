import React, { useState, useLayoutEffect } from 'react';
import { StyleSheet, Alert, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import InputField from '../components/UI/InputField';
import CustomButton from '../components/UI/CustomButton';
import { storeProduct, updateProduct, deleteProduct } from '../util/http';

export default function ManageProductScreen({ route, navigation }) {
  const editedProductId = route.params?.productId;
  const initialProduct = route.params?.product;
  const isEditing = !!editedProductId;

  const [name, setName] = useState(initialProduct ? initialProduct.name : '');
  const [price, setPrice] = useState(initialProduct ? String(initialProduct.price) : '');
  const [description, setDescription] = useState(initialProduct ? initialProduct.description || '' : '');

  // แสดงปุ่มลบ (Trash icon) มุมขวาบนถ้าเป็นโหมดแก้ไข
  useLayoutEffect(() => {
    navigation.setOptions({
      title: isEditing ? 'แก้ไขรายการสินค้า' : 'เพิ่มสินค้าใหม่',
      headerRight: () =>
        isEditing ? (
          <Ionicons name="trash-outline" size={24} color="red" onPress={deleteProductHandler} style={{ marginRight: 10 }} />
        ) : null,
    });
  }, [navigation, isEditing]);

  // ฟังก์ชันรองรับ CREATE และ UPDATE
  async function saveProductHandler() {
    if (!name || !price) {
      Alert.alert('ข้อมูลไม่ครบถ้วน', 'กรุณากรอกชื่อสินค้าและราคา');
      return;
    }

    const productData = { name, price: +price, description };

    try {
      if (isEditing) {
        await updateProduct(editedProductId, productData); // UPDATE
      } else {
        await storeProduct(productData); // CREATE
      }
      navigation.goBack();
    } catch (error) {
      Alert.alert('เกิดข้อผิดพลาด', 'ไม่สามารถบันทึกข้อมูลได้');
    }
  }

  // ฟังก์ชันรองรับ DELETE
  function deleteProductHandler() {
    Alert.alert('ยืนยันการลบ', 'คุณแน่ใจหรือไม่ว่าต้องการลบสินค้านี้?', [
      { text: 'ยกเลิก', style: 'cancel' },
      {
        text: 'ลบสินค้า',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteProduct(editedProductId); // DELETE
            navigation.goBack();
          } catch (error) {
            Alert.alert('เกิดข้อผิดพลาด', 'ไม่สามารถลบสินค้าได้');
          }
        },
      },
    ]);
  }

  return (
    <ScrollView style={styles.container}>
      <InputField label="ชื่อสินค้า" value={name} onChangeText={setName} placeholder="เช่น G Pro X Superlight" />
      <InputField label="ราคา (บาท)" value={price} onChangeText={setPrice} keyboardType="numeric" placeholder="เช่น 4990" />
      <InputField label="รายละเอียดสินค้า" value={description} onChangeText={setDescription} placeholder="รายละเอียดเพิ่มเติม" />

      <CustomButton title={isEditing ? 'อัปเดตข้อมูล' : 'เพิ่มสินค้า'} onPress={saveProductHandler} />
      <CustomButton title="ยกเลิก" onPress={() => navigation.goBack()} color="#6c757d" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f8f9fa' },
});