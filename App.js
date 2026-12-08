import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { 
  createDrawerNavigator, 
  DrawerContentScrollView, 
  DrawerItemList, 
  DrawerItem 
} from '@react-navigation/drawer';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from './src/firebase/config';

import { CartProvider } from './src/context/CartContext';
import { FavoritesContextProvider } from './src/context/FavoritesContext';

import LoginScreen from './src/screens/LoginScreen';
import RegisterScreen from './src/screens/RegisterScreen';
import HomeScreen from './src/screens/HomeScreen';
import ProductDetailScreen from './src/screens/ProductDetailScreen';
import CartScreen from './src/screens/CartScreen';
import QRScannerScreen from './src/screens/QRScannerScreen';
import WarrantyQRScreen from './src/screens/WarrantyQRScreen';
import CheckoutScreen from './src/screens/CheckoutScreen';
import ManageProductScreen from './src/screens/ManageProductScreen';

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

function CustomDrawerContent(props) {
  return (
    <DrawerContentScrollView {...props} contentContainerStyle={{ flex: 1 }}>
      <View style={styles.drawerHeader}>
        <Text style={styles.headerTitle}>Gaming Gear Store</Text>
        <View style={styles.studentInfoContainer}>
          <Text style={styles.studentName}>1. นายธนภูมิ กังเจริญ</Text>
          <Text style={styles.studentId}>6714110016</Text>
        </View>
      </View>

      <View style={{ flex: 1 }}>
        <DrawerItemList {...props} />
      </View>

      <View style={styles.logoutSection}>
        <DrawerItem
          label="ออกจากระบบ (Logout)"
          labelStyle={{ color: '#e74c3c', fontWeight: 'bold' }}
          onPress={() => signOut(auth)}
        />
      </View>
    </DrawerContentScrollView>
  );
}

function DrawerNavigator() {
  return (
    <Drawer.Navigator 
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerStyle: { backgroundColor: '#2c3e50' },
        headerTintColor: '#fff',
        drawerActiveTintColor: '#2980b9',
      }}
    >
      <Drawer.Screen name="Home" component={HomeScreen} options={{ title: 'หน้าแรก / สินค้า' }} />
      <Drawer.Screen name="Cart" component={CartScreen} options={{ title: 'ตะกร้าสินค้า' }} />
      <Drawer.Screen name="QRScanner" component={QRScannerScreen} options={{ title: 'สแกน QR Code' }} />
      <Drawer.Screen name="WarrantyQR" component={WarrantyQRScreen} options={{ title: 'ใบรับประกันสินค้า' }} />
    </Drawer.Navigator>
  );
}

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (authenticatedUser) => {
      setUser(authenticatedUser);
    });
    return () => unsubscribe();
  }, []);

  return (
    <FavoritesContextProvider>
      <CartProvider>
        <NavigationContainer>
          <Stack.Navigator>
            {!user ? (
              <>
                <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
                <Stack.Screen name="Register" component={RegisterScreen} options={{ title: 'สมัครสมาชิก' }} />
              </>
            ) : (
              <>
                <Stack.Screen name="Drawer" component={DrawerNavigator} options={{ headerShown: false }} />
                <Stack.Screen name="ProductDetail" component={ProductDetailScreen} options={{ title: 'รายละเอียดสินค้า' }} />
                <Stack.Screen name="ManageProduct" component={ManageProductScreen} options={{ title: 'จัดการสินค้า' }} />
                <Stack.Screen name="Checkout" component={CheckoutScreen} options={{ title: 'ชำระเงิน' }} />
              </>
            )}
          </Stack.Navigator>
        </NavigationContainer>
      </CartProvider>
    </FavoritesContextProvider>
  );
}

const styles = StyleSheet.create({
  drawerHeader: { backgroundColor: '#2c3e50', padding: 16, marginBottom: 8 },
  headerTitle: { color: '#f39c12', fontSize: 18, fontWeight: 'bold', marginBottom: 12 },
  studentInfoContainer: { marginBottom: 6 },
  studentName: { color: '#ecf0f1', fontSize: 14, fontWeight: '600' },
  studentId: { color: '#bdc3c7', fontSize: 12 },
  logoutSection: { borderTopWidth: 1, borderTopColor: '#ccc', paddingBottom: 10 },
});