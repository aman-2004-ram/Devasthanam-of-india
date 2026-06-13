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
    featured: false,
    popularity: 9
  },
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
    featured: false,
    popularity: 9
  },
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
  }
];