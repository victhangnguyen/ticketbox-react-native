// Path: screens/FeaturedEventsScreen.tsx (TicketBox - React Native)
import React, { useEffect, useState } from "react";
import { View, Text, Alert, StyleSheet } from "react-native";

// Android Emulator dùng 10.0.2.2; iOS Simulator dùng localhost
const API_BASE_URL = "http://localhost:8080";

interface FeaturedEvent {
  eventName: string;
  organizerName: string;
  ticketPrice: number;
  free: boolean; // Mới: từ isFree() ở Backend (tên JSON là "free")
  priceText: string; // Mới: từ getPriceText() ở Backend
}

// Trong phần giao diện, dùng giá trị Backend đã tính sẵn thay vì tự tính:
//   <Text key={e.eventName} style={styles.item}>
//     {e.eventName} - {e.organizerName} - {e.priceText}
//   </Text>
// Trường free dùng cho logic khác, ví dụ hiển thị nhãn "FREE" hoặc ẩn nút thanh toán

export default function FeaturedEventsScreen() {
  const [events, setEvents] = useState<FeaturedEvent[]>([]);

  useEffect(() => {
    const loadFeaturedEvents = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/featured-events`);
        if (!response.ok) {
          throw new Error(`Server tra ve ma loi ${response.status}`);
        }
        const data: FeaturedEvent[] = await response.json(); // mảng JSON -> mảng TypeScript
        setEvents(data);
      } catch (error) {
        Alert.alert("Tai su kien noi bat that bai", String(error));
      }
    };
    loadFeaturedEvents();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Su kien noi bat</Text>
      {events.map((e) => (
        <Text key={e.eventName} style={styles.item}>
          {e.eventName} - {e.organizerName} -{" "}
          {e.ticketPrice === 0 ? "Mien phi" : `${e.ticketPrice.toLocaleString()} VND`}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 12 },
  item: { marginTop: 6 },
});
