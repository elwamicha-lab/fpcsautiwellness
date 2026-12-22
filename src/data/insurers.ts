export interface InsuranceOption {
  id: string;
  labelEn: string;
  labelSw: string;
  isPlaceholder?: boolean;
}

export const INSURANCE_OPTIONS: InsuranceOption[] = [
  {
    id: 'SHA',
    labelEn: 'SHA (Social Health Authority)',
    labelSw: 'SHA (Mamlaka ya Afya ya Jamii)',
  },
  {
    id: 'Jubilee Health (Placeholder)',
    labelEn: 'Jubilee Health (Placeholder)',
    labelSw: 'Jubilee Health (Kishika nafasi)',
    isPlaceholder: true,
  },
  {
    id: 'AAR Insurance (Placeholder)',
    labelEn: 'AAR Insurance (Placeholder)',
    labelSw: 'AAR Insurance (Kishika nafasi)',
    isPlaceholder: true,
  },
  {
    id: 'Britam Health (Placeholder)',
    labelEn: 'Britam Health (Placeholder)',
    labelSw: 'Britam Health (Kishika nafasi)',
    isPlaceholder: true,
  },
  {
    id: 'CIC Insurance (Placeholder)',
    labelEn: 'CIC Insurance (Placeholder)',
    labelSw: 'CIC Insurance (Kishika nafasi)',
    isPlaceholder: true,
  },
  {
    id: 'Madison Health (Placeholder)',
    labelEn: 'Madison Health (Placeholder)',
    labelSw: 'Madison Health (Kishika nafasi)',
    isPlaceholder: true,
  },
];
