export type AttendanceStatus = 'hadir' | 'tidak_hadir';

export interface RsvpEntry {
  id: string;
  name: string;
  attendance: AttendanceStatus;
  message: string;
  createdAt: string;
}

export interface RsvpStats {
  hadir: number;
  tidakHadir: number;
  total: number;
}
