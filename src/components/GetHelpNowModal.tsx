import React, { useState } from 'react';
import { Phone, MessageCircle, MapPin, X, HeartHandshake, ShieldAlert } from 'lucide-react';
import { EmergencyPathwayType, Language } from '../types/app';
import { TRANSLATIONS } from '../config/translations';
import { MOCK_URGENT_FACILITIES, PHONE_NUMBERS } from '../config/phoneNumbers';

interface GetHelpNowModalProps {
  isOpen: boolean;
  language: Language;
  county: string;
  under18Restricted?: boolean;
  onClose: () => void;
  onOpenHotline: () => void;
  onOpenEmergencyPathway?: (pathway: EmergencyPathwayType) => void;
}

export const GetHelpNowModal: React.FC<GetHelpNowModalProps> = ({
  isOpen,
  language,
  county,
  under18Restricted = false,
  onClose,
  onOpenHotline,
  onOpenEmergencyPathway,
}) => {
  const [dialFeedback, setDialFeedback] = useState<string | null>(null);

  if (!isOpen) return null;

  const t = TRANSLATIONS[language];
  const isSw = language === 'sw';

  const facilities = [
    ...MOCK_URGENT_FACILITIES.filter((f) => f.county === county),
    ...MOCK_URGENT_FACILITIES.filter((f) => f.county !== county),
  ].slice(0, 3);

  const handleSimulatedCall = (label: string, num: string) => {
    setDialFeedback(
      isSw
        ? `Mfano wa kupiga simu: ${label} (${num}). Katika programu halisi, hii itafungua kipiga simu.`
        : `Prototype dial action: ${label} (${num}). In a live app, this opens your phone dialler.`
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#3A2A33]/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="get-help-title"
    >
      <div
        className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl max-h-[90vh] overflow-y-auto border"
        style={{
          backgroundColor: '#FBF6F1',
          borderColor: 'var(--theme-border)',
          boxShadow: 'var(--theme-shadow)',
        }}
      >
        <div
          className="sticky top-0 px-5 py-4 flex items-center justify-between border-b"
          style={{ backgroundColor: '#FBF6F1', borderColor: 'var(--theme-border)' }}
        >
          <div>
            <h2 id="get-help-title" className="text-xl font-semibold text-[#B3261E] font-display">
              {t.helpModal.title}
            </h2>
            <p className="text-base text-[#5C4752] mt-0.5 leading-relaxed">
              {under18Restricted ? t.onboarding.under18Body : t.helpModal.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-[#3A2A33] hover:bg-[#F6E3DE]"
            aria-label={t.common.close}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {dialFeedback && (
            <div className="p-4 rounded-2xl bg-[#E9F0EB] border border-[#8FA89A] text-base text-[#3A2A33]">
              {dialFeedback}
            </div>
          )}

          {under18Restricted ? (
            /* Restricted help numbers only for under-18 blocked state (no bypass into main app) */
            <div className="space-y-3">
              {[
                { label: t.onboarding.under18ChildLine, number: PHONE_NUMBERS.childHelpline },
                { label: t.onboarding.under18Youth, number: PHONE_NUMBERS.youthFriendlyService },
                { label: t.helpModal.nationalEmergency, number: PHONE_NUMBERS.nationalEmergency },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl border"
                  style={{ backgroundColor: 'var(--theme-surface-elevated)', borderColor: 'var(--theme-border)' }}
                >
                  <p className="text-base font-semibold text-[#3A2A33]">{item.label}</p>
                  <button
                    type="button"
                    onClick={() => handleSimulatedCall(item.label, item.number)}
                    className="min-h-[44px] px-5 py-2 rounded-full bg-[#B3261E] text-[#FBF6F1] text-sm font-semibold shrink-0 flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4" />
                    <span className="tabular-nums">
                      {t.common.call} {item.number}
                    </span>
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <>
              {/* Dedicated Emergency Pathway Launchers */}
              {onOpenEmergencyPathway && (
                <div className="space-y-2.5">
                  <h3 className="text-base font-semibold text-[#3A2A33] font-display flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-[#B3261E]" />
                    <span>{t.helpModal.pathwaysTitle}</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {(
                      [
                        {
                          id: 'medical' as EmergencyPathwayType,
                          en: 'Medical emergency',
                          sw: 'Dharura ya matibabu',
                        },
                        {
                          id: 'gbv' as EmergencyPathwayType,
                          en: 'Gender-based violence',
                          sw: 'Ukatili wa kijinsia (GBV)',
                        },
                        {
                          id: 'mental_health' as EmergencyPathwayType,
                          en: 'Mental health crisis',
                          sw: 'Shida ya afya ya akili',
                        },
                        {
                          id: 'sexual_violence' as EmergencyPathwayType,
                          en: 'Sexual violence',
                          sw: 'Ukatili wa kijinsia / Ubakaji',
                        },
                      ]
                    ).map((pw) => (
                      <button
                        key={pw.id}
                        type="button"
                        onClick={() => {
                          onClose();
                          onOpenEmergencyPathway(pw.id);
                        }}
                        className="min-h-[46px] px-4 py-2.5 rounded-2xl border-2 border-[#B3261E] bg-[#FBF6F1] hover:bg-[#F6E4E1] text-[#B3261E] text-sm font-semibold text-left"
                      >
                        {isSw ? pw.sw : pw.en}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Talk to a person CTA */}
              <div
                className="p-5 rounded-3xl border space-y-3"
                style={{ backgroundColor: 'var(--theme-surface)', borderColor: 'var(--theme-border)' }}
              >
                <div className="flex items-start gap-3">
                  <span
                    className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                    style={{ backgroundColor: '#FBF6F1', color: 'var(--theme-primary)' }}
                  >
                    <HeartHandshake className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-[#3A2A33] text-base font-display">
                      {t.common.talkToPerson}
                    </h3>
                    <p className="text-base text-[#3A2A33] mt-1 leading-relaxed">
                      {t.helpModal.talkToPersonDesc}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenHotline();
                  }}
                  className="w-full min-h-[48px] px-5 py-3 rounded-full text-[#FBF6F1] font-semibold text-base flex items-center justify-center gap-2"
                  style={{ backgroundColor: 'var(--theme-primary)' }}
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.helpModal.openHotline}</span>
                </button>
              </div>

              {/* Emergency numbers (actual number visible on every call button) */}
              <div className="space-y-3">
                <h3 className="text-base font-semibold text-[#3A2A33] font-display">
                  {t.helpModal.emergencyTitle}
                </h3>
                {[
                  { label: t.helpModal.nationalEmergency, number: PHONE_NUMBERS.nationalEmergency },
                  { label: t.helpModal.ambulance, number: PHONE_NUMBERS.emergencyAmbulance },
                  { label: t.helpModal.crisisLine, number: PHONE_NUMBERS.crisisLine24h },
                  { label: t.helpModal.gbvLine, number: PHONE_NUMBERS.gbvHelpline },
                  { label: t.helpModal.sexualViolenceLine, number: PHONE_NUMBERS.sexualViolenceHelpline },
                  { label: t.helpModal.mentalHealthLine, number: PHONE_NUMBERS.mentalHealthCrisis },
                  { label: t.helpModal.mentalWellnessCallback, number: PHONE_NUMBERS.mentalWellnessCallback },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 p-4 rounded-2xl border"
                    style={{ backgroundColor: 'var(--theme-surface-elevated)', borderColor: 'var(--theme-border)' }}
                  >
                    <p className="text-base font-semibold text-[#3A2A33]">{item.label}</p>
                    <button
                      type="button"
                      onClick={() => handleSimulatedCall(item.label, item.number)}
                      className="min-h-[44px] px-5 py-2 rounded-full bg-[#B3261E] hover:bg-[#921D17] text-[#FBF6F1] text-sm font-semibold shrink-0 flex items-center justify-center gap-2"
                    >
                      <Phone className="w-4 h-4" />
                      <span className="tabular-nums">
                        {t.common.call} {item.number}
                      </span>
                    </button>
                  </div>
                ))}
              </div>

              {/* Nearest facilities */}
              <div className="space-y-3">
                <h3 className="text-base font-semibold text-[#3A2A33] font-display">
                  {t.helpModal.nearestFacilities}
                </h3>
                {facilities.map((fac) => (
                  <div
                    key={fac.id}
                    className="p-4 rounded-2xl border space-y-2"
                    style={{ backgroundColor: 'var(--theme-surface)', borderColor: 'var(--theme-border)' }}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-base font-semibold text-[#3A2A33]">{fac.name}</p>
                      <span className="text-sm font-semibold text-[#6B2D5C] shrink-0">
                        {fac.county} · {fac.town}
                      </span>
                    </div>
                    <p className="text-sm text-[#3A2A33]">
                      {isSw ? fac.typeSw : fac.typeEn} · {isSw ? fac.hoursSw : fac.hoursEn}
                    </p>
                    <div className="pt-1 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm text-[#5C4752] flex items-center gap-1.5 tabular-nums">
                        <MapPin className="w-4 h-4" />
                        {fac.county}, {fac.town}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleSimulatedCall(fac.name, fac.phone)}
                        className="min-h-[44px] px-4 py-1.5 rounded-full border border-[#6B2D5C] text-[#6B2D5C] bg-[#FBF6F1] text-sm font-semibold flex items-center gap-1.5"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span className="tabular-nums">
                          {t.common.call} {fac.phone}
                        </span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
