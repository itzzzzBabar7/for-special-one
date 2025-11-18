const textConfig = {
  landing: {
    title: "Hey Princess 💕",
    subtitle: "I Wanted to do something special for you, so I made something special just for you...",
    lastLine: "Click below to see what it is! ✨",
    button: "Open My Heart 💖",
    footer: "Made with love, only for you 💕",
  },

  // ActivityPage/Letter configuration
  letter: {
    headerTitle: "A Love Letter 💌",
    headerSubtitle: "From my heart to yours",
    letterHeaderTitle: "My Loveliest Sania Khan",
    letterMessage: `My dearest wifey,

Every moment with you feels like a beautiful dream that I never want to wake up from.

I want you to know that you are the most precious person in my life. Every day with you is a gift, and I'm grateful for every moment we share together.You're the calm in my chaos, the warmth in my cold days, and the feeling i never want to lose. I love you sooooooooooooooooooooooooo much - deeply,quietly,endlessly.<3
`,
    letterSignature: "With all my love, Always yours 💕`",
    envelopeClickHint: "Click to open the envelope",
    specialDeliveryText: "Special Delivery 💌",
    continueButton: "Continue To See More ✨"
  },

  chillZone: {
    heading: "A Dedicated Playlist For You",
    subheading: "I Hope You'll Like It",
    chooseTrackHint: "Choose a track to start vibing ✨",
    continueButton: "Continue to Next ✨",
    tracks: [
      { id: 1, title: "Dil ye dhokha dhadi kar dega", caption: "You own this heart — dedicated to you 💞" },
      { id: 2, title: "If the world was ending", caption: "Even if the world ends, I'd still find you 🤍" },
      { id: 3, title: "Dil jhoom jhoom jaye", caption: "Every beat of my heart sings your name 💞" }
    ]
  },

  cards: {
    heading: "Some Special Cards For You",
    subheading: "Click each card to reveal a special message!",
    tapLabel: "✨ Tap!",
    progress: {
      start: "Start by tapping any card above ✨",
      discovered: (n, total) => `${n} of ${total} messages discovered! Keep exploring 💕`,
      complete: "Amazing! You've discovered all the messages! 🎉"
    },
    popup: {
      title: "All Messages Unlocked!",
      message: "Each message is a piece of my heart that belongs to you forever. ✨",
      openFinal: "Open the Final Letter 💌",
      stay: "Stay here a bit longer"
    },
    cardMessages: [
      "I don't realize it — but somewhere between your smiles and your words, my heart chose you. 💖",
      "The way you exist — the way you breath,smile,speak -- It's my favorite poetry now. ✨",
      "Loving you isn't a choice anymore — it's the most natural thing my heart does. 🌸"
    ]
  },

  finalLetter: {
    title: "Final Love Letter",
    sealingText: "Sealing your letter...",
    sealButton: "Seal this Letter 💌",
    restartButton: "Restart",
    sealedTitle: "Letter Sealed with Love",
    sealedSubtitle: "I always love you",
    typedDefault: "My heart is Always Yours 💕",
    experienceAgain: "Experience Again ✨",
    sendKissButton: "Send a Virtual Kiss 💋",
    dateLocale: "en-US",
    // Letter content
    letterGreeting: "My sweetest darling,",
    letterParagraphs: [
      "You're the calm I reach for and the laugh that brightens my day.",
      "I hope this tiny world made you smile — and whispered how much you mean to me.",
      "I'll keep making memories, big and small, always with you.",
      "Forever yours, in every little universe."

    ],
    sealingNote: "Sealing will finish the experience."
  },

  common: {
    continue: "Continue to Next ✨",
    close: "Close",
    ok: "OK"
  }
};

export default textConfig;