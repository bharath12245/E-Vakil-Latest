import { Search, Loader2 } from "lucide-react";
import { LegalAidResource } from "@/lib/types/legal";
import { LegalAidCard } from "./LegalAidCard";

interface LegalAidListProps {
  resources: LegalAidResource[] | undefined;
  isLoading: boolean;
  error: Error | null;
  onCardClick: (resource: LegalAidResource) => void;
}

export function LegalAidList({ resources, isLoading, error, onCardClick }: LegalAidListProps) {
  if (error) {
    return (
      <div className="p-8 text-center glass-card rounded-2xl border border-destructive/20 text-destructive/80">
        Failed to load resources: {error.message}
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-white/30">
        <Loader2 className="w-8 h-8 animate-spin text-primary/50 mb-4" />
        <p className="font-sans text-sm tracking-wide">Fetching verified resources...</p>
      </div>
    );
  }

  if (!resources || resources.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
          <Search className="w-8 h-8 text-white/20" />
        </div>
        <h3 className="text-white/80 font-display text-xl">No resources found</h3>
        <p className="text-white/40 font-sans text-sm max-w-sm">
          We couldn't find any legal aid resources matching those filters. Try adjusting your search or location.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {resources.map((res) => (
        <LegalAidCard key={res.id} resource={res} onClick={() => onCardClick(res)} />
      ))}
    </div>
  );
}
