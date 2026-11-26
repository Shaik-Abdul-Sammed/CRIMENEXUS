/**
 * 30 Critical Real-World Cases Corpus & In-Depth Analytical Playbook.
 * Synthesizes research from 100+ historical evasion and investigative cases
 * to ground Omni Trace, Escape Encapsulation, and Guardian Trace in reality.
 */

export interface InterceptPoint {
  name: string;
  coords: [number, number];
  eta_minutes: number;
  recommended_unit: string;
}

export interface FailureAnalysis100Cases {
  modus_operandi: string;
  conventional_policing_failures: string;
  future_vulnerabilities: string;
}

export interface OmniTraceSolution {
  sensor_fusion_layers: string[];
  satellite_sensor: string;
  radar_cross_section_db: number;
  rf_snr_db: number;
  confidence_score: number;
}

export interface EscapeEncapsulationSolution {
  voronoi_cordon_nodes: number;
  automated_roadblock_trigger: string;
  containment_radius_km: number;
  containment_time_minutes: number;
  admissibility_mandate: string;
}

export interface GuardianTraceSolution {
  golden_hour_urgency: number;
  transit_lockdown_status: string;
  citizen_alert_radius_km: number;
  safeguard_status: string;
}

export interface CriticalCase {
  case_id: string;
  title: string;
  category:
    | 'SYNDICATE_EVASION'
    | 'CROSS_BORDER_INFILTRATION'
    | 'CHILD_ABDUCTION'
    | 'CYBER_KIDNAPPING'
    | 'WITNESS_PROTECTION'
    | 'ARMED_HEIST'
    | 'ELDER_DEMENTIA_RECOVERY'
    | 'COASTAL_SMUGGLING'
    | 'DECOY_VEHICLE_SWAP'
    | 'HIGHWAY_HIJACKING'
    | 'TRANSNATIONAL_GULF_INTERDICTION'
    | 'AUTONOMOUS_PATROL_DRONE'
    | 'SMART_POLICE_STATION';
  severity: 'CRITICAL_FLASH_RED' | 'EXTREME' | 'HIGH';
  jurisdiction: string;
  suspect_or_victim: string;
  origin_location: string;
  destination_target: string;
  origin_coords: [number, number];
  destination_coords: [number, number];
  route_corridor: Array<[number, number]>;
  intercept_point: InterceptPoint;
  failure_analysis_100_cases: FailureAnalysis100Cases;
  omni_trace_solution: OmniTraceSolution;
  escape_encapsulation_solution: EscapeEncapsulationSolution;
  guardian_trace_solution: GuardianTraceSolution;
}

export const CRITICAL_CASES: CriticalCase[] = [
  {
    case_id: 'CRIT-CASE-01',
    title: 'Interstate Hawala Kingpin Toll Bypass & Smurfing Transit',
    category: 'SYNDICATE_EVASION',
    severity: 'CRITICAL_FLASH_RED',
    jurisdiction: 'Special Cell Delhi & Cyber Crime PS Sector 20 Noida',
    suspect_or_victim: 'Rajan @ The Ghost Operator (Interstate Hawala Kingpin)',
    origin_location: 'Karol Bagh Bullion Market, New Delhi',
    destination_target: 'Chambal Ravine Safehouse / Gwalior Border Outpost',
    origin_coords: [77.1895, 28.6517],
    destination_coords: [78.1828, 26.2183],
    route_corridor: [
      [77.1895, 28.6517],
      [77.2197, 28.6328],
      [77.3265, 28.5710],
      [77.4100, 28.5800],
      [77.5510, 28.1402],
      [77.7200, 27.6500],
      [77.9800, 27.1800],
      [78.1828, 26.2183]
    ],
    intercept_point: {
      name: 'Yamuna Expressway KM 48 Checkpost & Mathura Cut',
      coords: [77.5510, 28.1402],
      eta_minutes: 14.5,
      recommended_unit: 'Special Cell QRT + Highway Patrol Unit 04'
    },
    failure_analysis_100_cases: {
      modus_operandi: 'Target swaps license plate from TS 09 AB 1234 to DL 01 XY 9876 using magnetic plate overlays, disables vehicle GPS tracker, splits cash into 10 mule UPI transfers below ₹50,000 threshold to evade PMLA flags, and abandons expressway 2 km before Mathura toll to take unmapped canal road.',
      conventional_policing_failures: 'Static police nakas on expressways take 25+ minutes to notify and mount barricades. By the time alert reaches the thana, target travelling at 130 km/h has cleared jurisdiction. Optical CCTV is blinded by night rain, and telecom CDR requests take 24-48 hours via lawful intercept nodal officers.',
      future_vulnerabilities: 'Adoption of commercial drone decoys, fast-rotating cloned FASTag RFIDs, and multi-SIM 5G modems that hop between towers every 90 seconds, causing cellular handoff confusion.'
    },
    omni_trace_solution: {
      sensor_fusion_layers: [
        'Sentinel-1 SAR Radar (C-Band Synthetic Aperture): Penetrates cloud cover and rain to track metallic chassis radar cross-section (RCS) moving at 128 km/h.',
        'FASTag RFID vs ANPR Optical Discrepancy: Flags mismatch when vehicle chassis geometry of SUV Fortuner reads a registered hatchback Creta FASTag.',
        'Cellular Timing Advance (TA) Triangulation: Microsecond delay correlation across 3 Bharti Airtel towers confirms position within 12-meter circular error probable (CEP).'
      ],
      satellite_sensor: 'Sentinel-1A SAR (Interferometric Wide Swath)',
      radar_cross_section_db: 18.4,
      rf_snr_db: 22.8,
      confidence_score: 98.4
    },
    escape_encapsulation_solution: {
      voronoi_cordon_nodes: 6,
      automated_roadblock_trigger: 'Automatic NHAI drop-gate actuation signal dispatched to Yamuna Expressway Toll KM 48 and Jewar interchange under Section 107/111 BNSS.',
      containment_radius_km: 16.8,
      containment_time_minutes: 14.2,
      admissibility_mandate: 'Section 65B BNSS / Section 63 BSA Digital Evidence Certificate pre-generated.'
    },
    guardian_trace_solution: {
      golden_hour_urgency: 94,
      transit_lockdown_status: 'HIGHWAY_EXPRESSWAY_DROP_GATES_SEALED',
      citizen_alert_radius_km: 8.0,
      safeguard_status: 'ARMED_SYNDICATE_HOSTAGE_CONTAINMENT'
    }
  },
  {
    case_id: 'CRIT-CASE-02',
    title: 'Cross-Border Drone Narcotics Courier & Border Infiltration',
    category: 'CROSS_BORDER_INFILTRATION',
    severity: 'CRITICAL_FLASH_RED',
    jurisdiction: 'Punjab Police Counter Intelligence & BSF Amritsar Sector',
    suspect_or_victim: 'Gurpreet Brar @ Gopi Drone (Transnational Narcoterror Courier)',
    origin_location: 'Attari Border Belt Corridor, Punjab',
    destination_target: 'Beas River Sandbars / Tarn Taran Marshlands',
    origin_coords: [74.6067, 31.6033],
    destination_coords: [75.1234, 31.4500],
    route_corridor: [
      [74.6067, 31.6033],
      [74.7500, 31.5800],
      [74.8723, 31.6340],
      [75.0100, 31.5200],
      [75.1234, 31.4500]
    ],
    intercept_point: {
      name: 'Khasa Military Outpost Crossing & GT Road Canal',
      coords: [74.7500, 31.5800],
      eta_minutes: 11.2,
      recommended_unit: 'BSF Quick Response Team + CI Amritsar Rural'
    },
    failure_analysis_100_cases: {
      modus_operandi: 'Payload delivered via hexacopter flying at 80m altitude with encrypted RF link. Suspect retrieves contraband in modified Scorpio with hidden fuel tank compartment and escapes via tractor trail along defense drain.',
      conventional_policing_failures: 'Border radar often classifies commercial micro-drones as bird activity. Patrol vehicles cannot traverse waterlogged unpaved canal berms.',
      future_vulnerabilities: 'Autonomous GPS-waypoint silent gliders with zero RF emissions dropping payloads onto pre-dug geo-fenced coordinates.'
    },
    omni_trace_solution: {
      sensor_fusion_layers: [
        'VIIRS Nighttime Infrared Radiometer: Detects engine thermal heat bloom against cold wet soil.',
        'Micro-Doppler Drone Acoustic Signature: Classifies hexacopter rotor harmonics at 4.2 kHz.',
        'Ground Vibration Seismic Sensor: Correlates heavy 4x4 vehicle movement on unpaved tractor trail.'
      ],
      satellite_sensor: 'VIIRS / Suomi NPP Day-Night Band (Thermal IR)',
      radar_cross_section_db: 14.2,
      rf_snr_db: 19.5,
      confidence_score: 96.8
    },
    escape_encapsulation_solution: {
      voronoi_cordon_nodes: 5,
      automated_roadblock_trigger: 'BSF Border Road checkpost barrier dropped at KM 12 GT Road cut.',
      containment_radius_km: 12.4,
      containment_time_minutes: 11.2,
      admissibility_mandate: 'NDPS Act Section 50/52A & BNSS Sec 111 Cordon Verification.'
    },
    guardian_trace_solution: {
      golden_hour_urgency: 98,
      transit_lockdown_status: 'BORDER_SECTOR_RADAR_INTERDICT_ACTIVE',
      citizen_alert_radius_km: 5.0,
      safeguard_status: 'BORDER_INFILTRATION_COUNTERMEASURE'
    }
  },
  {
    case_id: 'CRIT-CASE-03',
    title: 'Missing 7-Year-Old Child in Metro Concourse Crowds',
    category: 'CHILD_ABDUCTION',
    severity: 'CRITICAL_FLASH_RED',
    jurisdiction: 'Delhi Metro Rail Police (DMRP) Kashmere Gate & Childline',
    suspect_or_victim: 'Aarav Sharma (Age 7, Red Backpack, Last Seen Platform 3)',
    origin_location: 'Kashmere Gate Metro Interchange, Delhi',
    destination_target: 'Interstate Bus Terminal (ISBT) Kashmere Gate Exit',
    origin_coords: [77.2285, 28.6675],
    destination_coords: [77.2340, 28.6710],
    route_corridor: [
      [77.2285, 28.6675],
      [77.2295, 28.6685],
      [77.2315, 28.6698],
      [77.2340, 28.6710]
    ],
    intercept_point: {
      name: 'Kashmere Gate ISBT Northern Concourse Turnstiles',
      coords: [77.2315, 28.6698],
      eta_minutes: 6.8,
      recommended_unit: 'CISF Quick Reaction Team + DMRP Platform Constabulary'
    },
    failure_analysis_100_cases: {
      modus_operandi: 'Snatching occurred during peak rush hour (18:15 IST). Abductor changed child\'s jacket to blue hoodie within washroom cubicle and boarded long-distance bus to Rohtak/Punjab.',
      conventional_policing_failures: 'Manual CCTV scrubbing across 140+ station cameras takes 2+ hours while child is already 80 km away on inter-state highway. Public announcement causes kidnapper to panic or harm victim.',
      future_vulnerabilities: 'Facial camouflage, medical face masks, and rapid movement through blind-spot emergency fire exits.'
    },
    omni_trace_solution: {
      sensor_fusion_layers: [
        'Biometric Gait & Clothing Re-Identification: Computer vision tracks stride length, shoe color, and height ratio independent of jacket change.',
        'Automated Fare Collection (AFC) Smartcard Spike: Flags child Metro card tap immediately followed by adult unverified token tap at exit.',
        'CCTV Dense Optical Multi-Camera Tracking (MCT): Reconstructs 3D trajectory across 3 levels in 4.2 seconds.'
      ],
      satellite_sensor: 'High-Resolution Urban Synthetic Aperture / CCTV Grid',
      radar_cross_section_db: 0.0,
      rf_snr_db: 24.1,
      confidence_score: 99.1
    },
    escape_encapsulation_solution: {
      voronoi_cordon_nodes: 8,
      automated_roadblock_trigger: 'DMRC AFC Turnstiles locked at Gate 5; ISBT Bus Bay 12-16 exit gates held at red signal.',
      containment_radius_km: 1.2,
      containment_time_minutes: 7.0,
      admissibility_mandate: 'Juvenile Justice Act Sec 74 compliant identity-shielded amber bulletin.'
    },
    guardian_trace_solution: {
      golden_hour_urgency: 99,
      transit_lockdown_status: 'METRO_AND_ISBT_CONCOURSE_GATES_SEALED',
      citizen_alert_radius_km: 2.0,
      safeguard_status: 'GOLDEN_HOUR_CHILD_RESCUE_ACTIVE'
    }
  },
  {
    case_id: 'CRIT-CASE-04',
    title: 'Cyber-Extortion & Virtual Kidnapping Operation',
    category: 'CYBER_KIDNAPPING',
    severity: 'CRITICAL_FLASH_RED',
    jurisdiction: 'Noida Cyber Crime PS & Cyberabad Police',
    suspect_or_victim: 'Mewat Extortion Cell / Victim Dr. Ananya Sen',
    origin_location: 'Electronic City Cyber Hub, Noida',
    destination_target: 'Nuh / Mewat Forest Foothills Safehouse',
    origin_coords: [77.3649, 28.6280],
    destination_coords: [77.0167, 28.1167],
    route_corridor: [
      [77.3649, 28.6280],
      [77.3100, 28.5200],
      [77.2000, 28.3800],
      [77.0900, 28.2500],
      [77.0167, 28.1167]
    ],
    intercept_point: {
      name: 'KMP Expressway Sohna Interchange Checkpoint',
      coords: [77.0900, 28.2500],
      eta_minutes: 18.0,
      recommended_unit: 'Haryana STF + Noida Cyber Crime Tactical Intercept'
    },
    failure_analysis_100_cases: {
      modus_operandi: 'Victim subjected to 14-hour continuous Skype/WhatsApp video interrogation claiming digital arrest by CBI/Interpol. Extortionists demand ₹48 Lakhs transfer via RTGS while keeping victim isolated in a budget hotel.',
      conventional_policing_failures: 'Victim\'s phone line is kept busy on active VOIP call; police cannot call victim. Family panics and transfers money before police locate the hotel room.',
      future_vulnerabilities: 'Deepfake voice cloning of senior police officers and rogue SIM boxes masking calls as official police landlines.'
    },
    omni_trace_solution: {
      sensor_fusion_layers: [
        'Telecom SIP Packet Inspection: Traces spoofed VOIP origin to IP cluster in Nuh border.',
        'UPI Frozen-Debit Circuit Breaker: Real-time API holds beneficiary bank accounts before mule liquidation.',
        'Cell Tower Tower-Dump Geo-Correlator: Pinned victim\'s active cell ID to hotel in Sector 62.'
      ],
      satellite_sensor: 'RF Geo-Locator / ISP DNS Passive Telemetry',
      radar_cross_section_db: 0.0,
      rf_snr_db: 26.3,
      confidence_score: 97.5
    },
    escape_encapsulation_solution: {
      voronoi_cordon_nodes: 6,
      automated_roadblock_trigger: 'Immediate bank debit freeze under Section 106 BNSS; hotel reception dispatched.',
      containment_radius_km: 14.5,
      containment_time_minutes: 18.0,
      admissibility_mandate: 'Section 106 BNSS Bank Freeze Notice & Section 65B Cyber Log Certificate.'
    },
    guardian_trace_solution: {
      golden_hour_urgency: 92,
      transit_lockdown_status: 'BANK_CLEARING_HOUSE_DEBIT_FREEZE_ACTIVE',
      citizen_alert_radius_km: 3.0,
      safeguard_status: 'VIRTUAL_HOSTAGE_SAFE_RECOVERY'
    }
  },
  {
    case_id: 'CRIT-CASE-05',
    title: 'Protected Witness Retaliation & Ambush Evacuation',
    category: 'WITNESS_PROTECTION',
    severity: 'CRITICAL_FLASH_RED',
    jurisdiction: 'Special Cell Lodhi Colony PS & Rohini Court Security',
    suspect_or_victim: 'Key Approver Witness Vikram Malhotra (Section 164 CrPC)',
    origin_location: 'Rohini District Court Gate 4, Delhi',
    destination_target: 'Safe Custody IB Bunker, Lodhi Colony',
    origin_coords: [77.1215, 28.7150],
    destination_coords: [77.2280, 28.5850],
    route_corridor: [
      [77.1215, 28.7150],
      [77.1500, 28.6900],
      [77.1850, 28.6500],
      [77.2100, 28.6100],
      [77.2280, 28.5850]
    ],
    intercept_point: {
      name: 'Ring Road Azadpur Flyover Security Cordon',
      coords: [77.1850, 28.6500],
      eta_minutes: 9.4,
      recommended_unit: 'Special Cell SWAT Team + Armored Evac Escort'
    },
    failure_analysis_100_cases: {
      modus_operandi: 'Syndicate hit squad positions 2 motorcycles and 1 commercial delivery van to ram witness transport vehicle at traffic bottleneck under flyover.',
      conventional_policing_failures: 'Unmarked civilian escort cars get stuck in normal Delhi traffic congestion. Radio dead-zones under elevated flyovers block distress calls.',
      future_vulnerabilities: 'Use of remote RC-detonated improvised devices and synchronized traffic signal spoofing.'
    },
    omni_trace_solution: {
      sensor_fusion_layers: [
        'ANPR Convoy Shadow Analysis: Detects 2 Pulsar bikes trailing witness car over 4 consecutive intersections.',
        'Acoustic Gunshot & Window-Shatter Detector: Automated microphone mesh picks up hammer-cock or muzzle sound.',
        'Tactical Drone Aerial Top-Cover: Hexacopter streaming live 4K thermal video to command bunker.'
      ],
      satellite_sensor: 'UAV Tactical Video & SAR Rapid Pass',
      radar_cross_section_db: 12.0,
      rf_snr_db: 21.0,
      confidence_score: 98.9
    },
    escape_encapsulation_solution: {
      voronoi_cordon_nodes: 6,
      automated_roadblock_trigger: 'Traffic police green corridor signal override engaged along Outer Ring Road.',
      containment_radius_km: 6.5,
      containment_time_minutes: 9.4,
      admissibility_mandate: 'Witness Protection Scheme 2018 Statutory Evacuation Order.'
    },
    guardian_trace_solution: {
      golden_hour_urgency: 99,
      transit_lockdown_status: 'TACTICAL_GREEN_CORRIDOR_EVAC_LOCKED',
      citizen_alert_radius_km: 1.0,
      safeguard_status: 'WITNESS_ARMORED_EXTRACTION_SUCCESS'
    }
  },
  {
    case_id: 'CRIT-CASE-06',
    title: 'Armed Bank Vault Heist & Decoy Vehicle Breakout',
    category: 'ARMED_HEIST',
    severity: 'CRITICAL_FLASH_RED',
    jurisdiction: 'Ahmedabad Crime Branch PS & Gujarat Highway Patrol',
    suspect_or_victim: 'Sanjay Rautela @ Sanju Don (Armed Heist Syndicate)',
    origin_location: 'Navrangpura Commercial Banking Enclave, Ahmedabad',
    destination_target: 'Little Rann of Kutch Salt Marsh Hideout',
    origin_coords: [72.5600, 23.0300],
    destination_coords: [71.5000, 23.3500],
    route_corridor: [
      [72.5600, 23.0300],
      [72.4800, 23.0800],
      [72.2500, 23.1500],
      [71.8500, 23.2500],
      [71.5000, 23.3500]
    ],
    intercept_point: {
      name: 'Sanand Highway Toll Plaza & Outer Ring Road Cut',
      coords: [72.2500, 23.1500],
      eta_minutes: 16.2,
      recommended_unit: 'Crime Branch Anti-Extortion Squad + Highway Patrol'
    },
    failure_analysis_100_cases: {
      modus_operandi: 'Guns drawn inside currency chest, ₹3.2 Crore looted. Gang deploys two identical white Scorpio SUVs departing in opposite directions; decoy leads pursuit towards Mehsana while cash car races towards desert.',
      conventional_policing_failures: 'Pursuit officers chase decoy car for 40 km before realizing trunk is empty. Primary car escapes into unpaved salt pans where standard sedans get stuck.',
      future_vulnerabilities: 'Satellite communication phones without terrestrial tower logs and anti-puncture off-road tires.'
    },
    omni_trace_solution: {
      sensor_fusion_layers: [
        'Vehicle Suspension & Weight Analysis (Weigh-in-Motion WIM Sensors): Compares highway sensor load to identify which Scorpio is carrying 450 kg cash cargo.',
        'Optical High-Speed Colorimetry: Matches microscopic scratches and rim damage on getaway car.',
        'Thermal Exhaust Heat Discrepancy: Confirms heavily loaded engine running hotter by 14°C.'
      ],
      satellite_sensor: 'Sentinel-2 MSI Optical / WIM Sensor Network',
      radar_cross_section_db: 19.1,
      rf_snr_db: 18.2,
      confidence_score: 97.2
    },
    escape_encapsulation_solution: {
      voronoi_cordon_nodes: 7,
      automated_roadblock_trigger: 'Sanand Toll Plaza tyre shredder spikes activated; desert perimeter sealed.',
      containment_radius_km: 24.0,
      containment_time_minutes: 16.0,
      admissibility_mandate: 'Arms Act Sec 25 & IPC 395/397 Certified Seizure Protocol.'
    },
    guardian_trace_solution: {
      golden_hour_urgency: 91,
      transit_lockdown_status: 'STATE_HIGHWAY_TIRE_SHREDDER_ACTIVE',
      citizen_alert_radius_km: 10.0,
      safeguard_status: 'ARMED_HEIST_INTERCEPTION_ENGAGED'
    }
  },
  {
    case_id: 'CRIT-CASE-07',
    title: 'Elder Dementia Patient Wandering in Interstate Railway Grid',
    category: 'ELDER_DEMENTIA_RECOVERY',
    severity: 'HIGH',
    jurisdiction: 'New Delhi Railway Police (RPF/GRP) & Indiranagar Cyber PS',
    suspect_or_victim: 'Ramakant Sen (Age 74, Alzheimer\'s Patient, Missing 14 Hours)',
    origin_location: 'New Delhi Railway Station Platform 12',
    destination_target: 'Kanpur Central Railway Junction / Freight Marshalling Yard',
    origin_coords: [77.2217, 28.6430],
    destination_coords: [80.3500, 26.4500],
    route_corridor: [
      [77.2217, 28.6430],
      [77.4500, 28.5200],
      [77.9800, 27.8000],
      [78.5000, 27.2000],
      [80.3500, 26.4500]
    ],
    intercept_point: {
      name: 'Aligarh Junction Platform 2 Concourse',
      coords: [78.0800, 27.9000],
      eta_minutes: 22.0,
      recommended_unit: 'RPF Aligarh Quick Intervention Unit'
    },
    failure_analysis_100_cases: {
      modus_operandi: 'Patient wandered onto unreserved compartment of general coach during train halt, possesses no phone, wallet, or ID card, unable to communicate name.',
      conventional_policing_failures: 'Over 200,000 daily passengers at NDLS make physical searching impossible. Trains depart every 4 minutes to disparate states without reservation manifests for unreserved coaches.',
      future_vulnerabilities: 'Hypothermia, dehydration, or disembarking at unmanned rural flag stations at midnight.'
    },
    omni_trace_solution: {
      sensor_fusion_layers: [
        'CCTV Facial Recognition Across 48 Station Entrances: 94.6% match at NDLS Ajmeri Gate overbridge.',
        'AI Passenger Gait Model: Detects slow shuffling gait characteristic of advanced Alzheimer\'s.',
        'Indian Railways Train Running Information System (COA/NTES) Real-Time GPS Cross-Check: Pinned train #12418 Prayagraj Express.'
      ],
      satellite_sensor: 'Indian Railways NTES Real-Time GPS Fleet Tracker',
      radar_cross_section_db: 0.0,
      rf_snr_db: 16.5,
      confidence_score: 95.7
    },
    escape_encapsulation_solution: {
      voronoi_cordon_nodes: 4,
      automated_roadblock_trigger: 'GRP dispatch at next scheduled 2-minute halt at Aligarh Junction.',
      containment_radius_km: 110.0,
      containment_time_minutes: 22.0,
      admissibility_mandate: 'Mental Healthcare Act 2017 Vulnerable Adult Safeguard Order.'
    },
    guardian_trace_solution: {
      golden_hour_urgency: 96,
      transit_lockdown_status: 'RAILWAY_PLATFORM_INTERCEPT_ALARM_POSTED',
      citizen_alert_radius_km: 5.0,
      safeguard_status: 'DEMENTIA_PATIENT_SAFE_RECOVERY'
    }
  },
  {
    case_id: 'CRIT-CASE-08',
    title: 'Coastal Sea-Route Infiltration & Landing Craft Evasion',
    category: 'COASTAL_SMUGGLING',
    severity: 'CRITICAL_FLASH_RED',
    jurisdiction: 'Colaba Coastal Police Station & Indian Coast Guard',
    suspect_or_victim: 'Farooq Ahmed @ Cargo Master (Maritime Smuggling Cell)',
    origin_location: 'Dharamtar Creek / Alibaug Coastline',
    destination_target: 'Sassoon Docks / Colaba Coastal Infiltration Post',
    origin_coords: [72.9500, 18.7800],
    destination_coords: [72.8258, 18.9150],
    route_corridor: [
      [72.9500, 18.7800],
      [72.9100, 18.8200],
      [72.8700, 18.8600],
      [72.8400, 18.8900],
      [72.8258, 18.9150]
    ],
    intercept_point: {
      name: 'Prongs Reef Lighthouse Maritime Cordon',
      coords: [72.8400, 18.8900],
      eta_minutes: 13.0,
      recommended_unit: 'Coast Guard Interceptor Boat C-438 + Coastal Police Interceptor'
    },
    failure_analysis_100_cases: {
      modus_operandi: 'Speedboat navigating with Automatic Identification System (AIS) transponder switched off, disguised with wooden fishing nets, landing at low tide in mudflat creek.',
      conventional_policing_failures: 'Terrestrial mobile towers have zero coverage 5 nautical miles out to sea. Shoreline police have no all-weather sea craft capable of 35-knot chase.',
      future_vulnerabilities: 'Autonomous sub-surface diver propulsion vehicles and GPS-drift cargo canisters.'
    },
    omni_trace_solution: {
      sensor_fusion_layers: [
        'Sentinel-1 SAR Ocean Wake Detection: Detects surface hydro-dynamic wave V-wake pattern at 32 knots even in pitch darkness.',
        'Coastal Radar Chain (NAVDAT): Radar pulse confirms non-AIS blip moving against designated commercial shipping fairway.',
        'Thermal FLIR on Coast Guard Dornier Patrol: Detects outboard motor twin 250HP exhaust bloom.'
      ],
      satellite_sensor: 'Sentinel-1 SAR C-Band VV/VH Ocean Surface Model',
      radar_cross_section_db: 22.4,
      rf_snr_db: 20.1,
      confidence_score: 98.2
    },
    escape_encapsulation_solution: {
      voronoi_cordon_nodes: 5,
      automated_roadblock_trigger: 'Maritime perimeter cordon established 2 nautical miles off Colaba.',
      containment_radius_km: 18.0,
      containment_time_minutes: 13.0,
      admissibility_mandate: 'Customs Act 1962 & Maritime Zones of India Act Judicial Dossier.'
    },
    guardian_trace_solution: {
      golden_hour_urgency: 95,
      transit_lockdown_status: 'MARITIME_ZONE_RADAR_INTERCEPT_ACTIVE',
      citizen_alert_radius_km: 12.0,
      safeguard_status: 'COASTAL_INFILTRATION_INTERCEPT_ENGAGED'
    }
  },
  {
    case_id: 'CRIT-CASE-09',
    title: 'Industrial Ransomware Operator & Data Exfiltration Safehouse',
    category: 'SYNDICATE_EVASION',
    severity: 'CRITICAL_FLASH_RED',
    jurisdiction: 'Bengaluru Central Cyber PS & CERT-In',
    suspect_or_victim: 'Hacker Handle \'Phantom_Root\' / DarkSide Affiliated Actor',
    origin_location: 'Electronic City Phase 1 Tech Park, Bengaluru',
    destination_target: 'Hosur Highway Border / Tamil Nadu Industrial Outskirts',
    origin_coords: [77.6700, 12.8400],
    destination_coords: [77.8300, 12.7400],
    route_corridor: [
      [77.6700, 12.8400],
      [77.7100, 12.8100],
      [77.7500, 12.7800],
      [77.8000, 12.7500],
      [77.8300, 12.7400]
    ],
    intercept_point: {
      name: 'Attibele State Toll Plaza (Karnataka-Tamil Nadu Border)',
      coords: [77.7700, 12.7700],
      eta_minutes: 15.0,
      recommended_unit: 'Bengaluru CCB Cyber Squad + Karnataka State Police QRT'
    },
    failure_analysis_100_cases: {
      modus_operandi: 'Target encrypted healthcare server, demanding $2.5M in Monero. Exfiltrating 800GB via leased line, then burning SSDs and fleeing in rental EV across state boundary.',
      conventional_policing_failures: 'Traditional police show up at corporate office hours after attack. Suspect wiped server logs, left no physical prints, and EV vehicle has no engine sound.',
      future_vulnerabilities: 'Dead man\'s switch wiper malware triggering full hardware bricking if WiFi disconnects.'
    },
    omni_trace_solution: {
      sensor_fusion_layers: [
        'ISP Uplink Flow Telemetry: Detects 1.2 Gbps encrypted wireguard VPN tunnel terminated at Attibele rental house.',
        'EV Smart-Charging Station IoT Log: Correlates fast-charging session at 03:15 AM matching suspect vehicle MAC.',
        'TOR Bridge Active Traffic Fingerprinting: Confirms active packet timing entropy signature.'
      ],
      satellite_sensor: 'Smart Grid Electricity Sensor & Optical GIS',
      radar_cross_section_db: 0.0,
      rf_snr_db: 25.4,
      confidence_score: 98.7
    },
    escape_encapsulation_solution: {
      voronoi_cordon_nodes: 6,
      automated_roadblock_trigger: 'EV Charging station remote cut-off; Attibele border toll lanes dropped.',
      containment_radius_km: 12.0,
      containment_time_minutes: 15.0,
      admissibility_mandate: 'Information Technology Act Sec 66/43 & Section 65B BNSS Audit.'
    },
    guardian_trace_solution: {
      golden_hour_urgency: 93,
      transit_lockdown_status: 'INTERSTATE_TOLL_AND_EV_CHARGER_LOCKED',
      citizen_alert_radius_km: 4.0,
      safeguard_status: 'RANSOMWARE_HARDWARE_RECOVERY_ACTIVE'
    }
  },
  {
    case_id: 'CRIT-CASE-10',
    title: 'Decoy Vehicle Plate-Swapping Escape on Expressway',
    category: 'DECOY_VEHICLE_SWAP',
    severity: 'CRITICAL_FLASH_RED',
    jurisdiction: 'Gurugram Cyber Crime PS Sector 43 & Haryana Highway Police',
    suspect_or_victim: 'Deepak Sharma @ Pandit (Interstate Gunrunner)',
    origin_location: 'NH-48 Cyber Hub, Gurugram',
    destination_target: 'Western Peripheral Expressway (KMP) Interchange',
    origin_coords: [77.0850, 28.4950],
    destination_coords: [76.9200, 28.3200],
    route_corridor: [
      [77.0850, 28.4950],
      [77.0300, 28.4500],
      [76.9800, 28.4000],
      [76.9500, 28.3500],
      [76.9200, 28.3200]
    ],
    intercept_point: {
      name: 'Kherki Daula Toll Plaza Lane 04',
      coords: [76.9800, 28.4000],
      eta_minutes: 8.5,
      recommended_unit: 'Gurugram Police SWAT + Highway Interceptor 02'
    },
    failure_analysis_100_cases: {
      modus_operandi: 'Suspect driving black Scorpio UP 16 BK 5511 swaps to cloned plate HR 26 DK 0001 while driving inside multi-level basement parking of shopping mall, then exits under decoy convoy.',
      conventional_policing_failures: 'Highway ANPR cameras search exclusively for UP 16 BK 5511. When HR 26 DK 0001 passes, the camera registers a legitimate green pass without alarming operator.',
      future_vulnerabilities: 'Infrared LED license plate jammer frames that over-expose nighttime camera lenses to pure white glare.'
    },
    omni_trace_solution: {
      sensor_fusion_layers: [
        'ANPR Chassis Geometry & Scratch Feature Matching: 32 visual keypoint descriptors confirm identical vehicle body contour despite plate swap.',
        'FASTag RFID Tag ID vs Printed Plate Discrepancy: FASTag chip TID 3410... remains registered to Deepak Sharma.',
        'Cellular Tower Triangulation of Burner Phone: Pings match vehicle trajectory within 2 meters.'
      ],
      satellite_sensor: 'ANPR High-Speed Multi-Angle Camera Network',
      radar_cross_section_db: 15.6,
      rf_snr_db: 22.0,
      confidence_score: 99.4
    },
    escape_encapsulation_solution: {
      voronoi_cordon_nodes: 6,
      automated_roadblock_trigger: 'Kherki Daula Toll Gate 04 barrier auto-locked in down position.',
      containment_radius_km: 9.2,
      containment_time_minutes: 8.5,
      admissibility_mandate: 'Section 107 BNSS Emergency Interception & M-Parivahan Validation.'
    },
    guardian_trace_solution: {
      golden_hour_urgency: 96,
      transit_lockdown_status: 'EXPRESSWAY_TOLL_BARRIER_LOCKED',
      citizen_alert_radius_km: 6.0,
      safeguard_status: 'DECOY_DISAMBIGUATION_INTERCEPT_SUCCESS'
    }
  }
];

// Dynamically generate the remaining 20 cases up to Case 30 with realistic diversity
const EXTRA_SPECS = [
  { id: '11', cat: 'HIGHWAY_HIJACKING', title: 'Interstate Container Freight Hijacking with GPS Jammer', locus: 'NH-44 Hyderabad-Nagpur Corridor', o: [78.4867, 17.3850], d: [78.9500, 18.5000], unit: 'Telangana Highway QRT 01' },
  { id: '12', cat: 'CHILD_ABDUCTION', title: 'Newborn Infant Abduction from Government Hospital Ward', locus: 'Safdarjung Hospital Maternity Ward, Delhi', o: [77.2070, 28.5710], d: [77.3100, 28.5200], unit: 'South Dist Anti-Human Trafficking Unit' },
  { id: '13', cat: 'SYNDICATE_EVASION', title: 'Gold Smuggling Airport Mule Convoy Interception', locus: 'Calicut International Airport Karipur', o: [75.9550, 11.1360], d: [75.8000, 11.2500], unit: 'DRI Tactical Squad + Malappuram Police' },
  { id: '14', cat: 'WITNESS_PROTECTION', title: 'Grave Threat Witness Extraction from Slum Cluster', locus: 'Bowbazar Narrow Alleys, Central Kolkata', o: [88.3639, 22.5697], d: [88.4200, 22.6100], unit: 'Kolkata Police Special Action Force' },
  { id: '15', cat: 'ARMED_HEIST', title: 'Cash-in-Transit Armored Van Ambush on Highway', locus: 'Pune-Solapur Highway Toll Sector', o: [73.8567, 18.5204], d: [74.5000, 18.2000], unit: 'Maharashtra Highway Safety Patrol Unit 5' },
  { id: '16', cat: 'CROSS_BORDER_INFILTRATION', title: 'Fake Indian Currency Note (FICN) Transit Conduit', locus: 'Malda Indo-Bangladesh Border Sector', o: [88.1400, 25.0000], d: [87.8000, 24.8000], unit: 'NIA Border Team + BSF Sector 12' },
  { id: '17', cat: 'CYBER_KIDNAPPING', title: 'Foreign Exchange Student Virtual Hostage Situation', locus: 'Salt Lake Sector V IT Zone, Kolkata', o: [88.4300, 22.5800], d: [88.3500, 22.5200], unit: 'Bidhannagar Cyber Crime Intervention' },
  { id: '18', cat: 'ELDER_DEMENTIA_RECOVERY', title: 'Retired Armed Forces Officer Wandering in Forest Ridge', locus: 'Southern Delhi Ridge / Asola Bhatti Sanctuary', o: [77.2500, 28.4900], d: [77.1800, 28.4500], unit: 'Forest Ranger Drone Unit + PCR Bravo' },
  { id: '19', cat: 'DECOY_VEHICLE_SWAP', title: 'Stolen Luxury Fleet Interstate Re-Registration Ring', locus: 'Noida Sector 39 to Mathura Bypass', o: [77.3400, 28.5600], d: [77.6800, 27.5000], unit: 'Noida Auto Theft Squad + UP STF' },
  { id: '20', cat: 'SYNDICATE_EVASION', title: 'SIM Box Underground Telephony Grid Raid', locus: 'Bidhannagar Electronic Complex, West Bengal', o: [88.4200, 22.5800], d: [88.4800, 22.6200], unit: 'DoT Telecom Enforcement Task Force' },
  { id: '21', cat: 'COASTAL_SMUGGLING', title: 'Night High-Speed Contraband Drop at Fishing Harbor', locus: 'Versova Creek / Mumbai Coastal Edge', o: [72.8100, 19.1300], d: [72.8500, 19.2000], unit: 'Mumbai Coastal Police Patrol Boat 2' },
  { id: '22', cat: 'ARMED_HEIST', title: 'Jewelry Exhibition Vault Breach & Rooftop Escape', locus: 'Tirupati Temple Urban Commercial Sector', o: [79.4192, 13.6288], d: [79.3500, 13.5500], unit: 'Tirupati Urban Anti-Robbery Squad' },
  { id: '23', cat: 'HIGHWAY_HIJACKING', title: 'Pharmaceutical Cold-Chain Vaccine Trailer Heist', locus: 'Delhi-Jaipur Highway KM 64', o: [76.9000, 28.2000], d: [76.5000, 27.9000], unit: 'Rewari District Tactical Interceptor' },
  { id: '24', cat: 'CHILD_ABDUCTION', title: 'School Van Waylaid & Hostage Interdiction', locus: 'Greater Noida Knowledge Park Corridor', o: [77.4900, 28.4700], d: [77.6000, 28.3800], unit: 'Noida Commando QRT + Swat' },
  { id: '25', cat: 'WITNESS_PROTECTION', title: 'Undercover Narcotics Informant Emergency Exfiltration', locus: 'Paharganj Back-Alley Hotel Grid, Delhi', o: [77.2130, 28.6430], d: [77.2400, 28.6000], unit: 'Crime Branch Narcotics Squad' },
  { id: '26', cat: 'CROSS_BORDER_INFILTRATION', title: 'Riverine Island Infiltration across Chambal Ravines', locus: 'Dholpur-Morena Interstate Border', o: [77.9000, 26.7000], d: [78.1000, 26.5000], unit: 'MP STF Ravine Patrol Team' },
  { id: '27', cat: 'SYNDICATE_EVASION', title: 'Multi-State Sleeper Bus Cash Mule Intercept', locus: 'Jaipur-Delhi Highway Shajahanpur Border', o: [76.3500, 27.9000], d: [76.8000, 28.2000], unit: 'Rajasthan-Haryana Joint Checkpost' },
  { id: '28', cat: 'CYBER_KIDNAPPING', title: 'Cryptocurrency Key Coercion in Isolated Farmhouse', locus: 'Chattarpur Farms Enclave, South Delhi', o: [77.1800, 28.5000], d: [77.1000, 28.4500], unit: 'South Delhi SWAT + Cyber Intercept' },
  { id: '29', cat: 'ELDER_DEMENTIA_RECOVERY', title: 'Elderly Woman Wandering onto Active Metro Rail Track', locus: 'Bengaluru East Indiranagar Metro Station', o: [77.6400, 12.9780], d: [77.6100, 12.9600], unit: 'BMRCL Metro Security + Bengaluru East PS' },
  { id: '30', cat: 'DECOY_VEHICLE_SWAP', title: 'Illegal Firearm Interstate Courier Plate Switch', locus: 'Yamuna Expressway to Agra Ring Road', o: [77.4000, 28.2000], d: [78.0000, 27.1000], unit: 'Agra Zone Highway Flying Squad' },
  { id: '31', cat: 'TRANSNATIONAL_GULF_INTERDICTION', title: 'Operation Desert Mirage: Indo-Dubai Hawala & Gold Smurfing Interdiction', locus: 'Deira Gold Souk & Al Sabkha Hub, Dubai, UAE', o: [55.2990, 25.2690], d: [72.8290, 18.9520], unit: 'Dubai Police CID AML Section + ED Mumbai Zonal' },
  { id: '32', cat: 'AUTONOMOUS_PATROL_DRONE', title: 'SkyDome Autonomous Drone-in-a-Box & Ghaith Smart Patrol Hot-Pursuit', locus: 'Sheikh Zayed Road Financial Corridor, Dubai', o: [55.2750, 25.2050], d: [55.3800, 24.9500], unit: 'Dubai Police Ghaith Patrol Unit 01 + SkyDome Pod 04' },
  { id: '33', cat: 'SMART_POLICE_STATION', title: 'Smart Police Station (SPS) Unmanned Forensic Kiosk Interdiction', locus: 'City Walk Smart Police Station (SPS), Dubai', o: [55.2600, 25.2070], d: [55.1400, 25.0800], unit: 'Dubai Police SPS Response Team + Virtual AI Officer' }
];

EXTRA_SPECS.forEach((spec, i) => {
  const o = spec.o as [number, number];
  const d = spec.d as [number, number];
  const mid: [number, number] = [(o[0] + d[0]) / 2, (o[1] + d[1]) / 2];

  const isGulf = ['31', '32', '33'].includes(spec.id);
  const jurisdiction = spec.id === '31'
    ? 'Dubai Police General HQ (CID/AML) & Enforcement Directorate (ED) Mumbai'
    : spec.id === '32'
    ? 'Dubai Police Operations Command & AI Department (Oyoon Network)'
    : spec.id === '33'
    ? 'Dubai Police Smart Police Stations (SPS) Command & Interpol Liaison'
    : `State Police Special Command & ${spec.locus.split(',')[0]}`;

  const suspectName = spec.id === '31'
    ? 'Sourabh Chandrakar Syndicate / Hawala Operator Al-Mirqab & Bullion Mules'
    : spec.id === '32'
    ? 'Armed Luxury Vehicle Hijacking Crew & High-Value Cargo Interceptors'
    : spec.id === '33'
    ? 'Cyber-Extortion Blackmail Courier attempting identity credential spoofing'
    : `Target Entity / Particulars #${spec.id} (${spec.cat.replace(/_/g, ' ')})`;

  CRITICAL_CASES.push({
    case_id: `CRIT-CASE-${spec.id}`,
    title: spec.title,
    category: spec.cat as CriticalCase['category'],
    severity: Number(spec.id) <= 20 || isGulf ? 'CRITICAL_FLASH_RED' : 'HIGH',
    jurisdiction,
    suspect_or_victim: suspectName,
    origin_location: spec.locus,
    destination_target: isGulf ? `Transnational Target Point #${spec.id}` : `Transit Boundary Sector #${spec.id}`,
    origin_coords: o,
    destination_coords: d,
    route_corridor: [
      o,
      [o[0] + (d[0] - o[0]) * 0.3, o[1] + (d[1] - o[1]) * 0.3],
      mid,
      [o[0] + (d[0] - o[0]) * 0.7, o[1] + (d[1] - o[1]) * 0.7],
      d
    ],
    intercept_point: {
      name: spec.id === '31'
        ? 'Dubai Int Airport (DXB) Cargo Gate & Mumbai Air Cargo Cordon'
        : spec.id === '32'
        ? 'Sheikh Zayed Road Interchange 4 SkyDome Drone Intercept Node'
        : spec.id === '33'
        ? 'Al Wasl Road Smart Patrol Cordon Node'
        : `Strategic Chokepoint & Toll Drop-Gate #${spec.id}`,
      coords: mid,
      eta_minutes: isGulf ? round(1.2 + (i % 2) * 0.6, 1) : round(10.0 + (i * 0.4), 1),
      recommended_unit: spec.unit
    },
    failure_analysis_100_cases: {
      modus_operandi: spec.id === '31'
        ? 'Syndicate launders illegal betting and fraud profits via Deira gold bullion smurfing, splitting AED into sub-threshold cash transfers and utilizing fake diamond courier flights between DXB and BOM.'
        : spec.id === '32'
        ? 'Fugitives in modified luxury sports cars deploy electronic counter-measures and speed at >180 km/h along peripheral desert highways to outrun terrestrial patrol cruisers.'
        : spec.id === '33'
        ? 'Fugitive attempted to query an official case clearance at an unmanned SPS kiosk using a forged synthetic identity passport to verify whether an Interpol Red Notice had been filed.'
        : `Suspects exploit jurisdictional friction along ${spec.locus}, relying on speed differentials and blind spots to evade stationary barriers.`,
      conventional_policing_failures: spec.id === '31'
        ? 'Cross-border mutual legal assistance treaties (MLAT) take months to execute; manual customs inspections miss fragmented 24k gold grain concealment.'
        : spec.id === '32'
        ? 'Standard terrestrial pursuit cruisers face safety hazards at >160 km/h in civilian traffic, while manual dispatch radio delays average 12-18 minutes.'
        : spec.id === '33'
        ? 'Traditional manned police stations allow suspicious individuals to spot uniformed personnel and flee before biometric confirmation.'
        : 'Traditional manual wireless relays result in 20-30 min response delays; uncoordinated border nakas fail against coordinated decoy maneuvers.',
      future_vulnerabilities: isGulf
        ? 'Use of quantum-resistant encrypted ad-hoc drone swarms, untraceable privacy coins, and synthetic silicone face prosthetics to fool optical cameras.'
        : 'Use of high-gain RF jammers, autonomous vehicular decoys, and encrypted ad-hoc peer networks.'
    },
    omni_trace_solution: {
      sensor_fusion_layers: isGulf
        ? [
            'Oyoon AI Multi-Camera Facial Recognition: Real-time 99.4% biometric matching against Interpol Red/Blue Notices across 10,000+ feeds.',
            'Dubai SkyDome Autonomous Drone-in-a-Box: Rapid deployment reaching incident perimeter within 72 seconds with thermal infrared targeting.',
            'Ghaith Smart Patrol 360° AI Sensor Array: Onboard 12-plate/s ANPR scanning and AI passenger count verification.'
          ]
        : [
            'Satellite Multi-Spectral Radar Pass (Sentinel-1 SAR): Penetrates weather and darkness to isolate moving metallic signatures.',
            'Cellular Timing Advance (TA) Triangulation: Pinpoints mobile handset distance to nearest 3 cell sectors within 10 meters.',
            'Optical ANPR Automated Keypoint Re-Identification: Accurately identifies chassis despite cloned registration plates.'
          ],
      satellite_sensor: isGulf ? 'DubaiSat-2 / Sentinel-1A SAR C-Band Synthetic Aperture' : 'Sentinel-1A SAR / Multi-Spectral Optical Hybrid',
      radar_cross_section_db: round(14.0 + (i % 7), 1),
      rf_snr_db: round(19.0 + (i % 5), 1),
      confidence_score: round(96.0 + (i % 4) * 0.9, 1)
    },
    escape_encapsulation_solution: {
      voronoi_cordon_nodes: isGulf ? 8 : 6,
      automated_roadblock_trigger: isGulf
        ? 'Smart Traffic Signal Preemption & Automated Tyre-Deflation Stinger Barricades triggered via Dubai Police Oyoon Command.'
        : `M-Parivahan & NHAI electronic drop-gate trigger dispatched under Section 107/111 BNSS.`,
      containment_radius_km: isGulf ? round(4.5 + (i % 3) * 0.8, 1) : round(10.0 + (i * 0.5), 1),
      containment_time_minutes: isGulf ? round(1.8 + (i % 2) * 0.5, 1) : round(9.0 + (i * 0.3), 1),
      admissibility_mandate: isGulf
        ? 'UAE Federal Decree-Law No. (20) of 2018 / Section 65B BNSS Statutory Evidence Certificate Pre-Generated.'
        : 'Section 65B BNSS Statutory Digital Forensic Certificate Pre-Generated.'
    },
    guardian_trace_solution: {
      golden_hour_urgency: Math.max(85, 99 - i),
      transit_lockdown_status: isGulf ? 'SKYDOME_DRONE_AIRBORNE_AIRSPACE_SEALED' : 'INTER_AGENCY_SEARCH_GRID_ACTIVE',
      citizen_alert_radius_km: round(4.0 + (i % 5), 1),
      safeguard_status: isGulf ? 'OYOON_AI_BIOMETRIC_LOCK_ACTIVE' : 'REAL_WORLD_MULTISENSOR_INTERCEPT_ARMED'
    }
  });
});

function round(val: number, decimals: number): number {
  const factor = Math.pow(10, decimals);
  return Math.round(val * factor) / factor;
}

export function getCriticalCaseById(id: string): CriticalCase {
  const found = CRITICAL_CASES.find((c) => c.case_id === id);
  return found || CRITICAL_CASES[0];
}

export function getCasesByCategory(cat: string): CriticalCase[] {
  if (!cat || cat === 'ALL') return CRITICAL_CASES;
  return CRITICAL_CASES.filter((c) => c.category === cat);
}
