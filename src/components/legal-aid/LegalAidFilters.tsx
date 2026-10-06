import { Search } from "lucide-react";

interface LegalAidFiltersProps {
  search: string;
  setSearch: (value: string) => void;
  state: string;
  setState: (value: string) => void;
  type: string;
  setType: (value: string) => void;
}

export function LegalAidFilters({
  search,
  setSearch,
  state,
  setState,
  type,
  setType,
}: LegalAidFiltersProps) {
  return (
    <div className="glass-card p-4 rounded-2xl flex flex-col md:flex-row gap-4 border border-white/10 shadow-2xl relative overflow-hidden">
      <div className="relative flex-1">
        <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
        <input
          type="text"
          placeholder="Search resources by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-[#0a0a0a]/50 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-primary/50 text-white placeholder:text-white/30"
        />
      </div>
      <div className="flex gap-4">
        <select
          value={state}
          onChange={(e) => setState(e.target.value)}
          className="bg-[#0a0a0a]/50 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary/50 text-white min-w-[140px] appearance-none"
        >
          <option value="all">All States</option>
          <option value="Delhi">Delhi</option>
          <option value="Maharashtra">Maharashtra</option>
          <option value="Karnataka">Karnataka</option>
        </select>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="bg-[#0a0a0a]/50 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary/50 text-white min-w-[140px] appearance-none"
        >
          <option value="all">All Types</option>
          <option value="SLSA">SLSA</option>
          <option value="DLSA">DLSA</option>
          <option value="TLSC">TLSC</option>
          <option value="NGO">NGO</option>
        </select>
      </div>
    </div>
  );
}
