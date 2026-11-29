import React, { useState, useEffect } from 'react';
import { X, Save, Database, Tag, Percent, DollarSign, Layers, Plus } from 'lucide-react';
import { MasterContentType, MasterItem } from '../../types';

interface MasterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (item: Omit<MasterItem, 'id' | 'createdAt' | 'updatedAt'>, id?: string) => void;
  editingItem?: MasterItem | null;
  defaultContentType?: MasterContentType;
}

export const MasterModal: React.FC<MasterModalProps> = ({
  isOpen,
  onClose,
  onSave,
  editingItem,
  defaultContentType = 'PARTS',
}) => {
  if (!isOpen) return null;

  const [contentType, setContentType] = useState<MasterContentType>(editingItem?.contentType || defaultContentType);
  const [code, setCode] = useState(editingItem?.code || '');
  const [name, setName] = useState(editingItem?.name || '');
  const [category, setCategory] = useState(editingItem?.category || '');
  const [hsnSac, setHsnSac] = useState(editingItem?.hsnSac || '');
  const [gstRate, setGstRate] = useState<number>(editingItem?.gstRate ?? 18);
  const [basePrice, setBasePrice] = useState<number>(editingItem?.basePrice ?? 0);
  const [isActive, setIsActive] = useState<boolean>(editingItem?.isActive ?? true);

  // Dynamic Content-Type specific attributes
  const [makeCode, setMakeCode] = useState(editingItem?.attributes?.makeCode || 'MARUTI');
  const [material, setMaterial] = useState(editingItem?.attributes?.material || 'METALLIC');
  const [section, setSection] = useState(editingItem?.attributes?.section || 'FRONT_END');
  const [gstin, setGstin] = useState(editingItem?.attributes?.gstin || '');
  const [claimEmail, setClaimEmail] = useState(editingItem?.attributes?.claimEmail || '');
  const [portalUrl, setPortalUrl] = useState(editingItem?.attributes?.portalUrl || '');

  useEffect(() => {
    if (editingItem) {
      setContentType(editingItem.contentType);
      setCode(editingItem.code);
      setName(editingItem.name);
      setCategory(editingItem.category || '');
      setHsnSac(editingItem.hsnSac || '');
      setGstRate(editingItem.gstRate ?? 18);
      setBasePrice(editingItem.basePrice ?? 0);
      setIsActive(editingItem.isActive);
      setMakeCode(editingItem.attributes?.makeCode || 'MARUTI');
      setMaterial(editingItem.attributes?.material || 'METALLIC');
      setSection(editingItem.attributes?.section || 'FRONT_END');
      setGstin(editingItem.attributes?.gstin || '');
      setClaimEmail(editingItem.attributes?.claimEmail || '');
      setPortalUrl(editingItem.attributes?.portalUrl || '');
    } else {
      setContentType(defaultContentType);
      setCode('');
      setName('');
      setCategory('');
      setHsnSac(defaultContentType === 'SERVICES' ? '998714' : '8708');
      setGstRate(18);
      setBasePrice(0);
      setIsActive(true);
    }
  }, [editingItem, defaultContentType]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const attributes: Record<string, any> = { ...editingItem?.attributes };
    if (contentType === 'MODELS') attributes.makeCode = makeCode;
    if (contentType === 'PARTS') {
      attributes.material = material;
      attributes.section = section;
    }
    if (contentType === 'INSURERS') {
      attributes.gstin = gstin;
      attributes.claimEmail = claimEmail;
      attributes.portalUrl = portalUrl;
    }

    onSave(
      {
        contentType,
        code: code.trim().toUpperCase(),
        name: name.trim(),
        category: category.trim(),
        hsnSac: hsnSac.trim(),
        gstRate: Number(gstRate),
        basePrice: Number(basePrice),
        attributes,
        isActive,
      },
      editingItem?.id
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div className="w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-zinc-800 flex items-center justify-between bg-zinc-950/60">
          <div className="flex items-center space-x-2.5">
            <Database className="w-5 h-5 text-cyan-400" />
            <h2 className="font-bold text-base text-white">
              {editingItem ? 'Edit Master Record' : 'Create New Master Record'}
            </h2>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-zinc-800">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto">
          {/* Content Type Selector */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Polymorphic Content Type (content_type)
            </label>
            <select
              value={contentType}
              onChange={(e) => setContentType(e.target.value as MasterContentType)}
              disabled={!!editingItem}
              className="w-full px-3 py-2 rounded-xl text-xs sm:text-sm bg-zinc-800 border border-zinc-700 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 cursor-pointer"
            >
              <option value="PARTS">PARTS — OEM Parts Catalog & Spares</option>
              <option value="SERVICES">SERVICES — Labour & Repair Operations</option>
              <option value="MAKES">MAKES — Vehicle Makes / Brands</option>
              <option value="MODELS">MODELS — Vehicle Models & Variants</option>
              <option value="FUEL_TYPES">FUEL_TYPES — Fuel Types (Petrol, EV, CNG)</option>
              <option value="PART_SECTIONS">PART_SECTIONS — Vehicle Part Areas / Sections</option>
              <option value="INSURERS">INSURERS — Insurance Companies</option>
              <option value="DOCUMENT_TYPES">DOCUMENT_TYPES — Claim Documents & KYC Types</option>
              <option value="STATES">STATES — States & Union Territories</option>
              <option value="CUSTOM">CUSTOM — Custom Master Entity</option>
            </select>
          </div>

          {/* Code & Name Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Unique Identifier / Code *
              </label>
              <input
                type="text"
                required
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="e.g. 71711M55R00 or MARUTI"
                className="w-full px-3 py-2 rounded-xl text-xs sm:text-sm bg-zinc-800 border border-zinc-700 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Display Name / Title *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Front Bumper Upper Cover"
                className="w-full px-3 py-2 rounded-xl text-xs sm:text-sm bg-zinc-800 border border-zinc-700 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>
          </div>

          {/* Category & HSN/SAC */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Category
              </label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="e.g. Body Outer, Denting, Compact SUV"
                className="w-full px-3 py-2 rounded-xl text-xs sm:text-sm bg-zinc-800 border border-zinc-700 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                HSN / SAC Code
              </label>
              <input
                type="text"
                value={hsnSac}
                onChange={(e) => setHsnSac(e.target.value)}
                placeholder="8708 for parts, 998714 for services"
                className="w-full px-3 py-2 rounded-xl text-xs sm:text-sm bg-zinc-800 border border-zinc-700 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 font-mono"
              />
            </div>
          </div>

          {/* Pricing & GST (for parts and services) */}
          {(contentType === 'PARTS' || contentType === 'SERVICES' || contentType === 'CUSTOM') && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-3 bg-zinc-950/40 rounded-xl border border-zinc-800/80">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Default Base Rate (₹)
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={basePrice}
                  onChange={(e) => setBasePrice(parseFloat(e.target.value) || 0)}
                  className="w-full px-3 py-2 rounded-xl text-xs sm:text-sm bg-zinc-800 border border-zinc-700 text-emerald-400 font-mono font-bold focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Applicable GST Rate (%)
                </label>
                <select
                  value={gstRate}
                  onChange={(e) => setGstRate(parseInt(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl text-xs sm:text-sm bg-zinc-800 border border-zinc-700 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                >
                  <option value={18}>18% (Standard Auto Parts & Labour)</option>
                  <option value={28}>28% (Luxury / Specific Auto Subsystems)</option>
                  <option value={12}>12% (Concessional)</option>
                  <option value={5}>5% (Basic)</option>
                  <option value={0}>0% (Exempt)</option>
                </select>
              </div>
            </div>
          )}

          {/* Insurer Details */}
          {contentType === 'INSURERS' && (
            <div className="space-y-3 p-3 bg-zinc-950/40 rounded-xl border border-zinc-800/80">
              <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider">Insurer Profile Metadata</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">GSTIN</label>
                  <input
                    type="text"
                    value={gstin}
                    onChange={(e) => setGstin(e.target.value.toUpperCase())}
                    placeholder="e.g. 27AAACI2714H1ZT"
                    className="w-full px-3 py-1.5 rounded-lg text-xs bg-zinc-800 border border-zinc-700 text-white font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-300 mb-1">Claim Desk Email</label>
                  <input
                    type="email"
                    value={claimEmail}
                    onChange={(e) => setClaimEmail(e.target.value)}
                    placeholder="claims@insurer.com"
                    className="w-full px-3 py-1.5 rounded-lg text-xs bg-zinc-800 border border-zinc-700 text-white"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Active Status Toggle */}
          <div className="flex items-center space-x-3 pt-2">
            <input
              type="checkbox"
              id="isActiveMaster"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="w-4 h-4 rounded text-cyan-500 focus:ring-cyan-500 bg-zinc-800 border-zinc-700 cursor-pointer"
            />
            <label htmlFor="isActiveMaster" className="text-xs font-semibold text-slate-300 cursor-pointer">
              Active in Platform Dropdowns & Catalog
            </label>
          </div>

          {/* Submit Buttons */}
          <div className="pt-4 border-t border-zinc-800 flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-white bg-zinc-800 hover:bg-zinc-700 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 flex items-center space-x-1.5 shadow-lg shadow-cyan-500/20"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Record</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
