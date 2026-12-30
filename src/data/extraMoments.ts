export interface ExtraMomentPhoto {
  id: string;
  plate: string;
  src: string;
  title: string;
  quote: string;
  mood: string;
  orientation: 'portrait' | 'landscape';
}

export interface ExtraMomentVideo {
  id: string;
  reel: string;
  src: string;
  poster: string;
  title: string;
  quote: string;
  durationLabel: string;
}

export const EXTRA_MOMENT_VIDEOS: ExtraMomentVideo[] = [
  {
    id: 'vid-home-flower',
    reel: 'REEL I',
    src: '/assets/aistudio/Snapchat-721333646_3028fe4f.mp4',
    poster: '/assets/aistudio/posters/Snapchat-721333646_3028fe4f.jpg',
    title: 'Softest Little Chaos',
    quote: 'Even three seconds of your smile feels like home waking up in the morning.',
    durationLabel: '0:03',
  },
  {
    id: 'vid-mall-bows',
    reel: 'REEL II',
    src: '/assets/aistudio/Snapchat-658278397_38900d23.mp4',
    poster: '/assets/aistudio/posters/Snapchat-658278397_38900d23.jpg',
    title: 'Golden Bows & Bright Eyes',
    quote: 'Out in the middle of a crowded day, you somehow still shine louder than every light around us.',
    durationLabel: '0:03',
  },
  {
    id: 'vid-walkway-close',
    reel: 'REEL III',
    src: '/assets/aistudio/Snapchat-490612338_7e74d51c.mp4',
    poster: '/assets/aistudio/posters/Snapchat-490612338_7e74d51c.jpg',
    title: 'Caught in Motion',
    quote: 'No script, no pose — just us drifting through the world happier because we have each other.',
    durationLabel: '0:03',
  },
];

export const EXTRA_MOMENT_PHOTOS: ExtraMomentPhoto[] = [
  {
    id: 'xm-temple-ivory',
    plate: '01',
    src: '/assets/aistudio/IMG_20260608_170226_3d6624ed.jpg',
    title: 'Sacred Quiet',
    quote: 'Dressed in soft cream beneath the temple sky, I whispered only one prayer — to keep you smiling like this.',
    mood: 'Grace',
    orientation: 'portrait',
  },
  {
    id: 'xm-park-bows',
    plate: '02',
    src: '/assets/aistudio/Snapchat-434786000_69a1fad8.jpg',
    title: 'Two Silly Hearts',
    quote: 'I would wear a hundred tiny pink bows without hesitation if it meant hearing that laugh one more time.',
    mood: 'Playfulness',
    orientation: 'landscape',
  },
  {
    id: 'xm-shoulder-rest',
    plate: '03',
    src: '/assets/aistudio/Snapchat-1957635556_10f770f1.jpg',
    title: 'My Favourite Weight',
    quote: 'The moment your head rests on my shoulder, every worry I carried quietly lets go.',
    mood: 'Comfort',
    orientation: 'portrait',
  },
  {
    id: 'xm-hillside-flowers',
    plate: '04',
    src: '/assets/aistudio/IMG_20260527_111334_ac33c180.jpg',
    title: 'In Full Bloom',
    quote: 'All those yellow flowers behind us tried their best, yet my eyes never knew how to look anywhere but you.',
    mood: 'Wonder',
    orientation: 'portrait',
  },
  {
    id: 'xm-hillside-lean',
    plate: '05',
    src: '/assets/aistudio/IMG_20260527_111828_87eadb1d.jpg',
    title: 'Closer Than Words',
    quote: 'Green leaves, cool air, and that effortless hush when two hearts simply lean into one another.',
    mood: 'Serenity',
    orientation: 'landscape',
  },
  {
    id: 'xm-purple-butterflies',
    plate: '06',
    src: '/assets/aistudio/Snapchat-1504903322.jpg_387521b7.jpeg',
    title: 'Butterflies at Home',
    quote: 'You never needed a grand stage to give me butterflies — four walls and your soft grin are more than enough.',
    mood: 'Warmth',
    orientation: 'portrait',
  },
  {
    id: 'xm-arm-hold',
    plate: '07',
    src: '/assets/aistudio/Snapchat-1876347449_ca49f83c.jpg',
    title: 'Right Where I Belong',
    quote: 'Your fingers tucked gently around my arm remind me that I am never walking through life alone.',
    mood: 'Trust',
    orientation: 'portrait',
  },
  {
    id: 'xm-violet-hearts',
    plate: '08',
    src: '/assets/aistudio/Snapchat-143111515_389770fd.jpg',
    title: 'Starlit Grins',
    quote: 'Little violet hearts floating above our heads, though my real favourite sparkle is always in your grin.',
    mood: 'Joy',
    orientation: 'landscape',
  },
  {
    id: 'xm-flower-forehead',
    plate: '09',
    src: '/assets/aistudio/Snapchat-145508491_af579384.jpg',
    title: 'The Prettiest Blossom',
    quote: 'A random snapshot between floors that somehow holds the kind of happiness people spend years searching for.',
    mood: 'Sweetness',
    orientation: 'landscape',
  },
  {
    id: 'xm-cute-whiskers',
    plate: '10',
    src: '/assets/aistudio/Snapchat-186438094_7a71f2be.jpg',
    title: 'Playful Charm',
    quote: 'Every goofy filter you try turns into another excuse for me to fall for you a little harder.',
    mood: 'Mischief',
    orientation: 'landscape',
  },
  {
    id: 'xm-candid-laugh',
    plate: '11',
    src: '/assets/aistudio/IMG_20260529_170057_f392f78e.jpg',
    title: 'Caught Looking',
    quote: 'Let the camera catch me admiring you mid-laugh — that is still the truest picture of my heart.',
    mood: 'Devotion',
    orientation: 'landscape',
  },
  {
    id: 'xm-cheek-to-cheek',
    plate: '12',
    src: '/assets/aistudio/IMG_20260529_165223_1c2992aa.jpg',
    title: 'Close Enough to Hear',
    quote: 'Not a single inch of distance left between us, just steady calm and a quiet smile meant only for each other.',
    mood: 'Closeness',
    orientation: 'landscape',
  },
  {
    id: 'xm-arm-around',
    plate: '13',
    src: '/assets/aistudio/IMG_20260529_165958_ed697609.jpg',
    title: 'Always My Person',
    quote: 'My arm around your shoulder feels less like a pose and more like the promise I intend to keep forever.',
    mood: 'Promise',
    orientation: 'landscape',
  },
  {
    id: 'xm-framed-world',
    plate: '14',
    src: '/assets/aistudio/IMG_20260529_160116_31c483e3.jpg',
    title: 'Our Own Frame',
    quote: 'Two fingertips meeting in midair, quietly framing a busy world that only makes sense when we share it.',
    mood: 'Connection',
    orientation: 'landscape',
  },
  {
    id: 'xm-holding-hands',
    plate: '15',
    src: '/assets/aistudio/IMG_20260529_165844_e62c8322.jpg',
    title: 'Hold On Forever',
    quote: 'Of all the places my hand has ever been, laced tight with yours will always be its finest home.',
    mood: 'Forever',
    orientation: 'portrait',
  },
];
