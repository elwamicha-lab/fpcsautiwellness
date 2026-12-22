import React, { useState } from 'react';
import {
  AlertTriangle,
  Ban,
  Eye,
  EyeOff,
  Flag,
  Heart,
  Lock,
  MessageCircle,
  Send,
  Shield,
  VolumeX,
} from 'lucide-react';
import { CircleId, CirclePeerDM, CirclePost, Language } from '../types/app';
import { CIRCLES_DATA } from '../data/circles';
import { LOSS_MOOD_PALETTE } from '../config/theme';
import { BotanicalAccent, CalmEmptyIllustration, CurvedDivider } from '../components/Illustrations';

interface CirclesScreenProps {
  language: Language;
  displayName: string;
  joinedCircles: CircleId[];
  posts: CirclePost[];
  dms: CirclePeerDM[];
  mutedAuthors: string[];
  blockedAuthors: string[];
  hiddenTopicsByCircle: Record<string, string[]>;
  onAcceptGuidelinesAndJoin: (circleId: CircleId) => void;
  onCreatePost: (circleId: CircleId, text: string, hasWarning: boolean) => void;
  onReportPost: (post: CirclePost, reason: string) => void;
  onMuteAuthor: (author: string) => void;
  onBlockAuthor: (author: string) => void;
  onToggleHideTopic: (circleId: CircleId, topicId: string) => void;
  onToggleDmOptIn: (dmId: string) => void;
  onSendDm: (dmId: string, text: string) => void;
}

export const CirclesScreen: React.FC<CirclesScreenProps> = ({
  language,
  displayName,
  joinedCircles,
  posts,
  dms,
  mutedAuthors,
  blockedAuthors,
  hiddenTopicsByCircle,
  onAcceptGuidelinesAndJoin,
  onCreatePost,
  onReportPost,
  onMuteAuthor,
  onBlockAuthor,
  onToggleHideTopic,
  onToggleDmOptIn,
  onSendDm,
}) => {
  const [selectedCircleId, setSelectedCircleId] = useState<CircleId>('loss');
  const [revealedWarnings, setRevealedWarnings] = useState<string[]>([]);
  const [newPostText, setNewPostText] = useState('');
  const [addWarning, setAddWarning] = useState(false);
  const [guidelinesChecked, setGuidelinesChecked] = useState(false);
  const [feedbackBanner, setFeedbackBanner] = useState<string | null>(null);
  const [dmInputs, setDmInputs] = useState<Record<string, string>>({});

  const isSw = language === 'sw';
  const circle = CIRCLES_DATA.find((c) => c.id === selectedCircleId) ?? CIRCLES_DATA[0];
  const isJoined = joinedCircles.includes(circle.id);
  const hiddenTopics = hiddenTopicsByCircle[circle.id] ?? [];
  const isLossCircle = circle.id === 'loss';

  // Use muted lavender-grey/sage mood tokens in the loss support circle
  const surfaceBg = isLossCircle ? LOSS_MOOD_PALETTE.surface : 'var(--theme-surface)';
  const elevatedBg = isLossCircle ? '#F5F2F8' : 'var(--theme-surface-elevated)';
  const borderColor = isLossCircle ? LOSS_MOOD_PALETTE.border : 'var(--theme-border)';
  const primaryColor = isLossCircle ? LOSS_MOOD_PALETTE.primary : 'var(--theme-primary)';

  const visiblePosts = posts.filter((p) => {
    if (p.circleId !== circle.id) return false;
    if (blockedAuthors.includes(p.authorAlias) || mutedAuthors.includes(p.authorAlias)) return false;
    if (hiddenTopics.includes(p.topicTag)) return false;
    return true;
  });

  const circleDms = dms.filter((d) => d.circleId === circle.id);

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostText.trim()) return;
    onCreatePost(circle.id, newPostText.trim(), addWarning);
    setNewPostText('');
    setAddWarning(false);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-semibold" style={{ color: primaryColor }}>
          {isSw ? 'Miduara ya msaada wa rika' : 'Peer support circles'}
        </h1>
        <p className="text-base text-[#5C4752] leading-relaxed">
          {isSw
            ? 'Vikundi vinavyosimamiwa na wawezeshaji. Hakuna kusambaza au kutoa machapisho nje.'
            : 'Facilitator-led communities. Forwarding and exporting posts are disabled for everyone’s safety.'}
        </p>
      </div>

      {/* Circle Selector Tabs */}
      <div className="flex flex-wrap gap-2.5">
        {CIRCLES_DATA.map((c) => {
          const active = c.id === selectedCircleId;
          const activeBtnColor =
            c.id === 'loss' ? LOSS_MOOD_PALETTE.primary : 'var(--theme-primary)';
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setSelectedCircleId(c.id);
                setGuidelinesChecked(false);
                setFeedbackBanner(null);
              }}
              className="min-h-[44px] px-5 py-2 rounded-full text-sm font-semibold border"
              style={{
                backgroundColor: active ? activeBtnColor : 'var(--theme-surface-elevated)',
                borderColor: active ? activeBtnColor : 'var(--theme-border)',
                color: active ? '#FBF6F1' : '#3A2A33',
              }}
            >
              {isSw ? c.nameSw : c.nameEn}
            </button>
          );
        })}
      </div>

      {/* Circle Header & Special Rules */}
      <section
        className="rounded-3xl border p-6 sm:p-7 space-y-4"
        style={{
          backgroundColor: surfaceBg,
          borderColor,
          boxShadow: 'var(--theme-shadow)',
        }}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-sm font-semibold" style={{ color: primaryColor }}>
              {circle.facilitatorName} · {isSw ? circle.facilitatorRoleSw : circle.facilitatorRoleEn}
            </p>
            <h2 className="text-xl sm:text-2xl font-semibold text-[#3A2A33]">
              {isSw ? circle.nameSw : circle.nameEn}
            </h2>
            <p className="text-base text-[#5C4752] leading-relaxed">
              {isSw ? circle.descriptionSw : circle.descriptionEn}
            </p>
          </div>
          <BotanicalAccent className="w-12 h-12 shrink-0 hidden sm:block" muted={isLossCircle} />
        </div>

        {circle.specialRuleEn && (
          <div
            className="p-4 rounded-2xl border text-base text-[#3A2A33] flex items-start gap-2.5 leading-relaxed"
            style={{
              backgroundColor: isLossCircle ? LOSS_MOOD_PALETTE.sageTint : '#FBF6F1',
              borderColor: isLossCircle ? LOSS_MOOD_PALETTE.sage : borderColor,
            }}
          >
            <Shield className="w-5 h-5 shrink-0 mt-0.5" style={{ color: primaryColor }} />
            <span>{isSw ? circle.specialRuleSw : circle.specialRuleEn}</span>
          </div>
        )}

        <div className="flex items-center gap-2 text-sm text-[#5C4752]">
          <Lock className="w-4 h-4 shrink-0" />
          <span>
            {isSw
              ? 'Usambazaji na upakuaji umezimwa katika mduara huu.'
              : 'Forwarding and export disabled — posts stay inside this circle.'}
          </span>
        </div>
      </section>

      <CurvedDivider muted={isLossCircle} />

      {!isJoined ? (
        /* Mandatory Guidelines Acceptance Gate */
        <section
          className="rounded-3xl border p-6 sm:p-7 space-y-5"
          style={{
            backgroundColor: elevatedBg,
            borderColor,
            boxShadow: 'var(--theme-shadow)',
          }}
        >
          <h3 className="text-lg font-semibold text-[#3A2A33]">
            {isSw
              ? 'Kubali mwongozo wa mduara kabla ya kujiunga'
              : 'Accept circle guidelines before joining'}
          </h3>
          <ul className="space-y-2.5 text-base text-[#5C4752] leading-relaxed">
            {(isSw ? circle.guidelinesSw : circle.guidelinesEn).map((g, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="font-semibold" style={{ color: primaryColor }}>
                  ·
                </span>
                <span>{g}</span>
              </li>
            ))}
          </ul>

          <label
            className="flex items-start gap-3 p-4 rounded-2xl border bg-[#FBF6F1] cursor-pointer min-h-[52px]"
            style={{ borderColor }}
          >
            <input
              type="checkbox"
              checked={guidelinesChecked}
              onChange={(e) => setGuidelinesChecked(e.target.checked)}
              className="mt-1 w-5 h-5 accent-[#6B2D5C] shrink-0"
            />
            <span className="text-base font-semibold text-[#3A2A33]">
              {isSw
                ? 'Nimesoma na nitafuata mwongozo huu wa heshima na usiri.'
                : 'I have read and agree to follow these safety and privacy guidelines.'}
            </span>
          </label>

          <button
            type="button"
            disabled={!guidelinesChecked}
            onClick={() => onAcceptGuidelinesAndJoin(circle.id)}
            className="min-h-[48px] px-7 py-3 rounded-full disabled:opacity-45 text-[#FBF6F1] text-base font-semibold"
            style={{ backgroundColor: primaryColor }}
          >
            {isSw ? 'Jiunge na mduara' : 'Join circle'}
          </button>
        </section>
      ) : (
        <div className="space-y-6">
          {/* Hideable Topics */}
          {circle.hideableTopics.length > 0 && (
            <section
              className="rounded-3xl border p-5 space-y-3"
              style={{ backgroundColor: elevatedBg, borderColor }}
            >
              <p className="text-sm font-semibold text-[#5C4752]">
                {isSw ? 'Chagua mada za kuficha:' : 'Topics you can choose to hide:'}
              </p>
              <div className="flex flex-wrap gap-2.5">
                {circle.hideableTopics.map((tp) => {
                  const isHidden = hiddenTopics.includes(tp.id);
                  return (
                    <button
                      key={tp.id}
                      type="button"
                      onClick={() => onToggleHideTopic(circle.id, tp.id)}
                      className="min-h-[42px] px-4 py-1.5 rounded-full border text-sm font-semibold flex items-center gap-2"
                      style={{
                        backgroundColor: isHidden ? primaryColor : '#FBF6F1',
                        borderColor: isHidden ? primaryColor : borderColor,
                        color: isHidden ? '#FBF6F1' : '#3A2A33',
                      }}
                    >
                      {isHidden ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      <span>
                        {isHidden ? (isSw ? 'Imefichwa: ' : 'Hidden: ') : ''}
                        {isSw ? tp.labelSw : tp.labelEn}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {feedbackBanner && (
            <div
              className="p-4 rounded-2xl border text-base font-semibold text-[#3A2A33]"
              style={{
                backgroundColor: isLossCircle ? LOSS_MOOD_PALETTE.sageTint : 'var(--theme-secondary-tint)',
                borderColor: isLossCircle ? LOSS_MOOD_PALETTE.sage : 'var(--theme-secondary)',
              }}
            >
              {feedbackBanner}
            </div>
          )}

          {/* Write a post */}
          <form
            onSubmit={handlePostSubmit}
            className="rounded-3xl border p-5 space-y-3"
            style={{ backgroundColor: surfaceBg, borderColor }}
          >
            <textarea
              rows={2}
              value={newPostText}
              onChange={(e) => setNewPostText(e.target.value)}
              placeholder={
                isSw
                  ? `Shiriki kwa jina la ${displayName}...`
                  : `Share gently as ${displayName}...`
              }
              className="w-full p-4 rounded-2xl border bg-[#FBF6F1] text-base text-[#3A2A33]"
              style={{ borderColor }}
            />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="flex items-center gap-2.5 text-sm text-[#3A2A33] cursor-pointer min-h-[44px]">
                <input
                  type="checkbox"
                  checked={addWarning}
                  onChange={(e) => setAddWarning(e.target.checked)}
                  className="w-4 h-4 accent-[#6B2D5C]"
                />
                <span>{isSw ? 'Ongeza onyo la maudhui' : 'Add content warning'}</span>
              </label>
              <button
                type="submit"
                disabled={!newPostText.trim()}
                className="min-h-[44px] px-6 py-2 rounded-full disabled:opacity-45 text-[#FBF6F1] text-base font-semibold flex items-center gap-2"
                style={{ backgroundColor: primaryColor }}
              >
                <Send className="w-4 h-4" />
                <span>{isSw ? 'Chapisha' : 'Post'}</span>
              </button>
            </div>
          </form>

          {/* Posts */}
          {visiblePosts.length === 0 ? (
            <div
              className="rounded-3xl border p-8 text-center space-y-3"
              style={{ backgroundColor: elevatedBg, borderColor }}
            >
              <CalmEmptyIllustration muted={isLossCircle} />
              <p className="text-base text-[#5C4752]">
                {isSw
                  ? 'Hakuna machapisho yanayoonyeshwa kwa sasa.'
                  : 'No posts are currently shown with your selected topic filters.'}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {visiblePosts.map((post) => {
                const warningRevealed = revealedWarnings.includes(post.id);
                const hasWarning = Boolean(post.contentWarning);

                return (
                  <article
                    key={post.id}
                    className="rounded-3xl border p-6 space-y-3.5 select-none"
                    style={{
                      backgroundColor: surfaceBg,
                      borderColor,
                      boxShadow: 'var(--theme-shadow)',
                    }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-base font-semibold text-[#3A2A33]">
                        {post.authorAlias} ·{' '}
                        <span className="font-normal text-sm text-[#5C4752]">{post.createdAt}</span>
                      </p>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            onReportPost(post, 'Reported by member in circle');
                            setFeedbackBanner(
                              isSw
                                ? 'Chapisho limeripotiwa kwa wasimamizi.'
                                : 'Post reported to the moderation queue.'
                            );
                          }}
                          title={isSw ? 'Ripoti' : 'Report'}
                          className="min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center text-[#5C4752] hover:bg-[#FBF6F1]"
                        >
                          <Flag className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onMuteAuthor(post.authorAlias);
                            setFeedbackBanner(
                              isSw
                                ? `Umemnyamazisha ${post.authorAlias}.`
                                : `Muted ${post.authorAlias}.`
                            );
                          }}
                          title={isSw ? 'Nyamazisha' : 'Mute'}
                          className="min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center text-[#5C4752] hover:bg-[#FBF6F1]"
                        >
                          <VolumeX className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onBlockAuthor(post.authorAlias);
                            setFeedbackBanner(
                              isSw
                                ? `Umemzuia ${post.authorAlias}.`
                                : `Blocked ${post.authorAlias}.`
                            );
                          }}
                          title={isSw ? 'Zuia' : 'Block'}
                          className="min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center text-[#B3261E] hover:bg-[#FBF6F1]"
                        >
                          <Ban className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {hasWarning && !warningRevealed ? (
                      <div
                        className="p-4 rounded-2xl border bg-[#FBF6F1] space-y-3"
                        style={{ borderColor }}
                      >
                        <p className="text-base font-semibold flex items-center gap-2" style={{ color: primaryColor }}>
                          <AlertTriangle className="w-4 h-4 shrink-0" />
                          <span>
                            {isSw ? 'Onyo la maudhui: ' : 'Content warning: '}
                            {isSw ? post.contentWarning!.sw : post.contentWarning!.en}
                          </span>
                        </p>
                        <button
                          type="button"
                          onClick={() => setRevealedWarnings((prev) => [...prev, post.id])}
                          className="min-h-[44px] px-5 py-2 rounded-full border text-sm font-semibold"
                          style={{ borderColor: primaryColor, color: primaryColor }}
                        >
                          {isSw ? 'Onyesha hata hivyo' : 'Show anyway'}
                        </button>
                      </div>
                    ) : (
                      <p className="text-base text-[#3A2A33] leading-relaxed">
                        {isSw ? post.contentSw : post.contentEn}
                      </p>
                    )}

                    {post.replies.length > 0 && (
                      <div
                        className="pl-4 border-t pt-3 space-y-2"
                        style={{ borderColor }}
                      >
                        {post.replies.map((rep) => (
                          <div key={rep.id} className="text-sm text-[#5C4752] leading-relaxed">
                            <span className="font-semibold text-[#3A2A33]">{rep.authorAlias}:</span>{' '}
                            {isSw ? rep.textSw : rep.textEn}
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-1 text-sm text-[#5C4752]">
                      <span className="inline-flex items-center gap-1.5 tabular-nums">
                        <Heart className="w-4 h-4" style={{ color: primaryColor }} />
                        {post.supportCount} {isSw ? 'wanakupa moyo' : 'sending support'}
                      </span>
                      <span>{isSw ? 'Hakuna kusambaza' : 'No forwarding'}</span>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Direct Messages — mutual opt-in only */}
          {circleDms.length > 0 && (
            <section
              className="rounded-3xl border p-6 space-y-4"
              style={{
                backgroundColor: elevatedBg,
                borderColor,
                boxShadow: 'var(--theme-shadow)',
              }}
            >
              <div>
                <h3 className="text-lg font-semibold text-[#3A2A33] flex items-center gap-2">
                  <MessageCircle className="w-5 h-5" style={{ color: primaryColor }} />
                  <span>
                    {isSw ? 'Ujumbe wa ana kwa ana (kwa idhini ya wote)' : 'Direct messages (both must opt in)'}
                  </span>
                </h3>
                <p className="text-base text-[#5C4752] mt-1 leading-relaxed">
                  {isSw
                    ? 'Mazungumzo ya faragha hufunguka tu pale ambapo nyote wawili mmechagua kukubali.'
                    : 'Private one-to-one messages only open when both members have explicitly opted in.'}
                </p>
              </div>

              {circleDms.map((dm) => {
                const mutual = dm.peerOptedIn && dm.userOptedIn;
                return (
                  <div
                    key={dm.id}
                    className="p-4 rounded-2xl border bg-[#FBF6F1] space-y-3"
                    style={{ borderColor }}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-base font-semibold text-[#3A2A33]">{dm.peerAlias}</p>
                        <p className="text-sm text-[#5C4752]">
                          {dm.peerOptedIn
                            ? isSw
                              ? 'Amekubali kupokea ujumbe'
                              : 'Peer has opted in to DMs'
                            : isSw
                            ? 'Hajakubali ujumbe wa ana kwa ana'
                            : 'Peer has DMs turned off'}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleDmOptIn(dm.id)}
                        className="min-h-[44px] px-4 py-2 rounded-full text-sm font-semibold border"
                        style={{
                          backgroundColor: dm.userOptedIn ? primaryColor : 'transparent',
                          borderColor: dm.userOptedIn ? primaryColor : borderColor,
                          color: dm.userOptedIn ? '#FBF6F1' : '#3A2A33',
                        }}
                      >
                        {dm.userOptedIn
                          ? isSw
                            ? 'Umewasha DM'
                            : 'Opted in'
                          : isSw
                          ? 'Kubali DM'
                          : 'Opt in to DM'}
                      </button>
                    </div>

                    {mutual ? (
                      <div className="space-y-3 pt-3 border-t" style={{ borderColor }}>
                        {dm.messages.map((m) => (
                          <div
                            key={m.id}
                            className={`text-base p-3 rounded-2xl max-w-[85%] leading-relaxed ${
                              m.sender === 'me' ? 'ml-auto' : 'border'
                            }`}
                            style={{
                              backgroundColor: m.sender === 'me' ? primaryColor : surfaceBg,
                              color: m.sender === 'me' ? '#FBF6F1' : '#3A2A33',
                              borderColor,
                            }}
                          >
                            {m.text}
                          </div>
                        ))}
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={dmInputs[dm.id] ?? ''}
                            onChange={(e) =>
                              setDmInputs((prev) => ({ ...prev, [dm.id]: e.target.value }))
                            }
                            placeholder={isSw ? 'Andika ujumbe...' : 'Write a private message...'}
                            className="flex-1 min-h-[44px] px-4 py-2 rounded-full border bg-[#FBF6F1] text-base text-[#3A2A33]"
                            style={{ borderColor }}
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const txt = (dmInputs[dm.id] ?? '').trim();
                              if (!txt) return;
                              onSendDm(dm.id, txt);
                              setDmInputs((prev) => ({ ...prev, [dm.id]: '' }));
                            }}
                            className="min-h-[44px] px-5 py-2 rounded-full text-[#FBF6F1] text-sm font-semibold"
                            style={{ backgroundColor: primaryColor }}
                          >
                            {isSw ? 'Tuma' : 'Send'}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-sm text-[#5C4752]">
                        {!dm.peerOptedIn
                          ? isSw
                            ? 'Huwezi kutuma ujumbe hadi mwanachama huyu awashe idhini yake pia.'
                            : 'Messaging stays locked unless this member also opts in.'
                          : isSw
                          ? 'Bonyeza "Kubali DM" kufungua mazungumzo.'
                          : 'Tap "Opt in to DM" above to open this conversation.'}
                      </p>
                    )}
                  </div>
                );
              })}
            </section>
          )}
        </div>
      )}
    </div>
  );
};
