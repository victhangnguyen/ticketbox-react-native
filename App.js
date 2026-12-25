// Path: App.js (TicketBox - React Native)
import { ScrollView } from "react-native";
import EchoScreen from "./screens/EchoScreen";
import HttpInspectorScreen from "./screens/HttpInspectorScreen";
import EventListScreen from "./screens/EventListScreen";
import EventSearchScreen from "./screens/EventSearchScreen";
import EventDetailScreen from "./screens/EventDetailScreen";
import EventEditScreen from "./screens/EventEditScreen";
import BulkPriceScreen from "./screens/BulkPriceScreen";
import EventDeleteScreen from "./screens/EventDeleteScreen";
import BulkDeleteScreen from "./screens/BulkDeleteScreen";
import CreateEventScreen from "./screens/CreateEventScreen";
import BatchCreateEventsScreen from "./screens/BatchCreateEventsScreen";
import FeaturedEventsScreen from "./screens/FeaturedEventsScreen";
import FeaturedEventDetailScreen from "./screens/FeaturedEventDetailScreen";
import OrganizerEventsScreen from "./screens/OrganizerEventsScreen";

export default function App() {
  return (
    <ScrollView>
      {/* C04L04-02: Tra Cứu Một Sự Kiện Nổi Bật Bằng @PathVariable int Và Quan Sát Các Giá Trị Không Hợp Lệ */}
      {/* Update: C04L05-02: @ExceptionHandler Biến Ngoại Lệ Thành Phản Hồi 404 Có Cấu Trúc*/}
      <FeaturedEventDetailScreen />
      {/* C04L03-03: Getter Quyết Định Thuộc Tính JSON — isFree(), Getter Tính Toán Và Field Thiếu Getter*/}
      <FeaturedEventsScreen />
      {/* C04L04-03: Path Variable Kiểu String — Sự Kiện Của Một Nhà Tổ Chức, Mã Hóa URL Và Quy Tắc Khớp Tên */}
      <OrganizerEventsScreen />
      {/* C04L02-03: Nhận Yêu Cầu POST Có Body JSON — Vì Sao Trình Duyệt Không Đủ */}
      <EchoScreen />
      {/* C04L01-01: Đọc Từng Phần Của Một Yêu Cầu Và Phản Hồi GET Bằng REST Client */}
      <HttpInspectorScreen />
      {/* C03L07-02 Danh Sách Sự Kiện Và Lọc Theo Nhà Tổ Chức Trên Ứng Dụng React Native */}
      <EventListScreen />
      {/* C03L07-03 Tìm Kiếm Sự Kiện Theo Từ Khóa Bằng LIKE Và OR */}
      <EventSearchScreen />
      {/* Update: C04L06-02: EventController (Làm Việc Với Database) Dùng Chung Handler Toàn Cục */}
      <EventDetailScreen />
      {/* C03L08-02 Chỉnh Sửa Sự Kiện Từ Ứng Dụng React Native Qua PUT /api/events/{id} */}
      <EventEditScreen />
      {/* C03L08-03 Đổi Giá Vé Hàng Loạt Theo Nhà Tổ Chức Bằng JPQL UPDATE */}
      <BulkPriceScreen />
      {/* C03L09-02 Xóa Sự Kiện Từ Ứng Dụng React Native Qua DELETE /api/events/{id} */}
      <EventDeleteScreen />
      {/* C03L09-03 Xóa Hàng Loạt Sự Kiện Theo Nhà Tổ Chức Bằng JPQL DELETE */}
      <BulkDeleteScreen />
      <CreateEventScreen />
      <BatchCreateEventsScreen />
    </ScrollView>
  );
}
