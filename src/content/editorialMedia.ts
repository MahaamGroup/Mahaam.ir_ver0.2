import heroPavilionImg from '../assets/images/hero_architectural_pavilion_1795297629010.jpg';
import approachAtriumImg from '../assets/images/approach_conference_atrium_1795297629478.jpg';
import proofColonnadeImg from '../assets/images/proof_colonnade_horizon_1795297629912.jpg';
import ctaLoungeImg from '../assets/images/cta_twilight_lounge_1795297629614.jpg';

export const editorialMedia = {
  heroPavilion: {
    src: heroPavilionImg,
    alt: 'نمای معماری مدرن و تالار شیشه‌ای بین‌المللی گروه بین‌المللی مهام در گرگ‌ومیش',
  },
  approachAtrium: {
    src: approachAtriumImg,
    alt: 'تالار گفت‌وگوی راهبردی و اتاق تصمیم‌گیری بین‌المللی گروه بین‌المللی مهام',
  },
  proofColonnade: {
    src: proofColonnadeImg,
    alt: 'گذرگاه ستون‌دار نئوکلاسیک و افق همکاری‌های بین‌المللی در اروپا',
  },
  ctaLounge: {
    src: ctaLoungeImg,
    alt: 'چشم‌انداز افق آرام دریا از تالار گفت‌وگوی اختصاصی گروه بین‌المللی مهام',
  },
} as const;
