import React, { useState } from 'react';
import { View, StyleSheet, Text, Alert } from 'react-native';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase/config';

import InputField from '../components/UI/InputField';
import CustomButton from '../components/UI/CustomButton';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
      Alert.alert('เข้าสู่ระบบไม่สำเร็จ', error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Gaming Gear Store</Text>

      <InputField
        label="อีเมล"
        placeholder="example@email.com"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      <InputField
        label="รหัสผ่าน"
        placeholder="••••••••"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <CustomButton title="เข้าสู่ระบบ" onPress={handleLogin} />
      
      {/* กดปุ่มนี้เพื่อย้ายไปหน้า Register */}
      <CustomButton 
        title="ยังไม่มีบัญชี? สมัครสมาชิก" 
        onPress={() => navigation.navigate('Register')} 
        color="#6c757d" 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#f8f9fa' },
  title: { fontSize: 26, fontWeight: 'bold', textAlign: 'center', marginBottom: 24, color: '#212529' }
});