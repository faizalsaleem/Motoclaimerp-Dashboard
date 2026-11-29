import React, { useState, useMemo, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Database, 
  Search, 
  Plus, 
  Filter, 
  Edit, 
  Trash2, 
  Download, 
  RefreshCw,
  CheckCircle2, 
  XCircle, 
  Layers,
  Wrench,
  Car,
  Fuel,
  LayoutGrid,
  Shield,
  Tag,
  Globe,
  FileText,
  MapPin,
  ExternalLink,
  Check,
  AlertCircle
} from 'lucide-react';
import { MasterContentType, MasterItem } from '../../types';
import { MasterService } from '../../services/masterService';
import { MasterModal } from './MasterModal';
import { TranslationModal } from './TranslationModal';

export interface MastersManagerProps {
  forcedType?: MasterContentType | 'ALL';
}

interface TypeMeta {
  title: string;
  subtitle: string;
  icon: any;
  createLabel: string;
  badgeColor: string;
}

const TYPE_METADATA: Record<MasterContentType | 'ALL', TypeMeta> = {
  ALL: {
    title: 'Unified Platform Masters',
    subtitle: 'Polymorphic master catalog with cross-category filter pills and global search',
    icon: Database,
    createLabel: 'Create Master Record',
    badgeColor: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/20',
  },
  PARTS: {
    title: 'OEM Parts Catalog & Spares',
    subtitle: 'Manage OEM part numbers, materials (metallic/plastic/glass), sections, and depreciation percentages',
    icon: Wrench,
    createLabel: 'Add New OEM Part',
    badgeColor: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/20',
  },
  SERVICES: {
    title: 'Services & Labour Operations',
    subtitle: 'Standardized repair operations, SAC code 998714, hourly/fixed labour charges, and GST slabs',
    icon: Tag,
    createLabel: 'Add Labour Operation',
    badgeColor: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/20',
  },
  MAKES: {
    title: 'Vehicle Makes & Brands',
    subtitle: 'Automotive vehicle manufacturers, manufacturer codes, country of origin, and fleet volume',
    icon: Car,
    createLabel: 'Add Vehicle Brand',
    badgeColor: 'bg-purple-500/15 text-purple-300 border-purple-500/20',
  },
  MODELS: {
    title: 'Vehicle Models & Variants',
    subtitle: 'Models, trim lines, body types (Hatchback/Sedan/SUV), and manufacturer brand associations',
    icon: Layers,
    createLabel: 'Add Model / Variant',
    badgeColor: 'bg-blue-500/15 text-blue-300 border-blue-500/20',
  },
  FUEL_TYPES: {
    title: 'Fuel & Energy Powertrains',
    subtitle: 'Powertrains, fuel types (Petrol, Diesel, CNG, Hybrid), and EV battery voltage specifications',
    icon: Fuel,
    createLabel: 'Add Fuel Type',
    badgeColor: 'bg-amber-500/15 text-amber-300 border-amber-500/20',
  },
  PART_SECTIONS: {
    title: 'Vehicle Part Sections & Zones',
    subtitle: 'Structural vehicle quadrants: Front End, Rear End, Cabin/Interior, Underbody, and Sheet Metal',
    icon: LayoutGrid,
    createLabel: 'Add Part Section',
    badgeColor: 'bg-teal-500/15 text-teal-300 border-teal-500/20',
  },
  INSURERS: {
    title: 'Insurance Companies & TPAs',
    subtitle: 'IRDAI registered motor insurers, cashless tie-up status, claim submission portal links, and emails',
    icon: Shield,
    createLabel: 'Add Insurance Company',
    badgeColor: 'bg-rose-500/15 text-rose-300 border-rose-500/20',
  },
  DOCUMENT_TYPES: {
    title: 'Claim Document Types & KYC',
    subtitle: 'Statutory motor claim paperwork, mandatory KYC proofs, file size limits, and accepted formats',
    icon: FileText,
    createLabel: 'Add Document Type',
    badgeColor: 'bg-sky-500/15 text-sky-300 border-sky-500/20',
  },
  STATES: {
    title: 'States & Union Territories',
    subtitle: 'State GSTIN 2-digit prefixes, RTO registration number series, and regional zonal boundaries',
    icon: MapPin,
    createLabel: 'Add State / UT',
    badgeColor: 'bg-orange-500/15 text-orange-300 border-orange-500/20',
  },
  CUSTOM: {
    title: 'Custom Master Entities',
    subtitle: 'Auxiliary master registries configured for bespoke workshop enterprise operations',
    icon: Database,
    createLabel: 'Add Custom Master',
    badgeColor: 'bg-slate-500/15 text-slate-300 border-slate-500/20',
  },
};

const CONTENT_TYPE_TABS: { type: MasterContentType | 'ALL'; label: string; icon: any }[] = [
  { type: 'ALL', label: 'All Masters', icon: Database },
  { type: 'PARTS', label: 'Parts Catalog', icon: Wrench },
  { type: 'SERVICES', label: 'Services & Labour', icon: Tag },
  { type: 'MAKES', label: 'Makes / Brands', icon: Car },
  { type: 'MODELS', label: 'Models & Variants', icon: Layers },
  { type: 'FUEL_TYPES', label: 'Fuel Types', icon: Fuel },
  { type: 'PART_SECTIONS', label: 'Part Sections', icon: LayoutGrid },
  { type: 'INSURERS', label: 'Insurers', icon: Shield },
  { type: 'DOCUMENT_TYPES', label: 'Document Types', icon: FileText },
  { type: 'STATES', label: 'States & UTs', icon: MapPin },
];

export const MastersManager: React.FC<MastersManagerProps> = ({ forcedType }) => {
  const { t } = useTranslation();

  const [masters, setMasters] = useState<MasterItem[]>(() => MasterService.getAll());
  const [selectedType, setSelectedType] = useState<MasterContentType | 'ALL'>(forcedType || 'ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MasterItem | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');

  // Update selectedType when forcedType changes
  useEffect(() => {
    if (forcedType) {
      setSelectedType(forcedType);
      setCategoryFilter('ALL');
    }
  }, [forcedType]);

  // Translation Modal State
  const [translationItem, setTranslationItem] = useState<MasterItem | null>(null);
  const [isTranslationOpen, setIsTranslationOpen] = useState(false);

  // Sync with live Neon PostgreSQL on mount
  useEffect(() => {
    handleSync();
  }, []);

  const handleSync = async () => {
    setIsSyncing(true);
    try {
      const fresh = await MasterService.syncFromApi();
      if (fresh && fresh.length > 0) {
        setMasters(fresh);
      }
    } finally {
      setIsSyncing(false);
    }
  };

  // Content type metadata
  const currentMeta = TYPE_METADATA[selectedType] || TYPE_METADATA.ALL;
  const MetaIcon = currentMeta.icon;

  // Extract unique categories for secondary pill filter
  const availableCategories = useMemo(() => {
    const list = masters
      .filter((m) => selectedType === 'ALL' || m.contentType === selectedType)
      .map((m) => m.category)
      .filter(Boolean) as string[];
    return ['ALL', ...Array.from(new Set(list))];
  }, [masters, selectedType]);

  // Filtered Masters
  const filteredMasters = useMemo(() => {
    return masters.filter((item) => {
      const matchesType = selectedType === 'ALL' || item.contentType === selectedType;
      const matchesCat = categoryFilter === 'ALL' || item.category === categoryFilter;
      const query = searchQuery.toLowerCase().trim();
      const matchesQuery = 
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.code.toLowerCase().includes(query) ||
        (item.category && item.category.toLowerCase().includes(query)) ||
        (item.hsnSac && item.hsnSac.toLowerCase().includes(query)) ||
        (item.translations?.hi?.name && item.translations.hi.name.toLowerCase().includes(query));

      return matchesType && matchesCat && matchesQuery;
    });
  }, [masters, selectedType, categoryFilter, searchQuery]);

  const counts = useMemo(() => MasterService.getContentTypeCounts(), [masters]);

  const handleSave = (itemData: Omit<MasterItem, 'id' | 'createdAt' | 'updatedAt'>, id?: string) => {
    if (id) {
      MasterService.update(id, itemData);
    } else {
      MasterService.create(itemData);
    }
    setMasters(MasterService.getAll());
    setEditingItem(null);
  };

  const handleToggleActive = (id: string) => {
    MasterService.toggleActive(id);
    setMasters(MasterService.getAll());
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Are you sure you want to delete master record "${name}"?`)) {
      MasterService.delete(id);
      setMasters(MasterService.getAll());
    }
  };

  const handleSaveTranslation = (itemId: string, langCode: string, name: string, content?: string) => {
    MasterService.saveTranslation(itemId, langCode, name, content);
    setMasters(MasterService.getAll());
    setIsTranslationOpen(false);
    setTranslationItem(null);
  };

  const handleExportCSV = () => {
    const headers = ['ID', 'Content Type', 'Code', 'Name', 'Category', 'HSN/SAC', 'GST Rate', 'Base Price', 'Active'];
    const rows = filteredMasters.map(m => [
      m.id,
      m.contentType,
      `"${m.code}"`,
      `"${m.name}"`,
      `"${m.category || ''}"`,
      `"${m.hsnSac || ''}"`,
      m.gstRate || 0,
      m.basePrice || 0,
      m.isActive ? 'YES' : 'NO'
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `motoclaimerp_masters_${selectedType.toLowerCase()}_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6">
      {/* Header & Action Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-zinc-900/60 p-6 rounded-2xl border border-zinc-800 backdrop-blur-xl">
        <div className="flex items-start space-x-3.5">
          <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 shrink-0 mt-0.5">
            <MetaIcon className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-xl font-extrabold text-white">
                {currentMeta.title}
              </h2>
              <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full font-bold uppercase border ${currentMeta.badgeColor}`}>
                {selectedType}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
              {currentMeta.subtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
          <button
            onClick={handleSync}
            disabled={isSyncing}
            className="px-3.5 py-2 rounded-xl text-xs font-bold border border-zinc-700 bg-zinc-800 hover:bg-zinc-700 text-slate-300 hover:text-white transition flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            title="Sync with Neon Database"
          >
            <RefreshCw className={`w-4 h-4 text-emerald-400 ${isSyncing ? 'animate-spin' : ''}`} />
            <span className="hidden md:inline">{isSyncing ? 'Syncing...' : 'Sync DB'}</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="px-3.5 py-2 rounded-xl text-xs font-bold border border-zinc-700 bg-zinc-800 hover:bg-zinc-700 text-slate-300 hover:text-white transition flex items-center gap-1.5 cursor-pointer"
            title="Export CSV"
          >
            <Download className="w-4 h-4 text-cyan-400" />
            <span className="hidden md:inline">Export CSV</span>
          </button>

          <button
            onClick={() => {
              setEditingItem(null);
              setIsModalOpen(true);
            }}
            className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 transition shadow-lg shadow-cyan-500/20 flex items-center gap-1.5 cursor-pointer w-full sm:w-auto justify-center"
          >
            <Plus className="w-4 h-4" />
            <span>{currentMeta.createLabel}</span>
          </button>
        </div>
      </div>

      {/* When forcedType is 'ALL' or undefined, render the full 10 Tabs */}
      {(!forcedType || forcedType === 'ALL') && (
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
          {CONTENT_TYPE_TABS.map((tab) => {
            const Icon = tab.icon;
            const isSelected = selectedType === tab.type;
            const count = tab.type === 'ALL' ? masters.length : counts[tab.type] || 0;

            return (
              <button
                key={tab.type}
                onClick={() => setSelectedType(tab.type)}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 shrink-0 border cursor-pointer ${
                  isSelected
                    ? 'bg-cyan-500/15 border-cyan-500 text-cyan-300 ring-1 ring-cyan-500'
                    : 'bg-zinc-900 border-zinc-800 text-slate-400 hover:text-white hover:bg-zinc-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
                <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${
                  isSelected ? 'bg-cyan-500 text-white' : 'bg-zinc-800 text-slate-400'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Secondary Category Filter Pills (if more than 1 category exists) */}
      {availableCategories.length > 2 && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
          <span className="text-slate-500 font-bold uppercase text-[10px] tracking-wider shrink-0 mr-1">
            Category Filter:
          </span>
          {availableCategories.map((cat) => {
            const isSelected = categoryFilter === cat;
            return (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer border shrink-0 ${
                  isSelected
                    ? 'bg-cyan-500/20 text-cyan-200 border-cyan-500/40 shadow-sm'
                    : 'bg-zinc-800/60 text-slate-400 border-zinc-800 hover:text-white hover:bg-zinc-800'
                }`}
              >
                {cat === 'ALL' ? 'All Categories' : cat}
              </button>
            );
          })}
        </div>
      )}

      {/* Search Input Bar */}
      <div className="relative">
        <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={`Search ${currentMeta.title.toLowerCase()} by code, name, category, or attributes...`}
          className="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs sm:text-sm bg-zinc-900/90 border border-zinc-800 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-3.5 top-3 text-xs text-slate-400 hover:text-white cursor-pointer"
          >
            Clear
          </button>
        )}
      </div>

      {/* Masters Table with Type-Specific Headings & Rendering */}
      <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-950/70 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4">Identifier / Code</th>
                <th className="py-3 px-4">Title & Name</th>
                {selectedType === 'ALL' && <th className="py-3 px-4">Content Type</th>}
                <th className="py-3 px-4">Category</th>
                {/* Type-Specific Columns */}
                {selectedType === 'PARTS' && (
                  <>
                    <th className="py-3 px-4">Material / Section</th>
                    <th className="py-3 px-4">Depreciation</th>
                    <th className="py-3 px-4">HSN Code</th>
                    <th className="py-3 px-4">GST Rate</th>
                    <th className="py-3 px-4">Base Price</th>
                  </>
                )}
                {selectedType === 'SERVICES' && (
                  <>
                    <th className="py-3 px-4">SAC Code</th>
                    <th className="py-3 px-4">GST Rate</th>
                    <th className="py-3 px-4">Standard Rate</th>
                  </>
                )}
                {selectedType === 'MAKES' && (
                  <>
                    <th className="py-3 px-4">Country of Origin</th>
                    <th className="py-3 px-4">Fleet Tier</th>
                  </>
                )}
                {selectedType === 'MODELS' && (
                  <>
                    <th className="py-3 px-4">Brand / Make</th>
                    <th className="py-3 px-4">Body Style</th>
                    <th className="py-3 px-4">Fuel Options</th>
                  </>
                )}
                {selectedType === 'FUEL_TYPES' && (
                  <>
                    <th className="py-3 px-4">Technical Specs</th>
                  </>
                )}
                {selectedType === 'PART_SECTIONS' && (
                  <>
                    <th className="py-3 px-4">Vehicle Quadrant</th>
                  </>
                )}
                {selectedType === 'INSURERS' && (
                  <>
                    <th className="py-3 px-4">IRDAI Reg No</th>
                    <th className="py-3 px-4">GSTIN</th>
                    <th className="py-3 px-4">Claims Portal</th>
                  </>
                )}
                {selectedType === 'DOCUMENT_TYPES' && (
                  <>
                    <th className="py-3 px-4">Mandatory</th>
                    <th className="py-3 px-4">Max Size</th>
                    <th className="py-3 px-4">Formats</th>
                  </>
                )}
                {selectedType === 'STATES' && (
                  <>
                    <th className="py-3 px-4">GST Prefix</th>
                    <th className="py-3 px-4">RTO Series</th>
                  </>
                )}
                {selectedType === 'ALL' && (
                  <>
                    <th className="py-3 px-4">HSN / SAC</th>
                    <th className="py-3 px-4">GST Rate</th>
                    <th className="py-3 px-4">Base Rate</th>
                  </>
                )}
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60 font-medium">
              {filteredMasters.length === 0 ? (
                <tr>
                  <td colSpan={10} className="py-12 text-center text-slate-500">
                    No {currentMeta.title.toLowerCase()} match your search criteria.
                  </td>
                </tr>
              ) : (
                filteredMasters.map((m) => (
                  <tr key={m.id} className="hover:bg-zinc-800/40 transition">
                    {/* Code */}
                    <td className="py-3 px-4 font-mono font-bold text-cyan-400">
                      {m.code}
                    </td>

                    {/* Name & Translations */}
                    <td className="py-3 px-4 text-white">
                      <div className="font-semibold text-xs leading-tight">{m.name}</div>
                      {m.translations?.hi?.name && (
                        <div className="inline-flex items-center gap-1 mt-1 px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20 text-[10px] font-medium">
                          <span className="font-bold">हि:</span>
                          <span>{m.translations.hi.name}</span>
                        </div>
                      )}
                      {m.content && (
                        <div className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">
                          {m.content}
                        </div>
                      )}
                    </td>

                    {/* ALL view: Content Type Badge */}
                    {selectedType === 'ALL' && (
                      <td className="py-3 px-4">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-indigo-500/15 text-indigo-300 border border-indigo-500/20">
                          {m.contentType}
                        </span>
                      </td>
                    )}

                    {/* Category */}
                    <td className="py-3 px-4 text-slate-300">
                      {m.category || '—'}
                    </td>

                    {/* PARTS Specific Cells */}
                    {selectedType === 'PARTS' && (
                      <>
                        <td className="py-3 px-4 text-slate-300">
                          <div className="text-[11px] font-medium text-white">{m.attributes?.material || 'METALLIC'}</div>
                          <div className="text-[10px] text-slate-400 font-mono">{m.attributes?.section || 'GENERAL'}</div>
                        </td>
                        <td className="py-3 px-4 font-mono text-amber-300 font-semibold">
                          {m.attributes?.defaultDepreciationPct !== undefined ? `${m.attributes.defaultDepreciationPct}%` : '0%'}
                        </td>
                        <td className="py-3 px-4 font-mono text-slate-300">
                          {m.hsnSac || '8708'}
                        </td>
                        <td className="py-3 px-4 font-mono text-slate-300">
                          {m.gstRate !== undefined ? `${m.gstRate}%` : '18%'}
                        </td>
                        <td className="py-3 px-4 font-mono font-bold text-emerald-400">
                          {m.basePrice ? `₹ ${m.basePrice.toFixed(2)}` : '—'}
                        </td>
                      </>
                    )}

                    {/* SERVICES Specific Cells */}
                    {selectedType === 'SERVICES' && (
                      <>
                        <td className="py-3 px-4 font-mono text-slate-300">
                          {m.hsnSac || '998714'}
                        </td>
                        <td className="py-3 px-4 font-mono text-slate-300">
                          {m.gstRate !== undefined ? `${m.gstRate}%` : '18%'}
                        </td>
                        <td className="py-3 px-4 font-mono font-bold text-emerald-400">
                          {m.basePrice ? `₹ ${m.basePrice.toFixed(2)}` : '—'}
                        </td>
                      </>
                    )}

                    {/* MAKES Specific Cells */}
                    {selectedType === 'MAKES' && (
                      <>
                        <td className="py-3 px-4 text-slate-300">
                          {m.attributes?.origin || 'India / Global'}
                        </td>
                        <td className="py-3 px-4 font-mono text-cyan-300">
                          {m.attributes?.tier || 'Tier 1 OEM'}
                        </td>
                      </>
                    )}

                    {/* MODELS Specific Cells */}
                    {selectedType === 'MODELS' && (
                      <>
                        <td className="py-3 px-4 font-semibold text-white">
                          {m.attributes?.makeCode || 'MARUTI'}
                        </td>
                        <td className="py-3 px-4 text-slate-300">
                          {m.attributes?.bodyType || 'Hatchback'}
                        </td>
                        <td className="py-3 px-4 text-slate-300 text-[10px] font-mono">
                          {Array.isArray(m.attributes?.fuels) ? m.attributes.fuels.join(', ') : 'Petrol, CNG'}
                        </td>
                      </>
                    )}

                    {/* FUEL_TYPES Specific Cells */}
                    {selectedType === 'FUEL_TYPES' && (
                      <td className="py-3 px-4 text-slate-300 text-[10px] font-mono">
                        {m.attributes?.voltageRange ? `Voltage: ${m.attributes.voltageRange} (${m.attributes?.batteryChemistry || 'LFP'})` : 'Internal Combustion Engine'}
                      </td>
                    )}

                    {/* PART_SECTIONS Specific Cells */}
                    {selectedType === 'PART_SECTIONS' && (
                      <td className="py-3 px-4 text-slate-300">
                        {m.attributes?.quadrant || 'Vehicle Body Quadrant'}
                      </td>
                    )}

                    {/* INSURERS Specific Cells */}
                    {selectedType === 'INSURERS' && (
                      <>
                        <td className="py-3 px-4 font-mono text-slate-300">
                          {m.attributes?.irdaiCode || 'IRDAI/NL-01'}
                        </td>
                        <td className="py-3 px-4 font-mono text-slate-300">
                          {m.attributes?.gstin || '07AABCU9603R1ZX'}
                        </td>
                        <td className="py-3 px-4">
                          {m.attributes?.portalUrl ? (
                            <a
                              href={m.attributes.portalUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-cyan-400 hover:text-cyan-300 inline-flex items-center gap-1 font-mono text-[10px]"
                            >
                              <span>Portal</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          ) : (
                            <span className="text-slate-500">—</span>
                          )}
                        </td>
                      </>
                    )}

                    {/* DOCUMENT_TYPES Specific Cells */}
                    {selectedType === 'DOCUMENT_TYPES' && (
                      <>
                        <td className="py-3 px-4">
                          {m.attributes?.mandatoryForClaim ? (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded-full border border-rose-500/20">
                              <AlertCircle className="w-3 h-3" />
                              <span>Mandatory</span>
                            </span>
                          ) : (
                            <span className="text-slate-400 text-[10px]">Optional</span>
                          )}
                        </td>
                        <td className="py-3 px-4 font-mono text-slate-300">
                          {m.attributes?.maxFileSizeMb ? `${m.attributes.maxFileSizeMb} MB` : '10 MB'}
                        </td>
                        <td className="py-3 px-4 font-mono text-[10px] text-slate-400">
                          {Array.isArray(m.attributes?.acceptedFormats) ? m.attributes.acceptedFormats.join(', ') : 'PDF, JPG'}
                        </td>
                      </>
                    )}

                    {/* STATES Specific Cells */}
                    {selectedType === 'STATES' && (
                      <>
                        <td className="py-3 px-4 font-mono font-bold text-cyan-300">
                          {m.attributes?.gstPrefix || '—'}
                        </td>
                        <td className="py-3 px-4 font-mono text-[10px] text-slate-400 truncate max-w-xs">
                          {Array.isArray(m.attributes?.rtoSeries) ? m.attributes.rtoSeries.slice(0, 4).join(', ') + '...' : '—'}
                        </td>
                      </>
                    )}

                    {/* ALL fallback cells */}
                    {selectedType === 'ALL' && (
                      <>
                        <td className="py-3 px-4 font-mono text-slate-300">
                          {m.hsnSac || '—'}
                        </td>
                        <td className="py-3 px-4 font-mono text-slate-300">
                          {m.gstRate !== undefined ? `${m.gstRate}%` : '—'}
                        </td>
                        <td className="py-3 px-4 font-mono font-bold text-emerald-400">
                          {m.basePrice ? `₹ ${m.basePrice.toFixed(2)}` : '—'}
                        </td>
                      </>
                    )}

                    {/* Status */}
                    <td className="py-3 px-4">
                      <button
                        onClick={() => handleToggleActive(m.id)}
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold cursor-pointer transition ${
                          m.isActive
                            ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                            : 'bg-zinc-800 text-slate-500 border border-zinc-700'
                        }`}
                      >
                        {m.isActive ? (
                          <>
                            <CheckCircle2 className="w-3 h-3" />
                            <span>Active</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-3 h-3" />
                            <span>Inactive</span>
                          </>
                        )}
                      </button>
                    </td>

                    {/* Actions */}
                    <td className="py-3 px-4 text-right space-x-1.5">
                      <button
                        onClick={() => {
                          setTranslationItem(m);
                          setIsTranslationOpen(true);
                        }}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-amber-300 hover:bg-amber-500/10 transition cursor-pointer"
                        title="Multi-language Translation (Hindi)"
                      >
                        <Globe className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => {
                          setEditingItem(m);
                          setIsModalOpen(true);
                        }}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-zinc-800 transition cursor-pointer"
                        title="Edit Master"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(m.id, m.name)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition cursor-pointer"
                        title="Delete Master"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer Count */}
        <div className="px-6 py-3 border-t border-zinc-800/80 bg-zinc-950/50 flex justify-between items-center text-[11px] text-slate-400">
          <span>Showing {filteredMasters.length} of {masters.length} {currentMeta.title.toLowerCase()}</span>
          <span>Polymorphic Masters Engine v2.0</span>
        </div>
      </div>

      {/* Add / Edit Modal */}
      <MasterModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        editingItem={editingItem}
        defaultContentType={selectedType === 'ALL' ? 'PARTS' : selectedType}
      />

      {/* Multi-language Translation Modal */}
      <TranslationModal
        isOpen={isTranslationOpen}
        onClose={() => {
          setIsTranslationOpen(false);
          setTranslationItem(null);
        }}
        item={translationItem}
        onSaveTranslation={handleSaveTranslation}
      />
    </div>
  );
};
