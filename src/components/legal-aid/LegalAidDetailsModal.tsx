import { X, Phone, Mail, MapPin, Globe, Calendar, AlertCircle } from "lucide-react";
import { LegalAidResource } from "@/lib/types/legal";

interface LegalAidDetailsModalProps {
  resource: LegalAidResource | null;
  onClose: () => void;
}

export function LegalAidDetailsModal({ resource, onClose }: LegalAidDetailsModalProps) {
  if (!resource) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm sm:p-6">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-card border border-white/10 rounded-2xl shadow-2xl flex flex-col bg-[#0a0a0a]">
        
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between p-6 bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/10">
          <div className="pr-12">
            <div className="flex items-center gap-3 mb-2">
              <span className="px-2.5 py-1 rounded-md bg-primary/20 text-primary border border-primary/20 text-xs font-semibold tracking-wide">
                {resource.authority_type}
              </span>
              {resource.is_verified && (
                <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded border border-emerald-400/20">
                  Verified Data
                </span>
              )}
            </div>
            <h2 className="text-2xl font-display text-white/90 leading-tight">
              {resource.name}
            </h2>
          </div>
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 p-2 rounded-full hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5 text-white/60" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-8">
          
          {/* Description */}
          {resource.description && (
            <div>
              <h3 className="text-sm font-medium text-white/40 uppercase tracking-wider mb-3">About</h3>
              <p className="text-white/80 font-sans leading-relaxed text-sm md:text-base">
                {resource.description}
              </p>
            </div>
          )}

          {/* Eligibility */}
          {resource.eligibility && (
            <div className="bg-primary/5 border border-primary/10 rounded-xl p-5">
              <h3 className="flex items-center gap-2 text-sm font-medium text-primary/80 uppercase tracking-wider mb-3">
                <AlertCircle className="w-4 h-4" />
                Eligibility Criteria
              </h3>
              <p className="text-white/80 font-sans leading-relaxed text-sm">
                {resource.eligibility}
              </p>
            </div>
          )}

          {/* Contact Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/10">
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-white/40 uppercase tracking-wider mb-2">Contact Details</h3>
              
              <div className="flex items-start gap-3 text-sm text-white/70">
                <Phone className="w-5 h-5 text-white/30 mt-0.5" />
                <div>
                  <div className="text-white/40 text-xs mb-1">Phone</div>
                  {resource.phone ? <span>{resource.phone}</span> : <span className="italic text-white/30">Unavailable</span>}
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm text-white/70">
                <Mail className="w-5 h-5 text-white/30 mt-0.5" />
                <div className="break-all">
                  <div className="text-white/40 text-xs mb-1">Email</div>
                  {resource.email ? <span>{resource.email}</span> : <span className="italic text-white/30">Unavailable</span>}
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm text-white/70">
                <Globe className="w-5 h-5 text-white/30 mt-0.5" />
                <div className="break-all">
                  <div className="text-white/40 text-xs mb-1">Website</div>
                  {resource.website ? (
                    <a href={resource.website} target="_blank" rel="noreferrer" className="text-primary hover:underline">
                      {resource.website}
                    </a>
                  ) : <span className="italic text-white/30">Unavailable</span>}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-medium text-white/40 uppercase tracking-wider mb-2">Location Information</h3>
              
              <div className="flex items-start gap-3 text-sm text-white/70">
                <MapPin className="w-5 h-5 text-white/30 mt-0.5" />
                <div>
                  <div className="text-white/40 text-xs mb-1">Address</div>
                  {resource.address ? <span className="leading-snug block">{resource.address}</span> : <span className="italic text-white/30">Not specified</span>}
                  
                  {resource.city && (
                    <div className="mt-2 text-white/50 text-xs">
                      {resource.city}, {resource.district && `${resource.district}, `}{resource.state}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Footer info */}
        <div className="p-4 bg-white/[0.02] border-t border-white/5 text-xs text-white/30 flex flex-wrap gap-x-6 gap-y-2 justify-between items-center rounded-b-2xl">
          {resource.source && (
            <div>Source: <span className="text-white/50">{resource.source}</span></div>
          )}
          {resource.last_verified_at && (
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              Verified on: {new Date(resource.last_verified_at).toLocaleDateString()}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
