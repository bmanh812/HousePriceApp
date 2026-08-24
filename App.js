import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

export default function App() {
  // Thay thế bằng địa chỉ IPv4 máy tính của bạn (từ bước ipconfig)
  const SERVER_IP = '192.168.1.15'; // ⚠️ ĐỔI SỐ NÀY THEO IP MÁY BẠN
  const API_URL = `http://${SERVER_IP}:8000/predict`;

  const [area, setArea] = useState('85');
  const [frontage, setFrontage] = useState('4.5');
  const [floors, setFloors] = useState('3');
  const [bedrooms, setBedrooms] = useState('3');
  const [bathrooms, setBathrooms] = useState('2');

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handlePredict = async () => {
    if (!area || isNaN(area)) {
      Alert.alert('Thông báo', 'Vui lòng nhập diện tích hợp lệ!');
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          area: parseFloat(area),
          frontage: parseFloat(frontage) || 4.0,
          access_road: 3.0,
          floors: parseFloat(floors) || 3.0,
          bedrooms: parseFloat(bedrooms) || 3.0,
          bathrooms: parseFloat(bathrooms) || 2.0,
        }),
      });

      const data = await response.json();

      if (response.ok && data.status === 'success') {
        setResult(data.message);
      } else {
        Alert.alert('Lỗi', 'Không thể tính toán dự đoán từ dữ liệu đã nhập.');
      }
    } catch (error) {
      Alert.alert(
        'Lỗi kết nối',
        `Không thể kết nối đến máy chủ (${API_URL}). Hãy kiểm tra xem điện thoại và máy tính đã cùng Wi-Fi chưa và server.py đang bật.`
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.headerTitle}>DỰ ĐOÁN GIÁ NHÀ</Text>
        <Text style={styles.subTitle}>Mô hình Học máy Việt Nam 2024</Text>

        <View style={styles.card}>
          <Text style={styles.label}>Diện tích (m²):</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={area}
            onChangeText={setArea}
            placeholder="Ví dụ: 85"
          />

          <Text style={styles.label}>Mặt tiền (m):</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={frontage}
            onChangeText={setFrontage}
            placeholder="Ví dụ: 4.5"
          />

          <Text style={styles.label}>Số tầng:</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={floors}
            onChangeText={setFloors}
            placeholder="Ví dụ: 3"
          />

          <Text style={styles.label}>Số phòng ngủ:</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={bedrooms}
            onChangeText={setBedrooms}
            placeholder="Ví dụ: 3"
          />

          <Text style={styles.label}>Số phòng vệ sinh:</Text>
          <TextInput
            style={styles.input}
            keyboardType="numeric"
            value={bathrooms}
            onChangeText={setBathrooms}
            placeholder="Ví dụ: 2"
          />

          <TouchableOpacity
            style={styles.button}
            onPress={handlePredict}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>DỰ ĐOÁN NGAY</Text>
            )}
          </TouchableOpacity>
        </View>

        {result && (
          <View style={styles.resultCard}>
            <Text style={styles.resultLabel}>KẾT QUẢ DỰ ĐOÁN:</Text>
            <Text style={styles.resultText}>{result}</Text>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F4F8',
  },
  scrollContainer: {
    padding: 20,
    paddingTop: 60,
    paddingBottom: 40,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1E3A8A',
    textAlign: 'center',
  },
  subTitle: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 18,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 6,
    marginTop: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    backgroundColor: '#F8FAFC',
  },
  button: {
    backgroundColor: '#2563EB',
    paddingVertical: 14,
    borderRadius: 8,
    marginTop: 22,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resultCard: {
    marginTop: 20,
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#10B981',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  resultLabel: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#047857',
    marginBottom: 4,
  },
  resultText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#065F46',
    textAlign: 'center',
  },
});