/* ===============================================================
   THIS FILE = THE BIRTHDAY NUMBER (traditional numerology).
   It uses only the DAY of the month the visitor was born, so no year is
   needed. The day is added down to one digit (27 becomes 2 + 7 = 9).
   The master numbers 11 and 22 are not reduced further.
   (The 29th adds to 11, so it becomes a master number too.)

   TO CHANGE WORDS: edit the text between quote marks below.
     name  = the title shown for the number
     words = its key qualities
     line  = one short line under it
   The meanings are the traditional ones from your numerology notes.
   =============================================================== */
(function () {
  var GOR = (window.GOR = window.GOR || {});

  GOR.numbers = {
    1:  { name: "The Beginning", words: ["individuality", "creation", "independence", "initiative", "identity"], line: "The energy of starting something." },
    2:  { name: "Duality", words: ["partnership", "sensitivity", "cooperation", "balance", "relationships"], line: "The experience of two things existing in relation to each other." },
    3:  { name: "Expression", words: ["creativity", "communication", "imagination", "joy"], line: "The expression of what exists within." },
    4:  { name: "Foundation", words: ["discipline", "order", "stability", "structure", "consistency"], line: "Giving something a foundation to exist upon." },
    5:  { name: "Freedom", words: ["change", "adventure", "adaptability", "curiosity", "exploration"], line: "Experiencing life through movement and change." },
    6:  { name: "Harmony", words: ["love", "family", "care", "responsibility", "nurturing"], line: "Creating harmony within relationships and environments." },
    7:  { name: "Inner Wisdom", words: ["introspection", "observation", "spirituality", "knowledge", "contemplation"], line: "Looking beyond the surface." },
    8:  { name: "Power", words: ["authority", "achievement", "ambition", "material success", "management"], line: "Learning to work with power and responsibility." },
    9:  { name: "Completion", words: ["compassion", "humanitarianism", "wisdom", "release", "fulfilment"], line: "Bringing a cycle to its conclusion." },
    11: { name: "Illumination", words: ["intuition", "inspiration", "illumination"], line: "A master number. It also carries the meaning of 2." },
    22: { name: "The Master Builder", words: ["building", "vision", "practical manifestation"], line: "A master number. It also carries the meaning of 4." }
  };

  // Works out the number for a day of the month (1 to 31).
  // Returns { number, master, steps } where steps shows the adding, e.g. "2 + 7 = 9".
  GOR.birthdayNumber = function (day) {
    var n = day, parts = [];
    while (n > 9 && n !== 11 && n !== 22) {
      var digits = String(n).split("").map(Number);
      var sum = digits.reduce(function (a, b) { return a + b; }, 0);
      parts.push(digits.join(" + ") + " = " + sum);
      n = sum;
    }
    return { number: n, master: n === 11 || n === 22, steps: parts.join(" → ") };
  };
})();
