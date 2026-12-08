import React, { useState } from 'react';
import { View, StyleSheet, Text, Alert } from 'react-native';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase/config';

import InputField from '../components/UI/InputField';
import CustomButton from '../components/UI/CustomButton';

export default function RegisterScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSignUp = async () => {
    if (!email || !password) {
      Alert.alert('ข้อผิดพลาด', 'กรุณากรอกข้อมูลให้ครบถ้วน');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('ข้อผิดพลาด', 'รหัสผ่านและการยืนยันรหัสผ่านไม่ตรงกัน');
      return;
    }

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      Alert.alert('สำเร็จ', 'สมัครสมาชิกเรียบร้อยแล้ว');
      // เมื่อสมัครสำเร็จ ระบบใน App.js จะตรวจจับและพาย้ายไปหน้า Home อัตโนมัติ
    } catch (error) {
      Alert.alert('ลงทะเบียนไม่สำเร็จ', error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>สมัครสมาชิก</Text>

      <InputField
        label="อีเมล"
        placeholder="example@email.com"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      <InputField
        label="รหัสผ่าน"
        placeholder="อย่างน้อย 6 ตัวอักษร"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <InputField
        label="ยืนยันรหัสผ่าน"
        placeholder="กรอกรหัสผ่านอีกครั้ง"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
      />

      <CustomButton title="ยืนยันการสมัคร" onPress={handleSignUp} />
      <CustomButton 
        title="ยกเลิก / กลับไปหน้าเข้าสู่ระบบ" 
        onPress={() => navigation.goBack()} 
        color="#6c757d" 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: '#f8f9fa' },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginBottom: 24, color: '#212529' }
});