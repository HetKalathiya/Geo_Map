import { useState, useRef, useEffect, useCallback } from 'react';
import { Globe, Search, Locate, X, MapPin, ChevronRight } from 'lucide-react';
import { CONTINENTS_DATA } from '../utils/countriesData';

interface RegionsDropdownProps {
    onFlyTo: (coords: [number, number], zoom: number) => void;
}

export default function RegionsDropdown({ onFlyTo }: RegionsDropdownProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [activeRegionId, setActiveRegionId] = useState<string | null>(null);
    const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
    const searchRef = useRef<HTMLInputElement>(null);

    // Close on Escape
    useEffect(() => {
        function onKey(e: KeyboardEvent) {
            if (e.key === 'Escape') close();
        }
        if (isOpen) {
            document.addEventListener('keydown', onKey);
            // Focus search after open
            setTimeout(() => searchRef.current?.focus(), 60);
        }
        return () => document.removeEventListener('keydown', onKey);
    }, [isOpen]);

    const close = useCallback(() => {
        setIsOpen(false);
        setSearchQuery('');
    }, []);

    const query = searchQuery.toLowerCase().trim();

    // Build filtered list
    const filteredRegions = CONTINENTS_DATA.map(continent => {
        const matchesName = continent.name.toLowerCase().includes(query);
        const matchingCountries = continent.countries.filter(c =>
            c.name.toLowerCase().includes(query)
        );
        const countriesToShow = matchesName ? continent.countries : matchingCountries;
        if (matchesName || matchingCountries.length > 0) {
            return { ...continent, countries: countriesToShow, hasCountryMatch: matchingCountries.length > 0 && !matchesName };
        }
        return null;
    }).filter((c): c is NonNullable<typeof c> => c !== null);

    // Active region object (for right panel)
    const activeRegion = filteredRegions.find(r => r.id === activeRegionId) ?? filteredRegions[0] ?? null;

    // Auto-select first region when filtering
    useEffect(() => {
        if (query && filteredRegions.length > 0) {
            const firstWithCountryMatch = filteredRegions.find(r => r.hasCountryMatch);
            setActiveRegionId(firstWithCountryMatch?.id ?? filteredRegions[0].id);
        }
    }, [query]);

    // Initialize active region when panel opens
    useEffect(() => {
        if (isOpen && !activeRegionId && CONTINENTS_DATA.length > 0) {
            setActiveRegionId(CONTINENTS_DATA[0].id);
        }
    }, [isOpen]);

    const handleSelectCountry = (coords: [number, number], zoom: number, id: string) => {
        onFlyTo(coords, zoom);
        setSelectedItemId(id);
        close();
    };

    const handleSelectRegion = (coords: [number, number], zoom: number, id: string) => {
        onFlyTo(coords, zoom);
        setSelectedItemId(id);
        close();
    };

    return (
        <>
            {/* Trigger Button */}
            <button
                onClick={() => setIsOpen(true)}
                className={`flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                    isOpen ? 'bg-dark-800 text-white shadow-inner' : 'hover:bg-dark-800 text-slate-300'
                }`}
            >
                <Globe size={16} className={isOpen ? 'text-brand-primary' : ''} />
                <span>Regions</span>
            </button>

            {/* Backdrop + Modal */}
            {isOpen && (
                <div
                    className="fixed inset-0 z-[1040] flex items-center justify-center"
                    style={{ backgroundColor: 'rgba(7, 23, 37, 0.75)', backdropFilter: 'blur(4px)' }}
                    onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}
                >
                    {/* Panel */}
                    <div
                        className="relative flex flex-col bg-dark-800 border border-dark-600 rounded-2xl shadow-[0_32px_80px_rgba(0,0,0,0.6)] overflow-hidden"
                        style={{
                            width: 'min(880px, 92vw)',
                            height: 'min(580px, 85vh)',
                            animation: 'megaFadeIn 180ms cubic-bezier(0.16,1,0.3,1) forwards',
                        }}
                    >
                        {/* ── Top Bar: Search + Close ── */}
                        <div className="flex items-center gap-3 px-5 py-4 border-b border-dark-600/60 shrink-0">
                            <div className="relative flex-1">
                                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" size={15} />
                                <input
                                    ref={searchRef}
                                    type="text"
                                    placeholder="Search regions or countries…"
                                    value={searchQuery}
                                    onChange={e => setSearchQuery(e.target.value)}
                                    className="w-full bg-dark-900/60 text-white text-sm rounded-xl pl-10 pr-4 py-2.5 border border-dark-600 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary/50 outline-none transition-all placeholder:text-slate-600"
                                />
                                {searchQuery && (
                                    <button
                                        onClick={() => setSearchQuery('')}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                                    >
                                        <X size={13} />
                                    </button>
                                )}
                            </div>
                            <button
                                onClick={close}
                                className="p-2 rounded-lg text-slate-500 hover:text-white hover:bg-dark-700 transition-all shrink-0"
                                title="Close"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        {/* ── Body: Left regions list + Right countries panel ── */}
                        <div className="flex flex-1 overflow-hidden">

                            {/* LEFT — Regions sidebar */}
                            <div className="w-56 shrink-0 border-r border-dark-600/50 overflow-y-auto py-2 px-2">
                                <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-600 px-3 pt-1 pb-2">
                                    Regions
                                </p>
                                {filteredRegions.length === 0 && (
                                    <p className="text-xs text-slate-600 px-3 py-4">No regions found</p>
                                )}
                                {filteredRegions.map(region => {
                                    const isActive = activeRegion?.id === region.id;
                                    const isSelected = selectedItemId === region.id;
                                    return (
                                        <button
                                            key={region.id}
                                            onMouseEnter={() => setActiveRegionId(region.id)}
                                            onClick={() => setActiveRegionId(region.id)}
                                            className={`w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-left transition-all group mb-0.5 ${
                                                isActive
                                                    ? 'bg-brand-primary/10 border border-brand-primary/25'
                                                    : 'hover:bg-dark-700/60 border border-transparent'
                                            }`}
                                        >
                                            <div className="flex items-center gap-2.5 min-w-0">
                                                <div className={`p-1.5 rounded-lg shrink-0 transition-colors ${
                                                    isActive
                                                        ? 'bg-brand-primary/15 text-brand-primary'
                                                        : 'bg-dark-900/50 text-slate-500 group-hover:text-brand-primary group-hover:bg-brand-primary/10'
                                                }`}>
                                                    <Globe size={13} />
                                                </div>
                                                <div className="min-w-0">
                                                    <span className={`text-[13px] font-semibold block truncate transition-colors ${
                                                        isActive ? 'text-brand-primary' : isSelected ? 'text-brand-primary/80' : 'text-slate-300 group-hover:text-white'
                                                    }`}>
                                                        {region.name}
                                                    </span>
                                                    <span className="text-[10px] text-slate-600">
                                                        {region.countries.length} countries
                                                    </span>
                                                </div>
                                            </div>
                                            <ChevronRight size={12} className={`shrink-0 transition-colors ${isActive ? 'text-brand-primary' : 'text-slate-700'}`} />
                                        </button>
                                    );
                                })}
                            </div>

                            {/* RIGHT — Countries grid */}
                            <div className="flex-1 overflow-y-auto">
                                {activeRegion ? (
                                    <div className="p-5">
                                        {/* Region header */}
                                        <div className="flex items-center justify-between mb-4">
                                            <div>
                                                <h2 className="text-base font-bold text-white flex items-center gap-2">
                                                    <Globe size={15} className="text-brand-primary" />
                                                    {activeRegion.name}
                                                </h2>
                                                <p className="text-[11px] text-slate-500 mt-0.5">
                                                    {activeRegion.countries.length} {activeRegion.countries.length === 1 ? 'country' : 'countries'}
                                                    {query && ` matching "${searchQuery}"`}
                                                </p>
                                            </div>
                                            {/* Fly to region button */}
                                            <button
                                                onClick={() => handleSelectRegion(activeRegion.coordinates, activeRegion.zoom, activeRegion.id)}
                                                className="flex items-center gap-1.5 text-[11px] font-medium px-3 py-1.5 rounded-lg bg-brand-primary/10 text-brand-primary hover:bg-brand-primary/20 border border-brand-primary/20 transition-all"
                                            >
                                                <Locate size={11} />
                                                Fly to region
                                            </button>
                                        </div>

                                        {/* Countries grid */}
                                        <div
                                            className="grid gap-2"
                                            style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(155px, 1fr))' }}
                                        >
                                            {activeRegion.countries.map(country => {
                                                const isCountrySelected = selectedItemId === country.id;
                                                return (
                                                    <button
                                                        key={country.id}
                                                        onClick={() => handleSelectCountry(country.coordinates, country.zoom, country.id)}
                                                        className={`group flex items-center gap-2.5 w-full text-left px-3 py-2.5 rounded-xl border transition-all ${
                                                            isCountrySelected
                                                                ? 'bg-brand-primary/12 border-brand-primary/40 text-brand-primary'
                                                                : 'bg-dark-900/30 border-dark-600/40 text-slate-400 hover:bg-dark-700/60 hover:border-dark-500 hover:text-white'
                                                        }`}
                                                    >
                                                        <MapPin
                                                            size={11}
                                                            className={`shrink-0 transition-colors ${
                                                                isCountrySelected ? 'text-brand-primary' : 'text-slate-600 group-hover:text-brand-primary'
                                                            }`}
                                                        />
                                                        <span className="text-[12.5px] font-medium truncate">
                                                            {country.name}
                                                        </span>
                                                        <Locate
                                                            size={10}
                                                            className={`ml-auto shrink-0 opacity-0 group-hover:opacity-100 transition-opacity ${
                                                                isCountrySelected ? 'opacity-100 text-brand-primary' : 'text-slate-500'
                                                            }`}
                                                        />
                                                    </button>
                                                );
                                            })}
                                        </div>

                                        {activeRegion.countries.length === 0 && (
                                            <div className="flex flex-col items-center justify-center py-16 text-slate-600">
                                                <Search size={28} className="mb-3 opacity-40" />
                                                <p className="text-sm">No countries match your search</p>
                                            </div>
                                        )}
                                    </div>
                                ) : (
                                    <div className="flex flex-col items-center justify-center h-full text-slate-600">
                                        <Globe size={36} className="mb-4 opacity-20" />
                                        <p className="text-sm">No results found</p>
                                        <p className="text-xs mt-1">Try a different search term</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* ── Footer ── */}
                        <div className="shrink-0 flex items-center justify-between px-5 py-2.5 border-t border-dark-600/40 bg-dark-900/30">
                            <span className="text-[10px] text-slate-600">
                                {filteredRegions.reduce((a, r) => a + r.countries.length, 0)} countries across {filteredRegions.length} regions
                            </span>
                            <div className="flex items-center gap-3">
                                {selectedItemId && (
                                    <button
                                        onClick={() => setSelectedItemId(null)}
                                        className="text-[10px] text-slate-600 hover:text-slate-400 transition-colors"
                                    >
                                        Clear selection
                                    </button>
                                )}
                                <span className="text-[10px] text-slate-700">Press Esc to close</span>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Keyframe for panel entrance */}
            <style>{`
                @keyframes megaFadeIn {
                    from { opacity: 0; transform: scale(0.96) translateY(10px); }
                    to   { opacity: 1; transform: scale(1)    translateY(0);    }
                }
            `}</style>
        </>
    );
}
