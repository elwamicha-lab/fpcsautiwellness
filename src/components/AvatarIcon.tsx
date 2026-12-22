import React from 'react';
import { AvatarId } from '../types/app';

export const AVATAR_OPTIONS: {
  id: AvatarId;
  labelEn: string;
  labelSw: string;
  bg: string;
  fg: string;
  ring: string;
}[] = [
  { id: 'acacia', labelEn: 'Acacia', labelSw: 'Mgunga', bg: '#E9F0EB', fg: '#3A2A33', ring: '#8FA89A' },
  { id: 'sunbird', labelEn: 'Sunbird', labelSw: 'Ndege', bg: '#F6E3DE', fg: '#6B2D5C', ring: '#D9B6AE' },
  { id: 'lotus', labelEn: 'Lotus', labelSw: 'Ua', bg: '#F6E3DE', fg: '#A4513F', ring: '#D9B6AE' },
  { id: 'river', labelEn: 'River', labelSw: 'Mto', bg: '#E9F0EB', fg: '#3A2A33', ring: '#8FA89A' },
  { id: 'hills', labelEn: 'Hills', labelSw: 'Milima', bg: '#ECE8F1', fg: '#534766', ring: '#B8AFC4' },
  { id: 'moon', labelEn: 'Moon', labelSw: 'Mwezi', bg: '#EFEBE7', fg: '#3A2A33', ring: '#C9BFC4' },
];

export const AvatarIcon: React.FC<{
  avatarId: AvatarId;
  size?: 'sm' | 'md' | 'lg';
}> = ({ avatarId, size = 'md' }) => {
  const meta = AVATAR_OPTIONS.find((a) => a.id === avatarId) ?? AVATAR_OPTIONS[0];
  const dims =
    size === 'sm' ? 'w-9 h-9' : size === 'lg' ? 'w-14 h-14' : 'w-11 h-11';

  return (
    <span
      className={`${dims} rounded-full inline-flex items-center justify-center shrink-0 border-2`}
      style={{ backgroundColor: meta.bg, color: meta.fg, borderColor: meta.ring }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 32 32"
        className="w-6 h-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {avatarId === 'acacia' && (
          <>
            <path d="M16 25V13" />
            <path d="M7 13c2.5-4 15.5-4 18 0H7z" />
            <path d="M10 17l6-3 6 3" />
          </>
        )}
        {avatarId === 'sunbird' && (
          <>
            <path d="M8 20c4-8 11-9 16-4-3 5-8 8-16 4z" />
            <path d="M22 14l4-1" />
            <circle cx="19" cy="14" r="1" fill="currentColor" />
          </>
        )}
        {avatarId === 'lotus' && (
          <>
            <path d="M16 7c3 4 3 10 0 15-3-5-3-11 0-15z" />
            <path d="M9 12c4 1 7 5 7 10-4-1-7-5-7-10z" />
            <path d="M23 12c-4 1-7 5-7 10 4-1 7-5 7-10z" />
          </>
        )}
        {avatarId === 'river' && (
          <>
            <path d="M5 13c3-2 5-2 8 0s5 2 8 0 4-2 6 0" />
            <path d="M5 19c3-2 5-2 8 0s5 2 8 0 4-2 6 0" />
          </>
        )}
        {avatarId === 'hills' && (
          <>
            <path d="M4 22l7-9 5 6 4-4 8 7H4z" />
            <circle cx="22" cy="9" r="2.2" />
          </>
        )}
        {avatarId === 'moon' && (
          <>
            <path d="M20 8a8 8 0 1 0 4 14 7 7 0 0 1-4-14z" />
            <path d="M23 9v3M21.5 10.5h3" />
          </>
        )}
      </svg>
    </span>
  );
};
