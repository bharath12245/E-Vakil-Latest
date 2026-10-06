export interface LegalAidResource {
  id: string;
  name: string;
  authority_type: string;
  state: string;
  district: string | null;
  city: string | null;
  address: string | null;
  phone: string | null;
  email: string | null;
  website: string | null;
  description: string | null;
  is_verified: boolean;
  eligibility: string | null;
  source: string | null;
  last_verified_at: string | null;
  updated_at: string;
  created_at: string;
}
