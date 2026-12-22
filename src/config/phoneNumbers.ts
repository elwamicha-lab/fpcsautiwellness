/**
 * PHONE NUMBERS CONFIGURATION
 * All numbers below use explicit placeholders marked "PLACEHOLDER - VERIFY".
 * Replace with verified Kenyan helplines, emergency lines, and support centres
 * before any live pilot or production release.
 */
export const PHONE_NUMBERS = {
  emergencyAmbulance: 'PLACEHOLDER - VERIFY',
  nationalEmergency: 'PLACEHOLDER - VERIFY',
  crisisLine24h: 'PLACEHOLDER - VERIFY',
  talkToPersonHotline: 'PLACEHOLDER - VERIFY',
  talkToPersonWhatsApp: 'PLACEHOLDER - VERIFY',
  childHelpline: 'PLACEHOLDER - VERIFY',
  youthFriendlyService: 'PLACEHOLDER - VERIFY',
  mentalHealthCrisis: 'PLACEHOLDER - VERIFY',
  mentalWellnessCallback: 'PLACEHOLDER - VERIFY',
  gbvHelpline: 'PLACEHOLDER - VERIFY',
  sexualViolenceHelpline: 'PLACEHOLDER - VERIFY',
  policeGenderDesk: 'PLACEHOLDER - VERIFY',
  facilityFallback: 'PLACEHOLDER - VERIFY',
} as const;

export interface EmergencyFacility {
  id: string;
  name: string;
  county: string;
  town: string;
  supportsGbv: boolean;
  supportsSexualViolence: boolean;
  typeEn: string;
  typeSw: string;
  hoursEn: string;
  hoursSw: string;
  phone: string;
}

export const MOCK_URGENT_FACILITIES: EmergencyFacility[] = [
  {
    id: 'fac-nairobi-1',
    name: 'Mbagathi County Referral Hospital — Maternity & Emergency',
    county: 'Nairobi',
    town: 'Kibera',
    supportsGbv: true,
    supportsSexualViolence: true,
    typeEn: 'Public emergency, obstetric & GBV recovery unit',
    typeSw: 'Dharura ya umma, uzazi na huduma za GBV',
    hoursEn: 'Open 24 hours',
    hoursSw: 'Wazi saa 24',
    phone: 'PLACEHOLDER - VERIFY',
  },
  {
    id: 'fac-nairobi-2',
    name: 'Kenyatta National Hospital — Gender Violence Recovery & Urgent Care',
    county: 'Nairobi',
    town: 'Upper Hill',
    supportsGbv: true,
    supportsSexualViolence: true,
    typeEn: 'National referral emergency & GBV / PEP centre',
    typeSw: 'Kitengo cha rufaa cha dharura, GBV na PEP',
    hoursEn: 'Open 24 hours',
    hoursSw: 'Wazi saa 24',
    phone: 'PLACEHOLDER - VERIFY',
  },
  {
    id: 'fac-nairobi-3',
    name: 'Nairobi Women’s Hospital — Gender Violence Recovery Centre',
    county: 'Nairobi',
    town: 'Kilimani',
    supportsGbv: true,
    supportsSexualViolence: true,
    typeEn: 'Dedicated GBV & sexual violence medical support',
    typeSw: 'Kituo maalumu cha msaada wa GBV na ukatili wa kijinsia',
    hoursEn: 'Open 24 hours',
    hoursSw: 'Wazi saa 24',
    phone: 'PLACEHOLDER - VERIFY',
  },
  {
    id: 'fac-kiambu-1',
    name: 'Thika Level 5 Hospital — Emergency & GBV Desk',
    county: 'Kiambu',
    town: 'Thika',
    supportsGbv: true,
    supportsSexualViolence: true,
    typeEn: 'County emergency, obstetric & post-assault PEP care',
    typeSw: 'Dharura ya kaunti, uzazi na huduma ya PEP',
    hoursEn: 'Open 24 hours',
    hoursSw: 'Wazi saa 24',
    phone: 'PLACEHOLDER - VERIFY',
  },
  {
    id: 'fac-mombasa-1',
    name: 'Coast General Teaching & Referral Hospital — Emergency & GVRC',
    county: 'Mombasa',
    town: 'Mvita',
    supportsGbv: true,
    supportsSexualViolence: true,
    typeEn: 'Public emergency, gynaecology & GBV support centre',
    typeSw: 'Dharura ya umma, wanawake na kituo cha GBV',
    hoursEn: 'Open 24 hours',
    hoursSw: 'Wazi saa 24',
    phone: 'PLACEHOLDER - VERIFY',
  },
  {
    id: 'fac-kisumu-1',
    name: 'Jaramogi Oginga Odinga Teaching & Referral Hospital — Emergency & GVRC',
    county: 'Kisumu',
    town: 'Kisumu Central',
    supportsGbv: true,
    supportsSexualViolence: true,
    typeEn: 'Public referral emergency & GBV support centre',
    typeSw: 'Huduma ya dharura ya rufaa na kituo cha GBV',
    hoursEn: 'Open 24 hours',
    hoursSw: 'Wazi saa 24',
    phone: 'PLACEHOLDER - VERIFY',
  },
  {
    id: 'fac-nakuru-1',
    name: 'Nakuru County Referral Hospital — Urgent & GBV Care',
    county: 'Nakuru',
    town: 'Nakuru Town',
    supportsGbv: true,
    supportsSexualViolence: true,
    typeEn: 'Public urgent, obstetric & GBV support care',
    typeSw: 'Huduma ya haraka, uzazi na msaada wa GBV',
    hoursEn: 'Open 24 hours',
    hoursSw: 'Wazi saa 24',
    phone: 'PLACEHOLDER - VERIFY',
  },
];
