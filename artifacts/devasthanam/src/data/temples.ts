export interface Temple {
  id: string;
  name: string;
  state: string;
  city: string;
  description: string;
  longDescription: string;
  deity: string;
  architecturalStyle: string;
  story: string;
  architectureDetails: string;
  timings: string;
  entryFee: string;
  dressCode: string;
  accessibility: string;
  festivals: { name: string; description: string; month: string }[];
  tips: string[];
  nearbyAttractions: string[];
  latitude: number;
  longitude: number;
  images: string[];
  featured: boolean;
  popularity: number;
}

export const temples: Temple[] = [
  // ── ANDHRA PRADESH ──────────────────────────────────────────────
  {
    id: "tirumala-venkateswara",
    name: "Tirumala Venkateswara Temple",
    state: "Andhra Pradesh",
    city: "Tirupati",
    description: "The world's most visited and wealthiest religious institution, perched atop the sacred Tirumala Hills.",
    longDescription: "Sri Venkateswara Temple atop Tirumala is the richest and most visited temple on Earth. Millions of devotees from across the globe climb the Seven Hills or take a bus to seek the blessings of Lord Venkateswara, a form of Vishnu believed to grant any sincere wish.",
    deity: "Venkateswara (Vishnu)",
    architecturalStyle: "Dravidian",
    story: "Legend says Lord Vishnu descended to Earth at Tirumala to fulfill a promise to Goddess Lakshmi. He took a loan from Kubera (god of wealth) to pay for his wedding and still repays it — symbolized by the immense offerings devotees make. Historically, the temple has been patronized by the Pallava, Chola, Vijayanagara, and Mughal emperors.",
    architectureDetails: "The golden Ananda Nilayam vimana is the crown of the temple. The gopuram is adorned with gold and the inner sanctum walls are lined with gold plates. The Pushkarini (sacred tank) and the Ranganayakula Mandapam are architectural highlights.",
    timings: "2:30 AM - 1:30 AM (nearly 24 hours)",
    entryFee: "Free darshan; Special Entry: ₹300",
    dressCode: "Traditional Indian attire strongly preferred. Dhoti and saree are ideal.",
    accessibility: "Lifts and wheelchairs are available for senior citizens and the differently abled.",
    festivals: [
      { name: "Brahmotsavam", description: "9-day grand festival with decorated chariots and deity processions.", month: "September/October" },
      { name: "Vaikunta Ekadasi", description: "The most sacred day; thousands queue for the Vaikunta Dwaram darshan.", month: "December/January" }
    ],
    tips: [
      "Book Divya Darshan tickets online well in advance to avoid very long queues.",
      "Dress in traditional clothing — shorts and sleeveless tops are not permitted.",
      "Many devotees tonsure their heads here as an offering; tonsuring services are organized."
    ],
    nearbyAttractions: ["Akasaganga Teertham", "Papavinasanam Dam", "Sri Vari Museum"],
    latitude: 13.6833,
    longitude: 79.3472,
    images: ["/images/temples/tirumala.png"],
    featured: true,
    popularity: 10
  },
  {
    id: "kanaka-durga",
    name: "Kanaka Durga Temple",
    state: "Andhra Pradesh",
    city: "Vijayawada",
    description: "A powerful shakti shrine atop Indrakeeladri Hill overlooking the Krishna River.",
    longDescription: "The Kanaka Durga Temple is one of the most celebrated Shakti shrines in South India. The goddess is believed to be a swayambhu (self-manifested) deity and is considered the presiding deity of Vijayawada.",
    deity: "Kanaka Durga (Shakti)",
    architecturalStyle: "Dravidian",
    story: "According to local legend, Goddess Durga slew the demon Mahishasura atop this very hill. The sage Indrakeeladri is said to have performed penance here and been blessed with her eternal presence on the hilltop.",
    architectureDetails: "The temple sits dramatically atop Indrakeeladri Hill with the Krishna River flowing below. The sanctum features a golden vimana and an ornate mandapam. Rope-ways connect the hilltop to the town below.",
    timings: "5:00 AM - 1:00 PM, 3:00 PM - 9:30 PM",
    entryFee: "Free; Special Darshan: ₹100",
    dressCode: "Traditional attire preferred. No shorts.",
    accessibility: "Ropeway and stairs available; limited wheelchair access near the sanctum.",
    festivals: [
      { name: "Navaratri", description: "Nine nights of elaborate processions and cultural events drawing lakhs of pilgrims.", month: "September/October" }
    ],
    tips: [
      "Take the ropeway for a stunning view of the Krishna River and Vijayawada city.",
      "Arrive early morning to witness the Suprabhata Seva (morning awakening ceremony).",
      "The temple is especially crowded during Navaratri; plan accordingly."
    ],
    nearbyAttractions: ["Bhavani Island", "Prakasam Barrage", "Undavalli Caves"],
    latitude: 16.5193,
    longitude: 80.6305,
    images: ["/images/temples/kanaka-durga.png"],
    featured: false,
    popularity: 8
  },
  {
    id: "srisailam-mallikarjuna",
    name: "Mallikarjuna Jyotirlinga Temple",
    state: "Andhra Pradesh",
    city: "Srisailam",
    description: "One of the twelve Jyotirlingas, set in a dramatic forested gorge above the Krishna.",
    longDescription: "Srisailam, nestled in the Nallamala forest hills, is home to one of the twelve Jyotirlingas of Shiva and is also counted among the eighteen Shakti Pithas. The combined presence of both is exceedingly rare, making it one of the most sacred sites in the country.",
    deity: "Mallikarjuna (Shiva) and Bhramaramba (Shakti)",
    architecturalStyle: "Dravidian (Vijayanagara)",
    story: "The site is associated with the Pandavas, who are said to have worshipped here. Vijayanagara rulers built the main structure, while the Kakatiya kings made significant contributions. Ancient texts describe Srisailam as 'Shri Parvata', the abode of the divine couple.",
    architectureDetails: "The main temple is a large fortified complex with massive outer walls. The gopuram and the intricate carvings inside the mandapam showcase Vijayanagara artistry. The surrounding forest adds to the deeply mystical atmosphere.",
    timings: "5:30 AM - 3:30 PM, 6:00 PM - 10:00 PM",
    entryFee: "Free; Special tickets available",
    dressCode: "Modest traditional attire. Men must enter the sanctum wearing dhoti.",
    accessibility: "Motorable roads to the town; uneven terrain inside the complex.",
    festivals: [
      { name: "Maha Shivaratri", description: "Grandest celebration with thousands of devotees thronging the hills.", month: "February/March" },
      { name: "Ugadi", description: "Telugu New Year celebrated with elaborate rituals.", month: "March/April" }
    ],
    tips: [
      "The forest road to Srisailam passes through a tiger reserve — be cautious after dark.",
      "Attend the Abhishekam (ritual bathing of the lingam) for a deeply moving experience.",
      "Combine with a visit to the Srisailam Dam viewpoint for a scenic addition to the trip."
    ],
    nearbyAttractions: ["Srisailam Dam", "Akkamahadevi Caves", "Patalaganga"],
    latitude: 16.0724,
    longitude: 78.8686,
    images: ["/images/temples/srisailam.png"],
    featured: false,
    popularity: 7
  },

  // ── ARUNACHAL PRADESH ──────────────────────────────────────────
  {
    id: "parasuram-kund",
    name: "Parasuram Kund",
    state: "Arunachal Pradesh",
    city: "Lohit",
    description: "A sacred river kund deep in the northeastern hills where sins are believed to be washed away.",
    longDescription: "Parasuram Kund is a holy site on the Lohit River in Arunachal Pradesh. Every year on Makar Sankranti, tens of thousands of pilgrims trek to this remote spot to take a dip in the icy waters, believing it washes away all sins.",
    deity: "Parasuram (Vishnu avatar)",
    architecturalStyle: "Natural Shrine",
    story: "According to legend, the sage Parasuram washed his axe here after committing matricide as commanded by his father, and the bloodstains were washed away — cleansing him of his sin. The river is said to have parted to create the kund for him.",
    architectureDetails: "The site is primarily natural — a dramatic gorge where the Lohit River runs fast and clear. A small temple marks the sacred spot, but nature itself forms the architecture of this living shrine.",
    timings: "Open all day (best visited at dawn during Makar Sankranti)",
    entryFee: "Free",
    dressCode: "Warm, modest clothing; trekking gear recommended.",
    accessibility: "Requires a trek through hilly terrain; not suitable for those with mobility challenges.",
    festivals: [
      { name: "Makar Sankranti", description: "Massive annual pilgrimage with lakhs of devotees taking a ritual dip.", month: "January" }
    ],
    tips: [
      "Plan the Makar Sankranti visit well in advance; accommodation is limited in the area.",
      "The surrounding landscape of Arunachal is stunningly beautiful — plan extra days to explore.",
      "Carry all necessary permits as Arunachal Pradesh requires an Inner Line Permit (ILP) for entry."
    ],
    nearbyAttractions: ["Hayuliang", "Tezu", "Lohit Valley scenic drives"],
    latitude: 28.0030,
    longitude: 96.3000,
    images: ["/images/temples/parasuram-kund.png"],
    featured: false,
    popularity: 5
  },

  // ── ASSAM ─────────────────────────────────────────────────────
  {
    id: "kamakhya",
    name: "Kamakhya Temple",
    state: "Assam",
    city: "Guwahati",
    description: "The most powerful Shakti Pitha in India, a tantric temple of immense spiritual energy.",
    longDescription: "Perched atop the Nilachal Hill in Guwahati, the Kamakhya Temple is one of the most revered Shakti Pithas. It is a center of tantric practices and draws tantric priests and devotees from across the subcontinent, especially during the Ambubachi Mela.",
    deity: "Kamakhya (Shakti)",
    architecturalStyle: "Nilachal (Assamese)",
    story: "According to the Sati legend, when Lord Vishnu used his Sudarshana Chakra to dismember the grief-mad Lord Shiva who was carrying Sati's corpse, her yoni (womb) fell on the Nilachal Hill. This spot, representing feminine creative power, became the Kamakhya shrine.",
    architectureDetails: "The unique beehive-shaped shikhara covered with a sloping roof is distinctly Assamese in style. The sanctum houses a natural rock cleft in the shape of a yoni, kept perpetually moist by an underground spring. No idol is worshipped — only the natural formation.",
    timings: "8:00 AM - 1:00 PM, 2:30 PM - 5:30 PM",
    entryFee: "Free; VIP tickets available",
    dressCode: "Modest traditional attire.",
    accessibility: "Motorable road to the hilltop; steps also available. Moderate accessibility.",
    festivals: [
      { name: "Ambubachi Mela", description: "The annual 'menstruation festival' of the goddess — a major tantric gathering drawing millions.", month: "June" },
      { name: "Durga Puja", description: "Grand festivities with traditional Assamese flair.", month: "October" }
    ],
    tips: [
      "Non-Hindus are welcome at the outer premises but may have restricted access to the inner sanctum.",
      "Ambubachi Mela is one of the most extraordinary religious gatherings in the world — plan far in advance.",
      "A visit to the museum near the temple helps understand the tantric traditions."
    ],
    nearbyAttractions: ["Umananda Temple (river island)", "Navagraha Temple", "Brahmaputra River cruise"],
    latitude: 26.1664,
    longitude: 91.7040,
    images: ["/images/temples/kamakhya.png"],
    featured: true,
    popularity: 9
  },
  {
    id: "umananda",
    name: "Umananda Temple",
    state: "Assam",
    city: "Guwahati",
    description: "A Shiva temple on the world's smallest inhabited river island in the Brahmaputra.",
    longDescription: "Umananda Temple sits on the Peacock Island (Bhasmachal) in the middle of the Brahmaputra River. The island is considered one of the smallest inhabited river islands in the world, and the temple adds a deeply spiritual dimension to a boat journey across the great river.",
    deity: "Shiva (Umananda)",
    architecturalStyle: "Assamese Nagara",
    story: "The island is where Lord Shiva is said to have gifted Goddess Uma (Parvati) a playground. It was burned down by the Mughal general Mir Jumla in 1657 and later rebuilt by the Ahom king Sukhrungphaa.",
    architectureDetails: "Built in the Ahom style with a curvilinear shikhara, the small temple complex is surrounded by golden langurs (rare monkeys) that roam the island freely.",
    timings: "7:00 AM - 5:00 PM",
    entryFee: "Ferry cost: ₹20-₹50",
    dressCode: "Modest casual clothing.",
    accessibility: "Requires a short boat ride; steps on the island are steep.",
    festivals: [
      { name: "Maha Shivaratri", description: "Boat processions and all-night devotional singing.", month: "February/March" }
    ],
    tips: [
      "Hire a local boat from the Umananda Ghat for a scenic river crossing.",
      "Watch out for the golden langurs — they are protected and very friendly.",
      "Combine with a Brahmaputra sunset cruise for an unforgettable evening."
    ],
    nearbyAttractions: ["Kamakhya Temple", "Srimanta Sankardev Kalakshetra", "Assam State Museum"],
    latitude: 26.1872,
    longitude: 91.7494,
    images: ["/images/temples/umananda.png"],
    featured: false,
    popularity: 6
  },

  // ── BIHAR ─────────────────────────────────────────────────────
  {
    id: "mahabodhi",
    name: "Mahabodhi Temple",
    state: "Bihar",
    city: "Bodh Gaya",
    description: "A UNESCO World Heritage Site — the spot where Gautama Buddha attained enlightenment.",
    longDescription: "The Mahabodhi Temple marks the most sacred site in Buddhism: the place where Siddhartha Gautama meditated under the Bodhi Tree and attained enlightenment. Pilgrims from Japan, Sri Lanka, Thailand, Tibet, and the world over come to meditate and pay homage.",
    deity: "Lord Buddha",
    architecturalStyle: "Early Indian Buddhist",
    story: "Siddhartha Gautama arrived at this spot, vowed not to rise until he found the truth, and meditated for 49 days. Under the Pipal tree — now represented by a direct descendant of the original Bodhi tree — he became the Buddha. Emperor Ashoka built the first temple here in the 3rd century BCE.",
    architectureDetails: "The main temple tower rises 55 meters in a pyramidal shikhara style, one of the earliest examples of this form. Surrounding it are the Vajrasana (diamond throne), the Bodhi Tree enclosure, the Animesh Lochana shrine, and the Ratnachankrama (jewel promenade).",
    timings: "5:00 AM - 9:00 PM",
    entryFee: "₹40 for Indians, ₹200 for foreigners",
    dressCode: "Modest clothing; shoes must be removed. Silence is deeply appreciated.",
    accessibility: "Fully accessible; paths are paved and wheelchairs can be arranged.",
    festivals: [
      { name: "Buddha Purnima (Vesak)", description: "Global Buddhist festival marking the Buddha's birth, enlightenment, and death.", month: "April/May" },
      { name: "Kagyu Monlam", description: "Tibetan prayer festival with thousands of monks.", month: "January" }
    ],
    tips: [
      "Meditate under the Bodhi tree at dawn for an extraordinarily peaceful experience.",
      "Visit during the Buddhist festivals when monks from across Asia fill the complex.",
      "The Archaeological Museum nearby has exquisite ancient Buddhist sculptures."
    ],
    nearbyAttractions: ["Dungeshwari Cave Temples", "Vishnupad Temple", "Nalanda University ruins"],
    latitude: 24.6961,
    longitude: 84.9912,
    images: ["/images/temples/mahabodhi.png"],
    featured: true,
    popularity: 9
  },
  {
    id: "vishnupad",
    name: "Vishnupad Temple",
    state: "Bihar",
    city: "Gaya",
    description: "A sacred Vishnu temple marking a footprint of Lord Vishnu carved in rock.",
    longDescription: "The Vishnupad Temple in Gaya stands on the banks of the Falgu River and enshrines the footprint of Lord Vishnu imprinted on solid rock. It is one of the most important pilgrimage sites for Hindus performing Pind Daan (ancestral rituals).",
    deity: "Vishnu",
    architecturalStyle: "Nagara",
    story: "The footprint is believed to be where Lord Vishnu crushed the demon Gayasura under his foot. The demon's wish was to become so sacred that anyone who touched him would be liberated — hence Gaya became a tirtha for ancestral rites.",
    architectureDetails: "The current temple was built by Ahilyabai Holkar of Indore in 1787. A 30-meter-high octagonal shikhara rises above the town. Inside, the sacred footprint (pada) is 40cm long, set in a silver basin.",
    timings: "5:00 AM - 9:00 PM",
    entryFee: "Free",
    dressCode: "Traditional modest clothing; footwear removed at entrance.",
    accessibility: "Manageable steps; not ideal for wheelchairs.",
    festivals: [
      { name: "Pitru Paksha Mela", description: "A fortnight when hundreds of thousands of pilgrims perform ancestral rites on the Falgu riverbank.", month: "September/October" }
    ],
    tips: [
      "Gaya is primarily a pilgrimage town for Pind Daan — if this rite is your purpose, engage a local priest (panda) beforehand.",
      "The atmosphere during Pitru Paksha is humbling and deeply moving.",
      "Combine with Bodh Gaya (just 13km away) for a spiritually rich two-day visit."
    ],
    nearbyAttractions: ["Bodh Gaya", "Falgu River Ghats", "Mangla Gauri Temple"],
    latitude: 24.7961,
    longitude: 84.9987,
    images: ["/images/temples/vishnupad.png"],
    featured: false,
    popularity: 6
  },

  // ── CHHATTISGARH ──────────────────────────────────────────────
  {
    id: "bhoramdeo",
    name: "Bhoramdeo Temple",
    state: "Chhattisgarh",
    city: "Kabirdham",
    description: "The 'Khajuraho of Chhattisgarh' — exquisitely carved medieval temples in a forest setting.",
    longDescription: "Built between the 7th and 11th centuries CE, the Bhoramdeo temple complex in the Maikal hills is famous for its erotic carvings akin to Khajuraho, set against the beautiful backdrop of the Satpura range. The principal temple is dedicated to Lord Shiva.",
    deity: "Shiva",
    architecturalStyle: "Nagara (Chhindak Nagavamshi)",
    story: "Built by the Nag dynasty rulers of this region, the temples represent a fusion of local and pan-Indian art traditions. The name Bhoramdeo is believed to be a tribal corruption of Bhramadeva (Lord Shiva).",
    architectureDetails: "The main temple has a sanctum topped by a curvilinear shikhara with panels of intricately carved deities, apsaras, and amorous couples. The Madwa Mahal nearby is a marriage pavilion with exquisite carvings.",
    timings: "8:00 AM - 6:00 PM",
    entryFee: "₹25 for Indians, ₹300 for foreigners",
    dressCode: "Casual modest clothing.",
    accessibility: "Flat terrain; moderate wheelchair access.",
    festivals: [
      { name: "Bhoramdeo Mahotsav", description: "Annual dance and cultural festival with classical performances against the temple backdrop.", month: "March" }
    ],
    tips: [
      "Combine with a visit to Bhoramdeo Wildlife Sanctuary — you may spot tigers and leopards.",
      "The complex is far less crowded than Khajuraho and retains an authentic, quiet atmosphere.",
      "Hire a local guide to decode the mythological narratives in the carvings."
    ],
    nearbyAttractions: ["Bhoramdeo Wildlife Sanctuary", "Chilfi Valley", "Chhui Khadan"],
    latitude: 22.1640,
    longitude: 81.0690,
    images: ["/images/temples/bhoramdeo.png"],
    featured: false,
    popularity: 6
  },
  {
    id: "danteshwari",
    name: "Maa Danteshwari Temple",
    state: "Chhattisgarh",
    city: "Dantewada",
    description: "The presiding goddess of the Bastar region, a Shakti Pitha in the heart of tribal India.",
    longDescription: "The Danteshwari Temple is the most revered site in the Bastar region of Chhattisgarh. The goddess Danteshwari is the kul devi (clan deity) of the Bastar royal family, and the town of Dantewada is named after her.",
    deity: "Danteshwari (Shakti)",
    architecturalStyle: "Nagara",
    story: "The Danteshwari temple is believed to be one of the 52 Shakti Pithas — the spot where Sati's teeth (dant) fell. The site has been a center of tribal worship for centuries before the Bastar kings adopted and formalized the shrine.",
    architectureDetails: "Built in the 14th century, the temple has a simple but powerful structure. The inner sanctum is dark and intensely atmospheric. Tribal art and votive offerings surround the shrine.",
    timings: "6:00 AM - 9:00 PM",
    entryFee: "Free",
    dressCode: "Modest traditional attire.",
    accessibility: "Flat terrain; accessible for most visitors.",
    festivals: [
      { name: "Dussehra (Bastar Dussehra)", description: "A unique 75-day festival unlike anywhere else in India — the world's longest Dussehra.", month: "October" }
    ],
    tips: [
      "The Bastar Dussehra is a once-in-a-lifetime tribal festival — try to attend if timing allows.",
      "Bastar's tribal art (Dhokra metalwork, Bastar iron craft) is extraordinary — explore local markets.",
      "Be mindful of local customs and dress respectfully when visiting."
    ],
    nearbyAttractions: ["Chitrakote Falls", "Tirathgarh Falls", "Bastar Palace"],
    latitude: 18.8920,
    longitude: 81.3534,
    images: ["/images/temples/danteshwari.png"],
    featured: false,
    popularity: 6
  },

  // ── DELHI ─────────────────────────────────────────────────────
  {
    id: "akshardham-delhi",
    name: "Akshardham Temple",
    state: "Delhi",
    city: "New Delhi",
    description: "A breathtaking modern monument to India's ancient wisdom, culture, and spirituality.",
    longDescription: "The Swaminarayan Akshardham in New Delhi is an extraordinary feat of modern temple architecture and spiritual vision. Inaugurated in 2005, it attracts millions of visitors annually and holds a Guinness World Record as the world's largest comprehensive Hindu temple.",
    deity: "Swaminarayan",
    architecturalStyle: "Traditional Indian (Rajputana-Solanki)",
    story: "Akshardham was envisioned and built by the Bochasanwasi Akshar Purushottam Sanstha (BAPS) to embody 10,000 years of Indian culture and spirituality. Over 11,000 artisans hand-carved its pink sandstone and white marble entirely without the use of steel.",
    architectureDetails: "The central monument rises 43 meters and features 234 ornate pillars, 9 ornate domes, 20 quadrilateral shikhars, and 20,000 carved figures. The Yagnapurush Kund is the world's largest stepped tank (kund) with 108 miniature shrines.",
    timings: "9:30 AM - 6:30 PM (Closed Mondays)",
    entryFee: "Premises free; exhibitions: ₹170-₹250",
    dressCode: "Modest traditional or formal attire. No shorts, skirts, or sleeveless tops.",
    accessibility: "Fully accessible with ramps and wheelchairs throughout.",
    festivals: [
      { name: "Diwali", description: "Spectacular illumination and community celebrations.", month: "October/November" },
      { name: "Swaminarayan Jayanti", description: "Birthday celebrations with thousands of devotees.", month: "April" }
    ],
    tips: [
      "Allow at least 4-5 hours to do the entire complex justice.",
      "Photography of the main monument from certain angles is allowed; check current rules at the entrance.",
      "The boat ride cultural show inside is a highlight for first-time visitors."
    ],
    nearbyAttractions: ["India Gate", "National Museum", "Humayun's Tomb"],
    latitude: 28.6127,
    longitude: 77.2773,
    images: ["/images/temples/akshardham-delhi.png"],
    featured: true,
    popularity: 9
  },
  {
    id: "birla-mandir-delhi",
    name: "Laxminarayan Temple (Birla Mandir)",
    state: "Delhi",
    city: "New Delhi",
    description: "A landmark Vishnu temple built by the Birla family and inaugurated by Mahatma Gandhi.",
    longDescription: "The Laxminarayan Temple, commonly known as Birla Mandir, is a prominent Hindu temple in central Delhi. It was built by industrialist B.D. Birla and inaugurated by Mahatma Gandhi in 1939 on the condition that it be open to all castes and creeds.",
    deity: "Laxminarayan (Vishnu and Lakshmi)",
    architecturalStyle: "Orissan Nagara",
    story: "The temple was conceived as a symbol of India's inclusive spiritual tradition. Gandhi's insistence that it be open to all, regardless of caste, made it a milestone in the social history of Hindu temples.",
    architectureDetails: "Constructed in the Orissan style, the main shikhara soars 50 meters. The complex includes shrines for Shiva, Durga, and the Gita Bhavan where verses from the Bhagavad Gita are inscribed on the walls.",
    timings: "6:00 AM - 10:00 PM",
    entryFee: "Free",
    dressCode: "Modest clothing; traditional wear preferred.",
    accessibility: "Good accessibility with paved paths.",
    festivals: [
      { name: "Janmashtami", description: "Grand celebration of Lord Krishna's birth.", month: "August" },
      { name: "Diwali", description: "The temple is magnificently illuminated.", month: "October/November" }
    ],
    tips: [
      "The garden complex is a calm oasis in central Delhi — perfect for morning visits.",
      "Inscriptions of the Bhagavad Gita throughout the complex make for thoughtful reading.",
      "Located near Connaught Place — combine with a walk around New Delhi's colonial centre."
    ],
    nearbyAttractions: ["Jantar Mantar", "Connaught Place", "Talkatora Garden"],
    latitude: 28.6340,
    longitude: 77.1958,
    images: ["/images/temples/birla-mandir-delhi.png"],
    featured: false,
    popularity: 7
  },

  // ── GOA ───────────────────────────────────────────────────────
  {
    id: "mangeshi",
    name: "Shri Mangueshi Temple",
    state: "Goa",
    city: "Ponda",
    description: "The largest and most revered Hindu temple in Goa, the spiritual heart of the Goan Hindu community.",
    longDescription: "The Shri Mangueshi Temple is the most visited and largest Hindu temple in Goa. Dedicated to Lord Mangesh (a Goan form of Shiva), the temple is a superb example of the Portuguese-influenced Goan Hindu architecture, blending East and West.",
    deity: "Mangesh (Shiva)",
    architecturalStyle: "Goan Hindu (Indo-Portuguese)",
    story: "The temple's idol was originally worshipped in Cortalim, but was moved inland in the 16th century when Portuguese colonizers began destroying temples. The deity found a permanent home in Mangueshi village and the temple grew to be the spiritual anchor of Goan Hindu identity.",
    architectureDetails: "The most distinctive feature is the octagonal water tank (tirtha) and the tall, lamp-lit dhwajastambha (flag column). The temple architecture borrows the whitewashed facades and arched windows of Portuguese baroque, creating a unique syncretic aesthetic.",
    timings: "6:00 AM - 10:00 PM",
    entryFee: "Free",
    dressCode: "Modest clothing; sarongs are available at the entrance.",
    accessibility: "Well-maintained paths; good general accessibility.",
    festivals: [
      { name: "Manguesh Zatra", description: "Annual temple fair with traditional music, processions, and cultural programs.", month: "January/February" }
    ],
    tips: [
      "The temple is best explored in the early morning when it is quiet and deeply atmospheric.",
      "The village of Mangueshi around the temple is charming — explore on foot.",
      "Goa's temple circuit (Mangueshi, Shanta Durga, Mahalasa) makes a great half-day excursion from the beaches."
    ],
    nearbyAttractions: ["Shanta Durga Temple", "Mahalasa Temple", "Spice plantation tours"],
    latitude: 15.3638,
    longitude: 74.0265,
    images: ["/images/temples/mangeshi.png"],
    featured: false,
    popularity: 7
  },
  {
    id: "shanta-durga",
    name: "Shanta Durga Temple",
    state: "Goa",
    city: "Ponda",
    description: "A beautiful shrine to the pacifier goddess, where Durga mediated peace between Shiva and Vishnu.",
    longDescription: "Shanta Durga Temple is one of the most famous temples in Goa, dedicated to Goddess Shantadurga — Durga in her gentle, pacifying form. The temple's unique blend of Hindu and Portuguese baroque styles makes it an architectural gem.",
    deity: "Shantadurga (Shakti)",
    architecturalStyle: "Goan Hindu (Indo-Portuguese)",
    story: "Shantadurga means 'peaceful Durga'. According to legend, a fierce battle broke out between Shiva and Vishnu. Brahma appealed to Shakti, who appeared as Shantadurga and pacified them, holding both in her hands. The temple depicts this legend.",
    architectureDetails: "The white and gold facade has a distinctive multi-storey lamp tower (deepstambha) and a large tank. Inside, the main deity is covered in gold and flanked by smaller shrines. Baroque-style arched windows and a dome above the inner hall reflect Portuguese influence.",
    timings: "6:00 AM - 9:00 PM",
    entryFee: "Free",
    dressCode: "Modest traditional attire preferred.",
    accessibility: "Good paths and maintained complex.",
    festivals: [
      { name: "Zatra (Annual Festival)", description: "Vibrant temple fair with traditional Goan music (taal) and processions.", month: "February" }
    ],
    tips: [
      "Visit in the morning to enjoy the lamp tower glowing in the quiet courtyard.",
      "Pair with the nearby Mangueshi temple for a full Goan temple circuit.",
      "Goa's interior (Ponda region) shows a very different, quieter side of the state."
    ],
    nearbyAttractions: ["Shri Mangueshi Temple", "Mahalasa Temple", "Bondla Wildlife Sanctuary"],
    latitude: 15.3534,
    longitude: 74.0421,
    images: ["/images/temples/shanta-durga.png"],
    featured: false,
    popularity: 6
  },

  // ── GUJARAT ───────────────────────────────────────────────────
  {
    id: "somnath",
    name: "Somnath Temple",
    state: "Gujarat",
    city: "Prabhas Patan",
    description: "The eternal shrine by the sea, resilient through centuries of history.",
    longDescription: "The Somnath Temple is believed to be the first among the twelve Jyotirlinga shrines of Shiva. Located on the western coast of Gujarat, the temple's imposing architecture and seaside setting make it a deeply spiritual destination.",
    deity: "Shiva",
    architecturalStyle: "Chalukya",
    story: "Somnath has a tumultuous history, having been destroyed and rebuilt numerous times over the centuries. The current majestic structure was rebuilt in 1951 after independence, symbolizing the enduring spirit and faith of the people.",
    architectureDetails: "Constructed in the Chalukya style, the temple features intricate carvings and a towering shikhara. The Arrow Pillar (Baan Stambh) indicates the direction of the South Pole, emphasizing ancient geographical knowledge.",
    timings: "6:00 AM - 9:00 PM",
    entryFee: "Free",
    dressCode: "Modest traditional attire. No belts or leather items allowed inside.",
    accessibility: "Wheelchair accessible with smooth pathways.",
    festivals: [
      { name: "Maha Shivaratri", description: "Elaborate celebrations drawing thousands of devotees.", month: "February/March" },
      { name: "Kartik Purnima", description: "Fair held near the temple.", month: "November" }
    ],
    tips: [
      "Don't miss the spectacular Sound and Light Show in the evening.",
      "Leave electronics and bags in the cloakroom as they are not allowed inside.",
      "Spend quiet time listening to the waves crashing against the temple walls."
    ],
    nearbyAttractions: ["Triveni Sangam", "Bhalka Tirth", "Gir National Park"],
    latitude: 20.8880,
    longitude: 70.4012,
    images: ["/images/temples/somnath.png"],
    featured: true,
    popularity: 8
  },
  {
    id: "dwarkadheesh",
    name: "Dwarkadheesh Temple",
    state: "Gujarat",
    city: "Dwarka",
    description: "One of the four Char Dham pilgrimage sites — the legendary kingdom of Lord Krishna.",
    longDescription: "The Dwarkadheesh Temple stands at the legendary site of Dwarka, believed to be the ancient capital of Lord Krishna's kingdom. It is one of the four Char Dham pilgrimage sites and a Jyotirlinga (in a broader sense) of immense importance.",
    deity: "Krishna (Dwarkadheesh)",
    architecturalStyle: "Chalukya Nagara",
    story: "After the Kurukshetra war, Krishna is said to have established his kingdom in Dwarka, which was eventually submerged into the sea. Marine archaeologists have discovered ancient structures underwater here, giving credence to the legend.",
    architectureDetails: "The main temple soars 78.3 meters with a 5-story structure supported by 72 pillars. The two entrances — the Swarga Dwar (Gate of Heaven) facing the Gomati River and the Moksha Dwar — are significant pilgrimage points.",
    timings: "6:30 AM - 1:00 PM, 5:00 PM - 9:30 PM",
    entryFee: "Free",
    dressCode: "Traditional attire. Non-Hindus may have limited access.",
    accessibility: "Steps throughout; moderate accessibility.",
    festivals: [
      { name: "Janmashtami", description: "Grand celebration of Krishna's birth at his legendary hometown.", month: "August" },
      { name: "Holi", description: "Celebrated with great enthusiasm in this Krishna-centric town.", month: "March" }
    ],
    tips: [
      "Take a boat ride to the Beyt Dwarka island for a quieter, deeply peaceful temple visit.",
      "The Gomati Ghat at sunset is serene and beautiful.",
      "Explore the underwater archaeology museum in town."
    ],
    nearbyAttractions: ["Beyt Dwarka Island", "Nageshwar Jyotirlinga", "Gopi Talav"],
    latitude: 22.2380,
    longitude: 68.9678,
    images: ["/images/temples/dwarkadheesh.png"],
    featured: false,
    popularity: 8
  },
  {
    id: "ambaji",
    name: "Ambaji Temple",
    state: "Gujarat",
    city: "Banaskantha",
    description: "One of the 51 Shakti Pithas — a powerful mother goddess shrine on the Gujarat-Rajasthan border.",
    longDescription: "The Ambaji Temple is one of the most important Shakti Pithas in India. Located in the Aravalli hills on the Gujarat-Rajasthan border, it draws millions of pilgrims every year who consider Ambaji the supreme mother goddess.",
    deity: "Ambaji (Shakti)",
    architecturalStyle: "Maru-Gurjara",
    story: "It is believed that the heart (or navel in some accounts) of Goddess Sati fell here, making it one of the 51 Shakti Pithas. Unusually, there is no idol of the goddess inside the main sanctum — only a sacred Shri Yantra (geometric symbol) is worshipped.",
    architectureDetails: "The temple is built in the Maru-Gurjara style with a distinctive white facade and intricate lattice screens. The interior is fragrant with incense and flowers. The nearby Gabbar Hill is also a sacred site.",
    timings: "7:00 AM - 9:00 PM",
    entryFee: "Free",
    dressCode: "Modest traditional attire. No photos inside the sanctum.",
    accessibility: "Moderate; main temple is accessible. Gabbar Hill requires climbing.",
    festivals: [
      { name: "Bhadarvi Poonam", description: "Massive pilgrimage on the full moon of Bhadrapada month, drawing over a million devotees.", month: "September" }
    ],
    tips: [
      "Visit Gabbar Hill for a panoramic view and the smaller shrines on the way up.",
      "Ambaji is also a market for silver jewelry and tribal craft — excellent for shopping.",
      "The drive through the Aravalli hills to reach Ambaji is itself very scenic."
    ],
    nearbyAttractions: ["Gabbar Hill", "Kumbharia Jain Temples", "Abu Road"],
    latitude: 24.3369,
    longitude: 72.8516,
    images: ["/images/temples/ambaji.png"],
    featured: false,
    popularity: 7
  },

  // ── HARYANA ───────────────────────────────────────────────────
  {
    id: "brahma-sarovar-kurukshetra",
    name: "Sthaneshwar Mahadev Temple",
    state: "Haryana",
    city: "Kurukshetra",
    description: "An ancient Shiva temple on the sacred land of the Mahabharata at Kurukshetra.",
    longDescription: "The Sthaneshwar Mahadev Temple is one of the oldest temples in India and the most revered shrine in Kurukshetra — the battlefield of the Mahabharata. It stands beside the Brahma Sarovar, one of the most sacred tanks in Hinduism.",
    deity: "Shiva (Sthaneshwar)",
    architecturalStyle: "Nagara",
    story: "This is the place where Yudhishthira, on the advice of Lord Krishna, came to seek the blessings of Lord Shiva before the great battle of Kurukshetra began. It is also where the Pandavas worshipped before the war.",
    architectureDetails: "The present temple was renovated in later centuries. The adjacent Brahma Sarovar is a massive rectangular tank believed to have been created by Lord Brahma. Taking a dip here during solar eclipses is considered extremely auspicious.",
    timings: "5:00 AM - 9:00 PM",
    entryFee: "Free",
    dressCode: "Modest clothing; traditional wear for the sanctum.",
    accessibility: "Flat grounds; good general accessibility.",
    festivals: [
      { name: "Gita Jayanti", description: "Celebration of the day Krishna delivered the Bhagavad Gita, with grand re-enactments.", month: "November/December" },
      { name: "Solar Eclipses", description: "Millions gather at Brahma Sarovar to take a sacred dip.", month: "Variable" }
    ],
    tips: [
      "The Brahma Sarovar at sunset is breathtakingly beautiful — allow time for it.",
      "Visit the Kurukshetra Panorama and Science Centre for an immersive Mahabharata experience.",
      "Jyotisar (where Krishna delivered the Gita) is just 8km away — a must-visit."
    ],
    nearbyAttractions: ["Brahma Sarovar", "Jyotisar", "Sheikh Chilli's Tomb"],
    latitude: 29.9795,
    longitude: 76.8185,
    images: ["/images/temples/sthaneshwar.png"],
    featured: false,
    popularity: 6
  },

  // ── HIMACHAL PRADESH ──────────────────────────────────────────
  {
    id: "hidimba-devi",
    name: "Hidimba Devi Temple",
    state: "Himachal Pradesh",
    city: "Manali",
    description: "A unique pagoda-style temple nestled in an ancient deodar forest, dedicated to a Mahabharata goddess.",
    longDescription: "Hidimba Devi Temple, also called Dhungri Temple, is one of Himachal Pradesh's most photographed landmarks. Built in 1553 CE, the four-tiered pagoda-style wooden temple stands in the middle of a magnificent deodar cedar forest in Manali.",
    deity: "Hidimba Devi",
    architecturalStyle: "Himachali Pagoda (Wood and Stone)",
    story: "Hidimba was a demoness from the Mahabharata who fell in love with Bhima (one of the Pandava brothers). She is revered as a benevolent goddess and local guardian deity in the Kullu region.",
    architectureDetails: "The ornate wooden tiered roof is crowned by a brass dome and covered with carved peacocks, yaks, and mythological scenes. The doorframe is exquisitely carved. The footprint of the goddess is enshrined inside the rock.",
    timings: "8:00 AM - 6:00 PM",
    entryFee: "Free",
    dressCode: "Casual modest clothing; warm layers in winter.",
    accessibility: "Paved path through the forest; moderate for wheelchairs.",
    festivals: [
      { name: "Hidimba Devi Mela", description: "Traditional Himachali fair with local music, dance, and food.", month: "May" }
    ],
    tips: [
      "Visit in the morning before the tourist crowds arrive to experience the forest's magic.",
      "The surrounding deodar forest walk is one of Manali's most peaceful activities.",
      "Snow covers the temple in winter — a fairy-tale vision."
    ],
    nearbyAttractions: ["Solang Valley", "Rohtang Pass", "Manu Temple"],
    latitude: 32.2396,
    longitude: 77.1887,
    images: ["/images/temples/hidimba.png"],
    featured: false,
    popularity: 7
  },
  {
    id: "jwala-ji",
    name: "Jwalamukhi Temple",
    state: "Himachal Pradesh",
    city: "Kangra",
    description: "A miraculous temple where eternal natural flames burn from the earth — a Shakti Pitha.",
    longDescription: "The Jwalamukhi Temple is one of the most remarkable Shakti Pithas: no idol is worshipped here, only nine eternal natural gas flames that burn through the earth's surface. These flames have been venerated for millennia as manifestations of the goddess.",
    deity: "Jwalamukhi (Shakti)",
    architecturalStyle: "Himachali",
    story: "The 'tongue' of Goddess Sati is said to have fallen here. Akbar, the Mughal emperor, visited this temple and gifted a golden canopy — which miraculously turned to iron, reportedly by divine will. The canopy is still displayed in the temple.",
    architectureDetails: "A brass pipe channels the natural gas flames into the inner sanctum. The golden shikhara and the various flame-shrines inside the complex are the center of worship. Nine flames correspond to nine forms of the goddess.",
    timings: "5:00 AM - 10:00 PM",
    entryFee: "Free",
    dressCode: "Modest traditional attire.",
    accessibility: "Steps in the complex; moderate accessibility.",
    festivals: [
      { name: "Navratri", description: "Thousands of devotees throng the temple for nine nights of worship.", month: "March/April & September/October" }
    ],
    tips: [
      "Seeing the eternal flames for the first time is genuinely awe-inspiring — approach with quiet reverence.",
      "Akbar's iron canopy is displayed in the temple — a fascinating piece of syncretic history.",
      "The temple town has excellent traditional himachali dhabas (roadside eateries)."
    ],
    nearbyAttractions: ["Kangra Fort", "Kangra Art Museum", "Baijnath Temple"],
    latitude: 31.8736,
    longitude: 76.3094,
    images: ["/images/temples/jwalamukhi.png"],
    featured: false,
    popularity: 7
  },

  // ── JAMMU & KASHMIR ───────────────────────────────────────────
  {
    id: "vaishno-devi",
    name: "Vaishno Devi",
    state: "Jammu & Kashmir",
    city: "Katra",
    description: "A revered cave shrine nestled high in the Trikuta Mountains.",
    longDescription: "Mata Vaishno Devi is one of the most visited pilgrimage centers in India. Set at an altitude of 5,200 feet, the journey to the holy cave involves a 12km trek filled with devotion, chants, and breathtaking mountain views.",
    deity: "Mata Vaishno Devi (Durga)",
    architecturalStyle: "Cave Temple",
    story: "According to legend, Goddess Vaishnavi meditated in the cave to escape the demon Bhairon Nath. She eventually beheaded him outside the cave, and before his death, he realized his mistake and sought forgiveness. She granted him the boon that every pilgrim's journey would be incomplete without visiting his temple too.",
    architectureDetails: "The sanctum is a natural cave with three rock formations called Pindies, representing the Goddesses Maha Kali, Maha Lakshmi, and Maha Saraswati. Modern pathways and facilities have been built to support the millions of pilgrims.",
    timings: "Open 24 hours",
    entryFee: "Free (Yatra slip required)",
    dressCode: "Warm, modest clothing. Comfortable walking shoes are essential.",
    accessibility: "Ponies, palanquins, and battery cars/helicopters are available for those unable to trek.",
    festivals: [
      { name: "Navratri", description: "Nine days of intense devotion and grand decorations.", month: "September/October" }
    ],
    tips: [
      "Start the trek in the late evening to avoid the daytime sun and enjoy the illuminated path.",
      "Carry light snacks, though there are plenty of food stalls along the way.",
      "Pack layers as temperatures drop significantly at night."
    ],
    nearbyAttractions: ["Bhairon Temple", "Ardh Kuwari Cave", "Shiv Khori"],
    latitude: 33.0308,
    longitude: 74.9490,
    images: ["/images/temples/vaishno-devi.png"],
    featured: true,
    popularity: 9
  },
  {
    id: "shankaracharya-temple",
    name: "Shankaracharya Temple",
    state: "Jammu & Kashmir",
    city: "Srinagar",
    description: "A hilltop Shiva temple with sweeping views of the Dal Lake and Srinagar valley.",
    longDescription: "The Shankaracharya Temple, also called Jyeshtheswara, sits atop the Shankaracharya Hill at 1,000 feet above the valley floor. It is the oldest temple in Srinagar and offers unparalleled panoramic views of the Dal Lake, the city, and the surrounding Himalayan peaks.",
    deity: "Shiva",
    architecturalStyle: "Kashmiri (ancient stonework)",
    story: "The temple is believed to date back to 200 BCE, built by the Gonanda kings. Adi Shankaracharya, the 8th-century Hindu philosopher, is said to have meditated here during his visit to Kashmir to establish Advaita Vedanta. The temple was renovated by Shah Jehan's son Dara Shikoh.",
    architectureDetails: "The circular sanctum with a heavy octagonal stone shikhara is an ancient style unique to Kashmir. A flight of 243 stone steps leads to the top.",
    timings: "6:00 AM - 7:00 PM",
    entryFee: "Free",
    dressCode: "Modest clothing.",
    accessibility: "243 steep stone steps; not suitable for those with mobility issues.",
    festivals: [
      { name: "Maha Shivaratri", description: "Celebrated with great devotion by the Kashmiri Pandit community.", month: "February/March" }
    ],
    tips: [
      "Sunrise and sunset from the hilltop are spectacular — time your visit accordingly.",
      "Security is present at the base; carry ID and follow the guidelines.",
      "This is a deeply sacred site for Kashmiri Pandits — maintain respectful silence."
    ],
    nearbyAttractions: ["Dal Lake", "Hazratbal Shrine", "Mughal Gardens"],
    latitude: 34.0984,
    longitude: 74.8373,
    images: ["/images/temples/shankaracharya.png"],
    featured: false,
    popularity: 7
  },

  // ── JHARKHAND ─────────────────────────────────────────────────
  {
    id: "baidyanath",
    name: "Baidyanath Dham Temple",
    state: "Jharkhand",
    city: "Deoghar",
    description: "One of the twelve Jyotirlingas — a major pilgrimage point for Kanwar Yatris.",
    longDescription: "Baidyanath Dham in Deoghar is one of the twelve Jyotirlingas of Shiva, believed to be where Shiva himself resides as a physician (Baidya). It is the focal point of the Shravani Mela, one of the largest religious gatherings in the world.",
    deity: "Baidyanath (Shiva)",
    architecturalStyle: "Nagara",
    story: "Legend holds that the demon king Ravana worshipped Shiva here with such devotion that he offered his own ten heads as the final sacrifice. Pleased, Shiva granted him a boon and gave him the lingam to take to Lanka — but conditions were not met and it was installed here permanently.",
    architectureDetails: "The main temple has a pyramidal shikhara with a golden trident on top. The complex contains 22 temples in total, each sacred in its own right, making Baidyanath one of the densest sacred complexes in India.",
    timings: "4:00 AM - 3:30 PM, 6:00 PM - 9:00 PM",
    entryFee: "Free",
    dressCode: "Traditional attire; men must enter the sanctum without a shirt.",
    accessibility: "The temple lanes are narrow and crowded — challenging for wheelchair users.",
    festivals: [
      { name: "Shravani Mela", description: "Month-long festival where Kanwar pilgrims carry sacred Ganges water on foot from Sultanganj (110km away).", month: "July/August" }
    ],
    tips: [
      "The Shravani Mela is one of the world's largest mass pilgrimages — a humbling sight.",
      "The temple is extremely crowded — be patient and arrive early.",
      "The market around the temple complex sells excellent Pithora paintings (a Jharkhand tribal art form)."
    ],
    nearbyAttractions: ["Trikut Hills", "Naulakha Mandir", "Satsang Ashram"],
    latitude: 24.4857,
    longitude: 86.6975,
    images: ["/images/temples/baidyanath.png"],
    featured: false,
    popularity: 8
  },

  // ── KARNATAKA ─────────────────────────────────────────────────
  {
    id: "hampi-virupaksha",
    name: "Virupaksha Temple",
    state: "Karnataka",
    city: "Hampi",
    description: "The functioning heart of an ancient ruined empire.",
    longDescription: "Set amidst the boulder-strewn landscape of Hampi, the Virupaksha Temple is the oldest active shrine in the ruined capital of the Vijayanagara Empire. It is a stunning blend of devotion and grand architecture.",
    deity: "Shiva (Virupaksha)",
    architecturalStyle: "Dravidian",
    story: "Originating as a small shrine in the 7th century, it was vastly expanded under the Vijayanagara rulers. While the rest of Hampi fell to ruins after 1565, Virupaksha survived and continues to be a center of worship today.",
    architectureDetails: "The temple features a 9-tiered, 50-meter high eastern gateway (gopuram). Inside, intricate pillars, an inverted pinhole camera effect on a wall, and ornate ceiling paintings showcase the era's artistic brilliance.",
    timings: "6:00 AM - 1:00 PM, 5:00 PM - 9:00 PM",
    entryFee: "Free",
    dressCode: "Modest casual clothing. Remove footwear at the entrance.",
    accessibility: "Uneven stone pathways make wheelchair access challenging but possible in main areas.",
    festivals: [
      { name: "Hampi Utsav", description: "Cultural festival celebrating the glory of Vijayanagara.", month: "November" },
      { name: "Maha Shivaratri", description: "Grand chariot procession.", month: "February/March" }
    ],
    tips: [
      "Meet Lakshmi, the temple elephant, near the entrance.",
      "Explore the surrounding ruins of Hampi on a bicycle.",
      "Watch the sunset from the nearby Hemakuta Hill."
    ],
    nearbyAttractions: ["Vittala Temple", "Matanga Hill", "Lotus Mahal"],
    latitude: 15.3350,
    longitude: 76.4600,
    images: ["/images/temples/hampi.png"],
    featured: true,
    popularity: 8
  },
  {
    id: "hoysaleswara",
    name: "Hoysaleswara Temple",
    state: "Karnataka",
    city: "Halebidu",
    description: "A 12th-century masterpiece of stone sculpture — every inch carved in exquisite detail.",
    longDescription: "The Hoysaleswara Temple at Halebidu is widely considered the finest example of Hoysala architecture. Every centimeter of its exterior walls is covered in an extraordinary frieze of elephants, horses, warriors, mythological scenes, and celestial beings — making it one of the world's great sculptural achievements.",
    deity: "Shiva (Hoysaleswara and Shanthaleswara)",
    architecturalStyle: "Hoysala",
    story: "Built in the 12th century CE by King Vishnuvardhana's minister Ketamalla, the temple was never fully completed — yet what exists surpasses most completed temples in ambition and detail. Halebidu was the Hoysala capital before Belur.",
    architectureDetails: "The stellate (star-shaped) plan creates a rippling, dynamic facade. Six horizontal friezes run around the entire temple: elephants, scrolling foliage, horses, mythological scenes, makaras, swans, and deities — each carved with lapidary precision in local schist stone.",
    timings: "8:00 AM - 6:00 PM",
    entryFee: "₹40 for Indians, ₹600 for foreigners",
    dressCode: "Casual modest clothing.",
    accessibility: "Flat, well-maintained grounds; good accessibility.",
    festivals: [
      { name: "Hoysala Mahotsava", description: "Annual cultural festival with classical dance performances.", month: "November" }
    ],
    tips: [
      "Bring binoculars — the upper-register carvings are detailed beyond imagination.",
      "The twin shrines of Hoysaleswara and Shanthaleswara are dedicated to the king and queen.",
      "Combine with Belur (16km away) for a complete Hoysala experience."
    ],
    nearbyAttractions: ["Belur Chennakeshava Temple", "Shravanabelagola", "Chikmagalur coffee estates"],
    latitude: 13.2121,
    longitude: 75.9930,
    images: ["/images/temples/hoysaleswara.png"],
    featured: false,
    popularity: 8
  },
  {
    id: "udupi-krishna",
    name: "Sri Krishna Temple",
    state: "Karnataka",
    city: "Udupi",
    description: "The original Udupi Krishna temple — home of the famous window of nine holes.",
    longDescription: "The Sri Krishna Temple in Udupi is one of the most important Vaishnava temples in South India. It is the center of the Udupi cuisine tradition and home of the distinctive kanakana kindi — a window with nine holes through which devotees can see the deity.",
    deity: "Krishna",
    architecturalStyle: "Kerala-Karnataka Tulu",
    story: "The temple was consecrated by Sri Madhvacharya, the 13th-century Vaishnava philosopher, who is said to have consecrated the idol he discovered inside a clay ball that was being used as ballast on a ship. The nine-holed window was made for his devout follower Kanakadasa, who was denied entry to the temple due to his caste.",
    architectureDetails: "The temple's gold-plated entrance, the octagonal Kanakana Kindi, and the elaborate silver chariot (Theru) are notable. The kitchen (math) attached to the temple runs one of the world's most famous vegetarian cooking traditions.",
    timings: "5:30 AM - 9:00 PM",
    entryFee: "Free",
    dressCode: "Men must wear dhoti (mundu) to enter the inner sanctum. Traditional attire preferred.",
    accessibility: "Moderate; steps inside the complex.",
    festivals: [
      { name: "Paryaya", description: "Festival where the administration of the temple changes hands between the eight mutts every two years — a grand event.", month: "January (biennial)" },
      { name: "Janmashtami", description: "Krishna's birthday is celebrated with exceptional fervor.", month: "August" }
    ],
    tips: [
      "Try the authentic Udupi cuisine at the temple restaurants — this is where the cuisine was born.",
      "Peeping through the Kanakana Kindi is a must-do for every visitor.",
      "The temple math system (eight mutts) is a unique governance structure — fascinating to learn about."
    ],
    nearbyAttractions: ["Malpe Beach", "St. Mary's Islands", "Manipal University"],
    latitude: 13.3409,
    longitude: 74.7421,
    images: ["/images/temples/udupi-krishna.png"],
    featured: false,
    popularity: 7
  },

  // ── KERALA ────────────────────────────────────────────────────
  {
    id: "padmanabhaswamy",
    name: "Padmanabhaswamy Temple",
    state: "Kerala",
    city: "Thiruvananthapuram",
    description: "The world's wealthiest temple — home to Lord Vishnu reclining on the cosmic serpent Ananta.",
    longDescription: "The Sree Padmanabhaswamy Temple is Thiruvananthapuram's defining landmark and one of the most sacred Vaishnava temples in India. Its vaults hold an estimated trove of gold and jewels worth hundreds of billions of rupees — the largest such treasure in the world.",
    deity: "Padmanabha (Vishnu)",
    architecturalStyle: "Kerala (Dravidian blend)",
    story: "The deity Padmanabha — Vishnu reclining on the cosmic serpent Ananta Shesha — is over 18 feet long and can only be viewed through three separate doors of the sanctum. The temple is managed by the former royal family of Travancore who consider themselves servants of the Lord.",
    architectureDetails: "The temple's seven-tiered eastern gopuram is 100 feet tall and covered in intricate sculpture. The distinctive Kerala temple architecture uses wood, stone, and copper sheeting for the roof. The Kulashekara Mandapam (the thousand-pillared hall) is a wonder of woodworking.",
    timings: "3:30 AM - 12:00 PM, 5:00 PM - 8:20 PM",
    entryFee: "Free (Only Hindus allowed; men must wear dhoti only)",
    dressCode: "Strict: Men in dhoti only (no shirts inside). Women in saree or salwar.",
    accessibility: "Limited; the inner complex has steps and narrow passages.",
    festivals: [
      { name: "Laksha Deepam", description: "Festival of a hundred thousand lamps — held once every six years.", month: "December (sexennial)" },
      { name: "Alpashy and Panguni Uthiram", description: "Major biannual festival with grand processions.", month: "October & March" }
    ],
    tips: [
      "Dress code is strictly enforced — dhotis can be rented at the entrance.",
      "Photography is not allowed inside the temple under any circumstances.",
      "The Thiruvananthapuram zoo and museum nearby are excellent for a half-day addition."
    ],
    nearbyAttractions: ["Napier Museum", "Zoological Gardens", "Kovalam Beach"],
    latitude: 8.4836,
    longitude: 76.9455,
    images: ["/images/temples/padmanabhaswamy.png"],
    featured: true,
    popularity: 9
  },
  {
    id: "guruvayur",
    name: "Guruvayur Temple",
    state: "Kerala",
    city: "Thrissur",
    description: "The 'Dwarka of the South' — one of the most sacred Vishnu temples in Kerala.",
    longDescription: "Guruvayur Sri Krishna Temple is considered the most important Vaishnava shrine in Kerala and is often called the 'Dwarka of the South'. The main deity, Guruvayurappan (a form of Krishna), draws enormous crowds daily. The temple is famous for its elephants who participate in all major festivals.",
    deity: "Guruvayurappan (Krishna/Vishnu)",
    architecturalStyle: "Kerala",
    story: "The idol is said to be the same one worshipped by Vasudeva and Devaki (Krishna's parents), and then by the Pandavas. Sage Narada and Brihaspati (Guru) installed it at this location, naming the place after Guru (Brihaspati) and Vayu (the wind god who helped select the site).",
    architectureDetails: "The temple has a striking four-tiered gopuram covered in gold. The flag post (dwajastambha) is covered in copper and gold. The inner lamps, kept lit by coconut oil, create a warm golden glow throughout the complex.",
    timings: "3:00 AM - 1:00 PM, 4:30 PM - 9:15 PM",
    entryFee: "Free (Only Hindus allowed)",
    dressCode: "Men in dhoti only. Women in saree or salwar. No western clothing permitted.",
    accessibility: "Limited inner access for wheelchairs; outer areas are manageable.",
    festivals: [
      { name: "Guruvayur Ekadasi", description: "The most sacred day; thousands participate in a grand elephant procession and cultural programs.", month: "November/December" },
      { name: "Utsavam (10-day festival)", description: "Festival with elephants, music, and rituals.", month: "February/March" }
    ],
    tips: [
      "The Punnathur Kotta elephant sanctuary nearby houses the temple's 50+ elephants — a must-visit.",
      "Dress code is non-negotiable and strictly enforced at the entrance.",
      "Prasadam (sacred food) at Guruvayur is simple and delicious."
    ],
    nearbyAttractions: ["Punnathur Kotta (Elephant Sanctuary)", "Vadakkunnathan Temple (Thrissur)", "Thrissur town"],
    latitude: 10.5944,
    longitude: 76.0411,
    images: ["/images/temples/guruvayur.png"],
    featured: false,
    popularity: 8
  },
  {
    id: "sabarimala",
    name: "Sabarimala Ayyappa Temple",
    state: "Kerala",
    city: "Pathanamthitta",
    description: "The world's second largest annual pilgrimage site — a jungle-clad hill shrine of Lord Ayyappa.",
    longDescription: "The Sabarimala Ayyappan Temple, set in the dense forests of the Western Ghats, is one of the world's largest pilgrimage sites. Each year, an estimated 40-50 million pilgrims (predominantly men) make the arduous trek to seek the blessings of Lord Ayyappa.",
    deity: "Ayyappa",
    architecturalStyle: "Kerala",
    story: "Lord Ayyappa is the son of Shiva and Mohini (Vishnu's female form). He is a celibate warrior god, and his shrine is accessible only through a rigorous pilgrimage involving 41 days of austerity before the trek. The divine arrow from Ayyappa's bow is said to have struck this spot.",
    architectureDetails: "The temple sits at 914 meters altitude amidst protected forests. The famous 18 sacred golden steps (Pathinettam Padi) lead to the sanctum. The steps are covered in gold donated by devotees.",
    timings: "Open seasonally (Mandalam season: Nov-Jan, Vishu, and other festival times)",
    entryFee: "Free",
    dressCode: "Black or blue traditional clothing (symbolizing austerity). Stringent spiritual preparation required.",
    accessibility: "Requires trekking 4.5km uphill; carrying pilgrims (in palanquins) is available.",
    festivals: [
      { name: "Mandala Puja / Makaravilakku", description: "The main pilgrim season culminating in the Makar Jyoti — a star that appears on the horizon.", month: "December/January" }
    ],
    tips: [
      "The 41-day vratha (austerity) period before the pilgrimage is considered essential for a spiritually meaningful visit.",
      "The trek through the forest at night with pilgrims chanting 'Swamiye Saranam Ayyappa' is an extraordinary experience.",
      "Footwear is removed at Erumeli (at the base); be physically prepared."
    ],
    nearbyAttractions: ["Periyar Tiger Reserve", "Pampa River", "Sree Dharmasastha Temple at Erumeli"],
    latitude: 9.5653,
    longitude: 77.0699,
    images: ["/images/temples/sabarimala.png"],
    featured: false,
    popularity: 9
  },

  // ── MADHYA PRADESH ────────────────────────────────────────────
  {
    id: "khajuraho",
    name: "Khajuraho Temple Group",
    state: "Madhya Pradesh",
    city: "Chhatarpur",
    description: "UNESCO-listed medieval temples famous for their stunning erotic sculptures and Nagara architecture.",
    longDescription: "The Khajuraho Group of Monuments is a UNESCO World Heritage Site comprising a group of Hindu and Jain temples built between 950 and 1050 CE by the Chandela dynasty. The temples are celebrated worldwide for their erotic sculptures, though these form only about 10% of the total carvings.",
    deity: "Shiva, Vishnu, Jain Tirthankaras (various temples)",
    architecturalStyle: "Chandela Nagara",
    story: "Built during the golden period of the Chandela dynasty, the temples represent a theological framework where the path from worldly desire (kama) to spiritual liberation (moksha) is visualized on the temple walls — a progression from the outer world to the divine interior.",
    architectureDetails: "The intricate shikhara towers rise in clusters, each composed of miniature replicas of itself. The sculptures wrap around the temple walls in horizontal friezes depicting celestial beings, musicians, warriors, animals, and the famous mithunas (amorous couples). The Kandariya Mahadeva temple is the tallest and most magnificent.",
    timings: "Sunrise to Sunset (6:00 AM - 6:00 PM)",
    entryFee: "₹40 for Indians, ₹600 for foreigners",
    dressCode: "Casual modest clothing.",
    accessibility: "Flat, well-maintained grounds; excellent accessibility.",
    festivals: [
      { name: "Khajuraho Dance Festival", description: "Classical Indian dance performances by top artists against the lit temple backdrop.", month: "February/March" }
    ],
    tips: [
      "Hire an ASI-certified guide — the symbolism is layered and a guide transforms the experience.",
      "The Sound and Light Show at dusk brings the temples to life dramatically.",
      "The Eastern Group (Jain temples) is less crowded and equally breathtaking."
    ],
    nearbyAttractions: ["Panna National Park", "Raneh Falls", "Pandava Falls"],
    latitude: 24.8513,
    longitude: 79.9210,
    images: ["/images/temples/khajuraho.png"],
    featured: true,
    popularity: 9
  },
  {
    id: "mahakaleshwar",
    name: "Mahakaleshwar Temple",
    state: "Madhya Pradesh",
    city: "Ujjain",
    description: "One of the twelve Jyotirlingas, where the famous Bhasma Aarti is performed at dawn.",
    longDescription: "The Mahakaleshwar Temple in Ujjain is dedicated to Lord Shiva as Mahakala — the lord of time. It is one of the twelve Jyotirlingas and the site of the famous Bhasma Aarti, where the lingam is anointed with fresh ash every morning.",
    deity: "Mahakaleshwar (Shiva)",
    architecturalStyle: "Maratha Nagara",
    story: "Ujjain is one of the seven most sacred cities in Hinduism. The Mahakaleshwar lingam is considered 'swayambhu' (self-manifested). It is unique among Jyotirlingas in being a south-facing (Dakshinamukhi) lingam, believed to be the most powerful.",
    architectureDetails: "The five-storey temple complex includes shrines of Omkareshwar and Nagchandreshwar (the latter open only on Nag Panchami). The shikhara rises over the Kshipra River. The underground sanctum housing the main lingam is unusual.",
    timings: "4:00 AM - 11:00 PM",
    entryFee: "Free; Bhasma Aarti tickets require online booking",
    dressCode: "Traditional attire. Men must wear dhoti in the inner sanctum.",
    accessibility: "Moderate; underground sanctum requires descending steps.",
    festivals: [
      { name: "Maha Shivaratri", description: "The city lights up and millions gather for the sacred night.", month: "February/March" },
      { name: "Simhastha Kumbh Mela", description: "Held every 12 years, attracting tens of millions to Ujjain's Kshipra River.", month: "April/May (every 12 years)" }
    ],
    tips: [
      "Book the Bhasma Aarti pass online well in advance — it is deeply moving but slots fill up months ahead.",
      "Explore Ujjain's other sacred sites (Ram Ghat, Harsiddhi Temple, Kal Bhairava) for a full spiritual day.",
      "The city is central to Jyotish (Vedic astrology) — the prime meridian in ancient Indian geography."
    ],
    nearbyAttractions: ["Ram Ghat", "Kal Bhairava Temple", "Omkareshwar (70km away)"],
    latitude: 23.1828,
    longitude: 75.7682,
    images: ["/images/temples/mahakaleshwar.png"],
    featured: false,
    popularity: 8
  },
  {
    id: "omkareshwar",
    name: "Omkareshwar Temple",
    state: "Madhya Pradesh",
    city: "Khandwa",
    description: "A Jyotirlinga temple on an island shaped like the sacred symbol 'Om' in the Narmada River.",
    longDescription: "The Omkareshwar Temple sits on Mandhata island in the Narmada River, which is shaped like the sacred 'Om' symbol when seen from above. It is one of the twelve Jyotirlingas and an atmosphere of deep serenity pervades the river island.",
    deity: "Omkareshwar (Shiva)",
    architecturalStyle: "Nagara",
    story: "The island is believed to be where 33 crore gods performed penance to please Shiva, who then took two forms here — Omkareshwar and Amareshwar. The Narmada River, one of India's most sacred rivers, flows around the island on all sides.",
    architectureDetails: "The main temple is built in a curvilinear Nagara style with a mandapam. The sacred lingam is set below ground level. The island also has the Amareshwar temple and numerous small shrines.",
    timings: "5:00 AM - 9:30 PM",
    entryFee: "Free",
    dressCode: "Modest traditional attire.",
    accessibility: "Boat required to reach the island; moderate walking terrain once there.",
    festivals: [
      { name: "Maha Shivaratri", description: "Night-long worship and celebrations on the sacred island.", month: "February/March" }
    ],
    tips: [
      "Take a boat around the island for a stunning view of the Om-shaped landform.",
      "The evening aarti on the Narmada ghats is deeply peaceful.",
      "Pair with Mahakaleshwar in Ujjain (130km away) for a Jyotirlinga pilgrimage."
    ],
    nearbyAttractions: ["Narmada River ghats", "Amareshwar Temple", "Indore (77km)"],
    latitude: 22.2410,
    longitude: 76.1500,
    images: ["/images/temples/omkareshwar.png"],
    featured: false,
    popularity: 7
  },

  // ── MAHARASHTRA ───────────────────────────────────────────────
  {
    id: "trimbakeshwar",
    name: "Trimbakeshwar Temple",
    state: "Maharashtra",
    city: "Nashik",
    description: "A Jyotirlinga of rare significance near the source of the holy Godavari River.",
    longDescription: "The Trimbakeshwar Temple, near Nashik, is one of the twelve Jyotirlingas and is particularly significant as the source of the Godavari River — one of India's most sacred rivers — is nearby. The lingam here is unique: it has three faces representing Brahma, Vishnu, and Shiva.",
    deity: "Trimbakeshwar (Shiva)",
    architecturalStyle: "Hemadpanthi (Maratha)",
    story: "The Godavari river is said to have descended to Earth from the Brahmagiri hill thanks to Shiva, making this spot the starting point of a great sacred river. The lingam's three faces make it the rare Tryambakam — the three-eyed one.",
    architectureDetails: "Built in the 18th century by Peshwa Nana Sahib Peshwa, the temple is constructed in black stone in the Hemadpanthi style. The courtyard is spacious and the shikara is finely carved.",
    timings: "5:30 AM - 9:00 PM",
    entryFee: "Free",
    dressCode: "Traditional attire. Women may have limited access to the inner sanctum.",
    accessibility: "Moderate; stone steps throughout the complex.",
    festivals: [
      { name: "Kumbh Mela (Nashik-Trimbakeshwar)", description: "Once every 12 years, this is one of the four Kumbh Mela sites — millions attend.", month: "July/August (every 12 years)" },
      { name: "Maha Shivaratri", description: "Grand celebrations with thousands of devotees.", month: "February/March" }
    ],
    tips: [
      "Visit Brahmagiri Hill (source of the Godavari) for a scenic trek combined with the pilgrimage.",
      "Nashik's vineyards (wine country) are nearby — a unique pairing with a pilgrimage visit.",
      "The town around the temple has excellent Maharashtrian vegetarian thalis."
    ],
    nearbyAttractions: ["Brahmagiri Hill", "Anjneri (Hanuman birthplace)", "Nashik vineyards"],
    latitude: 19.9333,
    longitude: 73.5300,
    images: ["/images/temples/trimbakeshwar.png"],
    featured: false,
    popularity: 7
  },
  {
    id: "siddhivinayak",
    name: "Siddhivinayak Temple",
    state: "Maharashtra",
    city: "Mumbai",
    description: "Mumbai's most beloved Ganesha temple — a spiritual heart of the maximum city.",
    longDescription: "The Siddhivinayak Temple in Prabhadevi is the most famous Ganesha temple in Mumbai and one of the richest temples in India. Millions of devotees — from Bollywood stars to ordinary Mumbaikars — visit weekly to seek the blessing of Siddhi Vinayak (the wish-fulfilling Ganesha).",
    deity: "Ganesha (Siddhivinayak)",
    architecturalStyle: "Modern Maratha",
    story: "The original temple was built in 1801 by Laxman Vithu and Deubai Patil. The current grand structure with its gold-plated dome was built in the 1990s. The idol is self-manifested (swayambhu) and the deity's trunk turns to the right — which is rare and considered especially auspicious.",
    architectureDetails: "The current temple has a striking gold dome visible from a distance. The idol is carved in black stone and adorned with gold ornaments. The interior is of polished marble and stainless steel with beautiful carvings.",
    timings: "5:30 AM - 9:50 PM",
    entryFee: "Free",
    dressCode: "Modest clothing; traditional wear preferred.",
    accessibility: "Excellent; the temple has lifts and is fully accessible.",
    festivals: [
      { name: "Ganesh Chaturthi", description: "Mumbai's grandest festival — the Siddhivinayak celebrations draw hundreds of thousands.", month: "August/September" }
    ],
    tips: [
      "Tuesday is the most auspicious day — expect very long queues.",
      "Online booking for special darshan significantly reduces waiting time.",
      "The surrounding Prabhadevi neighborhood has excellent Maharashtrian street food."
    ],
    nearbyAttractions: ["Dadar Beach", "Shivaji Park", "Dharavi (Asia's largest slum-turned-enterprise hub)"],
    latitude: 19.0157,
    longitude: 72.8302,
    images: ["/images/temples/siddhivinayak.png"],
    featured: false,
    popularity: 8
  },
  {
    id: "shirdi-sai-baba",
    name: "Shirdi Sai Baba Temple",
    state: "Maharashtra",
    city: "Shirdi",
    description: "The world-famous shrine of Sai Baba — a saint revered by Hindus and Muslims alike.",
    longDescription: "The Sai Baba Shrine at Shirdi is one of the most visited pilgrimage sites in India, drawing devotees from all religions who revere Sai Baba as a spiritual master who transcended religious boundaries. Over 100,000 people visit daily.",
    deity: "Sai Baba of Shirdi",
    architecturalStyle: "Modern",
    story: "Sai Baba lived in Shirdi from around 1858 until his death in 1918. He performed miraculous acts, lived in a mosque but worshipped at a temple, and preached a simple message of truth, love, and brotherhood. His teachings made him equally beloved to Hindus, Muslims, and Christians.",
    architectureDetails: "The samadhi (tomb-temple) is a grand white marble structure with a golden dome. The original Dwarkamai mosque where Sai Baba lived is part of the complex, complete with the sacred fire (dhuni) he kept burning continuously.",
    timings: "4:00 AM - 11:15 PM",
    entryFee: "Free",
    dressCode: "Modest clothing for all faiths. Head covering available for women.",
    accessibility: "Fully accessible; special arrangements for the differently abled.",
    festivals: [
      { name: "Ramnavami", description: "Birth anniversary of Ram — a major festival at Shirdi.", month: "March/April" },
      { name: "Vijayadashami (Dussehra)", description: "The anniversary of Sai Baba's Mahasamadhi (death), celebrated as liberation.", month: "October" }
    ],
    tips: [
      "Book accommodation well in advance; Shirdi gets extremely crowded on weekends and festivals.",
      "The Dwarkamai mosque is the most historically significant part of the complex — don't skip it.",
      "Shirdi's langar (free food) serves thousands daily — a beautiful tradition."
    ],
    nearbyAttractions: ["Shani Shingnapur", "Nashik", "Ellora Caves (3 hours away)"],
    latitude: 19.7667,
    longitude: 74.4773,
    images: ["/images/temples/shirdi.png"],
    featured: false,
    popularity: 9
  },

  // ── MANIPUR ───────────────────────────────────────────────────
  {
    id: "govindaji-imphal",
    name: "Shri Govindaji Temple",
    state: "Manipur",
    city: "Imphal",
    description: "The royal Vaishnava temple that is the religious heart of the Meitei people of Manipur.",
    longDescription: "The Shri Govindaji Temple is the most important religious site in Manipur, dedicated to Lord Govinda (Krishna). Built adjacent to the Kangla Fort (the ancient royal seat), it is the spiritual center of the Meitei people and the site of Manipur's elaborate classical dance (Manipuri Raas Leela) traditions.",
    deity: "Govindaji (Krishna)",
    architecturalStyle: "Meitei (with Vaishnavism influence)",
    story: "The Meitei people of Manipur converted to Vaishnavism in the 18th century under King Pamheiba. The Govindaji Temple became the royal temple, and Manipuri Raas Leela — a classical dance form based on Krishna's dances — was developed here as a form of worship.",
    architectureDetails: "The twin white-domed temple complex is iconic. The white domes reflect the syncretic Manipuri temple style. The adjacent garden and the Kangla Palace ruins create a historically rich setting.",
    timings: "5:00 AM - 8:30 PM",
    entryFee: "Free",
    dressCode: "Modest traditional attire.",
    accessibility: "Flat grounds; moderate accessibility.",
    festivals: [
      { name: "Rath Yatra", description: "A spectacular chariot procession unique to Manipuri tradition.", month: "June/July" },
      { name: "Janmashtami", description: "Celebrated with classical Manipuri Raas Leela performances.", month: "August" }
    ],
    tips: [
      "Try to witness a Manipuri Raas Leela performance — it is one of India's most beautiful classical dance traditions.",
      "The Kangla Fort adjacent to the temple is a significant historical and spiritual site.",
      "Imphal's Ima Keithel (Mothers' Market) is one of the world's only all-women markets — a must-visit nearby."
    ],
    nearbyAttractions: ["Kangla Fort", "Ima Keithel (Mothers' Market)", "Loktak Lake"],
    latitude: 24.8170,
    longitude: 93.9368,
    images: ["/images/temples/govindaji-imphal.png"],
    featured: false,
    popularity: 5
  },

  // ── MEGHALAYA ─────────────────────────────────────────────────
  {
    id: "nartiang-durga",
    name: "Nartiang Durga Temple",
    state: "Meghalaya",
    city: "Jaintia Hills",
    description: "An ancient Durga temple surrounded by mysterious monoliths in the Jaintia Hills.",
    longDescription: "The Nartiang Durga Temple is one of the most revered religious sites in Meghalaya, dedicated to Goddess Durga. It is the ancient capital of the Jaintia Kingdom and is surrounded by a field of megalithic monoliths (menhirs and dolmens) — making it a site of extraordinary archaeological and spiritual significance.",
    deity: "Durga (Shakti)",
    architecturalStyle: "Local Jaintia",
    story: "The Jaintia kings used this as their summer capital, and the Durga temple was their royal shrine. The surrounding monolithic park has standing stones erected over centuries to commemorate deceased chiefs and warriors.",
    architectureDetails: "The simple temple structure is enhanced by its dramatic setting among the megalithic stones. The largest monolith in the park stands over 8 meters tall. The site reflects a unique confluence of indigenous megalithic culture and Hindu religious practice.",
    timings: "8:00 AM - 5:00 PM",
    entryFee: "Nominal monolith park fee",
    dressCode: "Casual modest clothing.",
    accessibility: "Flat grounds around the temple; the monolith park involves walking on grass.",
    festivals: [
      { name: "Nartiang Durga Puja", description: "Annual puja with community celebrations bringing the Jaintia Hills together.", month: "October" }
    ],
    tips: [
      "The megalithic monolith park is as significant as the temple itself — spend time there.",
      "Combine with a visit to the living root bridges of Cherrapunji for an unforgettable Meghalaya trip.",
      "The surrounding Jaintia Hills have stunning limestone caves nearby."
    ],
    nearbyAttractions: ["Krang Suri Falls", "Ialong Park", "Cherrapunji"],
    latitude: 25.4833,
    longitude: 92.2833,
    images: ["/images/temples/nartiang-durga.png"],
    featured: false,
    popularity: 4
  },

  // ── ODISHA ────────────────────────────────────────────────────
  {
    id: "konark-sun",
    name: "Konark Sun Temple",
    state: "Odisha",
    city: "Puri",
    description: "An ancient marvel carved as a monumental chariot for the Sun God.",
    longDescription: "The Konark Sun Temple is a 13th-century CE monument famous for its unique architecture and intricate stone carvings. It was designed as a colossal chariot drawn by seven horses, a poetic homage to Surya, the Sun God.",
    deity: "Surya (Sun God)",
    architecturalStyle: "Kalinga",
    story: "Built by King Narasimhadeva I of the Eastern Ganga Dynasty, the temple was an astronomical marvel. It is said that the main idol of the Sun God used to float mid-air due to the strategic placement of massive magnets, though the main structure has since collapsed.",
    architectureDetails: "The temple features 24 elaborately carved stone wheels, some of which function as sundials that can calculate time to the minute. The exquisite erotic sculptures and scenes of daily life cover every inch of the remaining structure.",
    timings: "6:00 AM - 8:00 PM",
    entryFee: "₹40 for Indians, ₹600 for foreigners",
    dressCode: "Casual modest clothing.",
    accessibility: "Paths are flat, but the sandy terrain might be challenging for some wheelchairs.",
    festivals: [
      { name: "Konark Dance Festival", description: "Classical Indian dance performances against the temple backdrop.", month: "December" },
      { name: "Chandrabhaga Mela", description: "Pilgrims gather to worship the sun.", month: "February" }
    ],
    tips: [
      "Carry water and wear a hat as it can get very hot during the day.",
      "Spend time studying the intricate wheels, they are a marvel of ancient engineering.",
      "Visit the nearby Chandrabhaga beach for a serene evening."
    ],
    nearbyAttractions: ["Chandrabhaga Beach", "ASI Museum", "Puri Jagannath Temple (35km away)"],
    latitude: 19.8876,
    longitude: 86.0945,
    images: ["/images/temples/konark.png"],
    featured: true,
    popularity: 8
  },
  {
    id: "jagannath",
    name: "Jagannath Temple",
    state: "Odisha",
    city: "Puri",
    description: "A monumental temple complex famous for the grand Rath Yatra.",
    longDescription: "The Jagannath Temple in Puri is a sacred Hindu temple dedicated to Lord Jagannath (a form of Krishna). It is one of the Char Dham pilgrimage sites and is renowned for its colossal annual chariot festival.",
    deity: "Jagannath, Balabhadra, and Subhadra",
    architecturalStyle: "Kalinga Nagara",
    story: "The present temple was rebuilt from the 10th century onwards by King Anantavarman Chodaganga Deva. It is shrouded in fascinating legends, including the unfinished wooden idols crafted by the divine architect Vishwakarma.",
    architectureDetails: "The main temple is a curvilinear tower soaring to 214 feet. The complex is fortified by high walls and includes massive kitchens that feed tens of thousands of devotees daily without fail.",
    timings: "5:00 AM - 11:00 PM",
    entryFee: "Free",
    dressCode: "Strict traditional attire. Non-Hindus are not allowed inside the sanctum.",
    accessibility: "Crowded and difficult to navigate for wheelchairs in the inner areas.",
    festivals: [
      { name: "Rath Yatra", description: "The iconic chariot festival drawing millions.", month: "June/July" },
      { name: "Snana Yatra", description: "The bathing festival of the deities.", month: "May/June" }
    ],
    tips: [
      "Partake in the Mahaprasad, prepared in the world's largest traditional kitchen.",
      "Be prepared for large crowds and persistent local priests (pandas).",
      "View the flag changing ceremony at sunset from the temple courtyard."
    ],
    nearbyAttractions: ["Puri Beach", "Chilika Lake", "Raghurajpur Artist Village"],
    latitude: 19.8049,
    longitude: 85.8179,
    images: ["/images/temples/jagannath.png"],
    featured: true,
    popularity: 9
  },
  {
    id: "lingaraj",
    name: "Lingaraj Temple",
    state: "Odisha",
    city: "Bhubaneswar",
    description: "The largest temple in Bhubaneswar — the crowning glory of Kalinga architecture.",
    longDescription: "The Lingaraj Temple is the largest temple in Bhubaneswar and one of the most important temples of Odisha. Dating to the 11th century CE, it is a stunning example of mature Kalinga architecture and is actively worshipped, radiating a powerful spiritual energy.",
    deity: "Harihara (Shiva and Vishnu combined)",
    architecturalStyle: "Kalinga Nagara",
    story: "The main deity Harihara is unique — a combination of Shiva (Hari) and Vishnu (Hara), representing the unity of these two great traditions. The temple complex has over 50 smaller shrines.",
    architectureDetails: "The 55-meter shikhara is visible from across Bhubaneswar. The deul (main tower), the jagamohana (assembly hall), the nata mandira (dance hall), and the boga mandapa (offering hall) together form a complete ensemble of Kalinga temple architecture.",
    timings: "5:00 AM - 9:00 PM",
    entryFee: "Free (Non-Hindus can view from a special platform outside)",
    dressCode: "Traditional attire; Hindus only inside.",
    accessibility: "The viewing platform for non-Hindus is accessible.",
    festivals: [
      { name: "Maha Shivaratri", description: "The city of temples celebrates in unison.", month: "February/March" },
      { name: "Ashokashtami", description: "Chariot festival where Lingaraj's idol is taken in procession.", month: "March/April" }
    ],
    tips: [
      "The Archaeological Survey viewing platform outside gives non-Hindu visitors a good view of the shikhara.",
      "Bhubaneswar has over 700 temples — the Old Town temple district is a half-day walk.",
      "The Mukteshwar Temple (300m away) is smaller but has India's finest early Kalinga carvings."
    ],
    nearbyAttractions: ["Mukteshwar Temple", "Parashurameshvara Temple", "Odisha State Museum"],
    latitude: 20.2380,
    longitude: 85.8340,
    images: ["/images/temples/lingaraj.png"],
    featured: false,
    popularity: 8
  },

  // ── PUNJAB ────────────────────────────────────────────────────
  {
    id: "golden-temple",
    name: "Golden Temple",
    state: "Punjab",
    city: "Amritsar",
    description: "The preeminent spiritual site of Sikhism, radiating peace and golden splendor.",
    longDescription: "Sri Harmandir Sahib, commonly known as the Golden Temple, is a living symbol of spiritual and historical traditions of the Sikhs. Its golden facade glowing in the Amrit Sarovar (Pool of Nectar) offers an unforgettable experience of serenity.",
    deity: "Guru Granth Sahib (Holy Scripture)",
    architecturalStyle: "Sikh",
    story: "Founded by the fourth Sikh Guru, Guru Ram Das, in 1577, the temple was later adorned with gold foil by Maharaja Ranjit Singh in the 19th century. It embodies the Sikh values of egalitarianism and humility, welcoming millions of visitors of all faiths.",
    architectureDetails: "The architecture is a harmonious blend of Hindu and Islamic styles, evolving into a unique Sikh aesthetic. The central shrine is accessible by a single causeway, symbolizing the unified journey of the soul.",
    timings: "Open 24 hours",
    entryFee: "Free",
    dressCode: "Head must be covered (scarves provided). Modest clothing required.",
    accessibility: "Fully accessible with ramps and wheelchairs available.",
    festivals: [
      { name: "Vaisakhi", description: "Harvest festival and Sikh New Year.", month: "April" },
      { name: "Diwali", description: "Festival of lights, beautifully illuminated sarovar.", month: "October/November" }
    ],
    tips: [
      "Participate in the Langar (community kitchen) for a humbling meal.",
      "Wash your hands and feet at the entrance before proceeding.",
      "Maintain respectful silence near the holy book."
    ],
    nearbyAttractions: ["Jallianwala Bagh", "Wagah Border", "Partition Museum"],
    latitude: 31.6200,
    longitude: 74.8765,
    images: ["/images/temples/golden-temple.png"],
    featured: true,
    popularity: 10
  },

  // ── RAJASTHAN ─────────────────────────────────────────────────
  {
    id: "brahma-pushkar",
    name: "Brahma Temple",
    state: "Rajasthan",
    city: "Pushkar",
    description: "One of the very few temples in the world dedicated to Lord Brahma, the creator.",
    longDescription: "The Brahma Temple in Pushkar is one of the rarest temples in the world — dedicated to Lord Brahma, the creator-god of the Hindu trinity. While Brahma is a supreme deity, this remains one of the very few active temples dedicated to him, making Pushkar an extraordinary pilgrimage site.",
    deity: "Brahma",
    architecturalStyle: "Rajputana",
    story: "Legend says that when Brahma dropped a lotus flower to find a spot for a yagna (fire sacrifice), it fell at Pushkar, creating the sacred lake. The site is also where Brahma married a new wife (after his first wife Saraswati couldn't attend the yagna in time), which, according to some legends, led to a curse preventing his widespread worship.",
    architectureDetails: "The marble temple has a distinctive red shikhara visible above the Pushkar bazaar. A silver turtle stands at the entrance, and the inner sanctum holds the idol of Brahma with four faces. The ghat steps lead to the sacred Pushkar Lake.",
    timings: "6:30 AM - 1:30 PM, 3:00 PM - 8:30 PM",
    entryFee: "Free",
    dressCode: "Modest traditional attire. Footwear removed at entrance.",
    accessibility: "Old town narrow lanes; manageable for most visitors.",
    festivals: [
      { name: "Kartik Purnima / Pushkar Mela", description: "One of Asia's largest fairs with camel trading, cultural events, and lakeside bathing rituals.", month: "November" }
    ],
    tips: [
      "The Pushkar Lake ghats at sunset are extraordinarily beautiful.",
      "The Pushkar Camel Fair (November) is a once-in-a-lifetime spectacle.",
      "Beware of the 'Pushkar passport' scam — touts at the ghats who demand money for a ritual."
    ],
    nearbyAttractions: ["Pushkar Lake", "Savitri Temple (hilltop)", "Ajmer Dargah (14km)"],
    latitude: 26.4899,
    longitude: 74.5514,
    images: ["/images/temples/brahma-pushkar.png"],
    featured: false,
    popularity: 7
  },
  {
    id: "ranakpur",
    name: "Ranakpur Jain Temple",
    state: "Rajasthan",
    city: "Pali",
    description: "An awe-inspiring Jain temple with 1,444 uniquely carved marble pillars.",
    longDescription: "The Ranakpur Chaturmukha Dharana Vihara is one of the largest and most important Jain temples in the world. Built in the 15th century, it is a masterpiece of marble sculpture with 1,444 intricately carved pillars — no two alike — supporting 29 halls and 80 domes.",
    deity: "Adinath (First Jain Tirthankara)",
    architecturalStyle: "Jain (Maru-Gurjara)",
    story: "Built by merchant Dhanna Shah under the patronage of Rana Kumbha of Mewar, the temple's construction took 50 years. Vithaldas Sompura, the chief architect, had a divine vision of the design and executed it in white Makrana marble.",
    architectureDetails: "The four-faced (chaturmukha) design means the main idol faces all four cardinal directions. The ceiling carved in marble replicates the complexity of the night sky. Natural light plays through the lattice-carved marble walls, creating ever-changing patterns throughout the day.",
    timings: "12:00 PM - 5:00 PM (Non-Jain visitors)",
    entryFee: "₹200 for non-Jain visitors",
    dressCode: "White or light clothing; no leather. Menstruating women not permitted (traditional Jain practice).",
    accessibility: "Flat temple complex; good accessibility.",
    festivals: [
      { name: "Mahavir Jayanti", description: "Birth anniversary of Lord Mahavira, the 24th Tirthankara.", month: "March/April" }
    ],
    tips: [
      "Visit on a weekday and in the morning (from Noon opening) for a peaceful experience.",
      "Photography is allowed in most areas — the marble work is endlessly photogenic.",
      "Combine with the Kumbhalgarh Fort (48km) for a full day in the Aravalli hills."
    ],
    nearbyAttractions: ["Kumbhalgarh Fort", "Kumbhalgarh Wildlife Sanctuary", "Udaipur (96km)"],
    latitude: 25.1158,
    longitude: 73.4711,
    images: ["/images/temples/ranakpur.png"],
    featured: false,
    popularity: 8
  },
  {
    id: "eklingji",
    name: "Eklingji Temple",
    state: "Rajasthan",
    city: "Udaipur",
    description: "The divine patron of the Mewar kingdom — a 15th-century Shiva temple complex.",
    longDescription: "The Eklingji Temple, 22km north of Udaipur, is the presiding deity of the Mewar rulers of Rajasthan. The Maharanas considered themselves merely 'diwans' (prime ministers) of Eklingji, with the deity as the true ruler of Mewar.",
    deity: "Eklingji (Shiva)",
    architecturalStyle: "Rajputana (Mewar)",
    story: "The temple was originally built in 734 CE by Bappa Rawal, the founder of the Mewar dynasty. It was rebuilt and expanded after multiple invasions, and the current structure dates largely to the 15th century under Maharana Raimal.",
    architectureDetails: "The white marble complex contains 108 temples within the compound. The main four-faced Shiva lingam is made of black marble. The intricate jali (lattice) screen work and the ornate shikhara are particularly fine.",
    timings: "4:30 AM - 1:00 PM, 5:30 PM - 7:30 PM",
    entryFee: "Free",
    dressCode: "Modest traditional attire.",
    accessibility: "Moderate; paved paths inside the complex.",
    festivals: [
      { name: "Maha Shivaratri", description: "Grand celebrations with thousands of devotees.", month: "February/March" }
    ],
    tips: [
      "The village of Nagda (2km away) has beautifully carved 10th-century ruined temples — a hidden gem.",
      "The 22km drive from Udaipur through the Aravalli hills is scenic.",
      "The Maharana of Udaipur still visits every Monday — you may witness a royal puja."
    ],
    nearbyAttractions: ["Nagda Temple ruins", "Nathdwara (Shrinathji Temple)", "Haldighati"],
    latitude: 24.6947,
    longitude: 73.6761,
    images: ["/images/temples/eklingji.png"],
    featured: false,
    popularity: 6
  },

  // ── SIKKIM ────────────────────────────────────────────────────
  {
    id: "rumtek-monastery",
    name: "Rumtek Monastery",
    state: "Sikkim",
    city: "Gangtok",
    description: "One of the most important Tibetan Buddhist monasteries outside Tibet.",
    longDescription: "The Rumtek Dharma Chakra Centre is the largest monastery in Sikkim and one of the most significant centers of the Kagyu school of Tibetan Buddhism. It houses the sacred 'Black Crown' of the Karmapas and draws monks and scholars from across the Himalayan world.",
    deity: "Buddha (Tibetan Buddhist)",
    architecturalStyle: "Tibetan Buddhist",
    story: "The original monastery was built in the 16th century. The current structure was built by the 16th Karmapa Rangjung Rigpe Dorje in 1966 after he fled Tibet following the Chinese occupation. It is a replica of the Tsurphu Monastery, the traditional seat of the Karmapas.",
    architectureDetails: "The main gompa has a richly painted interior with thangka paintings, gilded statues, and elaborate ritual objects. The monastery complex includes a stupa, temple, shedra (college), and residence buildings on a hilltop above the Ranikhola Valley.",
    timings: "9:00 AM - 4:00 PM",
    entryFee: "Free (donation appreciated)",
    dressCode: "Modest clothing; remove shoes before entering the prayer hall.",
    accessibility: "Hilly terrain; steps throughout.",
    festivals: [
      { name: "Kagyu Monlam (New Year Prayers)", description: "A 10-day prayer festival with elaborate ritual dances (Cham).", month: "January/February" },
      { name: "Losar (Tibetan New Year)", description: "Celebrations with butter lamp offerings and Cham dances.", month: "February/March" }
    ],
    tips: [
      "Check if the monastery is open — political disputes have occasionally closed it to visitors.",
      "The drive from Gangtok through mountain forests is stunning.",
      "Ask to see the shedra (monastic college) — learning about Tibetan Buddhist studies is fascinating."
    ],
    nearbyAttractions: ["Gangtok", "Tsomgo Lake", "Nathula Pass"],
    latitude: 27.2671,
    longitude: 88.5989,
    images: ["/images/temples/rumtek.png"],
    featured: false,
    popularity: 6
  },

  // ── TAMIL NADU ────────────────────────────────────────────────
  {
    id: "brihadeeswarar",
    name: "Brihadeeswarar Temple",
    state: "Tamil Nadu",
    city: "Thanjavur",
    description: "A breathtaking UNESCO World Heritage site showcasing the zenith of Chola architecture.",
    longDescription: "The Brihadeeswarar Temple, often called the 'Big Temple', is an architectural marvel of the Chola dynasty. Standing tall for over a millennium, it features one of the tallest vimanas in the world and stunning frescoes.",
    deity: "Shiva",
    architecturalStyle: "Dravidian",
    story: "Built by Rajaraja Chola I in 1010 CE, this temple was designed to represent the emperor's vision of his power and relationship to the universal order. It has withstood the test of time, weathering empires, wars, and nature, remaining an active site of worship and awe.",
    architectureDetails: "The temple is constructed entirely of granite, a remarkable feat considering there are no granite quarries within a 60km radius. The massive shikara (dome) at the top is carved from a single stone weighing over 80 tons.",
    timings: "6:00 AM - 12:30 PM, 4:00 PM - 8:30 PM",
    entryFee: "Free",
    dressCode: "Modest clothing covering shoulders and knees. Traditional wear preferred.",
    accessibility: "Wheelchair accessible in the main courtyard, but some inner shrines require climbing steps.",
    festivals: [
      { name: "Maha Shivaratri", description: "Grand celebration of Lord Shiva.", month: "February/March" },
      { name: "Brahmotsavam", description: "Annual temple festival with processions.", month: "May" }
    ],
    tips: [
      "Visit during sunrise or sunset for the best lighting and cooler temperatures.",
      "Remove your footwear before entering the temple complex.",
      "Photography is allowed outside, but restricted in the inner sanctum."
    ],
    nearbyAttractions: ["Thanjavur Royal Palace", "Saraswathi Mahal Library", "Gangaikonda Cholapuram"],
    latitude: 10.7828,
    longitude: 79.1318,
    images: ["/images/temples/brihadeeswarar.png"],
    featured: true,
    popularity: 10
  },
  {
    id: "meenakshi-amman",
    name: "Meenakshi Amman Temple",
    state: "Tamil Nadu",
    city: "Madurai",
    description: "A vibrant, sprawling complex of towering gopurams and exquisite sculptures.",
    longDescription: "Located in the heart of Madurai, the Meenakshi Amman Temple is a masterpiece of Dravidian architecture. With its brightly painted gopurams (gateway towers) visible from across the city, it is a bustling center of devotion and art.",
    deity: "Meenakshi (Parvati) and Sundareswarar (Shiva)",
    architecturalStyle: "Dravidian",
    story: "The temple's origins trace back to antiquity, though the current structure was primarily built between 1623 and 1655 by Tirumalai Nayak. It tells the epic story of Goddess Meenakshi, born from a sacrificial fire, and her celestial marriage to Lord Shiva.",
    architectureDetails: "The complex features 14 gopurams, the tallest reaching 170 feet. The Hall of Thousand Pillars is renowned for its intricately carved figures, each narrating a mythological tale. The Golden Lotus Tank adds to the temple's serene ambiance.",
    timings: "5:00 AM - 12:30 PM, 4:00 PM - 10:00 PM",
    entryFee: "Free (Special darshan tickets available)",
    dressCode: "Strict traditional dress code. No shorts or sleeveless tops.",
    accessibility: "Accessible in main areas, though crowded. Wheelchairs available on request.",
    festivals: [
      { name: "Chithirai Festival", description: "Celebrates the divine marriage of Meenakshi and Sundareswarar.", month: "April/May" }
    ],
    tips: [
      "Hire a local guide to fully appreciate the complex mythology in the carvings.",
      "Explore the temple market around the outer walls for traditional crafts.",
      "Visit the temple museum in the Hall of Thousand Pillars."
    ],
    nearbyAttractions: ["Thirumalai Nayakkar Mahal", "Gandhi Memorial Museum", "Vandiyur Mariamman Teppakulam"],
    latitude: 9.9195,
    longitude: 78.1193,
    images: ["/images/temples/meenakshi.png"],
    featured: true,
    popularity: 9
  },
  {
    id: "ramanathaswamy",
    name: "Ramanathaswamy Temple",
    state: "Tamil Nadu",
    city: "Rameswaram",
    description: "One of the four Char Dham sites — the southernmost Jyotirlinga on a sacred island.",
    longDescription: "The Ramanathaswamy Temple on Rameswaram Island is one of the twelve Jyotirlingas and one of the four Char Dham pilgrimage sites. The island, connected to mainland India by the Pamban Bridge, holds one of Hinduism's most sacred sites where Lord Rama is said to have worshipped Shiva.",
    deity: "Ramanathaswamy (Shiva)",
    architecturalStyle: "Dravidian",
    story: "After rescuing Sita from Lanka, Lord Rama stopped at Rameswaram to perform a puja to Shiva to cleanse himself of the sin of killing Ravana (who was a Brahmin). He asked Hanuman to bring a Shivalingam from the Himalayas, but as time was running out, Sita made one from sand — which Rama worshipped first.",
    architectureDetails: "The temple's corridors are the longest in the world — over 1.2km of magnificent corridors flanked by rows of massive carved pillars. The temple has 22 sacred wells (theerthams) inside, and pilgrims bathe in all of them.",
    timings: "5:00 AM - 1:00 PM, 3:00 PM - 8:30 PM",
    entryFee: "Free",
    dressCode: "Men must be bare-chested inside. Traditional attire required.",
    accessibility: "Long corridors require significant walking. Wheelchair-accessible main areas.",
    festivals: [
      { name: "Brahmotsavam", description: "10-day grand festival with elaborate processions.", month: "February" },
      { name: "Maha Shivaratri", description: "Extraordinary celebrations at this sacred Jyotirlinga.", month: "February/March" }
    ],
    tips: [
      "The ritual of bathing in 22 sacred wells inside the temple is a unique experience — wear clothes you don't mind getting wet.",
      "The Agni Theertham (sea-bathing point) at the eastern entrance is a must-do ritual.",
      "Spend a night on the island — the atmosphere at dawn and dusk is extraordinary."
    ],
    nearbyAttractions: ["Dhanushkodi (land's end)", "Pamban Bridge", "Gandhamadhana Parvatham"],
    latitude: 9.2881,
    longitude: 79.3174,
    images: ["/images/temples/ramanathaswamy.png"],
    featured: false,
    popularity: 8
  },
  {
    id: "nataraja-chidambaram",
    name: "Nataraja Temple",
    state: "Tamil Nadu",
    city: "Chidambaram",
    description: "The cosmic dance of Shiva — one of the most philosophically profound temples in India.",
    longDescription: "The Nataraja Temple at Chidambaram enshrines Shiva as Nataraja — the lord of dance. This is the only temple in India dedicated to the space element (Akasha) among the Pancha Bhuta Stalams, where Shiva is worshipped as formless space. The temple is a living encyclopedia of classical Bharatanatyam dance.",
    deity: "Nataraja (Shiva as Cosmic Dancer)",
    architecturalStyle: "Dravidian",
    story: "The temple celebrates the legend of Shiva's cosmic dance (Ananda Tandava) in which he danced in the forest of Thillai, where the Chidambaram temple now stands, and defeated the egos of arrogant sages through the power of dance. The 'Chidambara Rahasyam' — a curtain concealing the formless absolute — is uniquely revealing.",
    architectureDetails: "The four gopurams are covered in 9 x 9 = 81 panels each depicting poses of classical Bharatanatyam. The roof of the main sanctum is covered in 21,600 golden tiles representing the number of breaths in a day, each nailed with golden nails.",
    timings: "5:00 AM - 12:30 PM, 4:30 PM - 9:30 PM",
    entryFee: "Free",
    dressCode: "Modest traditional attire.",
    accessibility: "Wide courtyards; moderate accessibility.",
    festivals: [
      { name: "Natyanjali Dance Festival", description: "Classical Bharatanatyam festival where Shiva is worshipped through dance.", month: "February/March" },
      { name: "Arudra Darshana", description: "Nataraja is worshipped in his cosmic dance form on Arudra star day.", month: "December/January" }
    ],
    tips: [
      "Hire a guide to explain the Chidambara Rahasyam — the 'secret' of empty space — it is philosophically profound.",
      "The gopuram sculptures are a masterclass in Bharatanatyam karanas (poses) — worth studying carefully.",
      "Attend the early morning Thiruvananda Andal (morning puja) for an intimate temple experience."
    ],
    nearbyAttractions: ["Pichavaram Mangrove Forest", "Cuddalore", "Gangaikonda Cholapuram"],
    latitude: 11.3993,
    longitude: 79.6934,
    images: ["/images/temples/nataraja.png"],
    featured: false,
    popularity: 7
  },

  // ── TELANGANA ─────────────────────────────────────────────────
  {
    id: "ramappa",
    name: "Ramappa Temple",
    state: "Telangana",
    city: "Warangal",
    description: "A UNESCO World Heritage Kakatiya temple — medieval India's finest gift to world architecture.",
    longDescription: "The Ramappa Temple, officially known as Rudreshwara Temple, is a UNESCO World Heritage Site built in 1213 CE by the Kakatiya dynasty. It is the only temple in the world named after its sculptor — Ramappa — a testament to the extraordinary artistry of its creation.",
    deity: "Shiva (Rudreshwara)",
    architecturalStyle: "Kakatiya Chalukyan",
    story: "General Recharla Rudra built the temple under the patronage of Kakatiya king Ganapati Deva. The sculptor Ramappa is said to have worked on it for 40 years, and the king was so impressed that he named the temple after the artist rather than himself — an almost unheard-of honor in ancient India.",
    architectureDetails: "Built on a star-shaped platform, the temple is famous for its 'floating bricks' — the roof tiles are so light they float on water, made of a special frothy clay. The black dolerite pillars are carved with madanika figures (bracket figures) of extraordinary grace.",
    timings: "8:00 AM - 6:00 PM",
    entryFee: "₹40 for Indians, ₹600 for foreigners",
    dressCode: "Casual modest clothing.",
    accessibility: "Flat grounds; good general accessibility.",
    festivals: [
      { name: "Shivaratri", description: "Major festival with cultural programs at the temple.", month: "February/March" }
    ],
    tips: [
      "Ask the ASI guard to show you the 'floating brick' demonstration — it is remarkable.",
      "The madanika (bracket figure) sculptures are considered among the finest depictions of feminine form in Indian art.",
      "Combine with the Warangal Fort for a day of Kakatiya history."
    ],
    nearbyAttractions: ["Warangal Fort", "Pakhal Lake", "Thousand Pillar Temple"],
    latitude: 18.2556,
    longitude: 79.9569,
    images: ["/images/temples/ramappa.png"],
    featured: false,
    popularity: 7
  },
  {
    id: "yadadri",
    name: "Yadadri Lakshmi Narasimha Temple",
    state: "Telangana",
    city: "Yadadri Bhuvanagiri",
    description: "A powerfully charged hilltop shrine of Lord Narasimha, newly and magnificently reconstructed.",
    longDescription: "The Yadadri Lakshmi Narasimha Temple is one of the most important Vishnu temples in South India. The ancient temple on Yadagirigutta Hill was recently renovated into a grand complex by the Telangana government, making it a magnificent new destination.",
    deity: "Lakshmi Narasimha (Vishnu)",
    architecturalStyle: "Dravidian (modern reconstruction)",
    story: "The hill is named after the sage Yada, who performed penance here. Lord Narasimha (Vishnu's man-lion avatar) appeared to him in five forms, making this the spot of the Pancha Narasimha (Five Narasimha) shrine.",
    architectureDetails: "The newly constructed temple complex is an ambitious recreation of classical Kakatiya and Dravidian styles. The hilltop complex features multiple mandapams and a gold-plated inner sanctum. The panoramic views from the hilltop are dramatic.",
    timings: "4:00 AM - 8:30 PM",
    entryFee: "Free; Special darshan tickets available",
    dressCode: "Traditional attire required; dhoti for men.",
    accessibility: "Lifts and escalators available for elderly and differently-abled pilgrims.",
    festivals: [
      { name: "Brahmotsavam", description: "Grand annual festival with processions and cultural events.", month: "Variable" }
    ],
    tips: [
      "The cable car (if operational) offers a fine view of the new temple complex.",
      "The temple is very popular on weekends — weekday visits are quieter.",
      "The newly built infrastructure around the temple is extensive and convenient."
    ],
    nearbyAttractions: ["Bhongir Fort", "Nalgonda", "Hyderabad (60km)"],
    latitude: 17.5667,
    longitude: 79.2500,
    images: ["/images/temples/yadadri.png"],
    featured: false,
    popularity: 7
  },

  // ── TRIPURA ───────────────────────────────────────────────────
  {
    id: "tripura-sundari",
    name: "Tripura Sundari Temple",
    state: "Tripura",
    city: "Udaipur",
    description: "One of the 51 Shakti Pithas and the presiding goddess of the Manikya kingdom.",
    longDescription: "The Tripura Sundari Temple at Udaipur (Tripura) is one of the 51 Shakti Pithas and one of the most revered temples in Northeast India. The goddess Tripura Sundari is the kul devi (clan deity) of the former ruling family of Tripura.",
    deity: "Tripura Sundari (Shakti)",
    architecturalStyle: "Bengali (bangala roof style)",
    story: "This is the spot where the right toe of Goddess Sati fell. The Manikya kings of Tripura were devoted patrons of the temple, and the goddess was the divine protector of their kingdom.",
    architectureDetails: "The temple is built in the Bengali bangla roof style with a distinctive curved roof. The lake (Kalyan Sagar) surrounding the temple is inhabited by giant turtles and fish considered sacred. The reflection of the temple in the lake is beautiful.",
    timings: "5:00 AM - 8:00 PM",
    entryFee: "Free",
    dressCode: "Modest traditional attire.",
    accessibility: "Flat area around the lake; good general accessibility.",
    festivals: [
      { name: "Diwali", description: "Major celebration at this Shakti temple.", month: "October/November" },
      { name: "Navaratri", description: "Nine days of special pujas and cultural events.", month: "September/October" }
    ],
    tips: [
      "Feed the sacred turtles and fish in the lake — a beautiful, peaceful activity.",
      "The surrounding landscape of southern Tripura is lush and beautiful.",
      "Combine with a visit to the Neermahal Water Palace (20km)."
    ],
    nearbyAttractions: ["Neermahal Water Palace", "Udaipur town", "Pilak archaeological site"],
    latitude: 23.5285,
    longitude: 91.4860,
    images: ["/images/temples/tripura-sundari.png"],
    featured: false,
    popularity: 5
  },

  // ── UTTAR PRADESH ─────────────────────────────────────────────
  {
    id: "kashi-vishwanath",
    name: "Kashi Vishwanath Temple",
    state: "Uttar Pradesh",
    city: "Varanasi",
    description: "The spiritual core of the world's oldest living city.",
    longDescription: "Located on the western banks of the holy river Ganges, the Kashi Vishwanath Temple is dedicated to Lord Shiva. It is a labyrinth of faith, history, and profound spirituality in the heart of Varanasi.",
    deity: "Shiva (Vishwanath/Vishveshwara)",
    architecturalStyle: "Nagara",
    story: "The temple has been destroyed and rebuilt several times. The current structure was built by the Maratha monarch, Ahilyabai Holkar of Indore, in 1780. The temple's domes were later covered in pure gold donated by Maharaja Ranjit Singh.",
    architectureDetails: "The temple consists of a series of smaller shrines located in a narrow lane called Vishwanath Gali. The newly constructed Vishwanath Corridor now connects the temple directly to the Ganges, creating a vast and majestic pathway.",
    timings: "3:00 AM - 11:00 PM",
    entryFee: "Free (Special tickets available for Mangala Aarti)",
    dressCode: "Strict modest traditional dress. No electronics allowed.",
    accessibility: "The new corridor has greatly improved accessibility, including ramps and facilities.",
    festivals: [
      { name: "Maha Shivaratri", description: "The entire city turns into a massive celebration.", month: "February/March" },
      { name: "Dev Deepawali", description: "The ghats are lit with millions of diyas.", month: "November" }
    ],
    tips: [
      "Attend the mesmerizing Ganga Aarti at Dashashwamedh Ghat in the evening.",
      "Navigate the narrow lanes to find local delicacies and silk shops.",
      "Book Aarti tickets well in advance as they are highly sought after."
    ],
    nearbyAttractions: ["Dashashwamedh Ghat", "Sarnath", "Assi Ghat"],
    latitude: 25.3109,
    longitude: 83.0107,
    images: ["/images/temples/kashi.png"],
    featured: true,
    popularity: 10
  },
  {
    id: "ram-janmabhoomi",
    name: "Ram Janmabhoomi Temple",
    state: "Uttar Pradesh",
    city: "Ayodhya",
    description: "The birthplace of Lord Rama — the magnificent new temple at the most sacred spot in Hinduism.",
    longDescription: "The Ram Janmabhoomi Temple in Ayodhya marks the believed birthplace of Lord Rama, one of the most revered deities in Hinduism. The newly constructed grand temple, inaugurated in January 2024, stands on the exact spot considered Rama's birthplace (Ram Lalla) and represents a milestone of incalculable spiritual significance.",
    deity: "Ram Lalla (Rama as a child)",
    architecturalStyle: "Nagara (Rajputana)",
    story: "Ayodhya is one of the seven most sacred cities in Hinduism. After centuries of disputed ownership and a Supreme Court verdict in 2019, a grand new temple was constructed at the Ram Janmabhoomi site and inaugurated on January 22, 2024 — one of modern India's most significant religious events.",
    architectureDetails: "The new temple is built in the Nagara style using pink Bansi Paharpur sandstone from Rajasthan and white Makrana marble for the inner sanctum. The main temple has three floors and a shikhara rising to 161 feet. The complex spans 70 acres with ancillary temples and facilities.",
    timings: "7:00 AM - 11:00 PM",
    entryFee: "Free",
    dressCode: "Traditional attire; no shorts or sleeveless clothing.",
    accessibility: "Fully modern and accessible; lifts and ramps throughout.",
    festivals: [
      { name: "Ram Navami", description: "Celebration of Lord Rama's birth — the most important festival at this temple.", month: "March/April" },
      { name: "Diwali (Deepotsav)", description: "Ayodhya lights millions of diyas on the Sarayu River bank — a spectacular sight.", month: "October/November" }
    ],
    tips: [
      "Book online darshan passes in advance during festivals and weekends.",
      "The Sarayu River ghat at sunrise and sunset is transcendently beautiful.",
      "Explore Ayodhya's many ancient temples (Hanuman Garhi, Kanak Bhawan) in the same visit."
    ],
    nearbyAttractions: ["Hanuman Garhi", "Kanak Bhawan", "Sarayu River Ghats"],
    latitude: 26.7954,
    longitude: 82.1944,
    images: ["/images/temples/ram-janmabhoomi.png"],
    featured: true,
    popularity: 10
  },
  {
    id: "krishna-janmasthan",
    name: "Krishna Janmabhoomi Temple",
    state: "Uttar Pradesh",
    city: "Mathura",
    description: "The sacred birthplace of Lord Krishna in the heart of Mathura.",
    longDescription: "The Krishna Janmasthan Temple complex in Mathura marks the exact spot where Lord Krishna is believed to have been born in a prison cell. Mathura is one of the seven most sacred cities of Hinduism and the birthplace of the most beloved deity in the Hindu pantheon.",
    deity: "Krishna",
    architecturalStyle: "Modern Nagara",
    story: "Lord Krishna was born at midnight in a prison cell where his parents Vasudeva and Devaki were imprisoned by his maternal uncle, the tyrant Kamsa. Immediately after birth, Vasudeva carried the infant across the flooded Yamuna River to safety.",
    architectureDetails: "The complex includes the main temple, the Garbhagriha (the prison cell birthplace), and the adjacent Shahi Eidgah. The Keshav Deo Temple within the complex is a beautiful modern structure.",
    timings: "5:00 AM - 12:00 PM, 4:00 PM - 9:30 PM",
    entryFee: "Free",
    dressCode: "Modest traditional attire.",
    accessibility: "Moderate; paved paths throughout the complex.",
    festivals: [
      { name: "Janmashtami", description: "Lord Krishna's birthday — celebrated with extraordinary fervor in his very birthplace.", month: "August" },
      { name: "Holi", description: "Mathura and Vrindavan's Holi celebrations are the most spectacular in India — lasting a week.", month: "March" }
    ],
    tips: [
      "The Mathura-Vrindavan circuit (35 temples, 11km apart) can be done in a long day.",
      "Holi in Vrindavan (15km from Mathura) is the most vibrant in the world — plan a year ahead.",
      "The Yamuna River ghats in Mathura, especially Vishram Ghat, are beautiful at sunset."
    ],
    nearbyAttractions: ["Vrindavan (Banke Bihari Temple)", "Govardhan Hill", "Dwarkadheesh Temple Mathura"],
    latitude: 27.5037,
    longitude: 77.6613,
    images: ["/images/temples/krishna-janmabhoomi.png"],
    featured: false,
    popularity: 8
  },

  // ── UTTARAKHAND ───────────────────────────────────────────────
  {
    id: "kedarnath",
    name: "Kedarnath Temple",
    state: "Uttarakhand",
    city: "Rudraprayag",
    description: "A rugged, mystical sanctuary set amidst the majestic Himalayas.",
    longDescription: "Perched at nearly 12,000 feet in the Garhwal Himalayas, Kedarnath is one of the Char Dham pilgrimage sites. The temple's ancient stone walls stand stark against the snow-clad peaks, offering an unparalleled spiritual aura.",
    deity: "Shiva",
    architecturalStyle: "Nagara (Mountain)",
    story: "Legend attributes the temple to the Pandavas from the Mahabharata, who sought Lord Shiva's forgiveness. The temple miraculously survived the devastating 2013 flash floods, further cementing its mystical reputation.",
    architectureDetails: "Built of massive, evenly cut grey stone slabs, the temple has a conical lingam in the inner sanctum. The architecture is sturdy, designed to withstand the harsh, snowy winters when the temple remains closed.",
    timings: "4:00 AM - 9:00 PM (Only open April/May to November)",
    entryFee: "Free",
    dressCode: "Heavy woolens and trekking gear. Modest attire inside.",
    accessibility: "Requires a 16km trek. Mules and helicopters are available.",
    festivals: [
      { name: "Opening/Closing Ceremonies", description: "Significant rituals when the idol is moved.", month: "May / November" }
    ],
    tips: [
      "Prepare physically for the high altitude and steep trek.",
      "Check weather conditions rigorously before planning the trip.",
      "Respect the fragile mountain ecosystem and avoid littering."
    ],
    nearbyAttractions: ["Chorabari Tal (Gandhi Sarovar)", "Gaurikund", "Vasuki Tal"],
    latitude: 30.7352,
    longitude: 79.0669,
    images: ["/images/temples/kedarnath.png"],
    featured: true,
    popularity: 9
  },
  {
    id: "badrinath",
    name: "Badrinath Temple",
    state: "Uttarakhand",
    city: "Chamoli",
    description: "One of the four Char Dham sites — Vishnu's abode in the high Himalayas.",
    longDescription: "The Badrinath Temple is dedicated to Lord Vishnu in his Badrinarayan form and is one of the four sites of the Char Dham pilgrimage. Located at 10,170 feet in the Garhwal Himalayas, between the Nar and Narayan mountain ranges, it is one of the holiest sites in Vaishnavism.",
    deity: "Badrinarayan (Vishnu)",
    architecturalStyle: "Nagara (Garhwali)",
    story: "Adi Shankaracharya is credited with reviving this shrine in the 8th century after discovering the idol of Vishnu in the Alaknanda River. The Rawal (chief priest) of Badrinath is traditionally a Keralite Nambudiri Brahmin, a tradition established by Shankaracharya himself.",
    architectureDetails: "The colorful facade with a painted stone relief of Badrinath is iconic. The temple's shikara is topped by a gilded roof. The hot springs (Tapt Kund) near the temple are where pilgrims take a ritual bath before darshan.",
    timings: "4:30 AM - 9:00 PM (Open May to November)",
    entryFee: "Free",
    dressCode: "Warm, modest traditional attire.",
    accessibility: "Motorable road to Badrinath; the temple is relatively accessible for a Himalayan shrine.",
    festivals: [
      { name: "Badri Kedar Festival", description: "Classical music and dance festival celebrating the twin shrines.", month: "June" },
      { name: "Mata Murti Mela", description: "Festival where Vishnu's mother is worshipped.", month: "September" }
    ],
    tips: [
      "Bathe in Tapt Kund (the hot spring) before entering the temple — the water is naturally heated.",
      "Visit Mana Village (4km away) — the last village before the Tibet border, with Vyasa's cave.",
      "The Vasudhara Falls (6km) and Vyas Gufa are worth the extra hike."
    ],
    nearbyAttractions: ["Mana Village", "Tapt Kund", "Vasudhara Falls"],
    latitude: 30.7433,
    longitude: 79.4938,
    images: ["/images/temples/badrinath.png"],
    featured: false,
    popularity: 9
  },
  {
    id: "haridwar-har-ki-pauri",
    name: "Har Ki Pauri Ghat",
    state: "Uttarakhand",
    city: "Haridwar",
    description: "The most sacred ghat in Haridwar — where the Ganges leaves the mountains for the plains.",
    longDescription: "Har Ki Pauri (Feet of Lord Hari) is the most sacred ghat in Haridwar, where the river Ganges is believed to leave the mountains and enter the plains. The evening Ganga Aarti here is one of the most spectacular religious ceremonies in India.",
    deity: "Ganga Maa (Mother Ganges)",
    architecturalStyle: "Traditional Ghat (not a temple building, but a sacred site)",
    story: "The footprint of Lord Vishnu is said to be imprinted on a stone at Har Ki Pauri. Haridwar is one of the seven most sacred cities of Hinduism — the spot where the Ganges first touches the plains is considered the gateway to the sacred.",
    architectureDetails: "The ghat is a broad stone stairway lined with temples and shrines descending to the river. A chain of lamps across the river at the aarti is a uniquely beautiful sight. The famous clock tower nearby is an Haridwar landmark.",
    timings: "Open 24 hours; Aarti at dusk (6:00 PM - 7:00 PM approximately)",
    entryFee: "Free",
    dressCode: "Modest clothing. Be careful with valuables in the crowd.",
    accessibility: "Steps to the river; upper ghat area accessible.",
    festivals: [
      { name: "Kumbh Mela", description: "Once every 12 years, Haridwar hosts the Kumbh Mela — 40-80 million pilgrims attend.", month: "March/April (every 12 years)" },
      { name: "Kanwar Yatra", description: "Millions of Shiva devotees carry Ganges water on foot to their local Shiva temples.", month: "July/August" }
    ],
    tips: [
      "The Ganga Aarti at dusk is one of India's most moving experiences — arrive 30 minutes early for a good spot.",
      "Hold on to your belongings tightly — the ghat is very crowded.",
      "Early morning dips in the Ganges at Haridwar are considered extremely auspicious."
    ],
    nearbyAttractions: ["Chandi Devi Temple (ropeway)", "Mansa Devi Temple (ropeway)", "Rishikesh (24km)"],
    latitude: 29.9588,
    longitude: 78.1644,
    images: ["/images/temples/haridwar.png"],
    featured: false,
    popularity: 9
  },

  // ── WEST BENGAL ───────────────────────────────────────────────
  {
    id: "kalighat",
    name: "Kalighat Kali Temple",
    state: "West Bengal",
    city: "Kolkata",
    description: "One of the 51 Shakti Pithas — a ferociously powerful Kali shrine at the heart of Kolkata.",
    longDescription: "The Kalighat Kali Temple is one of the most famous and important temples in India, dedicated to the fierce goddess Kali. It is one of the 51 Shakti Pithas (the right toes of Sati fell here) and has been a major center of Tantric worship for centuries.",
    deity: "Kali (Shakti)",
    architecturalStyle: "Bengali",
    story: "The spot where Sati's right toes fell (according to most accounts) is enshrined here. The goddess Kali's manifestation here is known as Dakshina Kali — the benevolent, protective form. The temple's fame inspired the name of the city (Kali-kata → Calcutta → Kolkata).",
    architectureDetails: "The main temple with its distinctive Bengali nabaratna (nine-spire) style is the center of a vast complex of subsidiary shrines. Inside, the golden-faced idol of Kali with a lolling tongue and four arms is intensely powerful in its impact.",
    timings: "5:00 AM - 2:00 PM, 5:00 PM - 9:30 PM",
    entryFee: "Free",
    dressCode: "Modest clothing; maintain decorum.",
    accessibility: "Manageable for most visitors; crowded narrow lanes.",
    festivals: [
      { name: "Kali Puja", description: "Kolkata's own great festival — the night of Kali — with thousands of decorated pandals.", month: "October/November" },
      { name: "Navratri", description: "Nine nights of special pujas and offerings.", month: "September/October" }
    ],
    tips: [
      "The temple can be intense and crowded — maintain mindfulness and patience.",
      "Animal sacrifice (goat) still takes place — be aware if this is distressing.",
      "The nearby Kalighat art style (Kalighat paintings) is a famous folk art — excellent for souvenirs."
    ],
    nearbyAttractions: ["Dakshineswar Kali Temple (ropeway from Dakshineswar)", "Victoria Memorial", "Howrah Bridge"],
    latitude: 22.5186,
    longitude: 88.3434,
    images: ["/images/temples/kalighat.png"],
    featured: false,
    popularity: 8
  },
  {
    id: "dakshineswar",
    name: "Dakshineswar Kali Temple",
    state: "West Bengal",
    city: "Kolkata",
    description: "The beautiful riverine temple where Sri Ramakrishna spent his spiritual life.",
    longDescription: "The Dakshineswar Kali Temple, on the eastern bank of the Hooghly River, is famous for its association with Sri Ramakrishna Paramahamsa — one of India's greatest spiritual masters of the 19th century. The beautiful 9-spired temple complex on the river is one of Kolkata's most serene sights.",
    deity: "Kali (Bhavatarini)",
    architecturalStyle: "Bengali Nabaratna",
    story: "Built by philanthropist Rani Rashmoni in 1855, the temple became famous when Sri Ramakrishna became its head priest and experienced intense mystical visions of the goddess here. His disciple Swami Vivekananda first met him at Dakshineswar.",
    architectureDetails: "The main temple has nine spires (nabaratna) and is flanked by 12 Shiva temples in a row, facing the river. The large courtyard, the Panchavati (five sacred trees) where Ramakrishna meditated, and the bathing ghat on the Hooghly create a complete pilgrim landscape.",
    timings: "6:00 AM - 12:30 PM, 3:00 PM - 8:30 PM",
    entryFee: "Free",
    dressCode: "Modest traditional attire preferred.",
    accessibility: "Well-maintained complex; good general accessibility.",
    festivals: [
      { name: "Kali Puja", description: "Grand annual celebration of the mother goddess.", month: "October/November" },
      { name: "Snana Yatra", description: "Bathing festival of the deity.", month: "May/June" }
    ],
    tips: [
      "The room where Sri Ramakrishna lived and meditated is preserved and is deeply moving to visit.",
      "The riverfront at dawn, with the 12 Shiva temples reflected in the Hooghly, is a beautiful sight.",
      "Combine with a visit to Belur Math (Ramakrishna Mission headquarters) on the opposite bank."
    ],
    nearbyAttractions: ["Belur Math", "Hooghly Imambara", "Botanical Gardens (Howrah)"],
    latitude: 22.6365,
    longitude: 88.3575,
    images: ["/images/temples/dakshineswar.png"],
    featured: false,
    popularity: 8
  },

  // ── HIMACHAL PRADESH (additional) ─────────────────────────────
  {
    id: "baijnath",
    name: "Baijnath Temple",
    state: "Himachal Pradesh",
    city: "Kangra",
    description: "A 13th-century Nagara-style Shiva temple perfectly preserved in the Kangra Valley.",
    longDescription: "The Baijnath Temple in the Kangra Valley is dedicated to Shiva as Vaidyanath — the lord of physicians. Built in the 13th century, it is one of the finest examples of Nagara architecture in the Himalayan foothills.",
    deity: "Vaidyanath (Shiva)",
    architecturalStyle: "Nagara (Pratihara style)",
    story: "The name Baijnath (Vaidyanath) reflects the belief that Shiva is the supreme healer. This temple was built by two local merchants, Manyuka and Ahuka, in 1204 CE as attested by an inscription inside.",
    architectureDetails: "The finely carved stone temple has a curvilinear shikhara and a beautiful antarala (antechamber). The original stone construction has been preserved remarkably well. The surrounding village and the Binwa stream add to the pastoral beauty.",
    timings: "6:00 AM - 8:00 PM",
    entryFee: "Free",
    dressCode: "Modest casual clothing.",
    accessibility: "Flat village setting; good accessibility.",
    festivals: [
      { name: "Shivratri", description: "Community celebrations in the village.", month: "February/March" }
    ],
    tips: [
      "The temple is often overlooked by tourists heading to Kangra — enjoy the quiet.",
      "The surrounding Kangra Valley views of the Dhauladhar range are spectacular.",
      "Pair with a visit to Dharamshala/McLeod Ganj (60km) for a full trip."
    ],
    nearbyAttractions: ["Palampur Tea Gardens", "Dharamshala", "Kangra Fort"],
    latitude: 32.0516,
    longitude: 76.6508,
    images: ["/images/temples/baijnath.png"],
    featured: false,
    popularity: 5
  },

  // ── ANDAMAN & NICOBAR ISLANDS ─────────────────────────────────
  {
    id: "sarkari-diglipur",
    name: "Sadhu Tila Temple",
    state: "Andaman & Nicobar Islands",
    city: "Port Blair",
    description: "A serene hilltop temple offering panoramic views of Port Blair's bay.",
    longDescription: "The Sadhu Tila Temple sits on a hillock near Haddo Jetty in Port Blair and is one of the most peaceful places of worship in the Andaman Islands. The temple serves the local Hindu community and offers lovely views of the surrounding waters.",
    deity: "Shiva",
    architecturalStyle: "Simple South Indian",
    story: "The temple was established by early settlers in the Andamans who brought their faith from mainland India. For many generations of islanders separated from the mainland, this small temple was the community's spiritual anchor.",
    architectureDetails: "A modest stone structure with a small shikhara and a surrounding garden. The hilltop location with the sea breeze makes it uniquely pleasant.",
    timings: "6:00 AM - 7:00 PM",
    entryFee: "Free",
    dressCode: "Casual modest clothing.",
    accessibility: "Gentle hill climb; manageable for most.",
    festivals: [
      { name: "Maha Shivaratri", description: "Community gathering and puja.", month: "February/March" }
    ],
    tips: [
      "The Andamans are primarily a natural heritage destination — combine the temple with visits to Havelock, Neil Island, and the Cellular Jail.",
      "The Andaman Islands have a small but close-knit Hindu temple community — you may be warmly received.",
      "Morning visits offer sea breezes and a quiet, reflective atmosphere."
    ],
    nearbyAttractions: ["Cellular Jail", "Ross Island", "Radhanagar Beach (Havelock)"],
    latitude: 11.6744,
    longitude: 92.7390,
    images: ["/images/temples/sadhu-tila.png"],
    featured: false,
    popularity: 3
  },

  // ── PUDUCHERRY ────────────────────────────────────────────────
  {
    id: "manakula-vinayagar",
    name: "Manakula Vinayagar Temple",
    state: "Puducherry",
    city: "Puducherry",
    description: "The beloved Ganesha temple in the heart of French-colonial Puducherry.",
    longDescription: "The Manakula Vinayagar Temple is the most famous temple in Puducherry, dedicated to Lord Ganesha. Despite the French colonial administration's repeated attempts to relocate it, the temple stood firm — becoming a symbol of the resilience of the local Hindu community.",
    deity: "Vinayagar (Ganesha)",
    architecturalStyle: "Dravidian",
    story: "The French colonial government tried multiple times to demolish or relocate the temple to make way for urban development. Each time, popular resistance prevented it. The temple elephant's habit of blessing visitors is famous throughout South India.",
    architectureDetails: "A traditional Dravidian gopuram marks the entrance. Inside, 40 different forms of Ganesha are depicted in the mandapam. The Ganesha idol is flanked by his consorts Siddhi and Buddhi.",
    timings: "5:45 AM - 12:30 PM, 4:00 PM - 9:30 PM",
    entryFee: "Free",
    dressCode: "Modest traditional attire.",
    accessibility: "Central location with good accessibility.",
    festivals: [
      { name: "Vinayaka Chaturthi", description: "The main festival celebrated with processions and cultural events.", month: "August/September" }
    ],
    tips: [
      "Let the temple elephant bless you — it gently taps your head with its trunk in exchange for a coin.",
      "Puducherry's French Quarter surrounding the temple is excellent for a walk.",
      "The Sri Aurobindo Ashram (1km away) offers a very different but equally profound spiritual experience."
    ],
    nearbyAttractions: ["Sri Aurobindo Ashram", "Auroville", "Pondicherry Museum"],
    latitude: 11.9342,
    longitude: 79.8312,
    images: ["/images/temples/manakula-vinayagar.png"],
    featured: false,
    popularity: 6
  }
];
