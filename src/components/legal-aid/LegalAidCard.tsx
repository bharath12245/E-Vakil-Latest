import { Phone, Mail, MapPin, Globe } from "lucide-react";
import { LegalAidResource } from "@/lib/types/legal";

interface LegalAidCardProps {
  resource: LegalAidResource;
  onClick: () => void;
}

export function LegalAidCard({ resource, onClick }: LegalAidCardProps) {
  return (
    <div 
      onClick={onClick}
      className="glass-card rounded-2xl p-6 border border-white/10 flex flex-col hover:border-primary/30 transition-all hover:bg-white/[0.04] group relative overflow-hidden cursor-pointer"
    >
      {resource.is_verified && (
        <div className="absolute top-0 right-0 px-3 py-1 bg-primary/20 text-primary text-[10px] font-bold tracking-widest uppercase rounded-bl-lg">
          Verified
        </div>
      )}
      <h3 className="font-display text-lg text-white/90 leading-tight mb-2 pr-16">{resource.name}</h3>
      <div className="flex items-center gap-2 mb-4">
        <span className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-xs text-white/60 font-sans">
          {resource.authority_type}
        </span>
        {resource.district && (
          <span className="text-xs text-white/40 border-l border-white/10 pl-2">
            {resource.district}, {resource.state}
          </span>
        )}
      </div>

      {resource.description && (
        <p className="font-sans text-sm text-white/50 mb-6 leading-relaxed line-clamp-3">
          {resource.description}
        </p>
      )}

      <div className="flex-1" />

      <div className="space-y-3 mt-auto pt-4 border-t border-white/5">
        {resource.phone ? (
          <div className="flex items-center gap-3 text-sm text-white/70">
            <Phone className="w-4 h-4 text-white/30" />
            <span>{resource.phone}</span>
          </div>
        ) : (
          <div className="flex items-center gap-3 text-sm text-white/30 italic">
            <Phone className="w-4 h-4 opacity-50" />
            <span>Phone unavailable</span>
          </div>
        )}

        {resource.email ? (
          <div className="flex items-center gap-3 text-sm text-white/70">
            <Mail className="w-4 h-4 text-white/30" />
            <span className="truncate">{resource.email}</span>
          </div>
        ) : null}

        {resource.address && (
          <div className="flex items-start gap-3 text-sm text-white/50 pt-1">
            <MapPin className="w-4 h-4 text-white/30 mt-0.5 flex-shrink-0" />
            <span className="leading-snug truncate">{resource.address}</span>
          </div>
        )}

        {resource.website && (
          <a 
            href={resource.website} 
            target="_blank" 
            rel="noreferrer" 
            className="flex items-center gap-3 text-sm text-primary/80 hover:text-primary transition-colors mt-2 group/link"
            onClick={(e) => e.stopPropagation()}
          >
            <Globe className="w-4 h-4" />
            <span className="truncate group-hover/link:underline">Visit Website</span>
          </a>
        )}
      </div>
    </div>
  );
}
