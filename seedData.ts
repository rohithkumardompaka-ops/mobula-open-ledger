export type PollutionCategory = 'Air' | 'River' | 'Industrial' | 'Landfill' | 'Wetland';
export type SeverityLevel = 'Severe' | 'High' | 'Moderate' | 'Low';
export type TicketStatus =
  | 'Reported'
  | 'Under review'
  | 'Verified'
  | 'Action taken'
  | 'Stalled'
  | 'Completed'
  | 'Under monitoring';
export type Duration = 'Recent (< 1 Year)' | '1-5 Years' | '> 5 Years' | 'Decades';
export type Scale = 'Massive' | 'Large' | 'Localized';
export type Region = 'North' | 'South' | 'East' | 'West' | 'Central' | 'Northeast';
export type TimelineStage =
  | 'Reported'
  | 'Acknowledged'
  | 'Assessment ordered'
  | 'Assessed'
  | 'Plan prepared'
  | 'Funded'
  | 'Work started'
  | 'Work finished'
  | 'Under monitoring';

export interface Initiative {
  id: string;
  name: string;
  organization: string;
  type: 'Government' | 'Court' | 'Research' | 'Municipal' | 'Industry';
  status: 'Ongoing' | 'Stalled' | 'Completed' | 'Planned';
  yearStarted: number;
  description: string;
  lastVerified: string;
  source: string;
}

export interface Evidence {
  title: string;
  type: 'News Report' | 'Govt Document' | 'NGO Study' | 'Citizen Media' | 'Research';
  url: string;
  date: string;
}

export interface MobulaSite {
  id: string;
  placeName: string;
  district: string;
  state: string;
  stateId: string;
  region: Region;
  category: PollutionCategory;
  severity: SeverityLevel;
  status: TicketStatus;
  coordinates: [number, number];
  causes: string;
  description: string;
  duration: Duration;
  scale: Scale;
  affectedPopulation: string;
  firstReported: string;
  lastReviewed: string;
  isRemediationActive: boolean;
  remediationDetails: string;
  responsibleAuthority: {
    name: string;
    level: string;
    notes: string;
  };
  currentTimelineStage: TimelineStage;
  initiatives: Initiative[];
  evidence: Evidence[];
  complaintInfo: {
    hasDirectLink: boolean;
    directLink?: string;
    lastChecked: string;
  };
}

export interface StateRecord {
  id: string;
  name: string;
  region: Region;
  siteCount: number;
  typesCount: number;
  pendingReports: number;
  publicReports: number;
  overview: string;
  pcb: {
    name: string;
    website: string;
    complaintPortal?: string;
    address: string;
  };
}

export const mobulaSeedData: MobulaSite[] = [
  {
    id: 'MOB-26-041',
    placeName: 'Bellandur Lake Catchment',
    district: 'Bengaluru Urban',
    state: 'Karnataka',
    stateId: 'KA',
    region: 'South',
    category: 'Wetland',
    severity: 'Severe',
    status: 'Stalled',
    coordinates: [12.9279, 77.6655],
    causes: 'Untreated municipal sewage, industrial effluents from garment/dye factories, illegal solid waste dumping.',
    description:
      "A 900-acre lake receiving roughly 40% of Bengaluru's sewage. Due to severe chemical effluent and untreated sewage mixing, the lake surface frequently froths and catches fire, creating a massive ecological dead zone.",
    duration: '> 5 Years',
    scale: 'Massive',
    affectedPopulation: 'Est. 150,000+ immediate residents',
    firstReported: '2015-05-18',
    lastReviewed: '2026-09-12',
    isRemediationActive: false,
    remediationDetails: 'Desilting and STP deadlines repeatedly missed despite NGT orders.',
    responsibleAuthority: {
      name: 'Bangalore Water Supply and Sewerage Board (BWSSB) & KSPCB',
      level: 'State / Municipal Joint',
      notes:
        'Jurisdiction is fragmented between BWSSB (sewage), KSPCB (pollution control), and BDA (custodianship), leading to chronic blame-shifting.',
    },
    currentTimelineStage: 'Plan prepared',
    initiatives: [
      {
        id: 'INIT-01',
        name: 'NGT Expert Committee Mandate',
        organization: 'National Green Tribunal',
        type: 'Court',
        status: 'Stalled',
        yearStarted: 2021,
        description:
          'Mandated localized STPs and strict desilting. Execution has repeatedly missed deadlines.',
        lastVerified: '2026-08-01',
        source: 'NGT Order Repository',
      },
    ],
    evidence: [
      { title: 'IISc Technical Report on Bellandur Foam', type: 'NGO Study', url: '#', date: '2022-11-14' },
      { title: 'Drone footage of central lake fire', type: 'Citizen Media', url: '#', date: '2025-05-10' },
    ],
    complaintInfo: { hasDirectLink: false, lastChecked: '2026-09-14' },
  },
  {
    id: 'MOB-26-089',
    placeName: 'Bhalaswa Dumpsite',
    district: 'North West Delhi',
    state: 'Delhi',
    stateId: 'DL',
    region: 'North',
    category: 'Landfill',
    severity: 'High',
    status: 'Action taken',
    coordinates: [28.74, 77.16],
    causes: 'Unregulated municipal solid waste dumping over decades.',
    description:
      'A trash mountain exceeding 50 meters in height. Frequent internal methane fires cause severe particulate matter air pollution in surrounding wards, drastically lowering local AQI.',
    duration: 'Decades',
    scale: 'Massive',
    affectedPopulation: 'Est. 300,000+ in surrounding wards',
    firstReported: '2002-11-10',
    lastReviewed: '2026-09-14',
    isRemediationActive: true,
    remediationDetails: 'Biomining initiated by MCD; legacy waste clearing underway.',
    responsibleAuthority: {
      name: 'Municipal Corporation of Delhi (MCD)',
      level: 'Municipal',
      notes: 'MCD is responsible for bio-mining, though progress has historically trailed incoming daily waste.',
    },
    currentTimelineStage: 'Work started',
    initiatives: [
      {
        id: 'INIT-02',
        name: 'Bhalaswa Biomining Project',
        organization: 'Municipal Corporation of Delhi',
        type: 'Municipal',
        status: 'Ongoing',
        yearStarted: 2022,
        description: 'Trommel machines installed to segregate and bio-mine legacy waste to reduce landfill height.',
        lastVerified: '2026-09-01',
        source: 'MCD Progress Dashboard',
      },
    ],
    evidence: [
      { title: 'DPCC Air Quality Sensor Data (Bhalaswa)', type: 'Govt Document', url: '#', date: '2026-08-30' },
    ],
    complaintInfo: { hasDirectLink: false, lastChecked: '2026-09-14' },
  },
  {
    id: 'MOB-26-155',
    placeName: 'Ennore Creek Fly Ash Leak',
    district: 'Chennai',
    state: 'Tamil Nadu',
    stateId: 'TN',
    region: 'South',
    category: 'Industrial',
    severity: 'Severe',
    status: 'Verified',
    coordinates: [13.23, 80.32],
    causes: 'Ruptured slurry pipelines from adjacent thermal power stations.',
    description:
      'Leaking pipelines have deposited massive amounts of toxic fly ash directly into the creek, devastating the local mangrove ecosystem, altering hydrology, and destroying the livelihoods of artisanal fishers.',
    duration: '1-5 Years',
    scale: 'Large',
    affectedPopulation: 'Est. 10,000+ fishing families',
    firstReported: '2023-01-15',
    lastReviewed: '2026-09-15',
    isRemediationActive: true,
    remediationDetails: 'NGO baseline survey ongoing; NGT environmental compensation proceedings active.',
    responsibleAuthority: {
      name: 'TANGEDCO (Tamil Nadu Generation and Distribution Corporation)',
      level: 'State Public Sector Undertaking',
      notes: 'TANGEDCO operates the thermal plants. NGT has repeatedly fined them for failing to replace aging pipelines.',
    },
    currentTimelineStage: 'Assessment ordered',
    initiatives: [
      {
        id: 'INIT-03',
        name: 'Save Ennore Creek Campaign',
        organization: 'Coastal Resource Centre',
        type: 'Research',
        status: 'Ongoing',
        yearStarted: 2017,
        description: 'Citizen science initiative documenting fly ash spills and heavy metal contamination in local fish.',
        lastVerified: '2026-09-10',
        source: 'NGO Campaign Report',
      },
    ],
    evidence: [
      { title: 'Heavy Metal Analysis in Ennore Fish Catch', type: 'NGO Study', url: '#', date: '2025-10-22' },
    ],
    complaintInfo: { hasDirectLink: false, lastChecked: '2026-09-15' },
  },
  {
    id: 'MOB-26-212',
    placeName: 'Jajmau Tannery Cluster (Ganga River)',
    district: 'Kanpur Nagar',
    state: 'Uttar Pradesh',
    stateId: 'UP',
    region: 'North',
    category: 'River',
    severity: 'Severe',
    status: 'Under review',
    coordinates: [26.43, 80.38],
    causes: 'Bypassing of Common Effluent Treatment Plants (CETPs) by leather tanneries.',
    description:
      'High concentrations of Chromium-VI and untreated toxic sludge are discharged directly into the Ganga River. Existing CETP capacity is drastically lower than daily industrial output.',
    duration: 'Decades',
    scale: 'Massive',
    affectedPopulation: 'Millions downstream',
    firstReported: '1990-05-10',
    lastReviewed: '2026-09-08',
    isRemediationActive: false,
    remediationDetails: 'Federal 20 MLD CETP upgrade approved; long-term infrastructure remains delayed.',
    responsibleAuthority: {
      name: 'UP Pollution Control Board (UPPCB) & National Mission for Clean Ganga',
      level: 'State / Federal',
      notes: 'Temporary tannery closures occur periodically, but persistent treatment infrastructure upgrades remain stalled.',
    },
    currentTimelineStage: 'Assessed',
    initiatives: [
      {
        id: 'INIT-04',
        name: 'Jajmau CETP Upgrade',
        organization: 'Namami Gange Programme',
        type: 'Government',
        status: 'Planned',
        yearStarted: 2024,
        description: 'Federal funding approved to build a new 20 MLD CETP specifically for tannery wastewater.',
        lastVerified: '2026-07-20',
        source: 'Namami Gange Project Dashboard',
      },
    ],
    evidence: [
      { title: 'UPPCB Groundwater Contamination Notice', type: 'Govt Document', url: '#', date: '2026-02-14' },
    ],
    complaintInfo: { hasDirectLink: false, lastChecked: '2026-09-08' },
  },
  {
    id: 'MOB-26-304',
    placeName: 'Mahul Industrial Smog Zone',
    district: 'Mumbai Suburban',
    state: 'Maharashtra',
    stateId: 'MH',
    region: 'West',
    category: 'Air',
    severity: 'Severe',
    status: 'Stalled',
    coordinates: [19.03, 72.89],
    causes: 'Emissions from adjacent oil refineries, chemical logistics hubs, and fertilizer plants.',
    description:
      'Residents of the Mahul rehabilitation colony suffer from severe respiratory and skin illnesses due to continuous exposure to Volatile Organic Compounds (VOCs) trapped in the local micro-climate.',
    duration: '> 5 Years',
    scale: 'Localized',
    affectedPopulation: 'Est. 30,000 rehabilitated project affected persons (PAPs)',
    firstReported: '2015-08-22',
    lastReviewed: '2026-09-11',
    isRemediationActive: false,
    remediationDetails: 'Relocation orders remain stalled due to alternative housing shortages.',
    responsibleAuthority: {
      name: 'Brihanmumbai Municipal Corporation (BMC) & MPCB',
      level: 'Municipal / State',
      notes: 'The NGT has declared the area unfit for human habitation, yet residents await relocation.',
    },
    currentTimelineStage: 'Acknowledged',
    initiatives: [
      {
        id: 'INIT-05',
        name: 'NGT Relocation Order',
        organization: 'National Green Tribunal',
        type: 'Court',
        status: 'Stalled',
        yearStarted: 2020,
        description: 'Ordered the state to relocate residents or pay transit rent. Implementation severely delayed.',
        lastVerified: '2026-08-15',
        source: 'Court Judgement',
      },
    ],
    evidence: [
      { title: 'KEM Hospital Health Survey in Mahul', type: 'Research', url: '#', date: '2021-12-05' },
    ],
    complaintInfo: { hasDirectLink: false, lastChecked: '2026-09-11' },
  },
  {
    id: 'MOB-26-411',
    placeName: 'Baghjan Oil Blowout Aftermath',
    district: 'Tinsukia',
    state: 'Assam',
    stateId: 'AS',
    region: 'Northeast',
    category: 'Wetland',
    severity: 'High',
    status: 'Under monitoring',
    coordinates: [27.59, 95.38],
    causes: 'Catastrophic failure and fire at Oil India Limited (OIL) Well No. 5.',
    description:
      'Though the 2020 fire is extinguished, deposits of gas condensate and crude oil remain in the Maguri Motapung Beel wetland and Dibru-Saikhowa National Park buffer zone.',
    duration: '1-5 Years',
    scale: 'Large',
    affectedPopulation: 'Local ecology and indigenous fishing communities',
    firstReported: '2020-05-27',
    lastReviewed: '2026-09-01',
    isRemediationActive: true,
    remediationDetails: 'Bioremediation applied by TERI; independent ecological recovery monitoring ongoing.',
    responsibleAuthority: {
      name: 'Oil India Limited (OIL) & Assam Forest Department',
      level: 'Federal PSU / State',
      notes: 'Bioremediation is ongoing, though independent scientists debate the pace of wetland recovery.',
    },
    currentTimelineStage: 'Work finished',
    initiatives: [
      {
        id: 'INIT-06',
        name: 'TERI Bioremediation Phase',
        organization: 'The Energy and Resources Institute (TERI)',
        type: 'Industry',
        status: 'Ongoing',
        yearStarted: 2021,
        description: 'Application of oil-degrading bacteria (Oilzapper) to affected soil and water edges.',
        lastVerified: '2026-05-10',
        source: 'TERI Project Update',
      },
    ],
    evidence: [
      { title: 'Wildlife Institute of India Post-Blowout Survey', type: 'Govt Document', url: '#', date: '2023-04-18' },
    ],
    complaintInfo: { hasDirectLink: false, lastChecked: '2026-09-01' },
  },
  {
    id: 'MOB-26-508',
    placeName: 'Eloor-Edayar Industrial Belt (Periyar River)',
    district: 'Ernakulam',
    state: 'Kerala',
    stateId: 'KL',
    region: 'South',
    category: 'River',
    severity: 'Moderate',
    status: 'Reported',
    coordinates: [10.07, 76.28],
    causes: 'Night-time discharge of untreated chemical waste from over 250 factories.',
    description:
      'The river frequently turns pitch black or unnatural red. Recurrent fish kills have been documented, and local drinking water wells show elevated chloride and heavy metal content.',
    duration: 'Decades',
    scale: 'Localized',
    affectedPopulation: 'Est. 50,000 river-dependent residents',
    firstReported: '2018-09-12',
    lastReviewed: '2026-09-15',
    isRemediationActive: false,
    remediationDetails: 'Awaiting targeted night-time enforcement and independent effluent audit.',
    responsibleAuthority: {
      name: 'Kerala State Pollution Control Board (KSPCB)',
      level: 'State',
      notes: 'Routine monitoring stations exist, but enforcement during night-hours when dumping peaks is historically weak.',
    },
    currentTimelineStage: 'Reported',
    initiatives: [],
    evidence: [
      { title: 'Photos of Periyar River turning red', type: 'Citizen Media', url: '#', date: '2026-09-12' },
    ],
    complaintInfo: { hasDirectLink: false, lastChecked: '2026-09-15' },
  },
  {
    id: 'MOB-26-612',
    placeName: 'Jharia Underground Coal Fires',
    district: 'Dhanbad',
    state: 'Jharkhand',
    stateId: 'JH',
    region: 'East',
    category: 'Air',
    severity: 'Severe',
    status: 'Stalled',
    coordinates: [23.74, 86.41],
    causes: 'Unscientific legacy coal mining practices leading to unextinguishable subterranean fires.',
    description:
      'Fires have been burning underground for over a century, causing severe land subsidence (sinkholes) and releasing toxic carbon monoxide and sulfur dioxide into residential areas.',
    duration: 'Decades',
    scale: 'Massive',
    affectedPopulation: 'Est. 400,000+ residents at risk of land subsidence',
    firstReported: '1916-01-01',
    lastReviewed: '2026-09-10',
    isRemediationActive: false,
    remediationDetails: 'Jharia Master Plan rehabilitation repeatedly revised and delayed.',
    responsibleAuthority: {
      name: 'Jharia Rehabilitation and Development Authority (JRDA) & BCCL',
      level: 'State / Federal PSU',
      notes: 'Master Plan approved in 2009, but execution and relocation remain severely stalled.',
    },
    currentTimelineStage: 'Plan prepared',
    initiatives: [
      {
        id: 'INIT-07',
        name: 'Jharia Master Plan (JMP)',
        organization: 'Ministry of Coal',
        type: 'Government',
        status: 'Stalled',
        yearStarted: 2009,
        description: 'Comprehensive plan for extinguishing fires and rehabilitating residents. Revised multiple times.',
        lastVerified: '2026-07-22',
        source: 'Ministry of Coal Audit',
      },
    ],
    evidence: [
      { title: 'CAG Audit Report on Jharia Master Plan', type: 'Govt Document', url: '#', date: '2024-11-30' },
    ],
    complaintInfo: { hasDirectLink: false, lastChecked: '2026-09-10' },
  },
];

export const mockStatesData: StateRecord[] = [
  {
    id: 'TN',
    name: 'Tamil Nadu',
    region: 'South',
    siteCount: 142,
    typesCount: 5,
    pendingReports: 34,
    publicReports: 890,
    overview:
      'Tamil Nadu faces environmental challenges stemming from rapid industrialization in clusters like Tiruppur, Chennai, and Thoothukudi, including untreated effluent discharge, fly ash mismanagement, and coastal wetland degradation.',
    pcb: {
      name: 'Tamil Nadu Pollution Control Board (TNPCB)',
      website: 'https://tnpcb.gov.in/',
      address: '76, Mount Salai, Guindy, Chennai - 600 032',
    },
  },
  {
    id: 'KA',
    name: 'Karnataka',
    region: 'South',
    siteCount: 178,
    typesCount: 5,
    pendingReports: 28,
    publicReports: 1100,
    overview:
      'Urban lake encroachment, untreated sewage inflows in Bengaluru, and industrial estate runoff dominate Karnataka’s documented ledger entries.',
    pcb: {
      name: 'Karnataka State Pollution Control Board (KSPCB)',
      website: 'https://kspcb.karnataka.gov.in/',
      address: 'Parisara Bhavan, Church Street, Bengaluru - 560 001',
    },
  },
  {
    id: 'MH',
    name: 'Maharashtra',
    region: 'West',
    siteCount: 215,
    typesCount: 5,
    pendingReports: 45,
    publicReports: 1205,
    overview:
      'Dense refinery belts, chemical MIDCs, and urban river pollution account for the majority of documented environmental hazards across Maharashtra.',
    pcb: {
      name: 'Maharashtra Pollution Control Board (MPCB)',
      website: 'https://mpcb.gov.in/',
      address: 'Kalpataru Point, Sion (East), Mumbai - 400 022',
    },
  },
  {
    id: 'DL',
    name: 'Delhi',
    region: 'North',
    siteCount: 89,
    typesCount: 4,
    pendingReports: 12,
    publicReports: 650,
    overview:
      'Legacy municipal landfills, Yamuna industrial froth, and seasonal particulate crises make Delhi one of the most heavily documented regions in Mobula.',
    pcb: {
      name: 'Delhi Pollution Control Committee (DPCC)',
      website: 'https://www.dpcc.delhigovt.nic.in/',
      address: 'ISBT Building, Kashmere Gate, Delhi - 110 006',
    },
  },
  {
    id: 'UP',
    name: 'Uttar Pradesh',
    region: 'North',
    siteCount: 96,
    typesCount: 4,
    pendingReports: 21,
    publicReports: 540,
    overview:
      'Industrial clusters along the Ganga basin and unregulated brick kilns drive the majority of documented cases in Uttar Pradesh.',
    pcb: {
      name: 'Uttar Pradesh Pollution Control Board (UPPCB)',
      website: 'https://uppcb.up.gov.in/',
      address: 'TC-12V, Vibhuti Khand, Gomti Nagar, Lucknow - 226 010',
    },
  },
  {
    id: 'BR',
    name: 'Bihar',
    region: 'East',
    siteCount: 2,
    typesCount: 1,
    pendingReports: 5,
    publicReports: 14,
    overview:
      'Currently severely under-documented in the Mobula ledger. Low site counts reflect reporting gaps rather than environmental health.',
    pcb: {
      name: 'Bihar State Pollution Control Board (BSPCB)',
      website: 'https://bspcb.bihar.gov.in/',
      address: 'Parivesh Bhawan, Patliputra Industrial Area, Patna - 800 010',
    },
  },
  {
    id: 'MZ',
    name: 'Mizoram',
    region: 'Northeast',
    siteCount: 0,
    typesCount: 0,
    pendingReports: 1,
    publicReports: 2,
    overview:
      'No verified pollution sites have been documented in Mizoram yet. Help expand coverage by submitting verified local reports.',
    pcb: {
      name: 'Mizoram Pollution Control Board (MPCB)',
      website: 'https://mpcb.mizoram.gov.in/',
      address: 'New Secretariat Complex, Aizawl - 796 001',
    },
  },
];
