import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, Landmark } from "lucide-react";
import { useLegalAid } from "@/hooks/useLegalAid";
import { LegalAidFilters } from "@/components/legal-aid/LegalAidFilters";
import { LegalAidList } from "@/components/legal-aid/LegalAidList";
import { LegalAidDetailsModal } from "@/components/legal-aid/LegalAidDetailsModal";
import { LegalAidResource } from "@/lib/types/legal";

export default function LegalAidDirectory() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  const [state, setState] = useState(searchParams.get("state") || "all");
  const [district, setDistrict] = useState(searchParams.get("district") || "all");
  const [type, setType] = useState(searchParams.get("type") || "all");
  const [search, setSearch] = useState(searchParams.get("search") || "");
  const [debouncedSearch, setDebouncedSearch] = useState(search);
  const [selectedResource, setSelectedResource] = useState<LegalAidResource | null>(null);

  // Simple debounce for search
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);
    return () => clearTimeout(handler);
  }, [search]);

  const { data: resources, isLoading, error } = useLegalAid({
    state,
    district,
    authorityType: type,
    searchQuery: debouncedSearch,
  });

  return (
    <div className="min-h-screen bg-[#050505] selection:bg-primary/30 flex flex-col relative overflow-hidden text-white/90">
      
      {/* Header */}
      <header className="px-6 py-4 flex items-center justify-between z-20 border-b border-white/10 bg-[#0a0a0a]/80 backdrop-blur-md sticky top-0">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full border border-white/10 hover:bg-white/5 flex items-center justify-center transition-all shadow-lg"
          >
            <ArrowLeft className="w-4 h-4 text-white/70" />
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
              <Landmark className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="font-display font-medium text-white tracking-wide">Legal Aid Directory</h1>
              <p className="font-sans text-[11px] text-white/40 tracking-wider uppercase">Verified Resources</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-6 md:p-10 z-10">
        <div className="max-w-5xl mx-auto space-y-8">
          
          <LegalAidFilters 
            search={search}
            setSearch={setSearch}
            state={state}
            setState={setState}
            type={type}
            setType={setType}
          />

          <LegalAidList 
            resources={resources}
            isLoading={isLoading}
            error={error}
            onCardClick={setSelectedResource}
          />

        </div>
      </main>

      {/* Ambient background glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[150px] pointer-events-none -z-10" />

      {/* Details Modal */}
      {selectedResource && (
        <LegalAidDetailsModal 
          resource={selectedResource} 
          onClose={() => setSelectedResource(null)} 
        />
      )}
    </div>
  );
}
