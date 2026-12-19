import { StyleItem, CharacterItem } from '../types';

export const INITIAL_STYLES: StyleItem[] = [
  {
    id: 'style-1',
    name: 'ربات قهرمان سایبرپانک',
    category: 'gaming',
    previewUrl: '/__l5e/assets-v1/d020c4ee-6d67-45a9-9b78-5888ba632b03/prototype-gaming.jpg',
    description: 'کاراکتر گیمینگ حرفه‌ای با زره نئونی، جزئیات مکانیکی دقیق و کلاه‌خود پیشرفته مناسب برای بازی‌های مسابقه‌ای.',
    promptTemplate: 'Cyberpunk hero robot warrior, glowing neon accents, 4k esports render, intricate armor, dramatic lighting'
  },
  {
    id: 'style-2',
    name: 'اژدهای کوچک فانتزی',
    category: 'fantasy',
    previewUrl: '/__l5e/assets-v1/d020c4ee-6d67-45a9-9b78-5888ba632b03/prototype-gaming.jpg',
    description: 'کاراکتر بامزه و جذاب فانتزی با بال‌های رنگی و چشم‌های بزرگ مناسب برای انیمیشن‌های آموزشی نوجوانان.',
    promptTemplate: 'Cute baby dragon fantasy character, vibrant colors, big expressive eyes, friendly expression, 3d pixar style'
  },
  {
    id: 'style-3',
    name: 'روباه تجاری ماسکوت',
    category: 'business',
    previewUrl: '/__l5e/assets-v1/d020c4ee-6d67-45a9-9b78-5888ba632b03/prototype-gaming.jpg',
    description: 'ماسکوت حرفه‌ای و هوشمند تجاری با کت و شلوار شیک، لبخند مطمئن مناسب برای برندینگ استارتاپ‌ها.',
    promptTemplate: 'Smart business fox mascot wearing stylish suit, modern corporate branding, friendly and professional, vector 3d'
  },
  {
    id: 'style-4',
    name: 'شوالیه انیمه‌ای نئونی',
    category: 'animation',
    previewUrl: '/__l5e/assets-v1/d020c4ee-6d67-45a9-9b78-5888ba632b03/prototype-gaming.jpg',
    description: 'سبک انیمه مدرن ژاپنی با شمشیر نورانی و افکت‌های بصری خیره‌کننده مناسب برای کمیک و استریم.',
    promptTemplate: 'Anime cyberpunk knight, glowing sword, dynamic action pose, cinematic studio lighting, masterpiece'
  },
  {
    id: 'style-5',
    name: 'گربه جادویی فضایی',
    category: 'gaming',
    previewUrl: '/__l5e/assets-v1/d020c4ee-6d67-45a9-9b78-5888ba632b03/prototype-gaming.jpg',
    description: 'گربه فضایی بازیگوش با کلاه‌خود شیشه‌ای و هدفون استودیویی مناسب برای گیمرها و پادکسترها.',
    promptTemplate: 'Space cat gamer with helmet and neon headphones, cute sci-fi pet, vibrant gaming room background'
  },
  {
    id: 'style-6',
    name: 'مشاور دیجیتال هوشمند',
    category: 'business',
    previewUrl: '/__l5e/assets-v1/d020c4ee-6d67-45a9-9b78-5888ba632b03/prototype-gaming.jpg',
    description: 'کاراکتر سه بعدی مینیمال با هولوگرام‌های مالی مناسب برای ارائه خدمات مالی و فناوری.',
    promptTemplate: 'Minimalist 3d digital advisor character holding holographic charts, clean tech corporate palette'
  }
];

export const INITIAL_CHARACTERS: CharacterItem[] = [
  {
    id: 'char-1',
    title: 'ربات آلفا گارد',
    style: 'ربات قهرمان سایبرپانک',
    prompt: 'یک ربات جنگجو با زره آبی و نورپردازی نئونی برای بازی اکشن',
    imageUrl: '/__l5e/assets-v1/d020c4ee-6d67-45a9-9b78-5888ba632b03/prototype-gaming.jpg',
    isBusiness: false,
    likesCount: 34,
    userName: 'سارا (نوجوان خلاق)'
  },
  {
    id: 'char-2',
    title: 'اژدهای آتشین لوسی',
    style: 'اژدهای کوچک فانتزی',
    prompt: 'بچه اژدهای بامزه با بال‌های بنفش و لبخند دوست‌داشتنی',
    imageUrl: '/__l5e/assets-v1/d020c4ee-6d67-45a9-9b78-5888ba632b03/prototype-gaming.jpg',
    isBusiness: false,
    likesCount: 52,
    userName: 'علی (هنرجوی انیمیشن)'
  },
  {
    id: 'char-3',
    title: 'روباه استارتاپ مکس',
    style: 'روباه تجاری ماسکوت',
    prompt: 'ماسکوت مدرن با کراوات صورتی برای برندینگ پلتفرم آموزشی',
    imageUrl: '/__l5e/assets-v1/d020c4ee-6d67-45a9-9b78-5888ba632b03/prototype-gaming.jpg',
    isBusiness: true,
    likesCount: 89,
    userName: 'شرکت فناوران نوین'
  },
  {
    id: 'char-4',
    title: 'شوالیه کهکشانی آریا',
    style: 'شوالیه انیمه‌ای نئونی',
    prompt: 'قهرمان شجاع با شمشیر نوری در فضای سایبرپانک',
    imageUrl: '/__l5e/assets-v1/d020c4ee-6d67-45a9-9b78-5888ba632b03/prototype-gaming.jpg',
    isBusiness: false,
    likesCount: 41,
    userName: 'امیرحسین'
  }
];

export const INITIAL_PLANS: PlanItem[] = [
  {
    id: 'plan-free',
    name: 'پلن رایگان (Starter)',
    price: 0,
    currency: 'IRT',
    interval: 'ماهانه',
    description: 'مناسب برای شروع یادگیری و آشنایی با ساخت کاراکترهای هوش مصنوعی',
    features: [
      '۵ تولید کاراکتر در ماه',
      'دسترسی به استایل‌های پایه',
      'خروجی استاندارد وب',
      'پشتیبانی جامعه'
    ]
  },
  {
    id: 'plan-pro',
    name: 'پلن نوجوان خلاق (Pro)',
    price: 490000,
    currency: 'IRT',
    interval: 'ماهانه',
    description: 'مخصوص نوجوانان علاقه‌مند به گیم، انیمیشن و استریمینگ حرفه‌ای',
    features: [
      'تولید نامحدود کاراکتر با هوش مصنوعی',
      'دسترسی کامل به تمام استایل‌های انیمه‌ای و گیمی',
      'خروجی باکیفیت 4K و پکیج‌های موشن',
      'ذخیره ابری آثار در گالری اختصاصی'
    ]
  },
  {
    id: 'plan-business',
    name: 'پلن کسب‌وکار (Business)',
    price: 1490000,
    currency: 'IRT',
    interval: 'ماهانه',
    description: 'ویژه استارتاپ‌ها، طراحان و کسب‌وکارهای کوچک برای ماسکوت‌سازی و برندینگ',
    features: [
      'حق نشر تجاری کامل آثار و ماسکوت‌ها',
      'تولید ماسکوت‌های اختصاصی کسب‌وکار',
      'خروجی‌های وکتور و لایه‌باز',
      'پشتیبانی اختصاصی و تاییدیه مدیر'
    ]
  }
];

export const initialStyles = INITIAL_STYLES;
export const initialCharacters = INITIAL_CHARACTERS;
export const INITIAL_PLANS = INITIAL_PLANS;
export const initialPlans = INITIAL_PLANS;
