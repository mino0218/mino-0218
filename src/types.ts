export interface FactoryInfo {
  id: string;
  name: string; // e.g., 대전공장, 대덕공장, 세종공장, 청주공장
  location: string;
  address: string;
  phone: string;
  shippingPhone: string; // 출하실
  coordinates: { x: number; y: number }; // For visual location mapping
  description: string;
}

export interface ContactMessage {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
}

export interface ProfileInfo {
  name: string;
  englishName: string;
  title: string;
  department: string;
  company: string;
  phone: string;
  email: string;
  website: string;
  bio: string;
}
