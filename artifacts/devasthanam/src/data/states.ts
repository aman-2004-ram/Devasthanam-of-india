export interface State {
  id: string;
  name: string;
  description: string;
  templeCount: number;
}

export const states: State[] = [
  {
    id: "tamil-nadu",
    name: "Tamil Nadu",
    description: "The heartland of Dravidian architecture, home to massive gopurams and sprawling temple cities.",
    templeCount: 2
  },
  {
    id: "punjab",
    name: "Punjab",
    description: "The land of five rivers, offering deep spiritual peace and the radiant Golden Temple.",
    templeCount: 1
  },
  {
    id: "odisha",
    name: "Odisha",
    description: "Known for the distinctive Kalinga architecture, coastal shrines, and the chariot festival.",
    templeCount: 2
  },
  {
    id: "jammu-and-kashmir",
    name: "Jammu & Kashmir",
    description: "Mystical mountain shrines hidden in caves and snow-clad peaks.",
    templeCount: 1
  },
  {
    id: "gujarat",
    name: "Gujarat",
    description: "Vibrant coastal temples blending Chalukya history with enduring devotion.",
    templeCount: 1
  },
  {
    id: "uttarakhand",
    name: "Uttarakhand",
    description: "The 'Land of the Gods' (Devbhoomi), hosting the arduous and divine Himalayan Char Dham.",
    templeCount: 1
  },
  {
    id: "karnataka",
    name: "Karnataka",
    description: "A rich tapestry of Hoysala, Chalukya, and Vijayanagara ruins and living shrines.",
    templeCount: 1
  },
  {
    id: "uttar-pradesh",
    name: "Uttar Pradesh",
    description: "The ancient soul of India, where the holy Ganges witnesses timeless rituals.",
    templeCount: 1
  }
];