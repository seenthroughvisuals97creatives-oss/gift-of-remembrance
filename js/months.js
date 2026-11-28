/* ===============================================================
   THIS FILE = THE 12 ZODIAC SIGNS, THE 4 ELEMENTS AND THE 12 MONTHS.
   The visitor gives a month and a day, and the exact sign is worked out
   from the date. Everything the surprise notice says about a sign comes
   from this file.

   TO CHANGE WORDS: edit the text between quote marks.
   TO ADD OR REMOVE A TRAIT: add or remove one "word" in the lists.
   The sign data below is yours, copied from your list (a few typing
   slips were fixed: "AMBMON" is now AMBITION, "SAGITIARIUS" is Sagittarius).

   Fields for each sign
     dates    = the dates the sign covers, shown to the visitor
     sigil    = its symbol
     element  = Fire, Water, Air or Earth (the "triplicity")
     quality  = Cardinal, Kerubic or Mutable (explained in QUALITIES below)
     phrase   = the key phrase, shown big
     word     = the key word
     gifts    = the positive traits
     edges    = the traits to be aware of
   =============================================================== */
(function () {
  var GOR = (window.GOR = window.GOR || {});

  GOR.signs = {
    Aries: {
      dates: "March 21 to April 19", sigil: "Ram's horns", element: "Fire", quality: "Cardinal",
      phrase: "I AM", word: "ACTIVITY",
      gifts: ["quick", "initiating", "pioneering", "executive", "eager", "courageous", "independent", "dynamic", "impulsive", "competitive", "lives in the present"],
      edges: ["quick-tempered", "overbearing", "violent", "intolerant", "egotistical", "impatient", "abrupt", "doesn't follow through", "hasty", "“after ME”"]
    },
    Taurus: {
      dates: "April 20 to May 20", sigil: "Bull's head", element: "Earth", quality: "Kerubic",
      phrase: "I HAVE", word: "STABILITY",
      gifts: ["stable", "dependable", "practical", "thorough", "domestic", "conventional", "aesthetic", "sensual"],
      edges: ["short-tempered", "bull-headed", "slow-moving", "quarrelsome", "possessive", "greedy", "selfish", "materialistic"]
    },
    Gemini: {
      dates: "May 21 to June 20", sigil: "Roman numeral 2", element: "Air", quality: "Mutable",
      phrase: "I THINK", word: "VERSATILITY",
      gifts: ["versatile", "adaptable", "sociable", "dual", "expressive", "inquisitive", "inventive", "dexterous", "intelligent", "literary", "quick-witted"],
      edges: ["changeable", "alternating", "scatter-brained", "conniving", "fidgety", "short attention span", "lacks follow-through", "lacks powers of concentration"]
    },
    Cancer: {
      dates: "June 21 to July 22", sigil: "Crab's claws", element: "Water", quality: "Cardinal",
      phrase: "I FEEL", word: "DEVOTION",
      gifts: ["nurturing", "maternal", "domestic", "traditional", "emotional", "sensitive", "understanding", "supportive", "retentive", "excellent memory"],
      edges: ["self-pitying", "self-centered", "moody", "sulky", "negative", "overcautious", "indolent", "manipulative", "overly emotional"]
    },
    Leo: {
      dates: "July 23 to August 22", sigil: "Lion's tail", element: "Fire", quality: "Kerubic",
      phrase: "I WILL", word: "MAGNETISM",
      gifts: ["romantic", "charismatic", "distinguished", "dramatic", "proud", "ambitious", "self-confident", "enterprising", "idealistic"],
      edges: ["egotistical", "conceited", "bombastic", "pompous", "childish", "status-conscious", "domineering", "cruel", "tyrant"]
    },
    Virgo: {
      dates: "August 23 to September 22", sigil: "The Greek word for virgin", element: "Earth", quality: "Mutable",
      phrase: "I ANALYZE", word: "PRACTICALITY",
      gifts: ["practical", "analytical", "discriminating", "scientific", "systematic", "exacting", "diligent", "industrious", "perfectionist", "neat"],
      edges: ["faultfinding", "critical", "picky", "cynical", "stuffy", "snobbish", "hypochondriac", "self-centered"]
    },
    Libra: {
      dates: "September 23 to October 22", sigil: "The scales", element: "Air", quality: "Cardinal",
      phrase: "I BALANCE", word: "HARMONY",
      gifts: ["sociable", "tactful", "amicable", "cooperative", "persuasive", "peace-loving", "sophisticated", "diplomatic", "fair"],
      edges: ["indecisive", "ambivalent", "inconsistent", "sulking", "easily deterred", "lover of intrigue", "peace at any cost"]
    },
    Scorpio: {
      dates: "October 23 to November 21", sigil: "Scorpion's tail", element: "Water", quality: "Kerubic",
      phrase: "I DESIRE", word: "INTENSITY",
      gifts: ["intense", "profound", "penetrating", "resolute", "motivated", "resourceful", "passionate", "aware", "investigative"],
      edges: ["temperamental", "irritable", "intolerant", "domineering", "violent", "jealous", "resentful", "distrustful", "secretive"]
    },
    Sagittarius: {
      dates: "November 22 to December 21", sigil: "Archer's arrow", element: "Fire", quality: "Mutable",
      phrase: "I UNDERSTAND", word: "VISUALIZATION",
      gifts: ["freedom-loving", "honest", "straightforward", "open-minded", "philosophical", "religious", "educated", "ethical", "optimistic", "enthusiastic", "charitable"],
      edges: ["exaggerating", "quarrelsome", "talks too much", "blunt", "tactless", "impatient", "procrastinating", "self-indulgent", "pushy", "hot-headed", "a risk-taker"]
    },
    Capricorn: {
      dates: "December 22 to January 19", sigil: "Sea-goat's horn and tail", element: "Earth", quality: "Cardinal",
      phrase: "I USE", word: "AMBITION",
      gifts: ["ambitious", "hardworking", "serious", "businesslike", "conservative", "pragmatic", "prudent", "responsible", "scrupulous"],
      edges: ["stubborn", "sulking", "egotist", "status-conscious", "overbearing", "unforgiving", "fatalistic", "inhibited", "mind over heart"]
    },
    Aquarius: {
      dates: "January 20 to February 18", sigil: "Waves of water", element: "Air", quality: "Kerubic",
      phrase: "I KNOW", word: "IMAGINATION",
      gifts: ["imaginative", "inventive", "progressive", "independent", "scientific", "intellectual", "logical", "individualistic", "understanding", "benevolent", "philanthropic"],
      edges: ["unemotional", "aloof", "dispassionate", "temperamental", "unpredictable", "shy", "eccentric", "extremist", "unruly", "fixed in opinions"]
    },
    Pisces: {
      dates: "February 19 to March 20", sigil: "Two fish tied together", element: "Water", quality: "Mutable",
      phrase: "I BELIEVE", word: "UNDERSTANDING",
      gifts: ["understanding", "intuitive", "instinctive", "introspective", "humanitarian", "compassionate", "charitable", "sympathetic", "emotional", "sacrificing", "artistic", "musical", "sensitive"],
      edges: ["negative", "pessimistic", "melancholy", "procrastinating", "hesitating", "chatterbox", "lazy", "impractical", "unrealistic", "fearful", "fainthearted", "feels misunderstood", "emotionally constrained"]
    }
  };

  // THE 4 ELEMENTS (also called triplicities): which signs belong to each, and their traits.
  GOR.elements = {
    Fire:  { signs: ["Aries", "Leo", "Sagittarius"], about: "spark, drive and enthusiasm",
             gifts: ["fiery", "impassioned", "eager", "spontaneous", "independent", "enthusiastic"],
             edges: ["can be too forceful", "domineering", "overbearing"] },
    Water: { signs: ["Cancer", "Scorpio", "Pisces"], about: "feeling, intuition and depth",
             gifts: ["intuitive", "receptive", "emotional", "sensitive", "compassionate", "complex"],
             edges: ["moody", "easily influenced", "self-pitying", "wavering"] },
    Air:   { signs: ["Libra", "Aquarius", "Gemini"], about: "thought, words and ideas",
             gifts: ["able to communicate well", "intellectual", "logical", "open-minded", "idealistic", "objective"],
             edges: ["can be cold", "insensitive", "impractical"] },
    Earth: { signs: ["Capricorn", "Taurus", "Virgo"], about: "steadiness, the practical and the real",
             gifts: ["stable", "earthy", "practical", "dependable", "conservative", "sensual"],
             edges: ["can be dull", "slow", "possessive", "overly materialistic"] }
  };

  // WHAT THE THREE QUALITIES MEAN, in plain words for the visitor.
  GOR.qualities = {
    Cardinal: { label: "Cardinal", plain: "You begin things and set them moving." },
    Kerubic:  { label: "Kerubic (also called Fixed)", plain: "You hold steady and see things through." },
    Mutable:  { label: "Mutable", plain: "You adapt and flow with what life brings." }
  };

  // Month names and how many days each month can have (February allows the 29th).
  GOR.months = [
    { n: 1,  name: "January",   days: 31 }, { n: 2,  name: "February",  days: 29 },
    { n: 3,  name: "March",     days: 31 }, { n: 4,  name: "April",     days: 30 },
    { n: 5,  name: "May",       days: 31 }, { n: 6,  name: "June",      days: 30 },
    { n: 7,  name: "July",      days: 31 }, { n: 8,  name: "August",    days: 31 },
    { n: 9,  name: "September", days: 30 }, { n: 10, name: "October",   days: 31 },
    { n: 11, name: "November",  days: 30 }, { n: 12, name: "December",  days: 31 }
  ];

  // The date each sign begins (month, day), in order through the year. These match the
  // dates in the "dates" lines above. January 1 to 19 belongs to Capricorn.
  var STARTS = [
    [1, 20, "Aquarius"], [2, 19, "Pisces"], [3, 21, "Aries"], [4, 20, "Taurus"],
    [5, 21, "Gemini"], [6, 21, "Cancer"], [7, 23, "Leo"], [8, 23, "Virgo"],
    [9, 23, "Libra"], [10, 23, "Scorpio"], [11, 22, "Sagittarius"], [12, 22, "Capricorn"]
  ];
  var ORDER = ["Capricorn", "Aquarius", "Pisces", "Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius"];

  // Returns { sign, element, cusp, neighbour }.
  // cusp is true when the date sits on the first day of a sign, or the day before it,
  // because the exact change can move by a day from year to year.
  GOR.signForDate = function (month, day) {
    var sign = "Capricorn", cusp = false, neighbour = "";
    var i, s, idx;
    for (i = 0; i < STARTS.length; i++) {
      s = STARTS[i];
      if (month > s[0] || (month === s[0] && day >= s[1])) sign = s[2];
    }
    for (i = 0; i < STARTS.length; i++) {
      s = STARTS[i];
      if (month === s[0] && day === s[1]) { cusp = true; idx = ORDER.indexOf(s[2]); neighbour = ORDER[(idx + 11) % 12]; }
      if (month === s[0] && day === s[1] - 1) { cusp = true; idx = ORDER.indexOf(s[2]); neighbour = s[2]; }
    }
    return { sign: sign, element: GOR.signs[sign].element, cusp: cusp, neighbour: neighbour };
  };

  // Short version used by the page: just the sign's name for a month and day.
  GOR.signFor = function (month, day) { return GOR.signForDate(month, day).sign; };
})();
