import React, { useEffect, useState, useLayoutEffect } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useIsFocused } from '@react-navigation/native';
import { fetchProducts } from '../util/http';

export default function HomeScreen({ navigation }) {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const isFocused = useIsFocused(); // ใช้ตรวจเช็คว่ากลับมาที่หน้านี้หรือยัง เพื่อโหลดข้อมูลใหม่

  // เพิ่มปุ่ม + มุมขวาบนของ Header
  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <Ionicons
          name="add"
          size={28}
          color="#fff"
          style={{ marginRight: 15 }}
          onPress={() => navigation.navigate('ManageProduct')}
        />
      ),
    });
  }, [navigation]);

  // โหลดข้อมูลสินค้าจาก Firebase ใหม่ทุกครั้งที่หน้านี้เปิดอยู่ (IsFocused)
  useEffect(() => {
    async function loadProducts() {
      setIsLoading(true);
      try {
        const productList = await fetchProducts();
        setProducts(productList);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setIsLoading(false);
      }
    }
    if (isFocused) {
      loadProducts();
    }
  }, [isFocused]);

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2c3e50" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.itemCard}
            activeOpacity={0.7}
            onPress={() =>
              navigation.navigate('ManageProduct', {
                productId: item.id,
                product: item,
              })
            }
          >
            <View style={styles.cardHeader}>
              <Text style={styles.title}>{item.name || item.id}</Text>
              <Ionicons name="create-outline" size={20} color="#666" />
            </View>
            <Text style={styles.price}>
              ราคา: {item.price ? `${item.price} บาท` : 'ไม่ระบุ'}
            </Text>
            {item.description ? (
              <Text style={styles.description} numberOfLines={1}>
                {item.description}
              </Text>
            ) : null}
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f8f9fa' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  itemCard: {
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 8,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.41,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: { fontSize: 18, fontWeight: 'bold', color: '#2c3e50' },
  price: { fontSize: 15, color: '#27ae60', marginTop: 4, fontWeight: '600' },
  description: { fontSize: 13, color: '#7f8c8d', marginTop: 4 },
});