// Path: screens/FeaturedEventPreviewScreen.tsx (TicketBox - React Native)
import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet } from 'react-native';

// Android Emulator dùng 10.0.2.2; iOS Simulator dùng localhost
const API_BASE_URL = 'http://localhost:8080';

// Kiểu dữ liệu TypeScript tương ứng với JSON do POJO FeaturedEvent sinh ra
interface FeaturedEvent {
  eventName: string | null;
  organizerName: string | null;
  ticketPrice: number;
  free: boolean;
  priceText: string;
}

export default function FeaturedEventPreviewScreen() {
  const [eventName, setEventName] = useState('');
  const [organizerName, setOrganizerName] = useState('');
  const [ticketPrice, setTicketPrice] = useState('');
  const [preview, setPreview] = useState<FeaturedEvent | null>(null);

  const handlePreview = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/featured-events/preview`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // Tên thuộc tính JSON phải khớp tên setter của POJO: eventName, organizerName, ticketPrice
        body: JSON.stringify({ eventName, organizerName, ticketPrice: Number(ticketPrice) }),
      });
      if (!response.ok) {
        throw new Error(`Server tra ve ma loi ${response.status}`);
      }
      const data: FeaturedEvent = await response.json();
      setPreview(data);
    } catch (error) {
      Alert.alert('Xem truoc that bai', String(error));
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Xem truoc su kien</Text>
      <TextInput style={styles.input} placeholder="Ten su kien"
        value={eventName} onChangeText={setEventName} />
      <TextInput style={styles.input} placeholder="Don vi to chuc"
        value={organizerName} onChangeText={setOrganizerName} />
      <TextInput style={styles.input} placeholder="Gia ve (VND)" keyboardType="numeric"
        value={ticketPrice} onChangeText={setTicketPrice} />
      <Button title="Xem truoc" onPress={handlePreview} />

      {preview && (
        <Text style={styles.result}>
          {preview.eventName ?? '(thieu ten)'} - {preview.organizerName ?? '(thieu don vi to chuc)'} -{' '}
          {preview.priceText}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
  input: { borderWidth: 1, borderColor: '#999', borderRadius: 6, padding: 10, marginVertical: 8 },
  result: { marginTop: 16, fontWeight: 'bold' },
});
