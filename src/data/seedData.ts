import { UserProfile, Post, Story, DMThread, NotificationItem, ExploreItem } from '../types';

export const initialProfile: UserProfile = {
  id: 'user_owner',
  username: 'alex_adventures',
  displayName: 'Alex Rivera',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600',
  bio: 'Visual Creator & Photographer 📸\nExploring hidden corners of the globe 🌍\nNYC | Tokyo | Paris\n📩 contact@alexrivera.com',
  website: 'https://alexrivera.photography',
  postsCount: 142,
  followersCount: 128400,
  followingCount: 482,
  isVerified: true,
  category: 'Photographer'
};

export const initialProfiles: UserProfile[] = [
  initialProfile,
  {
    id: 'user_luna',
    username: 'luna_cyber',
    displayName: 'Luna V.',
    avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=600',
    bio: 'Cyberpunk & digital artist 🎨✨\nCreating futuristic worlds in 3D\nCollabs open ✉️',
    website: 'https://lunacyber.art',
    postsCount: 56,
    followersCount: 89300,
    followingCount: 310,
    isVerified: true,
    category: 'Digital Creator'
  },
  {
    id: 'user_marco',
    username: 'marco_eats_tokyo',
    displayName: 'Marco Rossi',
    avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=600',
    bio: 'Ramen lover & food explorer 🍜🏮\nShowing the best street food around Asia ✈️',
    website: 'https://marcoeats.com',
    postsCount: 92,
    followersCount: 245000,
    followingCount: 640,
    isVerified: false,
    category: 'Food & Beverage'
  }
];

export const ALL_POST_POOL: Post[] = [
  {
    id: 'post_thomas',
    username: 'thomas_bennett_us',
    userAvatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200',
    subTitle: 'AI info',
    timestamp: '3d',
    isVerified: false,
    media: ['https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4'],
    isVideo: true,
    isReel: true,
    overlayCaption: 'here is why question No. 1',
    likesCount: 18450,
    isLiked: false,
    caption: 'here is why question No. 1 is essential for every business leader and builder today. 💡 #AI #BusinessStrategy',
    comments: [
      {
        id: 'c_t1',
        username: 'tech_insider',
        userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
        text: 'Spot on breakdown Thomas! 💯',
        timestamp: '2d',
        likesCount: 45,
        isLiked: true
      }
    ],
    isBookmarked: false
  },
  {
    id: 'post_meme_1',
    username: 'memes_daily_official',
    userAvatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&q=80&w=200',
    subTitle: 'Original Audio',
    timestamp: '2h',
    isVerified: true,
    media: ['https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4'],
    isReel: true,
    isVideo: true,
    overlayCaption: 'me trying to act normal at 3am looking for snacks',
    likesCount: 94210,
    isLiked: true,
    caption: 'The kitchen fridge light hitting different at 3:14 AM 😭💀 Who else relates?? #relatable #meme #humor',
    comments: [
      {
        id: 'cm1',
        username: 'sora_design',
        userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
        text: 'Why am I literally doing this right now 😭😭😭',
        timestamp: '1h',
        likesCount: 312,
        isLiked: true
      }
    ],
    isBookmarked: false
  },
  {
    id: 'post_1',
    username: 'alex_adventures',
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600',
    isVerified: true,
    location: 'Kyoto, Japan',
    media: [
      'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=1080',
      'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&q=80&w=1080'
    ],
    likesCount: 14280,
    isLiked: true,
    caption: 'Golden hour at Fushimi Inari-taisha ⛩️ The silence before dawn in Kyoto is unlike anywhere else on earth. Swipe for detail shot! ✨ #JapanTravel #Kyoto #Photography',
    comments: [
      {
        id: 'c1',
        username: 'kai_travels',
        userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
        text: 'The colors in that second slide are incredible bro! 🔥',
        timestamp: '2h',
        likesCount: 24,
        isLiked: false
      }
    ],
    timestamp: '3 HOURS AGO',
    isBookmarked: false
  },
  {
    id: 'post_meme_code',
    username: 'coder_humor',
    userAvatar: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=200',
    subTitle: 'Tech Humor',
    timestamp: '5h',
    isVerified: false,
    media: ['https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1080'],
    overlayCaption: 'it worked on my localhost 🤷‍♂️',
    likesCount: 45890,
    isLiked: false,
    caption: 'Pushed directly to main on a Friday afternoon. What could go wrong? 🚀💻 #programmerlife #developer #humor #reactjs',
    comments: [
      {
        id: 'cc1',
        username: 'dev_guy',
        userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
        text: 'DevOps engineer screaming in the background 😱',
        timestamp: '3h',
        likesCount: 180,
        isLiked: false
      }
    ],
    isBookmarked: true
  },
  {
    id: 'post_dog_funny',
    username: 'paws_and_giggles',
    userAvatar: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=200',
    location: 'Golden Gate Park, SF',
    timestamp: '6h',
    isVerified: true,
    media: ['https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&q=80&w=1080'],
    overlayCaption: 'when someone says "W-A-L-K"',
    likesCount: 128400,
    isLiked: true,
    caption: 'He pretended to be asleep until he heard the word treat 🦴🐶 #dogsofinstagram #goldenretriever #funnypets',
    comments: [],
    isBookmarked: false
  },
  {
    id: 'post_2',
    username: 'alex_adventures',
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600',
    isVerified: true,
    location: 'SoHo, New York',
    media: [
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1080'
    ],
    likesCount: 8910,
    isLiked: false,
    caption: 'Architecture study in downtown SoHo. Cast iron buildings & morning reflection shadows. 🏛️☕',
    comments: [],
    timestamp: '1 DAY AGO',
    isBookmarked: true
  },
  {
    id: 'post_travel_bali',
    username: 'wanderlust_dave',
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    location: 'Ubud, Bali, Indonesia',
    timestamp: '12h',
    isVerified: true,
    media: ['https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=1080'],
    likesCount: 38200,
    isLiked: false,
    caption: 'Tropical mornings hit different here in Ubud. 🌴🐒 Sunrise over Tegallalang rice terraces.',
    comments: [],
    isBookmarked: false
  },
  {
    id: 'post_cat_meme',
    username: 'caturday_vibe',
    userAvatar: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=200',
    subTitle: 'Cat Audio • Original',
    timestamp: '14h',
    isVerified: false,
    media: ['https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=1080'],
    isVideo: true,
    isReel: true,
    overlayCaption: 'judging your life choices from the sofa',
    likesCount: 210400,
    isLiked: true,
    caption: 'The side eye is unmatched 😼 #cats #catmemes #humor',
    comments: [],
    isBookmarked: false
  },
  {
    id: 'post_gym_meme',
    username: 'fit_gains_nation',
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    location: 'Gold Gym Venice',
    timestamp: '1d',
    isVerified: true,
    media: ['https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1080'],
    overlayCaption: 'leg day hit so hard I walked like a penguin for 3 days',
    likesCount: 65400,
    isLiked: false,
    caption: 'Never skip leg day... or else! 🏋️‍♂️💪 #fitness #gymhumor #legday',
    comments: [],
    isBookmarked: false
  },
  {
    id: 'post_paris_street',
    username: 'elena_v',
    userAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200',
    location: 'Paris, France',
    timestamp: '1d',
    isVerified: true,
    media: ['https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=1080'],
    likesCount: 29400,
    isLiked: false,
    caption: 'Café de Flore on a crisp Parisian afternoon. Warm espresso & fresh croissants 🥐☕✨ #Paris #TravelDiary',
    comments: [],
    isBookmarked: true
  },
  {
    id: 'post_coffee_meme',
    username: 'espresso_depressedo',
    userAvatar: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&q=80&w=200',
    subTitle: 'Coffee Lovers',
    timestamp: '1d',
    isVerified: false,
    media: ['https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=1080'],
    overlayCaption: 'before first cup of coffee vs after first cup',
    likesCount: 88300,
    isLiked: true,
    caption: 'Liquid sanity in a cup ☕️ Who needs 3 cups minimum every morning? 🙋‍♂️',
    comments: [],
    isBookmarked: false
  },
  {
    id: 'post_tokyo_night',
    username: 'neon_tokyo_vibes',
    userAvatar: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&q=80&w=200',
    location: 'Shinjuku, Tokyo',
    timestamp: '2d',
    isVerified: true,
    media: ['https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&q=80&w=1080'],
    likesCount: 51200,
    isLiked: true,
    caption: 'Midnight neon rain in Shinjuku. Cyberpunk aesthetic in real life 🌃🌧️🇯🇵',
    comments: [],
    isBookmarked: false
  },
  {
    id: 'post_funny_food',
    username: 'foodie_fails',
    userAvatar: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=200',
    subTitle: 'Kitchen Disasters',
    timestamp: '2d',
    isVerified: false,
    media: ['https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=1080'],
    overlayCaption: 'recipe said "easy 15 min meal"',
    likesCount: 73100,
    isLiked: false,
    caption: 'It took 3 hours and 45 dishes were dirtied. Tasted good though! 🍕😭 #cookingfail #foodmemes',
    comments: [],
    isBookmarked: false
  },
  {
    id: 'post_santorini',
    username: 'mediterranean_dream',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    location: 'Santorini, Greece',
    timestamp: '2d',
    isVerified: true,
    media: ['https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&q=80&w=1080'],
    likesCount: 64900,
    isLiked: true,
    caption: 'Blue domes & Aegean sea views. Oia sunset never gets old 🇬🇷💙',
    comments: [],
    isBookmarked: true
  },
  {
    id: 'post_work_meme',
    username: 'corporate_humor_hq',
    userAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    subTitle: 'Corporate Life',
    timestamp: '3d',
    isVerified: false,
    media: ['https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1080'],
    overlayCaption: 'this meeting could have been a 2-word Slack message',
    likesCount: 152000,
    isLiked: true,
    caption: 'Nodding along in Zoom while my brain plays elevator music 👔🤐 #corporatememes #workhumor',
    comments: [],
    isBookmarked: false
  },
  {
    id: 'post_switzerland',
    username: 'alpine_escape',
    userAvatar: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=200',
    location: 'Zermatt, Switzerland',
    timestamp: '3d',
    isVerified: true,
    media: ['https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1080'],
    likesCount: 42100,
    isLiked: false,
    caption: 'Matterhorn peak bathed in golden alpine morning light 🏔️❄️ #Switzerland #Nature',
    comments: [],
    isBookmarked: false
  },
  {
    id: 'post_relatable_student',
    username: 'student_struggles',
    userAvatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200',
    subTitle: 'Exam Season',
    timestamp: '3d',
    isVerified: false,
    media: ['https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=1080'],
    overlayCaption: 'opening the exam paper and seeing chapter 10 was 90% of the grade',
    likesCount: 119800,
    isLiked: true,
    caption: 'I studied chapter 1-3 so meticulously... 🫠📚 #college #examseason #memes',
    comments: [],
    isBookmarked: false
  },
  {
    id: 'post_iceland',
    username: 'northern_lights_journal',
    userAvatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=200',
    location: 'Reykjavik, Iceland',
    timestamp: '4d',
    isVerified: true,
    media: ['https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&q=80&w=1080'],
    likesCount: 58300,
    isLiked: true,
    caption: 'Aurora Borealis dancing over glacier lagoon 🌌 Green skies in Iceland!',
    comments: [],
    isBookmarked: true
  },
  {
    id: 'post_gamer_meme',
    username: 'gaming_central',
    userAvatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&q=80&w=200',
    subTitle: 'Gamer Moments',
    timestamp: '4d',
    isVerified: false,
    media: ['https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&q=80&w=1080'],
    overlayCaption: 'just 1 more game then I sleep (it is 4:45 AM)',
    likesCount: 88700,
    isLiked: false,
    caption: 'The sunrise warning is real 🌅🎮 Who else has zero self control at night?',
    comments: [],
    isBookmarked: false
  },
  {
    id: 'post_fashion_nyc',
    username: 'soho_streetstyle',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    location: 'Fifth Avenue, NYC',
    timestamp: '4d',
    isVerified: true,
    media: ['https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=1080'],
    likesCount: 33400,
    isLiked: false,
    caption: 'Autumn layer season in Manhattan 🧥🍂 Trench coat weather is officially back.',
    comments: [],
    isBookmarked: false
  },
  {
    id: 'post_cat_funny_2',
    username: 'meow_memes',
    userAvatar: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=200',
    subTitle: 'Cat Logic',
    timestamp: '5d',
    isVerified: false,
    media: ['https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&q=80&w=1080'],
    overlayCaption: 'bought a $200 cat bed vs the Amazon cardboard box',
    likesCount: 194000,
    isLiked: true,
    caption: 'The cardboard box wins 100% of the time 📦🐱 #catlife #humor',
    comments: [],
    isBookmarked: false
  },
  {
    id: 'post_amalfi',
    username: 'italy_explorers',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    location: 'Positano, Amalfi Coast',
    timestamp: '5d',
    isVerified: true,
    media: ['https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=1080'],
    likesCount: 72100,
    isLiked: true,
    caption: 'Cliffside colorful houses and lemon slushies in Positano 🍋🇮🇹',
    comments: [],
    isBookmarked: true
  },
  {
    id: 'post_ai_art',
    username: 'ai_creative_lab',
    userAvatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=200',
    subTitle: 'AI Info & Tech',
    timestamp: '5d',
    isVerified: true,
    media: ['https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=1080'],
    isVideo: true,
    isReel: true,
    overlayCaption: 'Generative AI in 2026 is wild',
    likesCount: 104500,
    isLiked: false,
    caption: 'Prompting real-time 3D environments in seconds. Here is how the pipeline works 🤖⚡',
    comments: [],
    isBookmarked: false
  },
  {
    id: 'post_hiking_rockies',
    username: 'mountain_seeker',
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    location: 'Banff National Park, Canada',
    timestamp: '6d',
    isVerified: true,
    media: ['https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1080'],
    likesCount: 48900,
    isLiked: true,
    caption: 'Lake Louise reflection at 6 AM 🚣‍♂️ Glacial turquoise water that looks fake.',
    comments: [],
    isBookmarked: false
  },
  {
    id: 'post_shopping_meme',
    username: 'shopaholic_anonymous',
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    subTitle: 'Shopping Relatable',
    timestamp: '6d',
    isVerified: false,
    media: ['https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&q=80&w=1080'],
    overlayCaption: 'free shipping threshold: $50 / my cart: $48 / adding $30 item to save $5 shipping',
    likesCount: 135000,
    isLiked: true,
    caption: 'Math checks out 100% 🛒💳 #shopping #relatable #funny',
    comments: [],
    isBookmarked: false
  },
  {
    id: 'post_london_fog',
    username: 'uk_visuals',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    location: 'London, United Kingdom',
    timestamp: '1w',
    isVerified: true,
    media: ['https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=1080'],
    likesCount: 39100,
    isLiked: false,
    caption: 'Misty atmospheric morning at Big Ben & Westminster Bridge 🇬🇧🌧️',
    comments: [],
    isBookmarked: false
  },
  {
    id: 'post_sushi_heaven',
    username: 'tokyo_eats_official',
    userAvatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=200',
    location: 'Ginza, Tokyo',
    timestamp: '1w',
    isVerified: true,
    media: ['https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=1080'],
    likesCount: 67300,
    isLiked: true,
    caption: 'Omakase experience in Ginza. Fatty tuna & sea urchin nigiri perfection 🍣🔥',
    comments: [],
    isBookmarked: true
  },
  {
    id: 'post_introvert_meme',
    username: 'introvert_club',
    userAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200',
    subTitle: 'Introvert Vibes',
    timestamp: '1w',
    isVerified: false,
    media: ['https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&q=80&w=1080'],
    overlayCaption: 'when plans get cancelled and you can stay home in sweatpants',
    likesCount: 189000,
    isLiked: true,
    caption: 'The ultimate victory dance 🕺🛋️ #introvertlife #memes',
    comments: [],
    isBookmarked: false
  },
  {
    id: 'post_dubai_skyline',
    username: 'lux_architecture',
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    location: 'Dubai, UAE',
    timestamp: '1w',
    isVerified: true,
    media: ['https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80&w=1080'],
    likesCount: 81200,
    isLiked: false,
    caption: 'Burj Khalifa piercing above the clouds at sunset 🌆🇦🇪 #Dubai Skyline',
    comments: [],
    isBookmarked: false
  },
  {
    id: 'post_sleep_meme',
    username: 'night_owl_squad',
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    subTitle: 'Late Night Thoughts',
    timestamp: '1w',
    isVerified: false,
    media: ['https://images.unsplash.com/photo-1511295742362-92c96b124e52?auto=format&fit=crop&q=80&w=1080'],
    overlayCaption: 'my brain remembering a cringe thing I did in 2014 right before sleep',
    likesCount: 204000,
    isLiked: true,
    caption: 'Why does memory unlocked happen strictly at 11:59 PM? 😭💀',
    comments: [],
    isBookmarked: false
  },
  {
    id: 'post_iceland_waterfall',
    username: 'viking_landscape',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    location: 'Skógafoss, Iceland',
    timestamp: '1w',
    isVerified: true,
    media: ['https://images.unsplash.com/photo-1482938289607-e9573fc25ebb?auto=format&fit=crop&q=80&w=1080'],
    likesCount: 45600,
    isLiked: false,
    caption: 'Double rainbow forming under the power of Skógafoss 🌈💧 Iceland magic.',
    comments: [],
    isBookmarked: false
  },
  {
    id: 'post_pasta_rome',
    username: 'pasta_passion',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    location: 'Trastevere, Rome',
    timestamp: '1w',
    isVerified: true,
    media: ['https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&q=80&w=1080'],
    likesCount: 52900,
    isLiked: true,
    caption: 'Authentic Cacio e Pepe tossed inside a giant pecorino cheese wheel 🧀🍝 Rome food tour!',
    comments: [],
    isBookmarked: true
  },
  {
    id: 'post_workout_fail',
    username: 'crossfit_humor',
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    subTitle: 'Gym Reels',
    timestamp: '2w',
    isVerified: false,
    media: ['https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1080'],
    isVideo: true,
    isReel: true,
    overlayCaption: 'trainer: "1 more rep!" / me internally:',
    likesCount: 98100,
    isLiked: false,
    caption: 'My soul left my body on that last set 😵‍💫💀 #gymlife #humor',
    comments: [],
    isBookmarked: false
  },
  {
    id: 'post_machu_picchu',
    username: 'peru_adventures',
    userAvatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200',
    location: 'Machu Picchu, Peru',
    timestamp: '2w',
    isVerified: true,
    media: ['https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&q=80&w=1080'],
    likesCount: 78400,
    isLiked: true,
    caption: 'Inca citadel surrounded by mist in the Andes mountains 🇵🇪 Ancient wonder!',
    comments: [],
    isBookmarked: false
  },
  {
    id: 'post_ai_robot_meme',
    username: 'future_tech_daily',
    userAvatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=200',
    subTitle: 'AI info',
    timestamp: '2w',
    isVerified: true,
    media: ['https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=1080'],
    overlayCaption: 'humanoid robots learning to fold laundry in 2026',
    likesCount: 112000,
    isLiked: false,
    caption: 'First it folds t-shirts, next it writes entire web applications 🤖🔥 #AI #Robotics',
    comments: [],
    isBookmarked: false
  },
  {
    id: 'post_yosemite',
    username: 'california_dreaming',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    location: 'Yosemite National Park',
    timestamp: '2w',
    isVerified: true,
    media: ['https://images.unsplash.com/photo-1426604966848-d7adac402bff?auto=format&fit=crop&q=80&w=1080'],
    likesCount: 63800,
    isLiked: true,
    caption: 'El Capitan granite monolith catching golden sunset reflections in Merced River 🏞️',
    comments: [],
    isBookmarked: false
  },
  {
    id: 'post_pizza_meme',
    username: 'slice_of_life',
    userAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200',
    subTitle: 'Food Humor',
    timestamp: '2w',
    isVerified: false,
    media: ['https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=1080'],
    overlayCaption: 'saying I will only eat 1 slice',
    likesCount: 167000,
    isLiked: true,
    caption: 'The whole box disappears in 10 minutes flat 🍕🤤 Who else?',
    comments: [],
    isBookmarked: false
  },
  {
    id: 'post_venice_canals',
    username: 'venetian_gondola',
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    location: 'Venice, Italy',
    timestamp: '2w',
    isVerified: true,
    media: ['https://images.unsplash.com/photo-1514890547357-a9ee288728e0?auto=format&fit=crop&q=80&w=1080'],
    likesCount: 54100,
    isLiked: false,
    caption: 'Gliding along Grand Canal on a wooden gondola at twilight 🛶✨ Venice forever.',
    comments: [],
    isBookmarked: true
  },
  {
    id: 'post_dog_funny_2',
    username: 'good_boy_memes',
    userAvatar: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=200',
    subTitle: 'Dog Reels',
    timestamp: '3w',
    isVerified: true,
    media: ['https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&q=80&w=1080'],
    isVideo: true,
    isReel: true,
    overlayCaption: 'POV: your dog hears the cheese wrapper crack',
    likesCount: 231000,
    isLiked: true,
    caption: 'Superhuman hearing activated in 0.001 seconds 🧀🐶 #dogmemes',
    comments: [],
    isBookmarked: false
  },
  {
    id: 'post_barcelona',
    username: 'spain_vibes',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    location: 'Sagrada Familia, Barcelona',
    timestamp: '3w',
    isVerified: true,
    media: ['https://images.unsplash.com/photo-1583422409516-2895a77efded?auto=format&fit=crop&q=80&w=1080'],
    likesCount: 49800,
    isLiked: false,
    caption: 'Gaudí architectural masterpiece reaching into Spanish skies 🇪🇸⛪',
    comments: [],
    isBookmarked: false
  },
  {
    id: 'post_coffee_art',
    username: 'barista_championship',
    userAvatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=200',
    location: 'Melbourne, Australia',
    timestamp: '3w',
    isVerified: true,
    media: ['https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&q=80&w=1080'],
    likesCount: 38700,
    isLiked: true,
    caption: 'Swan latte art poured with silky microfoam ☕️🇦🇺 Melbourne coffee scene.',
    comments: [],
    isBookmarked: false
  },
  {
    id: 'post_weekend_meme',
    username: 'sunday_scaries',
    userAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200',
    subTitle: 'Weekend Relatable',
    timestamp: '3w',
    isVerified: false,
    media: ['https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&q=80&w=1080'],
    overlayCaption: 'Friday 5PM vs Sunday 8PM speed of time',
    likesCount: 142000,
    isLiked: true,
    caption: 'Where did the 48 hours go??? 😭⏰ #weekendvibes #memes',
    comments: [],
    isBookmarked: false
  },
  {
    id: 'post_cappadocia',
    username: 'turkey_balloons',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    location: 'Cappadocia, Turkey',
    timestamp: '3w',
    isVerified: true,
    media: ['https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&q=80&w=1080'],
    likesCount: 91500,
    isLiked: true,
    caption: 'Hundreds of hot air balloons rising over fairy chimneys at sunrise 🎈🇹🇷 Dreamy!',
    comments: [],
    isBookmarked: true
  },
  {
    id: 'post_developer_bugs',
    username: 'bug_hunter_daily',
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    subTitle: 'Coding Memes',
    timestamp: '4w',
    isVerified: false,
    media: ['https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=1080'],
    overlayCaption: 'fixed 1 bug / 99 new errors generated',
    likesCount: 84300,
    isLiked: false,
    caption: '99 little bugs in the code... take 1 down, patch it around... 🐛🔥',
    comments: [],
    isBookmarked: false
  },
  {
    id: 'post_taj_mahal',
    username: 'india_tours',
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    location: 'Agra, India',
    timestamp: '4w',
    isVerified: true,
    media: ['https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&q=80&w=1080'],
    likesCount: 76200,
    isLiked: true,
    caption: 'White marble reflection pool at Taj Mahal in early morning fog 🇮🇳✨ Monument of love.',
    comments: [],
    isBookmarked: false
  },
  {
    id: 'post_shopping_meme_2',
    username: 'online_shopping_regrets',
    userAvatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200',
    subTitle: 'Unboxing Fails',
    timestamp: '4w',
    isVerified: false,
    media: ['https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=80&w=1080'],
    overlayCaption: 'what I ordered online vs what arrived in the mail',
    likesCount: 161000,
    isLiked: true,
    caption: 'It looked like a luxury dress online, arrived looking like a doll costume 😭👗 #unboxingfail',
    comments: [],
    isBookmarked: false
  },
  {
    id: 'post_new_zealand',
    username: 'hobbiton_journal',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    location: 'Matamata, New Zealand',
    timestamp: '4w',
    isVerified: true,
    media: ['https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=1080'],
    likesCount: 57900,
    isLiked: false,
    caption: 'Lush green rolling hills of Middle Earth in New Zealand 🇳🇿 Hobbit hole magic!',
    comments: [],
    isBookmarked: false
  },
  {
    id: 'post_gym_pr',
    username: 'powerlifter_crew',
    userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    subTitle: 'New PR Reel',
    timestamp: '1m',
    isVerified: true,
    media: ['https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?auto=format&fit=crop&q=80&w=1080'],
    isVideo: true,
    isReel: true,
    overlayCaption: '500 lb Deadlift PR hit!',
    likesCount: 118000,
    isLiked: true,
    caption: 'Been chasing this milestone for 2 years! The hard work pays off 🔥💪 #powerlifting #PR',
    comments: [],
    isBookmarked: false
  },
  {
    id: 'post_hawaii_surf',
    username: 'surf_aloha',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    location: 'North Shore, Oahu, Hawaii',
    timestamp: '1m',
    isVerified: true,
    media: ['https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1080'],
    likesCount: 62400,
    isLiked: true,
    caption: 'Pipeline wave barrel glowing under Hawaiian sunset 🏄‍♂️🌊 Paradise found.',
    comments: [],
    isBookmarked: true
  }
];

export const initialPosts: Post[] = ALL_POST_POOL.slice(0, 10);


export const initialStories: Story[] = [
  {
    id: 'story_user',
    username: 'Your story',
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600',
    mediaUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1080',
    timestamp: '45m ago',
    hasUnseen: false,
    isUserStory: true
  },
  {
    id: 'story_prime',
    username: 'Prime Brains | ...',
    userAvatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=200',
    mediaUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1080',
    timestamp: '1h ago',
    hasUnseen: true,
    badgeType: 'play'
  },
  {
    id: 'story_swuro',
    username: "it's me swuro",
    userAvatar: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&q=80&w=200',
    mediaUrl: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=1080',
    timestamp: '3h ago',
    hasUnseen: true,
    badgeType: 'user'
  },
  {
    id: 'story_aisha',
    username: 'Nmadu Aisha',
    userAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200',
    mediaUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1080',
    timestamp: '5h ago',
    hasUnseen: false,
    badgeType: 'user'
  }
];

export const initialDMThreads: DMThread[] = [
  {
    id: 'chat_devin',
    chatName: 'Devin Jatho',
    chatAvatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200',
    isVerified: true,
    isOnline: false,
    lastActive: 'Active 3w ago',
    subtext: 'Sent a message • 3w',
    messages: [
      {
        id: 'm_devin_1',
        sender: 'them',
        type: 'text',
        content: 'Hey! Check out my new project 🚀',
        timestamp: '3w',
        isRead: true
      }
    ]
  },
  {
    id: 'chat_mx',
    chatName: 'MX Cyber Hub',
    chatAvatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=200',
    isVerified: false,
    isOnline: true,
    lastActive: 'Active today',
    subtext: 'Active today',
    messages: [
      {
        id: 'm_mx_1',
        sender: 'them',
        type: 'text',
        content: 'Empowering digital safety and cybersecurity worldwide.',
        timestamp: 'Today',
        isRead: true
      }
    ]
  },
  {
    id: 'chat_kriss',
    chatName: 'Kriss Stephanie P',
    chatAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    isVerified: false,
    isOnline: false,
    lastActive: 'Active 31w ago',
    subtext: 'Hola, si dime • 31w',
    messages: [
      {
        id: 'm_kriss_1',
        sender: 'them',
        type: 'text',
        content: 'Hola, si dime',
        timestamp: '31w',
        isRead: true
      }
    ]
  },
  {
    id: 'chat_sally',
    chatName: 'Sally🖤🤭',
    chatAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200',
    isVerified: false,
    isOnline: false,
    lastActive: 'Active 39w ago',
    subtext: 'Hello • 39w',
    messages: [
      {
        id: 'm_sally_1',
        sender: 'them',
        type: 'text',
        content: 'Hello 🖤',
        timestamp: '39w',
        isRead: true
      }
    ]
  },
  {
    id: 'chat_insta',
    chatName: 'Instagram User',
    chatAvatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
    isVerified: false,
    isOnline: false,
    lastActive: 'Active 48w ago',
    subtext: 'Sent a message • 48w',
    messages: [
      {
        id: 'm_insta_1',
        sender: 'them',
        type: 'text',
        content: 'Sent a message',
        timestamp: '48w',
        isRead: true
      }
    ]
  }
];

export const initialNotifications: NotificationItem[] = [
  {
    id: 'notif_1',
    type: 'like',
    actorUsername: 'kai_travels',
    actorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    message: 'liked your post.',
    targetMediaUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=200',
    timestamp: '2m',
    isRead: false
  },
  {
    id: 'notif_2',
    type: 'comment',
    actorUsername: 'sora_design',
    actorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    message: 'commented: "Adding this to my 2026 bucket list right now 🇯🇵"',
    targetMediaUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=200',
    timestamp: '1h',
    isRead: false
  },
  {
    id: 'notif_3',
    type: 'follow',
    actorUsername: 'vogue_travel',
    actorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    message: 'started following you.',
    timestamp: '3h',
    isFollowingBack: true,
    isRead: true
  },
  {
    id: 'notif_4',
    type: 'mention',
    actorUsername: 'mountain_seeker',
    actorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    message: 'mentioned you in a story.',
    targetMediaUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=200',
    timestamp: '1d',
    isRead: true
  },
  {
    id: 'notif_5',
    type: 'like',
    actorUsername: 'elena_v',
    actorAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200',
    message: 'liked your comment: "Thanks Kai! Spent 3 days..."',
    timestamp: '2d',
    isRead: true
  }
];

export const initialExploreGrid: ExploreItem[] = [
  {
    id: 'exp_1',
    mediaUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=600',
    type: 'image',
    likesCount: 12400,
    commentsCount: 310
  },
  {
    id: 'exp_2',
    mediaUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=600',
    type: 'reel',
    likesCount: 45200,
    commentsCount: 1120
  },
  {
    id: 'exp_3',
    mediaUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=600',
    type: 'image',
    likesCount: 9800,
    commentsCount: 204
  },
  {
    id: 'exp_4',
    mediaUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=600',
    type: 'image',
    likesCount: 18900,
    commentsCount: 540
  },
  {
    id: 'exp_5',
    mediaUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=600',
    type: 'reel',
    likesCount: 88100,
    commentsCount: 2400
  },
  {
    id: 'exp_6',
    mediaUrl: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=600',
    type: 'image',
    likesCount: 15400,
    commentsCount: 412
  },
  {
    id: 'exp_7',
    mediaUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=600',
    type: 'image',
    likesCount: 23100,
    commentsCount: 890
  },
  {
    id: 'exp_8',
    mediaUrl: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=600',
    type: 'reel',
    likesCount: 31000,
    commentsCount: 750
  },
  {
    id: 'exp_9',
    mediaUrl: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=600',
    type: 'image',
    likesCount: 14200,
    commentsCount: 380
  }
];

export const PRESET_PROFILES = [
  {
    name: 'Travel & Lifestyle Influencer',
    profile: {
      username: 'nomad_sophia',
      displayName: 'Sophia Chen 🌿',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600',
      bio: 'Slow travel & sustainable living 🌎\nBali ✈️ Amalfi ✈️ Santorini\n✨ 250k+ Youtube family\n📩 colabs: sophia@nomadlife.com',
      website: 'https://youtube.com/@nomadsophia',
      postsCount: 310,
      followersCount: 485000,
      followingCount: 620,
      isVerified: true,
      category: 'Digital Creator'
    }
  },
  {
    name: 'Tech Founder & Builder',
    profile: {
      username: 'david_builds',
      displayName: 'David Miller',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600',
      bio: 'Building AI tools @ NextGen ⚡\nIndie hacker | Ex-Google\nWriting about code, startups & coffee ☕',
      website: 'https://davidmiller.dev',
      postsCount: 88,
      followersCount: 52400,
      followingCount: 310,
      isVerified: true,
      category: 'Entrepreneur'
    }
  },
  {
    name: 'Minimalist Street Artist',
    profile: {
      username: 'mono_art_lab',
      displayName: 'MONO Studio',
      avatarUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=600',
      bio: 'Monochrome geometry & physical prints 🖤\nExhibitions in Berlin & London\nNew drop available now ↓',
      website: 'https://monoartlab.com/store',
      postsCount: 64,
      followersCount: 92100,
      followingCount: 180,
      isVerified: false,
      category: 'Artist'
    }
  }
];
