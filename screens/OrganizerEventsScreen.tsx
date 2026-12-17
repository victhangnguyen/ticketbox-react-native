// Path: screens/OrganizerEventsScreen.tsx (TicketBox - React Native)
import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet } from 'react-native';

// C04L04-03: Path Variable Kiểu String — Sự Kiện Của Một Nhà Tổ Chức, Mã Hóa URL Và Quy Tắc Khớp Tên
// Android Emulator dùng 10.0.2.2; iOS Simulator dùng localhost
const API_BASE_URL = 'http://localhost:8080';

interface FeaturedEvent {
  eventName: string;
  organizerName: string;
  priceText: string;
}

export default function OrganizerEventsScreen() {
  const [organizer, setOrganizer] = useState('');
  const [events, setEvents] = useState<FeaturedEvent[]>([]);
  const [searched, setSearched] = useState(false);

  const handleSearch = async () => {
    try {
      // encodeURIComponent biến "NXB Tre" thành "NXB%20Tre" để ghép an toàn vào đường dẫn
      const url = `${API_BASE_URL}/api/organizers/${encodeURIComponent(organizer)}/featured-events`;
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Server tra ve ma loi ${response.status}`);
      }
      const data: FeaturedEvent[] = await response.json();
      setEvents(data);
      setSearched(true);
    } catch (error) {
      Alert.alert('Tai su kien that bai', String(error));
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Su kien theo nha to chuc</Text>
      <TextInput style={styles.input} placeholder="Ten nha to chuc (vi du: NXB Tre)"
        value={organizer} onChangeText={setOrganizer} />
      <Button title="Tim" onPress={handleSearch} />

      {searched && events.length === 0 && (
        <Text style={styles.empty}>Nha to chuc nay chua co su kien noi bat</Text>
      )}
      {events.map((e) => (
        <Text key={e.eventName} style={styles.item}>
          {e.eventName} - {e.priceText}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
  input: { borderWidth: 1, borderColor: '#999', borderRadius: 6, padding: 10, marginBottom: 12 },
  empty: { marginTop: 16, color: 'crimson' },
  item: { marginTop: 6 },
});
