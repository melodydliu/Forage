export interface ForagingEntry {
  id: string;
  name: string;
  photo: string | null; // base64 data URL
  location: {
    lat: number;
    lng: number;
    label?: string;
  };
  notes: string;
  createdAt: string;
  updatedAt: string;
}
