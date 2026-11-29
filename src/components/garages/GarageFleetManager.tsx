import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Building2, Search, Plus, MapPin, Phone, Mail, CheckCircle2, FileText, Stamp } from 'lucide-react';

interface GarageFleetItem {
  id: string;
  code: string;
  name: string;
  legalName: string;
  gstin: string;
  city: string;
  stateCode: string;
  phone: string;
  email: string;
  activeSeriesPrefix: string;
  status: 'ACTIVE' | 'PENDING' | 'INACTIVE';
  totalInvoices: number;
}

const INITIAL_FLEET: GarageFleetItem[] = [
  {
    id: 'b0000000-0000-0000-0000-000000000001',
    code: 'BROTECH',
    name: 'Brotech Automotive Solutions',
    legalName: 'Brotech Motor Claim & Repair LLP',
    gstin: '07AAAAA0000A1Z5',
    city: 'New Delhi',
    stateCode: '07',
    phone: '+91 98765 43210',
    email: 'billing@brotechauto.com',
    activeSeriesPrefix: 'GBS/26-27/',
    status: 'ACTIVE',
    totalInvoices: 412,
  },
  {
    id: 'b0000000-0000-0000-0000-000000000002',
    code: 'OLDMALIK',
    name: 'Old Malik Motor Workshop',
    legalName: 'Malik Motors & Body Works Pvt Ltd',
    gstin: '07BBBBB1111B2Z6',
    city: 'New Delhi',
    stateCode: '07',
    phone: '+91 98111 22334',
    email: 'accounts@oldmalikmotor.com',
    activeSeriesPrefix: 'OMM/26-27/',
    status: 'ACTIVE',
    totalInvoices: 305,
  },
  {
    id: 'b0000000-0000-0000-0000-000000000003',
    code: 'APEX',
    name: 'Apex Autocare & Dent Works',
    legalName: 'Apex Motor Bodybuilders LLP',
    gstin: '06CCCCC2222C3Z7',
    city: 'Gurugram',
    stateCode: '06',
    phone: '+91 98222 44556',
    email: 'claims@apexautocare.com',
    activeSeriesPrefix: 'APX/26-27/',
    status: 'ACTIVE',
    totalInvoices: 278,
  },
  {
    id: 'b0000000-0000-0000-0000-000000000004',
    code: 'KAILASH',
    name: 'Kailash Bodyworks & Paint Lab',
    legalName: 'Kailash Auto Engineering Works',
    gstin: '09DDDDD3333D4Z8',
    city: 'Noida',
    stateCode: '09',
    phone: '+91 98333 55667',
    email: 'kailashbodyworks@gmail.com',
    activeSeriesPrefix: 'KBW/26-27/',
    status: 'ACTIVE',
    totalInvoices: 236,
  },
  {
    id: 'b0000000-0000-0000-0000-000000000005',
    code: 'ROYAL',
    name: 'Royal Auto Collision Center',
    legalName: 'Royal Auto Body Works Pvt Ltd',
    gstin: '06EEEEE4444E5Z9',
    city: 'Faridabad',
    stateCode: '06',
    phone: '+91 98444 66778',
    email: 'contact@royalcollision.in',
    activeSeriesPrefix: 'RAC/26-27/',
    status: 'ACTIVE',
    totalInvoices: 197,
  },
];

export const GarageFleetManager: React.FC = () => {
  const [fleet] = useState<GarageFleetItem[]>(INITIAL_FLEET);
  const [search, setSearch] = useState('');

  const filteredFleet = fleet.filter(g => 
    !search ||
    g.name.toLowerCase().includes(search.toLowerCase()) ||
    g.city.toLowerCase().includes(search.toLowerCase()) ||
    g.code.toLowerCase().includes(search.toLowerCase()) ||
    g.gstin.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-zinc-900/60 p-6 rounded-2xl border border-zinc-800 backdrop-blur-xl">
        <div>
          <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
            <Building2 className="w-6 h-6 text-cyan-400" />
            <span>Workshop Network & Fleet</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Registered bodyshop garages, GST compliance certificates, digital stamp setups, and statutory number series
          </p>
        </div>

        <div className="text-xs font-mono px-3 py-1.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-bold">
          {fleet.length} Registered Workshops
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search workshops by name, city, GSTIN, or code..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs sm:text-sm bg-zinc-900/90 border border-zinc-800 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
        />
      </div>

      {/* Fleet Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredFleet.map(g => (
          <div key={g.id} className="p-5 rounded-2xl bg-zinc-900/80 border border-zinc-800 shadow-xl flex flex-col justify-between hover:border-zinc-700 transition">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  {g.code}
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>{g.status}</span>
                </span>
              </div>

              <h3 className="font-bold text-sm text-white mt-3 leading-tight">{g.name}</h3>
              <p className="text-[11px] text-slate-400 mt-0.5">{g.legalName}</p>

              <div className="space-y-1.5 mt-3 pt-3 border-t border-zinc-800/80 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-slate-500" />
                  <span>{g.city} (State: {g.stateCode})</span>
                </div>
                <div className="flex items-center gap-2 font-mono text-[11px]">
                  <FileText className="w-3.5 h-3.5 text-slate-500" />
                  <span>GSTIN: {g.gstin}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-slate-500" />
                  <span>{g.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-slate-500" />
                  <span className="truncate">{g.email}</span>
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-zinc-800 flex items-center justify-between text-xs">
              <span className="text-slate-400">Series: <strong className="text-cyan-400 font-mono">{g.activeSeriesPrefix}</strong></span>
              <span className="text-emerald-400 font-bold font-mono">{g.totalInvoices} Invoices</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
