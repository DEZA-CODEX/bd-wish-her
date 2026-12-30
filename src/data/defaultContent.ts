import type { UniverseContent } from '../types/content';

export const DEFAULT_CONTENT: UniverseContent = {
  wifeName: 'My Love',
  senderName: 'Forever Yours',
  introLineOne: 'Someone very special has a surprise waiting for her...',
  introLineTwo: 'Are you ready, my love?',
  birthdayHeadline: 'Happy Birthday, My Love',
  birthdaySubtitle: 'To the most beautiful person in my universe.',
  mainMessage:
    'Every moment with you is a memory, every memory is a heartbeat, and every heartbeat belongs to you.',
  letterHeading: 'A Little Something From My Heart...',
  letterGreeting: 'My dearest love,',
  letterBody: `Every single day with you feels like the softest blessing my heart could ever ask for.

You are the quiet warmth at the start of every morning and the sweetest peace at the end of every night. Every laugh we share, every glance across a crowded room, every simple walk together becomes a treasure I want to keep forever.

Thank you for being my safe place, my brightest smile, and my favorite story. On your birthday, I just want to remind you how deeply you are loved, how endlessly you are admired, and how grateful my heart is to walk this life beside you.

Always know that wherever life carries us, my hand will reach for yours, and my heart will always choose you — today, tomorrow, and every lifetime after.`,
  letterClosing: 'With all my heart and forever yours,',
  letterSignature: 'Your Loving Husband',
  recapEndingQuote:
    'And through every moment, every smile, every memory...\nI will always choose you.',
  recapFinalLine: 'Happy Birthday, My Love',
  foreverLineOne: 'One lifetime is not enough to love you.',
  foreverLineTwo:
    "I don't just want to celebrate your birthday.\nI want to celebrate every beautiful moment that I get to spend with you.",
  foreverClosing: 'Forever yours, my love.',
  memories: [
    {
      id: 'mem-celebration-look',
      src: '/assets/aistudio/IMG_20261124_122407_f2d0189c.jpg',
      caption: 'The way the whole world fades the moment our eyes meet.',
      momentTag: 'Golden Glow',
      orientation: 'portrait',
    },
    {
      id: 'mem-temple-eyes',
      src: '/assets/aistudio/IMG_20260611_155309_b28e2f37.jpg',
      caption: 'Every quiet look at you still makes my heart skip a beat.',
      momentTag: 'Quiet Devotion',
      orientation: 'landscape',
    },
    {
      id: 'mem-celebration-kiss-cheek',
      src: '/assets/aistudio/IMG_20261124_122348_f734ccb9.jpg',
      caption: 'Holding you close beneath the lights, grateful you are mine.',
      momentTag: 'Sweetest Kiss',
      orientation: 'portrait',
    },
    {
      id: 'mem-garden-pergola',
      src: '/assets/aistudio/IMG_20260604_152903_18900869.jpg',
      caption: 'Warm sunlight, lush greenery, and my favourite smile beside me.',
      momentTag: 'Sunlit Afternoon',
      orientation: 'landscape',
    },
    {
      id: 'mem-celebration-her-kiss',
      src: '/assets/aistudio/IMG_20261124_122344_ce22bdc9.jpg',
      caption: 'A single kiss from you turns an ordinary evening into magic.',
      momentTag: 'Pure Affection',
      orientation: 'portrait',
    },
    {
      id: 'mem-temple-smile',
      src: '/assets/aistudio/IMG_20260611_155313_c1cde297.jpg',
      caption: 'Peaceful mornings and gentle blessings, happier with you.',
      momentTag: 'Blessed Together',
      orientation: 'landscape',
    },
    {
      id: 'mem-garden-lean',
      src: '/assets/aistudio/IMG_20260604_162701_e2efe21d.jpg',
      caption: 'Right beside you is still the safest place on earth.',
      momentTag: 'Side by Side',
      orientation: 'landscape',
    },
    {
      id: 'mem-portrait-close',
      src: '/assets/aistudio/IMG_20260604_170636_9f188af3.jpg',
      caption: 'My favourite view will always be you smiling right here.',
      momentTag: 'Close to My Heart',
      orientation: 'portrait',
    },
    {
      id: 'mem-garden-shoulder',
      src: '/assets/aistudio/IMG_20260604_170806_3ba07f98.jpg',
      caption: 'The warmth in your eyes tells a thousand love stories.',
      momentTag: 'Gentle Touch',
      orientation: 'landscape',
    },
    {
      id: 'mem-garden-playful',
      src: '/assets/aistudio/IMG_20260604_162507_3e9ccfb8.jpg',
      caption: 'Thank you for every playful laugh that keeps us young at heart.',
      momentTag: 'Playful Joy',
      orientation: 'landscape',
    },
    {
      id: 'mem-temple-selfie',
      src: '/assets/aistudio/IMG_20260611_155254_7d169bbe.jpg',
      caption: 'Every picture holds a thousand feelings I never want to lose.',
      momentTag: 'Timeless Memory',
      orientation: 'landscape',
    },
  ],
  adorationReasons: [
    {
      id: 'reason-smile',
      title: 'Your Beautiful Smile',
      message:
        'One smile from you softens the hardest days and lights up my entire world without even trying.',
      accentSymbol: 'smile',
    },
    {
      id: 'reason-eyes',
      title: 'Your Eyes',
      message:
        'In your eyes I find warmth, honesty, softness, and a home I never want to leave.',
      accentSymbol: 'eyes',
    },
    {
      id: 'reason-heart',
      title: 'Your Heart',
      message:
        'Your kindness, patience, and quiet strength make you the most precious soul I have ever known.',
      accentSymbol: 'heart',
    },
    {
      id: 'reason-love',
      title: 'Your Love',
      message:
        'You love so deeply and effortlessly that being cherished by you feels like the greatest gift of my life.',
      accentSymbol: 'love',
    },
    {
      id: 'reason-cuteness',
      title: 'Your Cuteness',
      message:
        'Your tiny expressions, playful moods, and adorable laughter still make me fall for you all over again.',
      accentSymbol: 'cuteness',
    },
    {
      id: 'reason-presence',
      title: 'Your Presence',
      message:
        'Even in complete silence, simply having you beside me brings a peace nothing else can replace.',
      accentSymbol: 'presence',
    },
    {
      id: 'reason-voice',
      title: 'Your Voice',
      message:
        'Whether you are laughing, teasing, or whispering my name, your voice is my favourite sound in the world.',
      accentSymbol: 'voice',
    },
    {
      id: 'reason-everything',
      title: 'Your Everything',
      message:
        'Every flaw, every grace, every little detail that makes you who you are — I adore all of you endlessly.',
      accentSymbol: 'everything',
    },
  ],
  loveThemes: [
    {
      id: 'theme-love',
      label: 'Love',
      quote: 'You make ordinary moments feel extraordinary.',
      whisper: 'Every simple day becomes unforgettable when it is shared with you.',
    },
    {
      id: 'theme-admiration',
      label: 'Admiration',
      quote: 'I admire every little thing that makes you who you are.',
      whisper: 'Your grace, your courage, your tenderness — I notice and treasure it all.',
    },
    {
      id: 'theme-desire',
      label: 'Desire',
      quote: 'Even after all this time, my heart still finds a thousand reasons to fall for you.',
      whisper: 'Still breathless when you come close, still captivated by every look.',
    },
    {
      id: 'theme-affection',
      label: 'Affection',
      quote: 'All I want is to hold you close and remind you how precious you are.',
      whisper: 'In my arms is always where you belong, safe and endlessly adored.',
    },
    {
      id: 'theme-forever',
      label: 'Forever',
      quote: 'If I had to choose again, I would still choose you.',
      whisper: 'In every lifetime, in every story, my heart would always find its way to you.',
    },
  ],
};

export const CONTENT_STORAGE_KEY = 'universe_made_for_you_content_v1';
