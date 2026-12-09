import { VacancyRecord } from '../types/vacancy';

export interface DiscoverImageInfo {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export function getDiscoverImage(vacancy: VacancyRecord): DiscoverImageInfo {
  if (vacancy.id === 'yuva-sambal-yojana-2026') {
    return {
      src: '/src/assets/images/yojana_yuva_sambal_1796813490639.jpg',
      alt: 'मुख्यमंत्री युवा संबल योजना 2026 — राजस्थान के स्नातक युवा पुस्तकालय में पढ़ाई करते हुए',
      caption: 'मुख्यमंत्री युवा संबल योजना 2026 — पात्रता, मासिक भत्ता एवं ऑनलाइन आवेदन गाइड',
      width: 1200,
      height: 675,
    };
  }

  if (vacancy.id === 'lado-protsahan-yojana-2026') {
    return {
      src: '/images/discover/lado-protsahan.jpg',
      alt: 'राजस्थान लाडो प्रोत्साहन योजना 2026 — बालिका शिक्षा एवं ₹1 लाख बचत बॉन्ड योजना',
      caption: 'राजस्थान लाडो प्रोत्साहन योजना 2026 — 7 किश्तों में ₹1,00,000 सहायता का पूरा विवरण',
      width: 1200,
      height: 675,
    };
  }

  if (vacancy.id === 'kalibai-scooty-yojana-2026') {
    return {
      src: '/images/discover/kalibai-scooty.jpg',
      alt: 'कालीबाई भील मेधावी छात्रा स्कूटी योजना 2026 — कॉलेज छात्राओं के लिए मुफ्त स्कूटी योजना',
      caption: 'कालीबाई भील मेधावी छात्रा स्कूटी योजना 2026 — मेरिट कटऑफ एवं ऑनलाइन आवेदन प्रक्रिया',
      width: 1200,
      height: 675,
    };
  }

  if (vacancy.id === 'palanhar-yojana-2026') {
    return {
      src: '/src/assets/images/yojana_palanhar_edu_1796813492791.jpg',
      alt: 'राजस्थान पालनहार योजना 2026 — स्कूल में पढ़ाई करते राजस्थान के छात्र-छात्राएँ',
      caption: 'राजस्थान पालनहार योजना 2026 — बच्चों की शिक्षा और पालन-पोषण हेतु मासिक आर्थिक सहायता',
      width: 1200,
      height: 675,
    };
  }

  if (vacancy.id === 'maa-ayushman-yojana-2026') {
    return {
      src: '/src/assets/images/yojana_maa_health_1796813493103.jpg',
      alt: 'मुख्यमंत्री आयुष्मान आरोग्य योजना (MAA) 2026 — राजस्थान में परिवार को निःशुल्क चिकित्सा परामर्श',
      caption: 'मुख्यमंत्री आयुष्मान आरोग्य योजना (MAA) 2026 — ₹25 लाख कैशलेस इलाज व ई-कार्ड जानकारी',
      width: 1200,
      height: 675,
    };
  }

  if (vacancy.id === 'cm-kisan-samman-nidhi-raj-2026') {
    return {
      src: '/src/assets/images/yojana_kisan_nidhi_1796813493421.jpg',
      alt: 'राजस्थान मुख्यमंत्री किसान सम्मान निधि योजना 2026 — सरसों और गेहूं के खेत में राजस्थानी किसान',
      caption: 'मुख्यमंत्री किसान सम्मान निधि योजना राजस्थान 2026 — सालाना ₹9,000 सहायता व किस्त स्टेटस',
      width: 1200,
      height: 675,
    };
  }

  if (
    vacancy.category === 'result' ||
    vacancy.category === 'admit-card' ||
    vacancy.category === 'answer-key' ||
    vacancy.category === 'admission'
  ) {
    return {
      src: '/images/discover/exam-result.jpg',
      alt: `${vacancy.shortTitle} — Rajasthan aspirants checking official exam notification and updates`,
      caption: `${vacancy.shortTitle} — Official Dates, Verification & Important Links`,
      width: 1200,
      height: 675,
    };
  }

  return {
    src: '/images/discover/rajasthan-jobs.jpg',
    alt: `${vacancy.shortTitle} — Rajasthan Government recruitment department notification`,
    caption: `${vacancy.shortTitle} — Official Recruitment Notification & Online Application`,
    width: 1200,
    height: 675,
  };
}
