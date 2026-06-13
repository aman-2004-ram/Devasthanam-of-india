export interface State {
  id: string;
  name: string;
  description: string;
  templeCount: number;
}

export const states: State[] = [
  // ── 28 STATES ──────────────────────────────────────────────────
  {
    id: "andhra-pradesh",
    name: "Andhra Pradesh",
    description: "Home to Tirupati — the world's most visited temple — and a wealth of ancient Dravidian and Buddhist heritage.",
    templeCount: 3
  },
  {
    id: "arunachal-pradesh",
    name: "Arunachal Pradesh",
    description: "The 'Land of the Rising Sun' with sacred tribal sites, Buddhist monasteries, and ancient pilgrimage spots in the eastern Himalayas.",
    templeCount: 1
  },
  {
    id: "assam",
    name: "Assam",
    description: "The gateway to India's northeast, home to the mighty Kamakhya — one of the most powerful Shakti Pithas in the subcontinent.",
    templeCount: 2
  },
  {
    id: "bihar",
    name: "Bihar",
    description: "The cradle of civilization, Buddhism, and Jainism — where the Buddha found enlightenment and ancient kingdoms shaped India's spiritual map.",
    templeCount: 2
  },
  {
    id: "chhattisgarh",
    name: "Chhattisgarh",
    description: "A deeply forested state with tribal temple traditions, ancient Nagara-style shrines, and India's most unique Dussehra festival.",
    templeCount: 2
  },
  {
    id: "goa",
    name: "Goa",
    description: "Beyond the beaches, Goa's temple heartland reveals a unique syncretic architecture blending Dravidian tradition with Portuguese baroque.",
    templeCount: 2
  },
  {
    id: "gujarat",
    name: "Gujarat",
    description: "Vibrant coastal temples blending Chalukya history with enduring devotion — from the eternal Somnath to Krishna's legendary Dwarka.",
    templeCount: 3
  },
  {
    id: "haryana",
    name: "Haryana",
    description: "The land of the Mahabharata — Kurukshetra's sacred plains are where the great battle was fought and the Bhagavad Gita was revealed.",
    templeCount: 1
  },
  {
    id: "himachal-pradesh",
    name: "Himachal Pradesh",
    description: "The 'Land of the Gods' — mountain deities, ancient pagoda temples, eternal flames, and forest shrines at every turn.",
    templeCount: 3
  },
  {
    id: "jharkhand",
    name: "Jharkhand",
    description: "Home to Baidyanath Dham — one of the twelve Jyotirlingas — and a land where tribal sacred traditions meet ancient Hindu pilgrimage.",
    templeCount: 1
  },
  {
    id: "karnataka",
    name: "Karnataka",
    description: "A rich tapestry of Hoysala, Chalukya, and Vijayanagara ruins and living shrines — from Hampi's bouldered ruins to coastal sacred groves.",
    templeCount: 3
  },
  {
    id: "kerala",
    name: "Kerala",
    description: "God's Own Country — home to the world's wealthiest temple, the beloved Guruvayurappan, and the great Sabarimala pilgrimage.",
    templeCount: 3
  },
  {
    id: "madhya-pradesh",
    name: "Madhya Pradesh",
    description: "The heart of India — Khajuraho's UNESCO temples, Ujjain's Jyotirlinga, and Omkareshwar's sacred island float in a sea of ancient faith.",
    templeCount: 3
  },
  {
    id: "maharashtra",
    name: "Maharashtra",
    description: "From Mumbai's Siddhivinayak to Shirdi's beloved Sai Baba and the ancient Jyotirlingas, Maharashtra's spiritual landscape is extraordinary.",
    templeCount: 3
  },
  {
    id: "manipur",
    name: "Manipur",
    description: "The birthplace of Manipuri Raas Leela — Krishna's classical dance tradition thrives here as a living form of temple worship.",
    templeCount: 1
  },
  {
    id: "meghalaya",
    name: "Meghalaya",
    description: "The 'Abode of the Clouds' — ancient Jaintia Kingdom temples surrounded by enigmatic megalithic standing stones.",
    templeCount: 1
  },
  {
    id: "mizoram",
    name: "Mizoram",
    description: "Primarily a Christian state, Mizoram's spiritual heritage reflects indigenous Mizo traditions and beautiful hilltop churches.",
    templeCount: 0
  },
  {
    id: "nagaland",
    name: "Nagaland",
    description: "Nagaland's Naga tribal sacred traditions are deeply woven into nature — ancient village morung (ceremonial houses) serve as spiritual centers.",
    templeCount: 0
  },
  {
    id: "odisha",
    name: "Odisha",
    description: "The cradle of Kalinga architecture — the chariot of Konark, the cosmic dancers of Lingaraj, and the Rath Yatra of Jagannath call pilgrims home.",
    templeCount: 3
  },
  {
    id: "punjab",
    name: "Punjab",
    description: "The land of five rivers, offering deep spiritual peace and the radiant Golden Temple — one of the world's most beautiful religious sites.",
    templeCount: 1
  },
  {
    id: "rajasthan",
    name: "Rajasthan",
    description: "The only Brahma temple, the miraculous Jain temples of Ranakpur and Dilwara, and the sacred lake of Pushkar make Rajasthan unique.",
    templeCount: 3
  },
  {
    id: "sikkim",
    name: "Sikkim",
    description: "A Himalayan Buddhist kingdom — monasteries perched on mountain ridges, with Rumtek being one of the most significant Tibetan Buddhist sites outside Tibet.",
    templeCount: 1
  },
  {
    id: "tamil-nadu",
    name: "Tamil Nadu",
    description: "The heartland of Dravidian architecture — towering gopurams, sprawling temple cities, and living traditions going back three millennia.",
    templeCount: 4
  },
  {
    id: "telangana",
    name: "Telangana",
    description: "Kakatiya splendor lives in Ramappa's UNESCO-listed sculptures and Yadadri's hilltop shrine, where ancient and modern India meet in devotion.",
    templeCount: 2
  },
  {
    id: "tripura",
    name: "Tripura",
    description: "A Shakti Pitha of great antiquity — the Tripura Sundari temple reflects the long Manikya kingdom's devotion to the mother goddess.",
    templeCount: 1
  },
  {
    id: "uttar-pradesh",
    name: "Uttar Pradesh",
    description: "The ancient soul of India — Varanasi, Ayodhya, Mathura, and Vrindavan together form the most sacred stretch of spiritual geography in the world.",
    templeCount: 3
  },
  {
    id: "uttarakhand",
    name: "Uttarakhand",
    description: "Devbhoomi — the Land of the Gods — hosts the Char Dham pilgrimage, the source of the Ganga, and the high-Himalayan shrines of Shiva and Vishnu.",
    templeCount: 3
  },
  {
    id: "west-bengal",
    name: "West Bengal",
    description: "The cradle of Indian renaissance — Kalighat's fierce goddess, Dakshineswar's mystical river temple, and the living legacy of Sri Ramakrishna.",
    templeCount: 2
  },

  // ── 8 UNION TERRITORIES ────────────────────────────────────────
  {
    id: "andaman-and-nicobar-islands",
    name: "Andaman & Nicobar Islands",
    description: "Remote island temples serve the diverse Hindu community of this archipelago, surrounded by one of the world's most pristine natural landscapes.",
    templeCount: 1
  },
  {
    id: "chandigarh",
    name: "Chandigarh",
    description: "India's planned city also has a quiet spiritual side — the Chandi Devi temple gives the city its name, and the Mansa Devi shrine is nearby.",
    templeCount: 0
  },
  {
    id: "dadra-and-nagar-haveli-and-daman-and-diu",
    name: "Dadra & Nagar Haveli and Daman & Diu",
    description: "Small union territories with local Vaishnavite and Shaivite shrines, including the Vanangana Temple, reflecting centuries of cultural exchange.",
    templeCount: 0
  },
  {
    id: "delhi",
    name: "Delhi",
    description: "The national capital is a city of temples — from the world's largest comprehensive Hindu temple (Akshardham) to Birla Mandir and Laxmi Narayan.",
    templeCount: 2
  },
  {
    id: "jammu-and-kashmir",
    name: "Jammu & Kashmir",
    description: "Mystical mountain shrines — Vaishno Devi's cave pilgrimage and the Shankaracharya hilltop temple above Srinagar's Dal Lake.",
    templeCount: 2
  },
  {
    id: "ladakh",
    name: "Ladakh",
    description: "A high-altitude Tibetan Buddhist landscape of extraordinary beauty — Hemis, Thiksey, Diskit, and Lamayuru monasteries dot the moonscape.",
    templeCount: 0
  },
  {
    id: "lakshadweep",
    name: "Lakshadweep",
    description: "A predominantly Muslim archipelago in the Arabian Sea, where the spiritual life is centered on mosques — a different but equally sacred India.",
    templeCount: 0
  },
  {
    id: "puducherry",
    name: "Puducherry",
    description: "The French-influenced coastal enclave has a vibrant Tamil Hindu temple tradition alongside the Sri Aurobindo Ashram and Auroville.",
    templeCount: 1
  }
];
