// Path: utils/apiError.ts (TicketBox - React Native)
import { describeStatus } from './httpStatus';

// C04L05-02: @ExceptionHandler Biến Ngoại Lệ Thành Phản Hồi 404 Có Cấu Trúc

// Cấu trúc JSON lỗi do Backend trả về (khớp với FeaturedEventErrorResponse)
export interface ApiError {
  status: number;
  message: string;
  timestamp: string;
}

// Đọc thông tin lỗi từ phản hồi; nếu body không phải JSON lỗi của TicketBox thì dùng thông điệp dự phòng
export async function readApiError(response: Response): Promise<ApiError> {
  try {
    const data = await response.json();
    if (typeof data?.status === 'number' && typeof data?.message === 'string') {
      return { status: data.status, message: data.message, timestamp: data.timestamp ?? '' };
    }
  } catch {
    // Body rỗng hoặc không phải JSON: bỏ qua, dùng thông điệp dự phòng bên dưới
  }
  return {
    status: response.status,
    message: describeStatus(response.status),
    timestamp: new Date().toISOString(),
  };
}
