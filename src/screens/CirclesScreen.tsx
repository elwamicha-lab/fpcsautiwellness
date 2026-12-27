import React, { useState } from 'react';
import {
  AlertTriangle,
  Ban,
  Check,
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
import { SAUTILUME_PHOTOS } from '../config/photos';
import { BotanicalAccent, CalmEmptyIllustration, CurvedDivider } from '../components/Illustrations';
import { SafePhoto } from '../components/SautiLumeBrand';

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

  const primaryColor = isLossCircle ? LOSS_MOOD_PALETTE.primary : '#9A4A32';
  const borderColor = isLossCircle ? LOSS_MOOD_PALETTE.border : '#E6D8CC';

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
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_320px] gap-5 items-center">
        <div className="space-y-2">
          <h1 className="font-display text-[30px] leading-[1.15] font-normal text-[#2B211D]">
            {isSw ? (
              <>
                Miduara ya <em className="italic text-[#9A4A32]">msaada wa rika</em>
              </>
            ) : (
              <>
                Peer support <em className="italic text-[#9A4A32]">circles</em>
              </>
            )}
          </h1>
          <p className="text-[15.5px] text-[#6B5A52] leading-[1.5]">
            {isSw
              ? 'Vikundi vinavyosimamiwa na wawezeshaji. Hakuna kusambaza au kutoa machapisho nje.'
              : 'Facilitator-led communities. Forwarding and exporting posts are disabled for everyone’s safety.'}
          </p>
        </div>

        {/* Editorial photo beside header */}
        <SafePhoto
          src={SAUTILUME_PHOTOS.journaling}
          alt={
            isSw
              ? 'Mwanamke wa Kenya akiandika kwa utulivu kwenye daftari'
              : 'A Kenyan woman writing quietly in her notebook in warm light'
          }
          className="w-full max-w-[380px] md:max-w-none aspect-[4/3] mx-auto md:mx-0"
          roundedClass="rounded-[22px]"
          imgClassName="object-cover object-[50%_30%]"
        />
      </div>

      {/* Circle Selector Chips */}
      <div className="flex flex-wrap gap-2">
        {CIRCLES_DATA.map((c) => {
          const active = c.id === selectedCircleId;
          const activeBg = c.id === 'loss' ? LOSS_MOOD_PALETTE.primary : '#9A4A32';
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                setSelectedCircleId(c.id);
                setGuidelinesChecked(false);
                setFeedbackBanner(null);
              }}
              className={`min-h-[44px] px-4 py-2 rounded-full text-sm font-bold border ${
                active ? 'text-white' : 'bg-[#FFFCF8] border-[#E6D8CC] text-[#2B211D]'
              }`}
              style={active ? { backgroundColor: activeBg, borderColor: activeBg } : undefined}
            >
              {isSw ? c.nameSw : c.nameEn}
            </button>
          );
        })}
      </div>

      {/* Circle Header & Special Rules */}
      <section
        className="rounded-[22px] bg-[#FFFCF8] border p-5 sm:p-6 space-y-4"
        style={{ borderColor }}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1.5">
            <p className="text-sm font-bold" style={{ color: primaryColor }}>
              {circle.facilitatorName} · {isSw ? circle.facilitatorRoleSw : circle.facilitatorRoleEn}
            </p>
            <h2 className="font-display text-[22px] font-semibold text-[#2B211D]">
              {isSw ? circle.nameSw : circle.nameEn}
            </h2>
            <p className="text-[15.5px] text-[#6B5A52] leading-[1.5]">
              {isSw ? circle.descriptionSw : circle.descriptionEn}
            </p>
          </div>
          <BotanicalAccent className="w-12 h-12 shrink-0 hidden sm:block" muted={isLossCircle} />
        </div>

        {circle.specialRuleEn && (
          <div
            className="p-4 rounded-[18px] border text-[15px] text-[#2B211D] flex items-start gap-2.5 leading-[1.5]"
            style={{
              backgroundColor: isLossCircle ? LOSS_MOOD_PALETTE.sageTint : '#F1DFD5',
              borderColor: isLossCircle ? LOSS_MOOD_PALETTE.sage : '#E6D8CC',
            }}
          >
            <Shield className="w-5 h-5 shrink-0 mt-0.5" style={{ color: primaryColor }} />
            <span>{isSw ? circle.specialRuleSw : circle.specialRuleEn}</span>
          </div>
        )}

        <div className="flex items-center gap-2 text-sm text-[#6B5A52]">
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
        <section
          className="rounded-[22px] bg-[#FFFCF8] border p-5 sm:p-6 space-y-4"
          style={{ borderColor }}
        >
          <h3 className="font-display text-[19px] font-semibold text-[#2B211D]">
            {isSw
              ? 'Kubali mwongozo wa mduara kabla ya kujiunga'
              : 'Accept circle guidelines before joining'}
          </h3>
          <ul className="space-y-2.5 text-[15px] text-[#6B5A52] leading-[1.5]">
            {(isSw ? circle.guidelinesSw : circle.guidelinesEn).map((g, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="font-bold" style={{ color: primaryColor }}>
                  ·
                </span>
                <span>{g}</span>
              </li>
            ))}
          </ul>

          <label
            className={`flex items-start gap-3 p-4 rounded-[18px] border cursor-pointer min-h-[54px] ${
              guidelinesChecked ? 'bg-[#F1DFD5]' : 'bg-[#F7F1EA]'
            }`}
            style={{ borderColor: guidelinesChecked ? primaryColor : borderColor }}
          >
            <input
              type="checkbox"
              checked={guidelinesChecked}
              onChange={(e) => setGuidelinesChecked(e.target.checked)}
              className="sr-only"
            />
            <span
              className="mt-0.5 w-6 h-6 rounded-[7px] border flex items-center justify-center shrink-0"
              style={{
                backgroundColor: guidelinesChecked ? primaryColor : '#FFFCF8',
                borderColor: guidelinesChecked ? primaryColor : '#E6D8CC',
                color: '#FFFFFF',
              }}
            >
              {guidelinesChecked && <Check className="w-4 h-4 stroke-[2.5]" />}
            </span>
            <span className="text-[15px] font-bold text-[#2B211D]">
              {isSw
                ? 'Nimesoma na nitafuata mwongozo huu wa heshima na usiri.'
                : 'I have read and agree to follow these safety and privacy guidelines.'}
            </span>
          </label>

          <button
            type="button"
            disabled={!guidelinesChecked}
            onClick={() => onAcceptGuidelinesAndJoin(circle.id)}
            className="w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-full disabled:opacity-45 text-white text-[15.5px] font-bold"
            style={{ backgroundColor: primaryColor }}
          >
            {isSw ? 'Jiunge na mduara' : 'Join circle'}
          </button>
        </section>
      ) : (
        <div className="space-y-5">
          {/* Hideable Topics */}
          {circle.hideableTopics.length > 0 && (
            <section
              className="rounded-[22px] bg-[#FFFCF8] border p-5 space-y-3"
              style={{ borderColor }}
            >
              <p className="text-sm font-bold text-[#6B5A52]">
                {isSw ? 'Chagua mada za kuficha:' : 'Topics you can choose to hide:'}
              </p>
              <div className="flex flex-wrap gap-2">
                {circle.hideableTopics.map((tp) => {
                  const isHidden = hiddenTopics.includes(tp.id);
                  return (
                    <button
                      key={tp.id}
                      type="button"
                      onClick={() => onToggleHideTopic(circle.id, tp.id)}
                      className={`min-h-[44px] px-4 py-1.5 rounded-full border text-sm font-bold flex items-center gap-2 ${
                        isHidden ? 'text-white' : 'bg-[#F7F1EA] text-[#2B211D]'
                      }`}
                      style={{
                        backgroundColor: isHidden ? primaryColor : undefined,
                        borderColor: isHidden ? primaryColor : borderColor,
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
            <div className="p-4 rounded-[18px] border border-[#E6D8CC] bg-[#F1DFD5] text-[15px] font-bold text-[#2B211D]">
              {feedbackBanner}
            </div>
          )}

          {/* Write a post */}
          <form
            onSubmit={handlePostSubmit}
            className="rounded-[22px] bg-[#FFFCF8] border p-5 space-y-3"
            style={{ borderColor }}
          >
            <textarea
              rows={2}
              value={newPostText}
              onChange={(e) => setNewPostText(e.target.value)}
              placeholder={
                isSw
                  ? `Shiriki kwa jina la ${displayName}...`
                  : `Share as ${displayName}...`
              }
              className="w-full p-4 rounded-[14px] border border-[#E6D8CC] bg-[#F7F1EA] text-[15.5px] text-[#2B211D]"
            />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="flex items-center gap-2.5 text-sm font-semibold text-[#2B211D] cursor-pointer min-h-[44px]">
                <input
                  type="checkbox"
                  checked={addWarning}
                  onChange={(e) => setAddWarning(e.target.checked)}
                  className="sr-only"
                />
                <span
                  className="w-5 h-5 rounded-[6px] border flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: addWarning ? primaryColor : '#FFFCF8',
                    borderColor: addWarning ? primaryColor : '#E6D8CC',
                    color: '#FFFFFF',
                  }}
                >
                  {addWarning && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                </span>
                <span>{isSw ? 'Ongeza onyo la maudhui' : 'Add content warning'}</span>
              </label>
              <button
                type="submit"
                disabled={!newPostText.trim()}
                className="min-h-[44px] px-6 py-2 rounded-full disabled:opacity-45 text-white text-[15px] font-bold flex items-center gap-2"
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
              className="rounded-[22px] bg-[#FFFCF8] border p-8 text-center space-y-3"
              style={{ borderColor }}
            >
              <CalmEmptyIllustration muted={isLossCircle} />
              <p className="text-[15.5px] text-[#6B5A52]">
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
                    className="rounded-[22px] bg-[#FFFCF8] border p-5 space-y-3.5 select-none"
                    style={{ borderColor }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[15.5px] font-bold text-[#2B211D]">
                        {post.authorAlias} ·{' '}
                        <span className="font-normal text-sm text-[#6B5A52]">{post.createdAt}</span>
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
                          aria-label={isSw ? 'Ripoti' : 'Report'}
                          className="min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center text-[#6B5A52] hover:bg-[#F1DFD5]"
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
                          aria-label={isSw ? 'Nyamazisha' : 'Mute'}
                          className="min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center text-[#6B5A52] hover:bg-[#F1DFD5]"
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
                          aria-label={isSw ? 'Zuia' : 'Block'}
                          className="min-w-[44px] min-h-[44px] rounded-full flex items-center justify-center text-[#2B211D] hover:bg-[#F1DFD5]"
                        >
                          <Ban className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {hasWarning && !warningRevealed ? (
                      <div className="p-4 rounded-[18px] border border-[#E6D8CC] bg-[#F1DFD5] space-y-3">
                        <p className="text-[15px] font-bold flex items-center gap-2 text-[#2B211D]">
                          <AlertTriangle className="w-4 h-4 shrink-0" style={{ color: primaryColor }} />
                          <span>
                            {isSw ? 'Onyo la maudhui: ' : 'Content warning: '}
                            {isSw ? post.contentWarning!.sw : post.contentWarning!.en}
                          </span>
                        </p>
                        <button
                          type="button"
                          onClick={() => setRevealedWarnings((prev) => [...prev, post.id])}
                          className="min-h-[44px] px-5 py-2 rounded-full border-[1.5px] bg-[#FFFCF8] text-sm font-bold"
                          style={{ borderColor: primaryColor, color: primaryColor }}
                        >
                          {isSw ? 'Onyesha hata hivyo' : 'Show anyway'}
                        </button>
                      </div>
                    ) : (
                      <p className="text-[15.5px] text-[#2B211D] leading-[1.5]">
                        {isSw ? post.contentSw : post.contentEn}
                      </p>
                    )}

                    {post.replies.length > 0 && (
                      <div
                        className="pl-4 border-t pt-3 space-y-2"
                        style={{ borderColor }}
                      >
                        {post.replies.map((rep) => (
                          <div key={rep.id} className="text-sm text-[#6B5A52] leading-[1.5]">
                            <span className="font-bold text-[#2B211D]">{rep.authorAlias}:</span>{' '}
                            {isSw ? rep.textSw : rep.textEn}
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-1 text-sm text-[#6B5A52]">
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
              className="rounded-[22px] bg-[#FFFCF8] border p-5 space-y-4"
              style={{ borderColor }}
            >
              <div>
                <h3 className="font-display text-[19px] font-semibold text-[#2B211D] flex items-center gap-2">
                  <MessageCircle className="w-5 h-5" style={{ color: primaryColor }} />
                  <span>
                    {isSw ? 'Ujumbe wa ana kwa ana (kwa idhini ya wote)' : 'Direct messages (both must opt in)'}
                  </span>
                </h3>
                <p className="text-[15px] text-[#6B5A52] mt-1 leading-[1.5]">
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
                    className="p-4 rounded-[18px] border border-[#E6D8CC] bg-[#F7F1EA] space-y-3"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-[15.5px] font-bold text-[#2B211D]">{dm.peerAlias}</p>
                        <p className="text-sm text-[#6B5A52]">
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
                        className={`min-h-[44px] px-4 py-2 rounded-full text-sm font-bold border ${
                          dm.userOptedIn ? 'text-white' : 'bg-[#FFFCF8] text-[#2B211D]'
                        }`}
                        style={{
                          backgroundColor: dm.userOptedIn ? primaryColor : undefined,
                          borderColor: dm.userOptedIn ? primaryColor : borderColor,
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
                      <div className="space-y-3 pt-3 border-t border-[#E6D8CC]">
                        {dm.messages.map((m) => (
                          <div
                            key={m.id}
                            className={`text-[15px] p-3 rounded-[18px] max-w-[85%] leading-[1.5] ${
                              m.sender === 'me'
                                ? 'ml-auto rounded-br-[6px] text-white'
                                : 'border border-[#E6D8CC] bg-[#FFFCF8] text-[#2B211D] rounded-bl-[6px]'
                            }`}
                            style={m.sender === 'me' ? { backgroundColor: primaryColor } : undefined}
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
                            className="flex-1 min-h-[46px] px-4 py-2 rounded-full border border-[#E6D8CC] bg-[#FFFCF8] text-[15px] text-[#2B211D]"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const txt = (dmInputs[dm.id] ?? '').trim();
                              if (!txt) return;
                              onSendDm(dm.id, txt);
                              setDmInputs((prev) => ({ ...prev, [dm.id]: '' }));
                            }}
                            className="min-h-[46px] px-5 py-2 rounded-full text-white text-sm font-bold"
                            style={{ backgroundColor: primaryColor }}
                          >
                            {isSw ? 'Tuma' : 'Send'}
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-sm text-[#6B5A52]">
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
