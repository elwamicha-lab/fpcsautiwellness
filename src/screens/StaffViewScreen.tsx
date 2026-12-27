import React from 'react';
import { ArrowLeft, Headphones, ShieldAlert, ShieldCheck } from 'lucide-react';
import { CallbackRequest, FlaggedPostItem, Language, ScreenId } from '../types/app';
import { HOTLINE_CONFIG } from '../data/hotline';
import { RED_FLAG_METADATA, RED_FLAG_RULES } from '../config/redFlags';

interface StaffViewScreenProps {
  language: Language;
  flaggedPosts: FlaggedPostItem[];
  callbackQueue: CallbackRequest[];
  onModeratePost: (id: string, decision: FlaggedPostItem['status']) => void;
  onNavigate: (screen: ScreenId) => void;
}

export const StaffViewScreen: React.FC<StaffViewScreenProps> = ({
  language,
  flaggedPosts,
  callbackQueue,
  onModeratePost,
  onNavigate,
}) => {
  const isSw = language === 'sw';

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[14px] font-bold text-[#9A4A32]">
            {isSw ? 'Hali ya Majaribio ya Wafanyakazi' : 'Demo Only — Staff and Clinical Operations View'}
          </p>
          <h1 className="text-[30px] leading-[1.15] font-semibold mt-1 text-[#2B211D] font-display">
            {isSw ? 'Mwonekano wa wafanyakazi' : 'Staff operations view'}
          </h1>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('privacy')}
          className="min-h-[44px] px-5 py-2 rounded-full border-[1.5px] border-[#9A4A32] bg-transparent hover:bg-[#F1DFD5] text-[14px] font-bold text-[#7A3824] flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{isSw ? 'Rudi kwenye Faragha' : 'Exit staff view'}</span>
        </button>
      </div>

      {/* Moderation Queue */}
      <section className="rounded-[22px] border border-[#E6D8CC] bg-[#FFFCF8] p-6 space-y-4">
        <h2 className="text-[19px] font-semibold text-[#2B211D] font-display flex items-center gap-2.5">
          <span className="w-10 h-10 rounded-[12px] bg-[#F1DFD5] flex items-center justify-center shrink-0">
            <ShieldAlert className="w-5 h-5 text-[#9A4A32]" />
          </span>
          <span>{isSw ? 'Foleni ya usimamizi wa miduara' : 'Community moderation queue'}</span>
        </h2>

        <div className="space-y-3">
          {flaggedPosts.map((item) => (
            <div
              key={item.id}
              className="p-4 sm:p-5 rounded-[18px] border border-[#E6D8CC] bg-[#F7F1EA] space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-[14px] text-[#6B5A52]">
                <span className="font-bold text-[#2B211D]">
                  Circle: {item.circleId} · {item.reason}
                </span>
                <span className="tabular-nums">
                  {item.reportedAt} · Status: <strong>{item.status}</strong>
                </span>
              </div>
              <p className="text-[15.5px] text-[#2B211D] leading-[1.5]">“{item.excerpt}”</p>
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => onModeratePost(item.id, 'approved')}
                  className="min-h-[44px] px-5 py-2 rounded-full bg-[#9A4A32] hover:bg-[#7A3824] text-white text-[14px] font-bold"
                >
                  {isSw ? 'Idhinisha' : 'Approve'}
                </button>
                <button
                  type="button"
                  onClick={() => onModeratePost(item.id, 'removed')}
                  className="min-h-[44px] px-5 py-2 rounded-full bg-[#2B211D] hover:bg-[#1A1310] text-white text-[14px] font-bold"
                >
                  {isSw ? 'Ondoa' : 'Remove'}
                </button>
                <button
                  type="button"
                  onClick={() => onModeratePost(item.id, 'escalated')}
                  className="min-h-[44px] px-5 py-2 rounded-full bg-[#7A3824] hover:bg-[#5E2A1A] text-white text-[14px] font-bold"
                >
                  {isSw ? 'Peleka juu (Escalate)' : 'Escalate to clinical lead'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Hotline Queue & Agent Statuses */}
      <section className="rounded-[22px] border border-[#E6D8CC] bg-[#FFFCF8] p-6 space-y-4">
        <h2 className="text-[19px] font-semibold text-[#2B211D] font-display flex items-center gap-2.5">
          <span className="w-10 h-10 rounded-[12px] bg-[#F1DFD5] flex items-center justify-center shrink-0">
            <Headphones className="w-5 h-5 text-[#9A4A32]" />
          </span>
          <span>{isSw ? 'Dashibodi ya laini ya msaada' : 'Hotline queue and agent statuses'}</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {HOTLINE_CONFIG.agents.map((ag) => (
            <div
              key={ag.id}
              className="p-4 rounded-[18px] border border-[#E6D8CC] bg-[#F7F1EA]"
            >
              <p className="text-[15.5px] font-bold text-[#2B211D]">{ag.name}</p>
              <p className="text-[14px] text-[#6B5A52] mt-1">
                {ag.status === 'available' ? 'Available' : 'On call'} · {ag.languages}
              </p>
            </div>
          ))}
        </div>

        <div className="space-y-2.5 pt-2">
          <p className="text-[14px] font-bold text-[#6B5A52]">
            {isSw ? 'Foleni ya kupigia simu:' : 'Callback queue:'} ({callbackQueue.length})
          </p>
          {callbackQueue.map((cb) => (
            <div
              key={cb.id}
              className="p-4 rounded-[18px] border border-[#E6D8CC] bg-[#F7F1EA] text-[15px] flex flex-wrap items-center justify-between gap-2"
            >
              <span className="text-[#2B211D]">
                <strong>{cb.safeTime}</strong> · {cb.channel} · {cb.discreetCallerNote}
              </span>
              <span className="font-bold tabular-nums text-[14px] text-[#9A4A32]">
                {cb.status} · {cb.createdAt}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Read-only Red-Flag Rules with Version & Clinical Reviewer Approval Date */}
      <section className="rounded-[22px] border border-[#E6D8CC] bg-[#FFFCF8] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-[19px] font-semibold text-[#2B211D] font-display flex items-center gap-2.5">
            <span className="w-10 h-10 rounded-[12px] bg-[#F1DFD5] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#9A4A32]" />
            </span>
            <span>
              {isSw
                ? 'Orodha ya kanuni za hatari (Kusoma tu)'
                : 'Hard-coded red-flag rules (Read-only)'}
            </span>
          </h2>
          <p className="text-[13.5px] text-[#6B5A52] tabular-nums">
            {RED_FLAG_METADATA.version} · Approved by clinical reviewer:{' '}
            <strong>{RED_FLAG_METADATA.approvedByClinicalReviewerDate}</strong> (
            {RED_FLAG_METADATA.clinicalReviewerName})
          </p>
        </div>

        <ol className="space-y-3 list-decimal list-inside text-[15.5px] text-[#2B211D]">
          {RED_FLAG_RULES.map((rule) => (
            <li
              key={rule.id}
              className="p-4 rounded-[18px] bg-[#F7F1EA] border border-[#E6D8CC] leading-[1.5]"
            >
              <span className="font-bold">{isSw ? rule.titleSw : rule.titleEn}</span>
              <p className="text-[14px] text-[#6B5A52] mt-1 pl-5 leading-[1.5]">
                {isSw ? rule.descriptionSw : rule.descriptionEn}
              </p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
};
