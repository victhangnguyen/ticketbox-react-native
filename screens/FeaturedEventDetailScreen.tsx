// Path: screens/FeaturedEventDetailScreen.tsx (TicketBox - React Native)
import React, { useState } from "react";
import { View, Text, TextInput, Button, Alert, StyleSheet } from "react-native";
import { describeStatus } from "../utils/httpStatus";
import { readApiError } from "../utils/apiError";

// C04L04-02: Tra Cứu Một Sự Kiện Nổi Bật Bằng @PathVariable int Và Quan Sát Các Giá Trị Không Hợp Lệ

// Android Emulator dùng 10.0.2.2; iOS Simulator dùng localhost
const API_BASE_URL = "http://localhost:8080";

interface FeaturedEvent {
  eventName: string;
  organizerName: string;
  ticketPrice: number;
  free: boolean;
  priceText: string;
}

export default function FeaturedEventDetailScreen() {
  const [eventId, setEventId] = useState("");
  const [event, setEvent] = useState<FeaturedEvent | null>(null);
  const [message, setMessage] = useState("");

  const handleSearch = async () => {
    try {
      setEvent(null);
      setMessage("");
      // eventId nằm trong đường dẫn: đây chính là path variable
      const response = await fetch(`${API_BASE_URL}/api/featured-events/${eventId}`);

      // C04L05-02: @ExceptionHandler Biến Ngoại Lệ Thành Phản Hồi 404 Có Cấu Trúc
      if (!response.ok) {
        // Đọc JSON lỗi của Backend (status, message, timestamp) thay vì chỉ nhìn mã trạng thái
        const err = await readApiError(response);
        setMessage(`Loi ${err.status}: ${err.message}`);
        return;
      }

      const data: FeaturedEvent = await response.json();
      setEvent(data);
    } catch (error) {
      Alert.alert("Tra cuu that bai", String(error));
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chi tiet su kien noi bat</Text>
      <TextInput
        style={styles.input}
        placeholder="Nhap chi so su kien (0, 1, 2)"
        value={eventId}
        onChangeText={setEventId}
        autoCapitalize="none"
      />
      <Button title="Xem chi tiet" onPress={handleSearch} />

      {event && (
        <Text style={styles.result}>
          {event.eventName} - {event.organizerName} - {event.priceText}
        </Text>
      )}
      {message !== "" && <Text style={styles.error}>{message}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 12 },
  input: { borderWidth: 1, borderColor: "#999", borderRadius: 6, padding: 10, marginBottom: 12 },
  result: { marginTop: 16, fontWeight: "bold" },
  error: { marginTop: 16, color: "crimson" },
});
