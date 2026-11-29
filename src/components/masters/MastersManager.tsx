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
  Shield,
  Tag,
  Globe,
  FileText,
  MapPin
} from 'lucide-react';
import { MasterContentType, MasterItem } from '../../types';
import { MasterService } from '../../services/masterService';
import { MasterModal } from './MasterModal';
import { TranslationModal } from './TranslationModal';

const CONTENT_TYPE_TABS: { type: MasterContentType | 'ALL'; label: string; icon: any }[] = [
  { type: 'ALL', label: 'All Masters', icon: Database },
  { type: 'PARTS', label: 'Parts Catalog', icon: Wrench },
  { type: 'SERVICES', label: 'Services & Labour', icon: Tag },
  { type: 'MAKES', label: 'Makes / Brands', icon: Car },
  { type: 'MODELS', label: 'Models & Variants', icon: Layers },
  { type: 'FUEL_TYPES', label: 'Fuel Types', icon: Fuel },
  { type: 'PART_SECTIONS', label: 'Part Sections', icon: Layers },
  { type: 'INSURERS', label: 'Insurers', icon: Shield },
  { type: 'DOCUMENT_TYPES', label: 'Document Types', icon: FileText },
  { type: 'STATES', label: 'States & UTs', icon: MapPin },
];

export const MastersManager: React.FC = () => {
  const { t } = useTranslation();

  const [masters, setMasters] = useState<MasterItem[]>(() => MasterService.getAll());
  const [selectedType, setSelectedType] = useState<MasterContentType | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MasterItem | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);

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

  // Filtered Masters
  const filteredMasters = useMemo(() => {
    return masters.filter((item) => {
      const matchesType = selectedType === 'ALL' || item.contentType === selectedType;
      const query = searchQuery.toLowerCase().trim();
      const matchesQuery = 
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.code.toLowerCase().includes(query) ||
        (item.category && item.category.toLowerCase().includes(query)) ||
        (item.hsnSac && item.hsnSac.toLowerCase().includes(query));

      return matchesType && matchesQuery;
    });
  }, [masters, selectedType, searchQuery]);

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
        <div>
          <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
            <Database className="w-6 h-6 text-cyan-400" />
            <span>{t('masters.title', 'Unified Platform Masters')}</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Polymorphic master catalog stored by <code className="text-cyan-300 font-mono">content_type</code> (Parts, Services, Makes, Models, Fuels, Sections, Insurers)
          </p>
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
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
            <span>{t('masters.addNew', 'Create Master Record')}</span>
          </button>
        </div>
      </div>

      {/* Content Type Filter Pills */}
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

      {/* Search Input Bar */}
      <div className="relative">
        <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={t('masters.searchPlaceholder', 'Search by code, title, category, or HSN/SAC...')}
          className="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs sm:text-sm bg-zinc-900/90 border border-zinc-800 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-3.5 top-3 text-xs text-slate-400 hover:text-white"
          >
            Clear
          </button>
        )}
      </div>

      {/* Masters Table */}
      <div className="bg-zinc-900/90 border border-zinc-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-zinc-800 bg-zinc-950/70 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4">Code / Part No</th>
                <th className="py-3 px-4">Title & Description</th>
                <th className="py-3 px-4">Content Type</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">HSN / SAC</th>
                <th className="py-3 px-4">GST Rate</th>
                <th className="py-3 px-4">Base Rate</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800/60 font-medium">
              {filteredMasters.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-12 text-center text-slate-500">
                    No master records match your search criteria.
                  </td>
                </tr>
              ) : (
                filteredMasters.map((m) => (
                  <tr key={m.id} className="hover:bg-zinc-800/40 transition">
                    <td className="py-3 px-4 font-mono font-bold text-cyan-400">
                      {m.code}
                    </td>
                    <td className="py-3 px-4 text-white">
                      <div className="font-semibold text-xs leading-tight">{m.name}</div>
                      {m.translations?.hi?.name && (
                        <div className="inline-flex items-center gap-1 mt-1 px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20 text-[10px] font-medium">
                          <span className="font-bold">हि:</span>
                          <span>{m.translations.hi.name}</span>
                        </div>
                      )}
                      {m.attributes && Object.keys(m.attributes).length > 0 && (
                        <div className="text-[10px] text-slate-400 font-mono mt-0.5 truncate max-w-xs">
                          {Object.entries(m.attributes)
                            .slice(0, 2)
                            .map(([k, v]) => `${k}: ${v}`)
                            .join(' | ')}
                        </div>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-indigo-500/15 text-indigo-300 border border-indigo-500/20">
                        {m.contentType}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-300">
                      {m.category || '—'}
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-300">
                      {m.hsnSac || '—'}
                    </td>
                    <td className="py-3 px-4 font-mono text-slate-300">
                      {m.gstRate !== undefined ? `${m.gstRate}%` : '—'}
                    </td>
                    <td className="py-3 px-4 font-mono font-bold text-emerald-400">
                      {m.basePrice ? `₹ ${m.basePrice.toFixed(2)}` : '—'}
                    </td>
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
                    <td className="py-3 px-4 text-right space-x-1.5">
                      <button
                        onClick={() => {
                          setTranslationItem(m);
                          setIsTranslationOpen(true);
                        }}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-amber-300 hover:bg-amber-500/10 transition"
                        title="Multi-language Translation (Hindi)"
                      >
                        <Globe className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => {
                          setEditingItem(m);
                          setIsModalOpen(true);
                        }}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-zinc-800 transition"
                        title="Edit Master"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(m.id, m.name)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition"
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
          <span>Showing {filteredMasters.length} of {masters.length} master entries</span>
          <span>Polymorphic Masters v2.0</span>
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
