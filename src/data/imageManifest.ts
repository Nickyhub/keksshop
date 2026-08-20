import board1 from '../assets/boards/Board.webp'
import board2 from '../assets/boards/Board2.webp'
import board3 from '../assets/boards/Board3.webp'
import board4 from '../assets/boards/Board4.webp'

import box6 from '../assets/boxes/6erBox.webp'
import box12 from '../assets/boxes/12erBox.webp'
import box24 from '../assets/boxes/24erBox.webp'
import boxCustom12 from '../assets/boxes/12erCustomBox.webp'

import cookieClassic from '../assets/cookies/Classic.webp'
import cookieRedVelvet from '../assets/cookies/RedVelvet.webp'
import cookieMacadamia from '../assets/cookies/Macadamia.webp'
import cookieHazelnut from '../assets/cookies/Hazelnut.webp'
import cookieRafaello from '../assets/cookies/RafaelloV2.webp'
import cookieDarkNoir from '../assets/cookies/DarkChocolate.webp'
import cookieCinnamon from '../assets/cookies/Cinnamon.webp'

import step0 from '../assets/process/Step0.webp'
import step1 from '../assets/process/Step1.webp'
import step2 from '../assets/process/Step2.webp'
import step3 from '../assets/process/Step3.webp'
import step4 from '../assets/process/Step4.webp'
import step5 from '../assets/process/Step5.webp'
import step6 from '../assets/process/Step6.webp'
import step7 from '../assets/process/Step7.webp'
import step8 from '../assets/process/Step8.webp'
import step9 from '../assets/process/Step9.webp'
import step10 from '../assets/process/Step10.webp'
import step11 from '../assets/process/Step11.webp'
import step12 from '../assets/process/Step12.webp'
import step13 from '../assets/process/Step13.webp'
import step14 from '../assets/process/Step14.webp'
import step15 from '../assets/process/Step15.webp'

// Maps a slot id (hero-banner-0, product-classic, why-01, box-6, ...) to an imported image asset.
// Any id with no entry here falls back to a labeled placeholder in ImageSlot — safe to extend
// incrementally as more photography comes in. All photos are compressed WebP (converted from the
// original PNG exports at full resolution, quality 82 — see git history if the source PNGs are
// needed again).
export const imageManifest: Record<string, string> = {
  // Home hero carousel (Boards folder — order assigned Board -> Board4 as slides 0-3)
  'hero-banner-0': board1,
  'hero-banner-1': board2,
  'hero-banner-2': board3,
  'hero-banner-3': board4,

  // Products page — 7 cookie cards
  'product-classic': cookieClassic,
  'product-redVelvet': cookieRedVelvet,
  'product-macadamia': cookieMacadamia,
  'product-hazelnut': cookieHazelnut,
  'product-rafaello': cookieRafaello,
  'product-darkNoir': cookieDarkNoir,
  'product-cinnamon': cookieCinnamon,

  // Home signature cards reuse the same cookie photos as their Products counterparts
  'home-rafaello': cookieRafaello,
  'home-darkNoir': cookieDarkNoir,
  'home-macadamia': cookieMacadamia,

  // Products page — gift/sharing boxes + fully-custom box
  'box-6': box6,
  'box-12': box12,
  'box-24': box24,
  'box-custom12': boxCustom12,

  // Why Us process steps — Step0..Step15 (16 photos) mapped chronologically:
  // Step 1 "Browned Butter" (pyramid, 3 photos) = Step0-2, then one photo each for steps 2-8,
  // Step 9 "Bringing It All Together" (side-by-side, 2 photos) = Step10-11, then one photo each
  // for steps 10-13. All 13 steps now have photography.
  'why-01-1': step0,
  'why-01-2': step1,
  'why-01-3': step2,
  'why-02': step3,
  'why-03': step4,
  'why-04': step5,
  'why-05': step6,
  'why-06': step7,
  'why-07': step8,
  'why-08': step9,
  'why-09-1': step10,
  'why-09-2': step11,
  'why-10': step12,
  'why-11': step13,
  'why-12': step14,
  'why-13': step15,
}
