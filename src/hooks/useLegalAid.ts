import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import { LegalAidResource } from '@/lib/types/legal';

interface FetchParams {
  state?: string;
  district?: string;
  authorityType?: string;
  searchQuery?: string;
}

export function useLegalAid(params?: FetchParams) {
  return useQuery({
    queryKey: ['legal-aid', params],
    queryFn: async () => {
      let query = supabase.from('legal_aid_resources').select('*');

      if (params?.state && params.state !== 'all') {
        query = query.eq('state', params.state);
      }
      if (params?.district && params.district !== 'all') {
        query = query.eq('district', params.district);
      }
      if (params?.authorityType && params.authorityType !== 'all') {
        query = query.eq('authority_type', params.authorityType);
      }
      if (params?.searchQuery && params.searchQuery.trim().length > 0) {
        query = query.ilike('name', `%${params.searchQuery.trim()}%`);
      }

      // Default sorting and limit bounds for safety on mobile
      const { data, error } = await query
        .order('state', { ascending: true })
        .order('is_verified', { ascending: false })
        .limit(100);

      if (error) {
        throw new Error(error.message);
      }

      return data as LegalAidResource[];
    },
    // The registry rarely shifts intra-hour, heavily cache it locally.
    staleTime: 1000 * 60 * 15,
  });
}
