export interface UserProfile {
  id: number;
  user_id: number;
  email: string;
  first_name: string;
  middle_name?: string | null;
  last_name?: string | null;
  address?: string | null;
  phone_number?: string | null;
  license_number?: string | null;
  specialty?: string | null;
  status: string;
  created_at: string;
  profile_picture_url?: string | null;
  photo_url?: string | null;
}
