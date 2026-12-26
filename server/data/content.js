/*
  Seed content for the portfolio API.
  Every update, photo and press item here comes from Rameshwar Katre's public
  Instagram (@rameshwarkatre), his Facebook page, or ETV Bharat / Public MP
  coverage. Nothing is invented.
*/

const IG = "https://www.instagram.com/rameshwarkatre/";
const ETV =
  "https://www.etvbharat.com/hi/state/balaghat-children-death-social-workers-helped-and-awareness-baiga-tribal-mindset-shift-hospitals-mps26091802146";

export const seedContent = {
  social: {
    instagram: { handle: "@rameshwarkatre", followers: "2,801", url: IG },
    facebook: {
      handle: "rameshwar.katre.5",
      followers: "8,000+",
      url: "https://www.facebook.com/rameshwar.katre.5/",
    },
  },

  updates: [
    {
      id: "volleyball-katrahatola",
      date: "2026-12-25",
      dateLabel: { hi: "25 दिसंबर 2026", en: "25 December 2026" },
      tag: "youth",
      title: {
        hi: "कटरहाटोला में 32वीं वॉलीबॉल प्रतियोगिता",
        en: "32nd volleyball tournament in Katrahatola",
      },
      text: {
        hi: "परसवाड़ा के ग्राम बोदा के आश्रित ग्राम कटरहाटोला में विगत 32 वर्षों से लगातार आयोजित हो रही वॉलीबॉल प्रतियोगिता में साथियों के साथ शामिल हुए। इसमें राज्य स्तरीय और स्थानीय टीमों ने उत्साह से भाग लिया।",
        en: "Joined companions at the volleyball tournament in Katrahatola, an attached village of Boda in Paraswada, held without a break for 32 years. State-level and local teams took part.",
      },
      img: "/assets/img/ig/volleyball-katrahatola.jpg",
      link: "https://www.instagram.com/rameshwarkatre/reel/DhX4MaWh1a_/",
    },
    {
      id: "cricket-auction",
      date: "2026-12-24",
      dateLabel: { hi: "24 दिसंबर 2026", en: "24 December 2026" },
      tag: "youth",
      title: {
        hi: "राजा भोज क्रिकेट लीग की नीलामी में शिरकत",
        en: "Raja Bhoj cricket league auction",
      },
      text: {
        hi: "बालाघाट में राजा भोज क्रिकेट प्रीमियर लीग के ऑक्शन में शामिल होने का अवसर मिला। यह प्रतियोगिता इस वर्ष अपने तीसरे वर्ष में प्रवेश कर रही है।",
        en: "Attended the auction of the Raja Bhoj Cricket Premier League in Balaghat. The tournament is now in its third year.",
      },
      img: "/assets/img/ig/cricket-auction.jpg",
      link: "https://www.instagram.com/rameshwarkatre/reel/DhVW6jYT4Gh/",
    },
    {
      id: "bpl-launch",
      date: "2026-12-22",
      dateLabel: { hi: "22 दिसंबर 2026", en: "22 December 2026" },
      tag: "youth",
      title: {
        hi: "बैहर प्रीमियर लीग के शुभारंभ पर बधाई",
        en: "Greetings at the launch of Baihar Premier League",
      },
      text: {
        hi: "बैहर में विगत 13 वर्षों से आयोजित हो रही बैहर प्रीमियर लीग (BPL) के शुभारंभ पर आयोजन समिति को बधाई दी और युवाओं को मंच देने वाली इस पहल की सराहना की।",
        en: "Congratulated the organising committee at the launch of the Baihar Premier League (BPL), held in Baihar for 13 years, and praised the platform it gives young players.",
      },
      img: "/assets/img/ig/bpl-launch.jpg",
      link: "https://www.instagram.com/rameshwarkatre/reel/DhQS_pXBvN0/",
    },
    {
      id: "amol-volleyball",
      date: "2026-12-22",
      dateLabel: { hi: "22 दिसंबर 2026", en: "22 December 2026" },
      tag: "youth",
      title: {
        hi: "चिलोरा के अमोल का राष्ट्रीय वॉलीबॉल में चयन",
        en: "Amol from Chilorha selected for national volleyball",
      },
      text: {
        hi: "बिरसा तहसील के ग्राम चिलोरा के खिलाड़ी अमोल सोनवाने ने राज्य स्तरीय प्रतियोगिता में पहला स्थान पाकर 4 से 8 जनवरी तक प्रयागराज में होने वाली राष्ट्रीय प्रतियोगिता में जगह बनाई।",
        en: "Amol Sonwane from Chilorha in Birsa tehsil topped the state-level competition and will represent Balaghat at the national tournament in Prayagraj from 4 to 8 January.",
      },
      img: "/assets/img/ig/amol-volleyball.jpg",
      link: "https://www.instagram.com/rameshwarkatre/p/DhQVH51pmE5/",
    },
    {
      id: "cricket-kukda",
      date: "2026-12-21",
      dateLabel: { hi: "21 दिसंबर 2026", en: "21 December 2026" },
      tag: "contact",
      title: {
        hi: "कुकड़ा में क्रिकेट टूर्नामेंट में शिरकत",
        en: "Cricket tournament in Kukda",
      },
      text: {
        hi: "परसवाड़ा के चांगोटोला क्षेत्र के ग्राम कुकड़ा में कई वर्षों से आयोजित हो रहे क्रिकेट टूर्नामेंट में ग्राम सरपंच और साथियों के साथ शामिल हुए।",
        en: "Attended the long-running cricket tournament in Kukda village of Changotola, Paraswada, along with the village sarpanch and local companions.",
      },
      img: "/assets/img/ig/cricket-kukda.jpg",
      link: "https://www.instagram.com/rameshwarkatre/reel/DhNogfwhWK7/",
    },
    {
      id: "bhopal-meeting",
      date: "2026-11-27",
      dateLabel: { hi: "27 नवंबर 2026", en: "27 November 2026" },
      tag: "contact",
      title: {
        hi: "भोपाल में वॉलीबॉल संघ अध्यक्ष से भेंट",
        en: "Meeting with volleyball association president in Bhopal",
      },
      text: {
        hi: "भोपाल में वॉलीबॉल संघ के प्रदेश अध्यक्ष श्री कार्तिकेय शिवराज सिंह चौहान से भेंट की और परसवाड़ा के ग्राम चीनी में 45 वर्षों से हो रहे वॉलीबॉल टूर्नामेंट के समापन समारोह में उन्हें आमंत्रित किया।",
        en: "Met the state president of the volleyball association, Shri Kartikeya Shivraj Singh Chauhan, in Bhopal and invited him to the closing ceremony of the 45-year-old volleyball tournament in Chini, Paraswada.",
      },
      img: "/assets/img/ig/bhopal-meeting.jpg",
      link: "https://www.instagram.com/rameshwarkatre/reel/DgPvQaDAxdR/",
    },
    {
      id: "baiga-health-support",
      date: "2026-09-18",
      dateLabel: { hi: "18 सितंबर 2026", en: "18 September 2026" },
      tag: "seva",
      title: {
        hi: "बैगा बच्चों के इलाज में सहयोग, ETV Bharat में खबर",
        en: "Help for Baiga children's treatment, covered by ETV Bharat",
      },
      text: {
        hi: "बिरसा, सोनगुड्डा और बिठली के उपस्वास्थ्य केंद्रों तथा बैहर सामुदायिक स्वास्थ्य केंद्र में मरीजों व परिवारों से मिलकर जरूरतमंद परिवारों के लिए भोजन, नाश्ता और राशन की व्यवस्था की।",
        en: "Visited the sub-health centres at Birsa, Songudda and Bithli and the Baihar Community Health Centre, met patients and families, and arranged food, breakfast and rations for needy families.",
      },
      img: "/assets/img/press/etv-group.jpg",
      link: ETV,
      credit: "ETV Bharat",
    },
    {
      id: "health-trust",
      date: "2026-09-16",
      dateLabel: { hi: "16 सितंबर 2026", en: "16 September 2026" },
      tag: "seva",
      title: {
        hi: "अस्पतालों तक बढ़ा भरोसा",
        en: "Growing trust in hospitals",
      },
      text: {
        hi: "जो परिवार पहले बच्चों को अस्पताल लाने में संकोच करते थे, अब वे स्वयं उपचार के लिए पहुँच रहे हैं। मरीजों और परिवारों से मुलाकात में यही बदलाव सबसे संतोषजनक रहा।",
        en: "Families who earlier hesitated to bring children to hospital are now coming forward for treatment. This change was the most satisfying part of meeting patients and their families.",
      },
      img: "/assets/img/ig/health-awareness.jpg",
      link: "https://www.instagram.com/rameshwarkatre/reel/DdX5YIVs6YJ/",
    },
    {
      id: "koraka-baiga",
      date: "2026-08-20",
      dateLabel: { hi: "20 अगस्त 2026", en: "20 August 2026" },
      tag: "village",
      title: {
        hi: "कोरका की बैगा बस्ती में स्वास्थ्य सामग्री वितरण",
        en: "Health supplies distributed in Koraka Baiga hamlet",
      },
      text: {
        hi: "दक्षिण बैहर के ग्राम कोरका की बैगा बस्ती में मच्छरदानी, साबुन और बच्चों के कपड़े वितरित किए तथा स्वास्थ्य, सफाई और समय पर इलाज पर ग्रामीणों से बातचीत की।",
        en: "Distributed mosquito nets, soap and clothes for children in the Baiga hamlet of Koraka, south Baihar, and talked with villagers about health, hygiene and timely treatment.",
      },
      img: "/assets/img/ig/koraka-baiga.jpg",
      link: "https://www.instagram.com/rameshwarkatre/reel/DcQ3wL7P5RW/",
    },
  ],

  gallery: [
    {
      id: "g-etv-group",
      img: "/assets/img/press/etv-group.jpg",
      tag: "seva",
      wide: true,
      caption: {
        hi: "स्वास्थ्य केंद्र में मरीजों के परिवारों के साथ",
        en: "With patients' families at a health centre",
      },
      credit: "ETV Bharat",
    },
    {
      id: "g-etv-ration",
      img: "/assets/img/press/etv-ration.jpg",
      tag: "seva",
      wide: true,
      caption: {
        hi: "राशन सामग्री की व्यवस्था",
        en: "Arranging ration supplies",
      },
      credit: "ETV Bharat",
    },
    {
      id: "g-etv-ward",
      img: "/assets/img/press/etv-ward.jpg",
      tag: "seva",
      wide: true,
      caption: {
        hi: "अस्पताल में भर्ती बच्चों का हाल जानते हुए",
        en: "Checking on children admitted in hospital",
      },
      credit: "ETV Bharat",
    },
    {
      id: "g-volleyball",
      img: "/assets/img/ig/volleyball-katrahatola.jpg",
      tag: "youth",
      caption: {
        hi: "कटरहाटोला में 32वीं वॉलीबॉल प्रतियोगिता",
        en: "32nd volleyball tournament at Katrahatola",
      },
    },
    {
      id: "g-bpl",
      img: "/assets/img/ig/bpl-launch.jpg",
      tag: "youth",
      caption: {
        hi: "बैहर प्रीमियर लीग के शुभारंभ पर",
        en: "At the launch of Baihar Premier League",
      },
    },
    {
      id: "g-auction",
      img: "/assets/img/ig/cricket-auction.jpg",
      tag: "youth",
      caption: {
        hi: "राजा भोज क्रिकेट लीग की नीलामी",
        en: "At the Raja Bhoj cricket league auction",
      },
    },
    {
      id: "g-koraka",
      img: "/assets/img/ig/koraka-baiga.jpg",
      tag: "village",
      caption: {
        hi: "कोरका की बैगा बस्ती में सेवा कार्य",
        en: "Service work in Koraka's Baiga hamlet",
      },
    },
    {
      id: "g-bhopal",
      img: "/assets/img/ig/bhopal-meeting.jpg",
      tag: "contact",
      caption: {
        hi: "भोपाल में वॉलीबॉल संघ अध्यक्ष से भेंट",
        en: "Meeting with the volleyball association president in Bhopal",
      },
    },
  ],

  press: [
    {
      id: "p-etv",
      source: "ETV Bharat",
      date: "18 सितंबर 2026",
      dateEn: "18 September 2026",
      title: {
        hi: "मौत से टूटे बैगाओं को जोड़ने चुपके से बालाघाट आई युवा टोली, आदिवासियों को मिली नई रोशनी",
        en: "A young team reaches Balaghat's Baiga villages, rebuilding trust in health care",
      },
      excerpt: {
        hi: "करीब 15 साल से बैगा अंचल के लोगों के बीच काम कर रहे रामेश्वर कटरे और उनके साथियों की पहल से अस्पतालों तक भरोसा लौट रहा है।",
        en: "Rameshwar Katre and his companions have worked among the Baiga communities for nearly 15 years. Their effort is bringing families back to hospitals.",
      },
      url: ETV,
    },
    {
      id: "p-publicmp",
      source: "Public MP",
      date: "18 सितंबर 2026",
      dateEn: "18 September 2026",
      title: {
        hi: "परसवाड़ा के समाजसेवी रामेश्वर कटरे ने प्रभावित परिवारों को भोजन और राशन से जोड़ा",
        en: "Paraswada's social worker Rameshwar Katre helps affected families with food and rations",
      },
      excerpt: {
        hi: "17 सितंबर को बिरसा, सोनगुड्डा, बिठली के उपस्वास्थ्य केंद्रों और बैहर सामुदायिक स्वास्थ्य केंद्र में जाकर मरीजों व परिवारों से मुलाकात की।",
        en: "On 17 September he visited the sub-health centres at Birsa, Songudda and Bithli and the Baihar Community Health Centre, meeting patients and families.",
      },
      url: "https://www.youtube.com/watch?v=Fa-s01HGPWw",
    },
  ],

  tags: {
    youth: { hi: "युवा और खेल", en: "Youth and Sports" },
    seva: { hi: "समाजसेवा", en: "Social Service" },
    contact: { hi: "जनसंपर्क", en: "Public Contact" },
    village: { hi: "ग्राम भ्रमण", en: "Village Visits" },
  },
};
