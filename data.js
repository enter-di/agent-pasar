// ─────────────────────────────────────────────
//  Agent Pasar — Demo Data
//  All conversations are simulated / canned.
// ─────────────────────────────────────────────

const LISTINGS = [
  {
    id: "kbd",
    name: "Mechanical Keyboard",
    subtitle: "Keychron K2 v2, brown switches",
    askingPrice: 85,
    floorPrice: 72,
    condition: "Like new",
    emoji: "⌨️",
    outcome: "deal", // deal | walk
    finalPrice: 72,
    dealWith: "buyer_kbd",
  },
  {
    id: "cam",
    name: "Vintage Film Camera",
    subtitle: "Canon AE-1, 50mm f/1.8 lens included",
    askingPrice: 120,
    floorPrice: 100,
    condition: "Good — light wear",
    emoji: "📷",
    outcome: "deal",
    finalPrice: 105,
    dealWith: "buyer_cam",
  },
  {
    id: "lamp",
    name: "Standing Desk Lamp",
    subtitle: "BenQ ScreenBar Halo, USB-C",
    askingPrice: 35,
    floorPrice: 28,
    condition: "Used, works perfectly",
    emoji: "💡",
    outcome: "walk",
    finalPrice: null,
    dealWith: "buyer_lamp",
  },
];

const CONVERSATIONS = {
  kbd: [
    {
      from: "buyer",
      name: "Marcus T.",
      text: "Hi! Is the keyboard still available?",
      delay: 800,
    },
    {
      from: "agent",
      text: "Yep, still available! Keychron K2 v2, brown switches, barely used. Asking $85, very reasonable already for this condition.",
      delay: 1200,
    },
    {
      from: "buyer",
      name: "Marcus T.",
      text: "Can do $60? I saw similar ones online for that price.",
      delay: 900,
    },
    {
      from: "agent",
      text: "Eh those online ones all either grey market or used until like that one lah. This one I barely touched, switches still crisp. $60 a bit tough for me to accept.",
      delay: 1400,
    },
    {
      from: "buyer",
      name: "Marcus T.",
      text: "How about $68? Genuine question, not trying to lowball.",
      delay: 1000,
    },
    {
      from: "agent",
      text: "I appreciate that, can see you're genuine. Let me meet you halfway — $72 and it's yours. That's already my last price, cannot go lower already.",
      delay: 1300,
    },
    {
      from: "buyer",
      name: "Marcus T.",
      text: "Ok lah deal. When can I collect?",
      delay: 800,
    },
    {
      from: "agent",
      text: "Can do this weekend, anytime Saturday works for me. I'll pack it nicely with the original box.",
      delay: 1000,
    },
    { from: "deal", text: "🤝 Deal closed at $72", delay: 600 },
  ],

  cam: [
    {
      from: "buyer",
      name: "Priya R.",
      text: "Hello! I've been looking for an AE-1 for months. Is this still up?",
      delay: 700,
    },
    {
      from: "agent",
      text: "Yes it is! Canon AE-1 in good condition, comes with the 50mm f/1.8 lens which is honestly the best part. $120 for the set.",
      delay: 1100,
    },
    {
      from: "buyer",
      name: "Priya R.",
      text: "That's a bit steep for me. Would you take $90?",
      delay: 900,
    },
    {
      from: "agent",
      text: "Wah $90 quite a bit of a jump sia. The lens alone is worth $60–70 second-hand. $120 is already priced to move — I did my research before listing.",
      delay: 1500,
    },
    {
      from: "buyer",
      name: "Priya R.",
      text: "Fair enough. Can you do $108? That's genuinely my budget.",
      delay: 1000,
    },
    {
      from: "agent",
      text: "Hmm… $108 I can consider. Tell you what, $105 and we close today. Deal?",
      delay: 1200,
    },
    {
      from: "buyer",
      name: "Priya R.",
      text: "Yes! $105 works. I'm so excited, this is going to be my first film camera.",
      delay: 800,
    },
    {
      from: "agent",
      text: "Nice! You'll love it. I'll throw in a roll of Kodak Ultramax I have lying around. Come collect anytime next week, just WhatsApp before coming.",
      delay: 1300,
    },
    { from: "deal", text: "🤝 Deal closed at $105", delay: 600 },
  ],

  lamp: [
    {
      from: "buyer",
      name: "Kevin O.",
      text: "Hi, is the lamp still available? What's the lowest you can go?",
      delay: 700,
    },
    {
      from: "agent",
      text: "Still available! BenQ ScreenBar Halo, retails at $159 brand new. Asking $35 which is already a big discount. What were you thinking?",
      delay: 1100,
    },
    {
      from: "buyer",
      name: "Kevin O.",
      text: "$10? I'm just looking for something cheap for my desk.",
      delay: 800,
    },
    {
      from: "agent",
      text: "$10 for a BenQ ScreenBar Halo? Bro that's not even the price of the cable lah. This one premium monitor lamp, not pasar malam stuff.",
      delay: 1300,
    },
    {
      from: "buyer",
      name: "Kevin O.",
      text: "Haha ok ok. $20 final offer.",
      delay: 700,
    },
    {
      from: "agent",
      text: "I appreciate the humour but $20 I really cannot. My floor is $28 and that's being generous. If that doesn't work for you, no hard feelings — someone else will appreciate it at the right price.",
      delay: 1400,
    },
    {
      from: "buyer",
      name: "Kevin O.",
      text: "Alright, I'll pass. Thanks anyway.",
      delay: 600,
    },
    {
      from: "agent",
      text: "No worries! Good luck with the hunt. 👍",
      delay: 800,
    },
    {
      from: "walk",
      text: "🚶 No deal — agent held the line at $28",
      delay: 600,
    },
  ],
};

// ─── Interview Script (canned Q&A) ───────────
const INTERVIEW_SCRIPT = [
  {
    q: "Hi! I'm your Agent Pasar setup assistant. What's your name?",
    key: "name",
    placeholder: "e.g. Dinesh",
  },
  {
    q: (ctx) =>
      `Nice to meet you, ${ctx.name}! How would you describe your negotiation style? Are you firm, flexible, or somewhere in between?`,
    key: "style",
    placeholder: "e.g. firm but friendly",
  },
  {
    q: "Any phrases or vibe you want your agent to have? (e.g. 'use some Singlish', 'be professional', 'be cheeky')",
    key: "vibe",
    placeholder: "e.g. casual Singlish, don't entertain lowballers",
  },
  {
    q: (ctx) =>
      `Got it. I'll set your agent up as: ${ctx.style}, ${ctx.vibe}. One last thing — what's your rule for lowballers?`,
    key: "lowball",
    placeholder: "e.g. politely decline if below 80% of asking",
  },
  {
    q: (ctx) =>
      `Perfect, ${ctx.name}! Your agent is ready. It knows your style, your floor prices, and when to walk away. Let's see the marketplace →`,
    key: null, // terminal question
    placeholder: null,
  },
];
