import { MasterContentType, MasterItem } from '../types';

const MASTERS_STORAGE_KEY = 'motoclaimerp_super_masters_v1';

export const INITIAL_MASTERS: MasterItem[] = [
  // ==========================================
  // 1. PARTS (content_type: PARTS)
  // ==========================================
  {
    id: 'mst-part-01',
    contentType: 'PARTS',
    code: '71711M55R00',
    name: 'Front Bumper Upper Cover',
    category: 'Body Outer Parts',
    hsnSac: '8708',
    gstRate: 18,
    basePrice: 2150.00,
    attributes: { material: 'PLASTIC', section: 'FRONT_END', defaultDepreciationPct: 50 },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-part-02',
    contentType: 'PARTS',
    code: '35120M55R00',
    name: 'Headlamp Assembly Right Hand (RH)',
    category: 'Electrical & Lighting',
    hsnSac: '8708',
    gstRate: 18,
    basePrice: 3850.00,
    attributes: { material: 'GLASS_PLASTIC', section: 'FRONT_END', defaultDepreciationPct: 0 },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-part-03',
    contentType: 'PARTS',
    code: '35320M55R00',
    name: 'Headlamp Assembly Left Hand (LH)',
    category: 'Electrical & Lighting',
    hsnSac: '8708',
    gstRate: 18,
    basePrice: 3850.00,
    attributes: { material: 'GLASS_PLASTIC', section: 'FRONT_END', defaultDepreciationPct: 0 },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-part-04',
    contentType: 'PARTS',
    code: '57300M55R00',
    name: 'Engine Hood / Bonnet Panel',
    category: 'Sheet Metal',
    hsnSac: '8708',
    gstRate: 18,
    basePrice: 5400.00,
    attributes: { material: 'METALLIC', section: 'HOOD_COWL', defaultDepreciationPct: 20 },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-part-05',
    contentType: 'PARTS',
    code: '57611M55R00',
    name: 'Front Fender Right Hand (RH)',
    category: 'Sheet Metal',
    hsnSac: '8708',
    gstRate: 18,
    basePrice: 1980.00,
    attributes: { material: 'METALLIC', section: 'FRONT_RH', defaultDepreciationPct: 20 },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-part-06',
    contentType: 'PARTS',
    code: '84510M55R00',
    name: 'Front Windshield Glass (Laminated)',
    category: 'Glassware',
    hsnSac: '8708',
    gstRate: 18,
    basePrice: 4200.00,
    attributes: { material: 'GLASS', section: 'FRONT_END', defaultDepreciationPct: 0 },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-part-07',
    contentType: 'PARTS',
    code: '17700M55R00',
    name: 'Engine Radiator Assembly',
    category: 'Cooling System',
    hsnSac: '8708',
    gstRate: 18,
    basePrice: 3100.00,
    attributes: { material: 'METALLIC', section: 'ENGINE_BAY', defaultDepreciationPct: 20 },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-part-08',
    contentType: 'PARTS',
    code: '71811M55R00',
    name: 'Rear Bumper Cover',
    category: 'Body Outer Parts',
    hsnSac: '8708',
    gstRate: 18,
    basePrice: 2450.00,
    attributes: { material: 'PLASTIC', section: 'REAR_END', defaultDepreciationPct: 50 },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },

  // ==========================================
  // 2. SERVICES (content_type: SERVICES)
  // ==========================================
  {
    id: 'mst-srv-01',
    contentType: 'SERVICES',
    code: 'LBR-DNT-FBM',
    name: 'Front Bumper Denting & Realignment',
    category: 'Denting',
    hsnSac: '998714',
    gstRate: 18,
    basePrice: 850.00,
    attributes: { standardHours: 2.0, skillLevel: 'MEDIUM' },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-srv-02',
    contentType: 'SERVICES',
    code: 'LBR-PNT-FBM',
    name: 'Front Bumper Painting (2K Polyurethane Finish)',
    category: 'Painting',
    hsnSac: '998714',
    gstRate: 18,
    basePrice: 2200.00,
    attributes: { standardHours: 3.5, skillLevel: 'HIGH', ovenBake: true },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-srv-03',
    contentType: 'SERVICES',
    code: 'LBR-DNT-FND',
    name: 'Front Fender Denting & Repositioning',
    category: 'Denting',
    hsnSac: '998714',
    gstRate: 18,
    basePrice: 950.00,
    attributes: { standardHours: 2.5, skillLevel: 'MEDIUM' },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-srv-04',
    contentType: 'SERVICES',
    code: 'LBR-PNT-FND',
    name: 'Front Fender Painting (Clear Coat Finish)',
    category: 'Painting',
    hsnSac: '998714',
    gstRate: 18,
    basePrice: 2200.00,
    attributes: { standardHours: 3.0, skillLevel: 'HIGH', ovenBake: true },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-srv-05',
    contentType: 'SERVICES',
    code: 'LBR-MEC-RAD',
    name: 'Radiator & Condenser Dismantling and Refitting',
    category: 'Mechanical',
    hsnSac: '998714',
    gstRate: 18,
    basePrice: 1200.00,
    attributes: { standardHours: 3.0, skillLevel: 'HIGH', coolantRefill: true },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-srv-06',
    contentType: 'SERVICES',
    code: 'LBR-GLS-WND',
    name: 'Windshield Removal & High-Bond Urethane Pasting',
    category: 'Glass Replacement',
    hsnSac: '998714',
    gstRate: 18,
    basePrice: 1100.00,
    attributes: { standardHours: 2.0, skillLevel: 'HIGH' },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },

  // ==========================================
  // 3. MAKES / BRANDS (content_type: MAKES)
  // ==========================================
  {
    id: 'mst-make-01',
    contentType: 'MAKES',
    code: 'MARUTI',
    name: 'Maruti Suzuki India Limited',
    category: 'Passenger Vehicles',
    attributes: { originCountry: 'India / Japan', marketSharePct: 41.5, helpline: '1800 102 1800' },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-make-02',
    contentType: 'MAKES',
    code: 'HYUNDAI',
    name: 'Hyundai Motor India',
    category: 'Passenger Vehicles',
    attributes: { originCountry: 'South Korea', marketSharePct: 14.8, helpline: '1800 11 4645' },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-make-03',
    contentType: 'MAKES',
    code: 'TATA',
    name: 'Tata Motors Passenger Vehicles',
    category: 'Passenger Vehicles',
    attributes: { originCountry: 'India', marketSharePct: 13.9, helpline: '1800 209 8282' },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-make-04',
    contentType: 'MAKES',
    code: 'MAHINDRA',
    name: 'Mahindra & Mahindra Auto',
    category: 'Utility Vehicles & SUVs',
    attributes: { originCountry: 'India', marketSharePct: 11.2, helpline: '1800 209 6006' },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-make-05',
    contentType: 'MAKES',
    code: 'TOYOTA',
    name: 'Toyota Kirloskar Motor',
    category: 'Passenger Vehicles',
    attributes: { originCountry: 'Japan', marketSharePct: 6.4, helpline: '1800 425 0001' },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-make-06',
    contentType: 'MAKES',
    code: 'KIA',
    name: 'Kia India Private Limited',
    category: 'Passenger Vehicles',
    attributes: { originCountry: 'South Korea', marketSharePct: 5.6, helpline: '1800 108 5000' },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },

  // ==========================================
  // 4. MODELS / VARIANTS (content_type: MODELS)
  // ==========================================
  {
    id: 'mst-model-01',
    contentType: 'MODELS',
    code: 'SWIFT',
    name: 'Swift (4th Gen & Earlier)',
    category: 'Hatchback',
    attributes: { makeCode: 'MARUTI', engineCapacityCc: 1197, segment: 'B1', popularVariants: ['LXI', 'VXI', 'ZXI', 'ZXI+'] },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-model-02',
    contentType: 'MODELS',
    code: 'BALENO',
    name: 'Baleno / Glanza',
    category: 'Premium Hatchback',
    attributes: { makeCode: 'MARUTI', engineCapacityCc: 1197, segment: 'B2', popularVariants: ['Sigma', 'Delta', 'Zeta', 'Alpha'] },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-model-03',
    contentType: 'MODELS',
    code: 'CRETA',
    name: 'Creta (Facelift & Modern)',
    category: 'Compact SUV',
    attributes: { makeCode: 'HYUNDAI', engineCapacityCc: 1497, segment: 'SUV', popularVariants: ['E', 'EX', 'S(O)', 'SX', 'SX(O)'] },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-model-04',
    contentType: 'MODELS',
    code: 'NEXON',
    name: 'Nexon / Nexon EV',
    category: 'Compact SUV',
    attributes: { makeCode: 'TATA', engineCapacityCc: 1199, segment: 'SUV', popularVariants: ['Smart', 'Pure', 'Creative', 'Fearless'] },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-model-05',
    contentType: 'MODELS',
    code: 'THAR',
    name: 'Thar / Thar Roxx (3-Door & 5-Door)',
    category: '4x4 Off-Road SUV',
    attributes: { makeCode: 'MAHINDRA', engineCapacityCc: 1997, segment: 'SUV-4x4', popularVariants: ['AX(O)', 'LX', 'MX', 'AX7L'] },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },

  // ==========================================
  // 5. FUEL TYPES (content_type: FUEL_TYPES)
  // ==========================================
  {
    id: 'mst-fuel-01',
    contentType: 'FUEL_TYPES',
    code: 'PETROL',
    name: 'Petrol / Gasoline (E20 Compliant)',
    category: 'Internal Combustion',
    attributes: { emissionNorm: 'BS-VI Stage 2', ethanolBlendPct: 20 },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-fuel-02',
    contentType: 'FUEL_TYPES',
    code: 'DIESEL',
    name: 'Diesel (Ultra Low Sulphur)',
    category: 'Internal Combustion',
    attributes: { emissionNorm: 'BS-VI Stage 2', scrAdBlueRequired: true },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-fuel-03',
    contentType: 'FUEL_TYPES',
    code: 'CNG',
    name: 'Compressed Natural Gas (Bi-Fuel)',
    category: 'Gaseous Fuel',
    attributes: { hydroTestingCadenceYears: 3, tankType: 'Type-1/Type-2' },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-fuel-04',
    contentType: 'FUEL_TYPES',
    code: 'EV',
    name: 'Battery Electric Vehicle (Pure EV)',
    category: 'Zero Emission',
    attributes: { batteryChemistries: ['LFP', 'NMC'], voltageRange: '350V - 800V' },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-fuel-05',
    contentType: 'FUEL_TYPES',
    code: 'STRONG_HYBRID',
    name: 'Strong Self-Charging Hybrid Electric (SHEV)',
    category: 'Hybrid',
    attributes: { regenerativeBraking: true, motorAssistKw: '40-80kW' },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },

  // ==========================================
  // 6. PART SECTIONS (content_type: PART_SECTIONS)
  // ==========================================
  {
    id: 'mst-sec-01',
    contentType: 'PART_SECTIONS',
    code: 'FRONT_END',
    name: 'Front End (Bumper, Grille, Radiator Support)',
    category: 'Front Body',
    attributes: { impactZone: 'CRITICAL_PRIMARY', visualInspectionRequired: true },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-sec-02',
    contentType: 'PART_SECTIONS',
    code: 'HOOD_COWL',
    name: 'Hood / Bonnet & Cowl Panel',
    category: 'Front Body',
    attributes: { impactZone: 'HEAD_ON', visualInspectionRequired: true },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-sec-03',
    contentType: 'PART_SECTIONS',
    code: 'SIDE_RH',
    name: 'Right Side (Fender, Doors, Running Board, Quarter Panel)',
    category: 'Side Body',
    attributes: { impactZone: 'SIDE_IMPACT_RIGHT', visualInspectionRequired: true },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-sec-04',
    contentType: 'PART_SECTIONS',
    code: 'SIDE_LH',
    name: 'Left Side (Fender, Doors, Running Board, Quarter Panel)',
    category: 'Side Body',
    attributes: { impactZone: 'SIDE_IMPACT_LEFT', visualInspectionRequired: true },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-sec-05',
    contentType: 'PART_SECTIONS',
    code: 'REAR_END',
    name: 'Rear End (Bumper, Tailgate, Boot Floor, Rear Lights)',
    category: 'Rear Body',
    attributes: { impactZone: 'REAR_COLLISION', visualInspectionRequired: true },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-sec-06',
    contentType: 'PART_SECTIONS',
    code: 'UNDERBODY_SUSP',
    name: 'Underbody, Chassis Frame & Suspension',
    category: 'Chassis & Structural',
    attributes: { impactZone: 'STRUCTURAL_SAFETY', wheelAlignmentMandatory: true },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-sec-07',
    contentType: 'PART_SECTIONS',
    code: 'ENGINE_BAY',
    name: 'Engine Compartment & Powertrain Auxiliaries',
    category: 'Mechanical Subsystems',
    attributes: { impactZone: 'UNDERHOOD', pressureTestingMandatory: true },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },

  // ==========================================
  // 7. INSURANCE COMPANIES (content_type: INSURERS)
  // ==========================================
  {
    id: 'mst-ins-01',
    contentType: 'INSURERS',
    code: 'ICICI_LOMBARD',
    name: 'ICICI Lombard General Insurance Co. Ltd.',
    category: 'Private General Insurer',
    attributes: {
      gstin: '27AAACI2714H1ZT',
      placeOfSupply: '27',
      portalUrl: 'https://claims.icicilombard.com',
      claimEmail: 'claims@icicilombard.com',
      contactPhone: '1800 2666',
      contactPerson: 'Central Motor Claims Hub',
      address: 'ICICI Lombard House, 414 Veer Savarkar Marg, Prabhadevi, Mumbai 400025',
      cashlessTieUp: true,
    },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-ins-02',
    contentType: 'INSURERS',
    code: 'HDFC_ERGO',
    name: 'HDFC ERGO General Insurance Co. Ltd.',
    category: 'Private General Insurer',
    attributes: {
      gstin: '27AABCH1428P1Z8',
      placeOfSupply: '27',
      portalUrl: 'https://hdfcergo.com/claims',
      claimEmail: 'care@hdfcergo.com',
      contactPhone: '022 6234 6234',
      contactPerson: 'Motor Claims Servicing Desk',
      address: 'D-301, 3rd Floor, Lotus Park, Kanjurmarg (East), Mumbai 400078',
      cashlessTieUp: true,
    },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-ins-03',
    contentType: 'INSURERS',
    code: 'BAJAJ_ALLIANZ',
    name: 'Bajaj Allianz General Insurance Co. Ltd.',
    category: 'Private General Insurer',
    attributes: {
      gstin: '27AABCB0518N1ZU',
      placeOfSupply: '27',
      portalUrl: 'https://bajajallianz.com/motor-claims',
      claimEmail: 'customercare@bajajallianz.co.in',
      contactPhone: '1800 209 5858',
      contactPerson: 'Auto Claim Cell',
      address: 'GE Plaza, Airport Road, Yerwada, Pune 411006',
      cashlessTieUp: true,
    },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-ins-04',
    contentType: 'INSURERS',
    code: 'TATA_AIG',
    name: 'Tata AIG General Insurance Co. Ltd.',
    category: 'Private General Insurer',
    attributes: {
      gstin: '27AABCT2718E1ZR',
      placeOfSupply: '27',
      portalUrl: 'https://tataaig.com/claims',
      claimEmail: 'customersupport@tataaig.com',
      contactPhone: '1800 266 7780',
      contactPerson: 'Surveyor Support Team',
      address: 'Peninsula Business Park, Tower A, Lower Parel, Mumbai 400013',
      cashlessTieUp: true,
    },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-ins-05',
    contentType: 'INSURERS',
    code: 'NEW_INDIA',
    name: 'The New India Assurance Co. Ltd. (PSU)',
    category: 'Public Sector Undertaking (PSU)',
    attributes: {
      gstin: '27AAACN0123M1ZX',
      placeOfSupply: '27',
      portalUrl: 'https://newindia.co.in/portal',
      claimEmail: 'tech.claims@newindia.co.in',
      contactPhone: '1800 209 1415',
      contactPerson: 'Divisional Claim Office',
      address: '87, M.G. Road, Fort, Mumbai 400001',
      cashlessTieUp: true,
    },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-ins-06',
    contentType: 'INSURERS',
    code: 'DIGIT',
    name: 'Go Digit General Insurance Ltd.',
    category: 'Digital-First Insurer',
    attributes: {
      gstin: '29AAGCG6123M1ZP',
      placeOfSupply: '29',
      portalUrl: 'https://godigit.com/claims',
      claimEmail: 'hello@godigit.com',
      contactPhone: '1800 258 5956',
      contactPerson: 'Digital Assessment Desk',
      address: 'Atlantis, 95, 4th B Cross Road, Koramangala, Bengaluru 560095',
      cashlessTieUp: true,
    },
    isActive: true,
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  // ==========================================
  // 8. DOCUMENT TYPES (content_type: DOCUMENT_TYPES)
  // ==========================================
  {
    id: 'mst-doc-01',
    contentType: 'DOCUMENT_TYPES',
    code: 'RC_BOOK',
    name: 'Vehicle Registration Certificate (RC)',
    content: 'Registration certificate front and back page',
    category: 'Vehicle Identity',
    attributes: { mandatoryForClaim: true, maxFileSizeMb: 10, acceptedFormats: ['PDF', 'JPG', 'PNG'] },
    isActive: true,
    sortIndex: 1,
    translations: { hi: { name: 'वाहन पंजीयन प्रमाण पत्र (RC)' } },
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-doc-02',
    contentType: 'DOCUMENT_TYPES',
    code: 'POLICY_SCHEDULE',
    name: 'Insurance Policy Schedule Certificate',
    content: 'Active motor insurance policy schedule with OD & TP covers',
    category: 'Insurance Compliance',
    attributes: { mandatoryForClaim: true, maxFileSizeMb: 10, acceptedFormats: ['PDF', 'JPG', 'PNG'] },
    isActive: true,
    sortIndex: 2,
    translations: { hi: { name: 'बीमा पॉलिसी अनुसूची' } },
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-doc-03',
    contentType: 'DOCUMENT_TYPES',
    code: 'DRIVING_LICENSE',
    name: 'Driving License of Driver at Accident',
    content: 'Valid driving license matching vehicle class',
    category: 'Legal & Driver',
    attributes: { mandatoryForClaim: true, maxFileSizeMb: 5, acceptedFormats: ['JPG', 'PNG', 'PDF'] },
    isActive: true,
    sortIndex: 3,
    translations: { hi: { name: 'ड्राइविंग लाइसेंस (DL)' } },
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-doc-04',
    contentType: 'DOCUMENT_TYPES',
    code: 'CLAIM_FORM',
    name: 'Signed Motor Claim Form',
    content: 'Duly filled & signed claim intimation form by insured',
    category: 'Insurance Compliance',
    attributes: { mandatoryForClaim: true, maxFileSizeMb: 10, acceptedFormats: ['PDF', 'JPG'] },
    isActive: true,
    sortIndex: 4,
    translations: { hi: { name: 'दावा सूचना प्रपत्र' } },
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-doc-05',
    contentType: 'DOCUMENT_TYPES',
    code: 'SURVEYOR_REPORT',
    name: 'Surveyor Assessment / Final Survey Report',
    content: 'Detailed parts liability & labour assessment by IRDA surveyor',
    category: 'Insurance Assessment',
    attributes: { mandatoryForClaim: true, maxFileSizeMb: 15, acceptedFormats: ['PDF'] },
    isActive: true,
    sortIndex: 5,
    translations: { hi: { name: 'सर्वेयर निरीक्षण रिपोर्ट' } },
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-doc-06',
    contentType: 'DOCUMENT_TYPES',
    code: 'SATISFACTION_VOUCHER',
    name: 'Satisfaction Voucher / Delivery Receipt',
    content: 'Vehicle discharge & repair satisfaction confirmation',
    category: 'Delivery & Release',
    attributes: { mandatoryForClaim: true, maxFileSizeMb: 5, acceptedFormats: ['PDF', 'JPG'] },
    isActive: true,
    sortIndex: 6,
    translations: { hi: { name: 'संतुष्टि वाउचर / वाहन डिलीवरी रसीद' } },
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },

  // ==========================================
  // 9. STATES (content_type: STATES)
  // ==========================================
  {
    id: 'mst-st-01',
    contentType: 'STATES',
    code: '07-DELHI',
    name: 'Delhi (NCT)',
    category: 'North Zone',
    attributes: { stateCode: '07', gstPrefix: '07', rtoSeries: ['DL01', 'DL02', 'DL03', 'DL04', 'DL05', 'DL06', 'DL07', 'DL08', 'DL09', 'DL10', 'DL11', 'DL12', 'DL13', 'DL14'] },
    isActive: true,
    sortIndex: 1,
    translations: { hi: { name: 'दिल्ली (एनसीटी)' } },
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-st-02',
    contentType: 'STATES',
    code: '06-HARYANA',
    name: 'Haryana',
    category: 'North Zone',
    attributes: { stateCode: '06', gstPrefix: '06', rtoSeries: ['HR26', 'HR51', 'HR29', 'HR10', 'HR03', 'HR05', 'HR12'] },
    isActive: true,
    sortIndex: 2,
    translations: { hi: { name: 'हरियाणा' } },
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-st-03',
    contentType: 'STATES',
    code: '09-UP',
    name: 'Uttar Pradesh',
    category: 'North Zone',
    attributes: { stateCode: '09', gstPrefix: '09', rtoSeries: ['UP14', 'UP16', 'UP32', 'UP78', 'UP70', 'UP80'] },
    isActive: true,
    sortIndex: 3,
    translations: { hi: { name: 'उत्तर प्रदेश' } },
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-st-04',
    contentType: 'STATES',
    code: '08-RAJASTHAN',
    name: 'Rajasthan',
    category: 'North Zone',
    attributes: { stateCode: '08', gstPrefix: '08', rtoSeries: ['RJ14', 'RJ45', 'RJ19', 'RJ27', 'RJ02'] },
    isActive: true,
    sortIndex: 4,
    translations: { hi: { name: 'राजस्थान' } },
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-st-05',
    contentType: 'STATES',
    code: '27-MAHARASHTRA',
    name: 'Maharashtra',
    category: 'West Zone',
    attributes: { stateCode: '27', gstPrefix: '27', rtoSeries: ['MH01', 'MH02', 'MH03', 'MH04', 'MH12', 'MH14'] },
    isActive: true,
    sortIndex: 5,
    translations: { hi: { name: 'महाराष्ट्र' } },
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-st-06',
    contentType: 'STATES',
    code: '29-KARNATAKA',
    name: 'Karnataka',
    category: 'South Zone',
    attributes: { stateCode: '29', gstPrefix: '29', rtoSeries: ['KA01', 'KA02', 'KA03', 'KA04', 'KA05', 'KA51', 'KA53'] },
    isActive: true,
    sortIndex: 6,
    translations: { hi: { name: 'कर्नाटक' } },
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
  {
    id: 'mst-st-07',
    contentType: 'STATES',
    code: '24-GUJARAT',
    name: 'Gujarat',
    category: 'West Zone',
    attributes: { stateCode: '24', gstPrefix: '24', rtoSeries: ['GJ01', 'GJ02', 'GJ05', 'GJ06', 'GJ27'] },
    isActive: true,
    sortIndex: 7,
    translations: { hi: { name: 'गुजरात' } },
    createdAt: '2026-01-10T10:00:00Z',
    updatedAt: '2026-01-10T10:00:00Z',
  },
];

export const MasterService = {
  getAll(): MasterItem[] {
    const raw = localStorage.getItem(MASTERS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(MASTERS_STORAGE_KEY, JSON.stringify(INITIAL_MASTERS));
      return INITIAL_MASTERS;
    }
    try {
      return JSON.parse(raw);
    } catch {
      return INITIAL_MASTERS;
    }
  },

  getByContentType(contentType?: MasterContentType): MasterItem[] {
    const all = this.getAll();
    if (!contentType) return all;
    return all.filter(m => m.contentType === contentType);
  },

  saveAll(items: MasterItem[]) {
    localStorage.setItem(MASTERS_STORAGE_KEY, JSON.stringify(items));
  },

  create(item: Omit<MasterItem, 'id' | 'createdAt' | 'updatedAt'>): MasterItem {
    const all = this.getAll();
    const newItem: MasterItem = {
      ...item,
      id: 'mst-' + Date.now() + '-' + Math.random().toString(36).substr(2, 4),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    all.unshift(newItem);
    this.saveAll(all);
    return newItem;
  },

  update(id: string, updates: Partial<MasterItem>): MasterItem | null {
    const all = this.getAll();
    const idx = all.findIndex(m => m.id === id);
    if (idx === -1) return null;
    all[idx] = {
      ...all[idx],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    this.saveAll(all);
    return all[idx];
  },

  toggleActive(id: string): boolean {
    const all = this.getAll();
    const idx = all.findIndex(m => m.id === id);
    if (idx === -1) return false;
    all[idx].isActive = !all[idx].isActive;
    all[idx].updatedAt = new Date().toISOString();
    this.saveAll(all);
    return all[idx].isActive;
  },

  delete(id: string): boolean {
    const all = this.getAll();
    const filtered = all.filter(m => m.id !== id);
    if (filtered.length === all.length) return false;
    this.saveAll(filtered);
    return true;
  },

  saveTranslation(id: string, langCode: string, name: string, content?: string): boolean {
    const all = this.getAll();
    const idx = all.findIndex(m => m.id === id);
    if (idx === -1) return false;
    const currentTranslations = all[idx].translations || {};
    all[idx].translations = {
      ...currentTranslations,
      [langCode]: { name, content },
    };
    all[idx].updatedAt = new Date().toISOString();
    this.saveAll(all);
    return true;
  },

  async syncFromApi(): Promise<MasterItem[]> {
    try {
      const res = await fetch('/v2/masters');
      if (res.ok) {
        const json = await res.json();
        if (json && json.data && Array.isArray(json.data) && json.data.length > 0) {
          const apiItems: MasterItem[] = json.data.map((item: any) => ({
            id: item.id,
            contentType: item.contentType as MasterContentType,
            code: item.code,
            name: item.name,
            category: item.category || '',
            hsnSac: item.hsnSac || '',
            gstRate: item.gstRate || 18,
            basePrice: item.basePrice || 0,
            attributes: typeof item.attributes === 'string' ? JSON.parse(item.attributes) : (item.attributes || {}),
            isActive: item.isActive,
            createdAt: item.createdAt,
            updatedAt: item.updatedAt,
          }));
          this.saveAll(apiItems);
          return apiItems;
        }
      }
    } catch (err) {
      console.warn('Backend sync failed, falling back to local storage cache', err);
    }
    return this.getAll();
  },

  getContentTypeCounts(): Record<MasterContentType, number> {
    const all = this.getAll();
    const counts: any = {
      PARTS: 0,
      SERVICES: 0,
      MAKES: 0,
      MODELS: 0,
      FUEL_TYPES: 0,
      PART_SECTIONS: 0,
      INSURERS: 0,
      DOCUMENT_TYPES: 0,
      STATES: 0,
      CUSTOM: 0,
    };
    all.forEach(m => {
      counts[m.contentType] = (counts[m.contentType] || 0) + 1;
    });
    return counts;
  },
};
