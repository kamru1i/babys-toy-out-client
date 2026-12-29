import legoCity01 from "../assets/gallery/lego-city-01.webp";
import legoCity02 from "../assets/gallery/lego-city-02.webp";
import legoCity03 from "../assets/gallery/lego-city-03.webp";
import aFrameCabin from "../assets/new-arrival/a-frame-cabin.webp";
import legoStarwar01 from "../assets/gallery/lego-starwar-01.webp";
import legoStarwar02 from "../assets/gallery/lego-starwar-02.webp";
import legoStarwar03 from "../assets/gallery/lego-starwar-03.webp";
import lordOfTheRings from "../assets/new-arrival/lord-of-the-rings.webp";
import legoArch01 from "../assets/gallery/lego-arch-01.webp";
import legoArch02 from "../assets/gallery/lego-arch-02.webp";
import legoArch03 from "../assets/gallery/lego-arch-03.webp";
import colosseum from "../assets/new-arrival/colosseum.webp";
import legoCar01 from "../assets/gallery/lego-car-01.webp";
import legoCar02 from "../assets/gallery/lego-car-02.webp";
import legoCar03 from "../assets/gallery/lego-car-03.webp";
import landRoverClassic from "../assets/new-arrival/land-rover-classic.webp";

const TOY_IMAGE_MAP = {
  "/images/toys/lego-city-01.webp": legoCity01,
  "/images/toys/lego-city-02.webp": legoCity02,
  "/images/toys/lego-city-03.webp": legoCity03,
  "/images/toys/a-frame-cabin.webp": aFrameCabin,
  "/images/toys/lego-starwar-01.webp": legoStarwar01,
  "/images/toys/lego-starwar-02.webp": legoStarwar02,
  "/images/toys/lego-starwar-03.webp": legoStarwar03,
  "/images/toys/lord-of-the-rings.webp": lordOfTheRings,
  "/images/toys/lego-arch-01.webp": legoArch01,
  "/images/toys/lego-arch-02.webp": legoArch02,
  "/images/toys/lego-arch-03.webp": legoArch03,
  "/images/toys/colosseum.webp": colosseum,
  "/images/toys/lego-car-01.webp": legoCar01,
  "/images/toys/lego-car-02.webp": legoCar02,
  "/images/toys/lego-car-03.webp": legoCar03,
  "/images/toys/land-rover-classic.webp": landRoverClassic,
};

export const FALLBACK_TOY_IMAGE = legoCity02;

export function resolveToyImage(src) {
  if (!src) return FALLBACK_TOY_IMAGE;
  const trimmed = String(src).trim();
  if (TOY_IMAGE_MAP[trimmed]) {
    return TOY_IMAGE_MAP[trimmed];
  }
  if (/^https?:\/\/.+/i.test(trimmed) || trimmed.startsWith("/images/")) {
    return trimmed;
  }
  return FALLBACK_TOY_IMAGE;
}

export function handleToyImageError(event) {
  event.currentTarget.onerror = null;
  event.currentTarget.src = FALLBACK_TOY_IMAGE;
}
