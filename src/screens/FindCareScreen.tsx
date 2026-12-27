import React, { useState } from 'react';
import {
  CalendarCheck,
  CheckCircle2,
  Download,
  FileText,
  MapPin,
  Phone,
  Printer,
  Video,
  X,
} from 'lucide-react';
import {
  CareCostTier,
  CareProvider,
  CareRequest,
  CareRequestStatus,
  CareSpeciality,
  FrequencyOption,
  Language,
  OnsetUnit,
} from '../types/app';
import { CARE_PROVIDERS } from '../data/providers';
import { KENYA_COUNTIES, KENYA_COUNTY_TOWNS } from '../data/counties';
import { INSURANCE_OPTIONS } from '../data/insurers';
import { TRANSLATIONS } from '../config/translations';
import { CalmEmptyIllustration, CurvedDivider } from '../components/Illustrations';
import { VoiceInputButton } from '../components/AccessibilityControls';
import { Tilt3DCard } from '../components/Tilt3DCard';

interface FindCareScreenProps {
  language: Language;
  defaultCounty: string;
  defaultTown?: string;
  requests: CareRequest[];
  onCreateRequest: (req: CareRequest) => void;
  onUpdateRequestStatus: (id: string, status: CareRequestStatus) => void;
}

const SPECIALITIES: { id: 'all' | CareSpeciality; en: string; sw: string }[] = [
  { id: 'all', en: 'All specialities', sw: 'Taaluma zote' },
  { id: 'gynaecologist', en: 'Gynaecologists', sw: 'Madaktari wa wanawake' },
  { id: 'midwife', en: 'Midwives', sw: 'Wakunga' },
  { id: 'counsellor', en: 'Counsellors', sw: 'Washauri' },
  { id: 'post_abortion_care', en: 'Post-abortion care', sw: 'Huduma baada ya kutoa mimba' },
  { id: 'fertility_clinic', en: 'Fertility clinics', sw: 'Kliniki za uzazi' },
  { id: 'gbv_support', en: 'GBV support centres', sw: 'Vituo vya msaada wa GBV' },
  { id: 'legal_aid', en: 'Legal aid', sw: 'Msaada wa kisheria' },
  { id: 'womens_org', en: 'Women’s organisations', sw: 'Mashirika ya wanawake' },
];

export const FindCareScreen: React.FC<FindCareScreenProps> = ({
  language,
  defaultCounty,
  defaultTown,
  requests,
  onCreateRequest,
  onUpdateRequestStatus,
}) => {
  const [specialityFilter, setSpecialityFilter] = useState<'all' | CareSpeciality>('all');
  const [countyFilter, setCountyFilter] = useState<string>(defaultCounty || 'Nairobi');
  const [townFilter, setTownFilter] = useState<string>(defaultTown || 'all');
  const [insuranceFilter, setInsuranceFilter] = useState<string>('all');
  const [costFilter, setCostFilter] = useState<'all' | CareCostTier>('all');
  const [telehealthOnly, setTelehealthOnly] = useState<boolean>(false);
  const [langFilter, setLangFilter] = useState<'all' | 'English' | 'Kiswahili'>('all');
  const [dialNote, setDialNote] = useState<string | null>(null);

  const [modalProvider, setModalProvider] = useState<CareProvider | null>(null);
  const [reqType, setReqType] = useState<'appointment' | 'referral'>('appointment');
  const [preferredTime, setPreferredTime] = useState('Morning (9:00 AM – 12:00 PM)');
  const [note, setNote] = useState('');

  // Structured referral form state
  const [mainSymptom, setMainSymptom] = useState('');
  const [refOnsetValue, setRefOnsetValue] = useState<number>(3);
  const [refOnsetUnit, setRefOnsetUnit] = useState<OnsetUnit>('days');
  const [refFrequency, setRefFrequency] = useState<FrequencyOption>('recurring');
  const [refIntensity, setRefIntensity] = useState<number>(5);
  const [otherSymptoms, setOtherSymptoms] = useState('');
  const [referralConsentAgreed, setReferralConsentAgreed] = useState<boolean>(false);

  // Completed Referral Summary Viewer
  const [summaryRequest, setSummaryRequest] = useState<CareRequest | null>(null);

  const isSw = language === 'sw';
  const t = TRANSLATIONS[language];

  const availableTowns = KENYA_COUNTY_TOWNS[countyFilter] || [];

  const filteredProviders = CARE_PROVIDERS.filter((p) => {
    if (specialityFilter !== 'all' && p.speciality !== specialityFilter) return false;
    if (p.county !== countyFilter) return false;
    if (townFilter !== 'all' && p.town !== townFilter) return false;
    if (insuranceFilter !== 'all' && !p.acceptedInsurances.includes(insuranceFilter)) {
      return false;
    }
    if (costFilter !== 'all' && p.cost !== costFilter) return false;
    if (telehealthOnly && !p.telehealth) return false;
    if (langFilter !== 'all' && !p.languages.includes(langFilter)) return false;
    return true;
  });

  const openModal = (prov: CareProvider, type: 'appointment' | 'referral') => {
    setReqType(type);
    setModalProvider(prov);
    setReferralConsentAgreed(false);
  };

  const handleSubmitRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!modalProvider) return;
    if (reqType === 'referral' && (!mainSymptom.trim() || !referralConsentAgreed)) return;

    const alts = CARE_PROVIDERS.filter(
      (p) => p.id !== modalProvider.id && p.county === modalProvider.county
    )
      .slice(0, 2)
      .map((p) => p.id);

    const newRequest: CareRequest = {
      id: `req-${Date.now()}`,
      providerId: modalProvider.id,
      providerName: modalProvider.name,
      providerCounty: modalProvider.county,
      providerTown: modalProvider.town,
      requestType: reqType,
      preferredTime,
      note: note.trim(),
      referralDetails:
        reqType === 'referral'
          ? {
              mainSymptom: mainSymptom.trim(),
              onsetValue: refOnsetValue,
              onsetUnit: refOnsetUnit,
              frequency: refFrequency,
              intensity: refIntensity,
              otherSymptoms: otherSymptoms.trim(),
              consentAgreed: referralConsentAgreed,
            }
          : undefined,
      status: 'sent',
      alternativeProviderIds: alts,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    onCreateRequest(newRequest);
    setModalProvider(null);
    setNote('');
    setMainSymptom('');
    setOtherSymptoms('');
    setReferralConsentAgreed(false);

    if (reqType === 'referral') {
      setSummaryRequest(newRequest);
    }
  };

  const statusLabel = (s: CareRequestStatus) => {
    if (s === 'sent') return isSw ? 'Imetumwa' : 'Sent';
    if (s === 'accepted') return isSw ? 'Imekubaliwa' : 'Accepted';
    if (s === 'declined_alternatives')
      return isSw ? 'Imekataliwa na mbadala' : 'Declined with alternatives';
    return isSw ? 'Ulihudhuria' : 'Attended';
  };

  const frequencyLabel = (f: FrequencyOption) => {
    if (f === 'one_off') return isSw ? 'Mara moja' : 'One-off';
    if (f === 'recurring') return isSw ? 'Inajirudia' : 'Comes and goes';
    return isSw ? 'Inaendelea bila kukoma' : 'Constant';
  };

  const formatReferralSummaryText = (req: CareRequest) => {
    const rd = req.referralDetails;
    if (!rd) return '';
    return [
      isSw ? 'MUHTASARI WA RUFAA YA KLINIKI' : 'CLINICAL REFERRAL SUMMARY',
      `${isSw ? 'Kituo / Mtoa huduma' : 'Referral centre'}: ${req.providerName}`,
      `${isSw ? 'Mahali' : 'Location'}: ${req.providerCounty || countyFilter}${
        req.providerTown ? `, ${req.providerTown}` : ''
      }`,
      `${isSw ? 'Tarehe ya rufaa' : 'Date'}: ${req.createdAt}`,
      '---',
      `${isSw ? 'Dalili kuu' : 'Main symptom'}: ${rd.mainSymptom}`,
      `${isSw ? 'Ilianza lini' : 'Onset'}: ${rd.onsetValue} ${
        rd.onsetUnit === 'days' ? (isSw ? 'siku' : 'days') : isSw ? 'miezi' : 'months'
      }`,
      `${isSw ? 'Marudio' : 'Frequency'}: ${frequencyLabel(rd.frequency)}`,
      `${isSw ? 'Ukali' : 'Intensity'}: ${rd.intensity} / 10`,
      `${isSw ? 'Dalili zingine' : 'Other symptoms'}: ${
        rd.otherSymptoms || (isSw ? 'Hakuna' : 'None noted')
      }`,
      `${isSw ? 'Maelezo' : 'Note'}: ${req.note || (isSw ? 'Hakuna' : 'None')}`,
      `${
        isSw
          ? 'Idhini: Ninakubali kushiriki taarifa hizi na kituo cha rufaa.'
          : 'Consent: I agree to share this information with the referral centre.'
      }`,
    ].join('\n');
  };

  const handleDownloadReferral = (req: CareRequest) => {
    const content = formatReferralSummaryText(req);
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `referral-summary-${req.createdAt}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1
          className="text-2xl sm:text-3xl font-semibold"
          style={{ color: 'var(--theme-primary)' }}
        >
          {t.nav.findCare}
        </h1>
        <p className="text-base text-[#5C4752] leading-relaxed">
          {isSw
            ? 'Chagua kaunti (kati ya kaunti zote 47), mji, na bima (ikiwemo SHA) kupata watoa huduma wanaolingana.'
            : 'Choose your county (all 47 Kenyan counties), town, and accepted insurance (including SHA) to view matching clinics and support centres.'}
        </p>
      </div>

      {dialNote && (
        <div className="p-4 rounded-2xl bg-[#E9F0EB] border border-[#8FA89A] text-base font-semibold text-[#3A2A33]">
          {dialNote}
        </div>
      )}

      {/* Request Status Tracker */}
      {requests.length > 0 && (
        <section
          className="rounded-3xl border p-5 sm:p-6 space-y-4"
          style={{
            backgroundColor: 'var(--theme-surface)',
            borderColor: 'var(--theme-border)',
            boxShadow: 'var(--theme-shadow)',
          }}
        >
          <h2 className="text-lg font-semibold text-[#3A2A33] flex items-center gap-2">
            <CalendarCheck className="w-5 h-5" style={{ color: 'var(--theme-primary)' }} />
            <span>{isSw ? 'Ufuatiliaji wa maombi yako' : 'Your appointment and referral requests'}</span>
          </h2>
          <div className="space-y-3">
            {requests.map((req) => (
              <div
                key={req.id}
                className="p-4 sm:p-5 rounded-2xl border space-y-3"
                style={{
                  backgroundColor: 'var(--theme-surface-elevated)',
                  borderColor: 'var(--theme-border)',
                }}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="text-base font-semibold text-[#3A2A33]">{req.providerName}</p>
                    <p className="text-sm text-[#5C4752] mt-0.5">
                      {req.requestType === 'appointment'
                        ? isSw
                          ? 'Miadi'
                          : 'Appointment'
                        : isSw
                        ? 'Rufaa'
                        : 'Referral'}{' '}
                      · {req.preferredTime} ·{' '}
                      <span className="font-semibold" style={{ color: 'var(--theme-primary)' }}>
                        {statusLabel(req.status)}
                      </span>
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {req.requestType === 'referral' && req.referralDetails && (
                      <button
                        type="button"
                        onClick={() => setSummaryRequest(req)}
                        className="min-h-[40px] px-3.5 py-1.5 rounded-full text-sm font-semibold border flex items-center gap-1.5"
                        style={{
                          backgroundColor: 'var(--theme-secondary-tint)',
                          borderColor: 'var(--theme-secondary)',
                          color: '#3A2A33',
                        }}
                      >
                        <FileText className="w-4 h-4" />
                        <span>{isSw ? 'Muhtasari wa rufaa' : 'View summary'}</span>
                      </button>
                    )}
                    {(
                      ['sent', 'accepted', 'declined_alternatives', 'attended'] as CareRequestStatus[]
                    ).map((st) => {
                      const active = req.status === st;
                      return (
                        <button
                          key={st}
                          type="button"
                          onClick={() => onUpdateRequestStatus(req.id, st)}
                          className="min-h-[40px] px-3.5 py-1.5 rounded-full text-sm font-semibold border"
                          style={{
                            backgroundColor: active ? 'var(--theme-primary)' : '#FBF6F1',
                            borderColor: active ? 'var(--theme-primary)' : 'var(--theme-border)',
                            color: active ? '#FBF6F1' : '#3A2A33',
                          }}
                        >
                          {statusLabel(st)}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {req.status === 'declined_alternatives' &&
                  req.alternativeProviderIds &&
                  req.alternativeProviderIds.length > 0 && (
                    <div
                      className="p-4 rounded-2xl border text-base space-y-1.5 bg-[#FBF6F1]"
                      style={{ borderColor: 'var(--theme-border)' }}
                    >
                      <p className="font-semibold" style={{ color: 'var(--theme-primary)' }}>
                        {isSw ? 'Watoa huduma mbadala walio karibu:' : 'Suggested alternative providers nearby:'}
                      </p>
                      {req.alternativeProviderIds.map((altId) => {
                        const alt = CARE_PROVIDERS.find((p) => p.id === altId);
                        if (!alt) return null;
                        return (
                          <p key={alt.id} className="text-[#3A2A33]">
                            · {alt.name} ({isSw ? alt.feesTextSw : alt.feesTextEn})
                          </p>
                        );
                      })}
                    </div>
                  )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* County -> Town Cascading Picker + Insurance & Speciality Filters */}
      <section
        className="rounded-3xl border p-5 space-y-4"
        style={{
          backgroundColor: 'var(--theme-surface-elevated)',
          borderColor: 'var(--theme-border)',
          boxShadow: 'var(--theme-shadow)',
        }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <div className="space-y-1">
            <label htmlFor="care-county" className="text-xs font-semibold text-[#5C4752]">
              {isSw ? 'Kaunti (zote 47)' : 'County (all 47)'}
            </label>
            <select
              id="care-county"
              value={countyFilter}
              onChange={(e) => {
                setCountyFilter(e.target.value);
                setTownFilter('all');
              }}
              className="w-full min-h-[48px] px-4 py-2.5 rounded-2xl border bg-[#FBF6F1] text-base text-[#3A2A33]"
              style={{ borderColor: 'var(--theme-border)' }}
            >
              {KENYA_COUNTIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label htmlFor="care-town" className="text-xs font-semibold text-[#5C4752]">
              {isSw ? 'Mji / Eneo' : 'Town / Area'}
            </label>
            <select
              id="care-town"
              value={townFilter}
              onChange={(e) => setTownFilter(e.target.value)}
              className="w-full min-h-[48px] px-4 py-2.5 rounded-2xl border bg-[#FBF6F1] text-base text-[#3A2A33]"
              style={{ borderColor: 'var(--theme-border)' }}
            >
              <option value="all">{isSw ? 'Miji yote katika kaunti' : 'All towns in county'}</option>
              {availableTowns.map((tn) => (
                <option key={tn} value={tn}>
                  {tn}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label htmlFor="care-insurance" className="text-xs font-semibold text-[#5C4752]">
              {isSw ? 'Bima inayokubaliwa' : 'Insurance accepted'}
            </label>
            <select
              id="care-insurance"
              value={insuranceFilter}
              onChange={(e) => setInsuranceFilter(e.target.value)}
              className="w-full min-h-[48px] px-4 py-2.5 rounded-2xl border bg-[#FBF6F1] text-base text-[#3A2A33]"
              style={{ borderColor: 'var(--theme-border)' }}
            >
              <option value="all">{isSw ? 'Bima zote / Bila bima' : 'All insurers / Self-pay'}</option>
              {INSURANCE_OPTIONS.map((ins) => (
                <option key={ins.id} value={ins.id}>
                  {isSw ? ins.labelSw : ins.labelEn}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label htmlFor="care-speciality" className="text-xs font-semibold text-[#5C4752]">
              {isSw ? 'Taaluma' : 'Speciality'}
            </label>
            <select
              id="care-speciality"
              value={specialityFilter}
              onChange={(e) => setSpecialityFilter(e.target.value as 'all' | CareSpeciality)}
              className="w-full min-h-[48px] px-4 py-2.5 rounded-2xl border bg-[#FBF6F1] text-base text-[#3A2A33]"
              style={{ borderColor: 'var(--theme-border)' }}
            >
              {SPECIALITIES.map((s) => (
                <option key={s.id} value={s.id}>
                  {isSw ? s.sw : s.en}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label htmlFor="care-cost" className="text-xs font-semibold text-[#5C4752]">
              {isSw ? 'Gharama' : 'Cost tier'}
            </label>
            <select
              id="care-cost"
              value={costFilter}
              onChange={(e) => setCostFilter(e.target.value as 'all' | CareCostTier)}
              className="w-full min-h-[48px] px-4 py-2.5 rounded-2xl border bg-[#FBF6F1] text-base text-[#3A2A33]"
              style={{ borderColor: 'var(--theme-border)' }}
            >
              <option value="all">{isSw ? 'Gharama zote' : 'All cost tiers'}</option>
              <option value="free">{isSw ? 'Bure' : 'Free'}</option>
              <option value="subsidised">{isSw ? 'Nafuu (subsidised)' : 'Subsidised'}</option>
              <option value="paid">{isSw ? 'Ya kulipia' : 'Paid'}</option>
            </select>
          </div>

          <div className="space-y-1">
            <label htmlFor="care-lang" className="text-xs font-semibold text-[#5C4752]">
              {isSw ? 'Lugha' : 'Language'}
            </label>
            <select
              id="care-lang"
              value={langFilter}
              onChange={(e) => setLangFilter(e.target.value as 'all' | 'English' | 'Kiswahili')}
              className="w-full min-h-[48px] px-4 py-2.5 rounded-2xl border bg-[#FBF6F1] text-base text-[#3A2A33]"
              style={{ borderColor: 'var(--theme-border)' }}
            >
              <option value="all">{isSw ? 'Lugha zote' : 'Any language'}</option>
              <option value="English">English</option>
              <option value="Kiswahili">Kiswahili</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => setTelehealthOnly((v) => !v)}
            className="min-h-[44px] px-5 py-2 rounded-full border text-sm font-semibold"
            style={{
              backgroundColor: telehealthOnly ? 'var(--theme-primary)' : '#FBF6F1',
              borderColor: telehealthOnly ? 'var(--theme-primary)' : 'var(--theme-border)',
              color: telehealthOnly ? '#FBF6F1' : '#3A2A33',
            }}
          >
            {telehealthOnly ? '✓ ' : ''}
            {isSw ? 'Huduma kwa simu / mtandao' : 'Telehealth available'}
          </button>
        </div>
      </section>

      <CurvedDivider />

      {/* Providers List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredProviders.map((prov) => (
          <Tilt3DCard
            key={prov.id}
            className="rounded-3xl border p-6"
            style={{
              backgroundColor: 'var(--theme-surface)',
              borderColor: 'var(--theme-border)',
              boxShadow: 'var(--theme-shadow)',
            }}
          >
            <article className="h-full flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-lg font-semibold text-[#3A2A33] leading-snug">
                  {prov.name}
                </h2>
                <span
                  className="text-sm font-semibold shrink-0 flex items-center gap-1"
                  style={{ color: 'var(--theme-primary)' }}
                >
                  <MapPin className="w-4 h-4" />
                  {prov.county} · {prov.town}
                </span>
              </div>

              <p className="text-sm text-[#5C4752]">
                {prov.registrationStatus} · {prov.languages.join(', ')}
                {prov.telehealth ? ' · Telehealth' : ''}
                {prov.acceptedInsurances.length > 0
                  ? ` · ${prov.acceptedInsurances.join(', ')}`
                  : ''}
              </p>

              <ul className="text-base text-[#3A2A33] space-y-1.5 pt-1">
                {(isSw ? prov.servicesSw : prov.servicesEn).map((srv) => (
                  <li key={srv} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 shrink-0 mt-1"
                      style={{ color: 'var(--theme-primary)' }}
                    />
                    <span>{srv}</span>
                  </li>
                ))}
              </ul>

              <p className="text-base font-semibold pt-1" style={{ color: 'var(--theme-accent)' }}>
                {isSw ? prov.feesTextSw : prov.feesTextEn}
              </p>

              <div className="text-sm text-[#5C4752] tabular-nums flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setDialNote(
                      `${isSw ? 'Mfano wa simu kwa' : 'Prototype call to'} ${prov.name}: ${prov.phone}`
                    )
                  }
                  className="min-h-[40px] px-3.5 py-1.5 rounded-full border border-[#6B2D5C] bg-[#FBF6F1] text-[#6B2D5C] font-semibold inline-flex items-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>
                    {t.common.call} {prov.phone}
                  </span>
                </button>
                {prov.telehealth && (
                  <span className="inline-flex items-center gap-1.5">
                    <Video className="w-4 h-4" />
                    {isSw ? 'Simu/Video' : 'Remote'}
                  </span>
                )}
                <span>
                  {isSw ? 'Imethibitishwa:' : 'Verified:'} {prov.lastVerified}
                </span>
              </div>
            </div>

            <div
              className="flex flex-wrap gap-2.5 pt-3 border-t"
              style={{ borderColor: 'var(--theme-border)' }}
            >
              <button
                type="button"
                onClick={() => openModal(prov, 'appointment')}
                className="flex-1 min-h-[48px] px-4 py-2.5 rounded-full text-[#FBF6F1] text-sm font-semibold"
                style={{ backgroundColor: 'var(--theme-primary)' }}
              >
                {isSw ? 'Omba miadi' : 'Request appointment'}
              </button>
              <button
                type="button"
                onClick={() => openModal(prov, 'referral')}
                className="flex-1 min-h-[48px] px-4 py-2.5 rounded-full border bg-[#FBF6F1] text-sm font-semibold"
                style={{ borderColor: 'var(--theme-primary)', color: 'var(--theme-primary)' }}
              >
                {isSw ? 'Omba rufaa' : 'Request referral'}
              </button>
            </div>
            </article>
          </Tilt3DCard>
        ))}
      </div>

      {filteredProviders.length === 0 && (
        <div
          className="rounded-3xl border p-8 text-center space-y-4"
          style={{
            backgroundColor: 'var(--theme-surface-elevated)',
            borderColor: 'var(--theme-border)',
          }}
        >
          <CalmEmptyIllustration />
          <p className="text-base text-[#5C4752] leading-relaxed">
            {isSw
              ? `Hakuna vituo vilivyoorodheshwa katika ${countyFilter}${
                  townFilter !== 'all' ? ` (${townFilter})` : ''
                } kwa vichujio ulivyochagua. Jaribu kuchagua "Miji yote katika kaunti" au badilisha bima.`
              : `No listed facilities match ${countyFilter}${
                  townFilter !== 'all' ? ` (${townFilter})` : ''
                } with these filters yet. Try switching town to "All towns in county" or clearing insurance/speciality filters.`}
          </p>
        </div>
      )}

      {/* Request Appointment / Structured Referral Modal */}
      {modalProvider && (
        <div
          className="fixed inset-0 z-50 bg-[#3A2A33]/45 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleSubmitRequest}
            className="w-full sm:max-w-lg max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl p-6 sm:p-7 space-y-4 border bg-[#FBF6F1]"
            style={{ borderColor: 'var(--theme-border)', boxShadow: 'var(--theme-shadow)' }}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2 className="text-xl font-semibold text-[#3A2A33]">
                  {reqType === 'appointment'
                    ? isSw
                      ? 'Omba miadi'
                      : 'Request appointment'
                    : isSw
                    ? 'Fomu ya rufaa ya kliniki'
                    : 'Structured referral form'}
                </h2>
                <p className="text-sm text-[#5C4752] mt-1">
                  {modalProvider.name} · {modalProvider.county}, {modalProvider.town}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalProvider(null)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-[#5C4752]"
                aria-label={t.common.close}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {reqType === 'referral' && (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="ref-main-sym" className="block text-sm font-semibold text-[#3A2A33]">
                    {isSw ? 'Dalili kuu (lazima)' : 'Main symptom (required)'}
                  </label>
                  <input
                    id="ref-main-sym"
                    type="text"
                    required
                    value={mainSymptom}
                    onChange={(e) => setMainSymptom(e.target.value)}
                    placeholder={
                      isSw
                        ? 'mf. Maumivu makali ya hedhi au kutokwa damu'
                        : 'e.g. Heavy bleeding or pelvic pain'
                    }
                    className="w-full min-h-[48px] px-4 py-2.5 rounded-2xl border bg-[#FBF6F1] text-base text-[#3A2A33]"
                    style={{ borderColor: 'var(--theme-border)' }}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="block text-sm font-semibold text-[#3A2A33]">
                      {isSw ? 'Ilianza lini?' : 'Onset (when did it start?)'}
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="number"
                        min={refOnsetUnit === 'days' ? 0 : 1}
                        max={refOnsetUnit === 'days' ? 31 : 12}
                        value={refOnsetValue}
                        onChange={(e) => {
                          const min = refOnsetUnit === 'days' ? 0 : 1;
                          const max = refOnsetUnit === 'days' ? 31 : 12;
                          const v = Math.max(min, Math.min(max, Number(e.target.value) || min));
                          setRefOnsetValue(v);
                        }}
                        className="w-full min-h-[46px] px-3 py-2 rounded-2xl border bg-[#FBF6F1] text-base tabular-nums"
                        style={{ borderColor: 'var(--theme-border)' }}
                      />
                      <select
                        value={refOnsetUnit}
                        onChange={(e) => {
                          const u = e.target.value as OnsetUnit;
                          setRefOnsetUnit(u);
                          if (u === 'months' && refOnsetValue < 1) setRefOnsetValue(1);
                        }}
                        className="w-full min-h-[46px] px-2 py-2 rounded-2xl border bg-[#FBF6F1] text-sm"
                        style={{ borderColor: 'var(--theme-border)' }}
                      >
                        <option value="days">{t.symptoms.daysUnit}</option>
                        <option value="months">{t.symptoms.monthsUnit}</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="ref-freq" className="block text-sm font-semibold text-[#3A2A33]">
                      {t.symptoms.frequencyLabel}
                    </label>
                    <select
                      id="ref-freq"
                      value={refFrequency}
                      onChange={(e) => setRefFrequency(e.target.value as FrequencyOption)}
                      className="w-full min-h-[46px] px-3 py-2 rounded-2xl border bg-[#FBF6F1] text-base text-[#3A2A33]"
                      style={{ borderColor: 'var(--theme-border)' }}
                    >
                      <option value="one_off">{isSw ? 'Mara moja' : 'One-off'}</option>
                      <option value="recurring">{isSw ? 'Inajirudia' : 'Comes and goes'}</option>
                      <option value="constant">{isSw ? 'Inaendelea bila kukoma' : 'Constant'}</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-sm font-semibold text-[#3A2A33]">
                    <label htmlFor="ref-int">{isSw ? 'Ukali (1–10)' : 'Intensity (1–10)'}</label>
                    <span className="tabular-nums" style={{ color: 'var(--theme-primary)' }}>
                      {refIntensity} / 10
                    </span>
                  </div>
                  <input
                    id="ref-int"
                    type="range"
                    min={1}
                    max={10}
                    value={refIntensity}
                    onChange={(e) => setRefIntensity(Number(e.target.value))}
                    className="w-full accent-[#6B2D5C] h-9"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="ref-other-sym" className="block text-sm font-semibold text-[#3A2A33]">
                    {isSw ? 'Dalili zingine (hiari)' : 'Other symptoms (optional)'}
                  </label>
                  <input
                    id="ref-other-sym"
                    type="text"
                    value={otherSymptoms}
                    onChange={(e) => setOtherSymptoms(e.target.value)}
                    placeholder={
                      isSw
                        ? 'mf. Uchovu, kichefuchefu, kukosa usingizi'
                        : 'e.g. Fatigue, mild cramping, poor sleep'
                    }
                    className="w-full min-h-[46px] px-4 py-2 rounded-2xl border bg-[#FBF6F1] text-base text-[#3A2A33]"
                    style={{ borderColor: 'var(--theme-border)' }}
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label htmlFor="req-time" className="block text-sm font-semibold text-[#3A2A33]">
                {isSw ? 'Muda unaopendelea' : 'Preferred time'}
              </label>
              <select
                id="req-time"
                value={preferredTime}
                onChange={(e) => setPreferredTime(e.target.value)}
                className="w-full min-h-[48px] px-4 py-2.5 rounded-2xl border text-base text-[#3A2A33]"
                style={{
                  backgroundColor: 'var(--theme-surface-elevated)',
                  borderColor: 'var(--theme-border)',
                }}
              >
                <option>Morning (9:00 AM – 12:00 PM)</option>
                <option>Afternoon (2:00 PM – 5:00 PM)</option>
                <option>Telehealth / Phone first</option>
              </select>
            </div>

            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label htmlFor="req-note" className="block text-sm font-semibold text-[#3A2A33]">
                  {isSw ? 'Maelezo yako (hiari)' : 'Free-text note (optional)'}
                </label>
                <VoiceInputButton
                  language={language}
                  compact
                  onTranscript={(spoken) =>
                    setNote((prev) => (prev.trim() ? `${prev.trim()} ${spoken}` : spoken))
                  }
                />
              </div>
              <textarea
                id="req-note"
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={
                  isSw
                    ? 'Andika unachotaka kituo kifahamu...'
                    : 'Share only what you feel comfortable sharing...'
                }
                className="w-full p-4 rounded-2xl border text-base text-[#3A2A33]"
                style={{
                  backgroundColor: 'var(--theme-surface-elevated)',
                  borderColor: 'var(--theme-border)',
                }}
              />
            </div>

            {reqType === 'referral' && (
              <label
                className="flex items-start gap-3 p-4 rounded-2xl border cursor-pointer"
                style={{
                  backgroundColor: 'var(--theme-secondary-tint)',
                  borderColor: 'var(--theme-secondary)',
                }}
              >
                <input
                  type="checkbox"
                  checked={referralConsentAgreed}
                  onChange={(e) => setReferralConsentAgreed(e.target.checked)}
                  className="mt-1 w-5 h-5 accent-[#6B2D5C] shrink-0"
                />
                <span className="text-base font-semibold text-[#3A2A33]">
                  {isSw
                    ? 'Ninakubali kushiriki taarifa hizi na kituo cha rufaa.'
                    : 'I agree to share this information with the referral centre.'}
                </span>
              </label>
            )}

            <button
              type="submit"
              disabled={reqType === 'referral' && (!mainSymptom.trim() || !referralConsentAgreed)}
              className="w-full min-h-[52px] px-6 py-3 rounded-full disabled:opacity-45 text-[#FBF6F1] text-base font-semibold"
              style={{ backgroundColor: 'var(--theme-primary)' }}
            >
              {reqType === 'referral'
                ? isSw
                  ? 'Tengeneza muhtasari wa rufaa'
                  : 'Submit & create referral summary'
                : isSw
                ? 'Tuma ombi'
                : 'Send appointment request'}
            </button>
          </form>
        </div>
      )}

      {/* Completed Referral Summary Modal (Printable / Downloadable / Screenshot-ready) */}
      {summaryRequest && summaryRequest.referralDetails && (
        <div
          className="fixed inset-0 z-50 bg-[#3A2A33]/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="w-full sm:max-w-lg max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl p-6 sm:p-7 space-y-5 border bg-[#FBF6F1]"
            style={{ borderColor: 'var(--theme-border)', boxShadow: 'var(--theme-shadow)' }}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--theme-primary)' }}>
                  {isSw ? 'Rufaa imekamilika' : 'Completed referral summary'}
                </p>
                <h2 className="text-xl font-semibold text-[#3A2A33] mt-0.5">
                  {summaryRequest.providerName}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSummaryRequest(null)}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-[#5C4752]"
                aria-label={t.common.close}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              className="rounded-2xl border p-5 space-y-2.5 text-base text-[#3A2A33]"
              style={{ backgroundColor: 'var(--theme-surface)', borderColor: 'var(--theme-border)' }}
            >
              <p>
                <strong>{isSw ? 'Mahali:' : 'Location:'}</strong>{' '}
                {summaryRequest.providerCounty || countyFilter}
                {summaryRequest.providerTown ? `, ${summaryRequest.providerTown}` : ''}
              </p>
              <p>
                <strong>{isSw ? 'Tarehe:' : 'Date:'}</strong> {summaryRequest.createdAt}
              </p>
              <p>
                <strong>{isSw ? 'Dalili kuu:' : 'Main symptom:'}</strong>{' '}
                {summaryRequest.referralDetails.mainSymptom}
              </p>
              <p>
                <strong>{isSw ? 'Ilianza lini:' : 'Onset:'}</strong>{' '}
                {summaryRequest.referralDetails.onsetValue}{' '}
                {summaryRequest.referralDetails.onsetUnit === 'days'
                  ? isSw
                    ? 'siku'
                    : 'days'
                  : isSw
                  ? 'miezi'
                  : 'months'}
              </p>
              <p>
                <strong>{isSw ? 'Marudio:' : 'How often:'}</strong>{' '}
                {frequencyLabel(summaryRequest.referralDetails.frequency)}
              </p>
              <p>
                <strong>{isSw ? 'Ukali:' : 'Intensity:'}</strong>{' '}
                {summaryRequest.referralDetails.intensity} / 10
              </p>
              {summaryRequest.referralDetails.otherSymptoms && (
                <p>
                  <strong>{isSw ? 'Dalili zingine:' : 'Other symptoms:'}</strong>{' '}
                  {summaryRequest.referralDetails.otherSymptoms}
                </p>
              )}
              {summaryRequest.note && (
                <p>
                  <strong>{isSw ? 'Maelezo:' : 'Note:'}</strong> {summaryRequest.note}
                </p>
              )}
              <p className="text-sm font-semibold pt-2 border-t" style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-primary)' }}>
                {isSw
                  ? 'Idhini imetolewa: Ninakubali kushiriki taarifa hizi na kituo cha rufaa.'
                  : 'Consent recorded: I agree to share this information with the referral centre.'}
              </p>
            </div>

            <p className="text-sm text-[#5C4752] leading-relaxed">
              {isSw
                ? 'Unaweza kuchapisha, kupakua faili, au kupiga picha ya skrini (screenshot) ya muhtasari huu ili uende nao kliniki.'
                : 'You can print, download, or take a screenshot of this summary card to save or carry with you to the referral centre.'}
            </p>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => window.print()}
                className="flex-1 min-h-[46px] px-4 py-2 rounded-full text-[#FBF6F1] text-sm font-semibold flex items-center justify-center gap-2"
                style={{ backgroundColor: 'var(--theme-primary)' }}
              >
                <Printer className="w-4 h-4" />
                <span>{isSw ? 'Chapisha' : 'Print summary'}</span>
              </button>
              <button
                type="button"
                onClick={() => handleDownloadReferral(summaryRequest)}
                className="flex-1 min-h-[46px] px-4 py-2 rounded-full border bg-[#FBF6F1] text-sm font-semibold flex items-center justify-center gap-2"
                style={{ borderColor: 'var(--theme-primary)', color: 'var(--theme-primary)' }}
              >
                <Download className="w-4 h-4" />
                <span>{isSw ? 'Pakua muhtasari' : 'Download summary'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
