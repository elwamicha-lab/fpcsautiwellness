import React from 'react';
import { ArrowLeft, Headphones, ShieldAlert, ShieldCheck } from 'lucide-react';
import { CallbackRequest, FlaggedPostItem, Language, ScreenId } from '../types/app';
import { HOTLINE_CONFIG } from '../data/hotline';
import { RED_FLAG_METADATA, RED_FLAG_RULES } from '../config/redFlags';
import { URGENT_PALETTE } from '../config/theme';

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
          <p className="text-sm font-semibold" style={{ color: 'var(--theme-accent)' }}>
            {isSw ? 'Hali ya Majaribio ya Wafanyakazi' : 'Demo Only — Staff and Clinical Operations View'}
          </p>
          <h1
            className="text-2xl sm:text-3xl font-semibold mt-0.5"
            style={{ color: 'var(--theme-primary)' }}
          >
            {isSw ? 'Mwonekano wa wafanyakazi' : 'Staff operations view'}
          </h1>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('privacy')}
          className="min-h-[44px] px-5 py-2 rounded-full border text-sm font-semibold text-[#3A2A33] flex items-center gap-2"
          style={{
            backgroundColor: 'var(--theme-surface-elevated)',
            borderColor: 'var(--theme-border)',
          }}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{isSw ? 'Rudi kwenye Faragha' : 'Exit staff view'}</span>
        </button>
      </div>

      {/* Moderation Queue */}
      <section
        className="rounded-3xl border p-6 space-y-4"
        style={{
          backgroundColor: 'var(--theme-surface)',
          borderColor: 'var(--theme-border)',
          boxShadow: 'var(--theme-shadow)',
        }}
      >
        <h2 className="text-lg font-semibold text-[#3A2A33] flex items-center gap-2">
          <ShieldAlert className="w-5 h-5" style={{ color: 'var(--theme-primary)' }} />
          <span>{isSw ? 'Foleni ya usimamizi wa miduara' : 'Community moderation queue'}</span>
        </h2>

        <div className="space-y-3">
          {flaggedPosts.map((item) => (
            <div
              key={item.id}
              className="p-4 sm:p-5 rounded-2xl border bg-[#FBF6F1] space-y-3"
              style={{ borderColor: 'var(--theme-border)' }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-[#5C4752]">
                <span className="font-semibold text-[#3A2A33]">
                  Circle: {item.circleId} · {item.reason}
                </span>
                <span className="tabular-nums">
                  {item.reportedAt} · Status: <strong>{item.status}</strong>
                </span>
              </div>
              <p className="text-base text-[#3A2A33] leading-relaxed">“{item.excerpt}”</p>
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => onModeratePost(item.id, 'approved')}
                  className="min-h-[44px] px-5 py-2 rounded-full text-[#FBF6F1] text-sm font-semibold"
                  style={{ backgroundColor: 'var(--theme-primary)' }}
                >
                  {isSw ? 'Idhinisha' : 'Approve'}
                </button>
                <button
                  type="button"
                  onClick={() => onModeratePost(item.id, 'removed')}
                  className="min-h-[44px] px-5 py-2 rounded-full text-[#FBF6F1] text-sm font-semibold"
                  style={{ backgroundColor: URGENT_PALETTE.red }}
                >
                  {isSw ? 'Ondoa' : 'Remove'}
                </button>
                <button
                  type="button"
                  onClick={() => onModeratePost(item.id, 'escalated')}
                  className="min-h-[44px] px-5 py-2 rounded-full text-[#FBF6F1] text-sm font-semibold"
                  style={{ backgroundColor: 'var(--theme-accent)' }}
                >
                  {isSw ? 'Peleka juu (Escalate)' : 'Escalate to clinical lead'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Hotline Queue & Agent Statuses */}
      <section
        className="rounded-3xl border p-6 space-y-4"
        style={{
          backgroundColor: 'var(--theme-surface-elevated)',
          borderColor: 'var(--theme-border)',
          boxShadow: 'var(--theme-shadow)',
        }}
      >
        <h2 className="text-lg font-semibold text-[#3A2A33] flex items-center gap-2">
          <Headphones className="w-5 h-5" style={{ color: 'var(--theme-primary)' }} />
          <span>{isSw ? 'Dashibodi ya laini ya msaada' : 'Hotline queue and agent statuses'}</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {HOTLINE_CONFIG.agents.map((ag) => (
            <div
              key={ag.id}
              className="p-4 rounded-2xl border bg-[#FBF6F1]"
              style={{ borderColor: 'var(--theme-border)' }}
            >
              <p className="text-base font-semibold text-[#3A2A33]">{ag.name}</p>
              <p className="text-sm text-[#5C4752] mt-1">
                {ag.status === 'available' ? 'Available' : 'On call'} · {ag.languages}
              </p>
            </div>
          ))}
        </div>

        <div className="space-y-2.5 pt-2">
          <p className="text-sm font-semibold text-[#5C4752]">
            {isSw ? 'Foleni ya kupigia simu:' : 'Callback queue:'} ({callbackQueue.length})
          </p>
          {callbackQueue.map((cb) => (
            <div
              key={cb.id}
              className="p-4 rounded-2xl border bg-[#FBF6F1] text-base flex flex-wrap items-center justify-between gap-2"
              style={{ borderColor: 'var(--theme-border)' }}
            >
              <span className="text-[#3A2A33]">
                <strong>{cb.safeTime}</strong> · {cb.channel} · {cb.discreetCallerNote}
              </span>
              <span className="font-semibold tabular-nums text-sm" style={{ color: 'var(--theme-primary)' }}>
                {cb.status} · {cb.createdAt}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Read-only Red-Flag Rules with Version & Clinical Reviewer Approval Date */}
      <section
        className="rounded-3xl border p-6 space-y-4"
        style={{
          backgroundColor: 'var(--theme-surface)',
          borderColor: 'var(--theme-border)',
          boxShadow: 'var(--theme-shadow)',
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-lg font-semibold text-[#3A2A33] flex items-center gap-2">
            <ShieldCheck className="w-5 h-5" style={{ color: 'var(--theme-primary)' }} />
            <span>
              {isSw
                ? 'Orodha ya kanuni za hatari (Kusoma tu)'
                : 'Hard-coded red-flag rules (Read-only)'}
            </span>
          </h2>
          <p className="text-sm text-[#5C4752] tabular-nums">
            {RED_FLAG_METADATA.version} · Approved by clinical reviewer:{' '}
            <strong>{RED_FLAG_METADATA.approvedByClinicalReviewerDate}</strong> (
            {RED_FLAG_METADATA.clinicalReviewerName})
          </p>
        </div>

        <ol className="space-y-3 list-decimal list-inside text-base text-[#3A2A33]">
          {RED_FLAG_RULES.map((rule) => (
            <li
              key={rule.id}
              className="p-4 rounded-2xl bg-[#FBF6F1] border leading-relaxed"
              style={{ borderColor: 'var(--theme-border)' }}
            >
              <span className="font-semibold">{isSw ? rule.titleSw : rule.titleEn}</span>
              <p className="text-sm text-[#5C4752] mt-1 pl-5 leading-relaxed">
                {isSw ? rule.descriptionSw : rule.descriptionEn}
              </p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
};
