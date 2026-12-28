/**
 * The ayahs shown one after another in the code window on the home page.
 *
 * The wording is the Saheeh International translation, and every ayah is shown in
 * full; `lines` only decides where it breaks (up to 38 characters fit on
 * a phone). Check any change against a published translation.
 */
const ayahs = [
  // Praise of Allah
  {
    lines: ["“[All] praise is [due] to Allah,", "Lord of the worlds”"],
    reference: "Quran 1:2",
  },
  // The Prophet Muhammad (peace be upon him)
  {
    lines: [
      "“And We have not sent you,",
      "[O Muhammad], except as a mercy",
      "to the worlds.”",
    ],
    reference: "Quran 21:107",
  },
  // Hell
  {
    lines: [
      "“And those who say, ‘Our Lord,",
      "avert from us the punishment of Hell.",
      "Indeed, its punishment",
      "is ever adhering’”",
    ],
    reference: "Quran 25:65",
  },
  // Mercy
  {
    lines: [
      "“Say, ‘O My servants who have",
      "transgressed against themselves",
      "[by sinning], do not despair of",
      "the mercy of Allah. Indeed, Allah",
      "forgives all sins. Indeed, it is He",
      "who is the Forgiving, the Merciful.’”",
    ],
    reference: "Quran 39:53",
  },
  // Paradise
  {
    lines: [
      "“And hasten to forgiveness from your",
      "Lord and a garden as wide as the",
      "heavens and earth, prepared",
      "for the righteous”",
    ],
    reference: "Quran 3:133",
  },
];

export default ayahs;
