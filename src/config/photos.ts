import thinkingPhoto from '../assets/images/thinking_1798403977120.jpg';
import healingPhoto from '../assets/images/healing_1798403977553.jpg';
import journalingPhoto from '../assets/images/journaling_1798403978409.jpg';
import carePhoto from '../assets/images/care_1798403978491.jpg';
import clinicianPhoto from '../assets/images/clinician_1798403978425.jpg';
import friendsPhoto from '../assets/images/friends_1798403979036.jpg';

/**
 * Client-only registry of editorial photography for FPCSAutiWellness.
 * Each photo is used in one slot only. Slots without an image file resolve to
 * null so <SafePhoto /> renders a soft Rose clay (#F1DFD5) panel of the same
 * dimensions instead of a broken image.
 */
export const SAUTILUME_PHOTOS = {
  thinking: thinkingPhoto,
  healing: healingPhoto,
  journaling: journalingPhoto,
  care: carePhoto,
  clinician: clinicianPhoto,
  friends: friendsPhoto,
  nature: null as string | null,
  phone: null as string | null,
  relax: null as string | null,
  reading: null as string | null,
  hero: null as string | null,
  note: null as string | null,
} as const;

export type SautiLumePhotoSlot = keyof typeof SAUTILUME_PHOTOS;
