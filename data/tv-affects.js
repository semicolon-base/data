// One data sheet. Facts from the tv-affects card, its METHODS.md, the affects pipeline source, the TV build note, the findings page, and queries of 2026-12-01.
// Reworked 2026-12-06 from the review comments.
window.SHEET = {
 "id": "tv-affects",
 "kind": "Derived data",
 "family": "TV",
 "title": "Emotion in TV news",
 "lead": "<b>17.3 million sentences</b>",
 "facts": [
  "Every sentence of the news on four channels, scored for <b>sentiment</b> (negative, neutral or positive) and for <b>emotion</b> (anger, disgust, fear, joy, sadness, surprise or neutral)",
  "The scores were given by software that reads English, working from the English (machine translated) text of the Urdu speech",
  "Each sentence also has <span data-tip=\"How close the sentence is to a list of evidence words, minus how close it is to a list of intuition words.\" tabindex=\"0\">a score for evidence against intuition</span> and a count of <span data-tip=\"Words that appear both on a list of moral words and on a list of emotional words.\" tabindex=\"0\">moral-emotional words</span>",
  "Built from the Pakistani TV news transcripts, for <span data-tip=\"Geo News (8.43 million sentences), BOL News (5.93 million), 24 News HD (2.67 million) and Dunya News (0.29 million).\" tabindex=\"0\"><b>four of the ten channels</b></span>",
  "Spans <b>July 2024 to February 2026</b>",
  "We have scores for <b>17.3 million sentences</b> from 163,503 videos"
 ],
 "actions": [],
 "coverage": {
  "label": "Scored sentences by channel and month",
  "firstMonth": "2024-07",
  "unit": "sentences",
  "series": [
   {
    "name": "Geo News",
    "total": 8434596,
    "span": "2024 to 2026",
    "counts": [
     390125,
     364693,
     443086,
     454337,
     433053,
     468315,
     435016,
     400993,
     448299,
     424030,
     456591,
     451567,
     426414,
     457263,
     451716,
     495249,
     417458,
     434628,
     293440,
     288313
    ]
   },
   {
    "name": "BOL News",
    "total": 5926879,
    "span": "2024 to 2026",
    "counts": [
     252126,
     309710,
     311264,
     337077,
     326101,
     309168,
     327438,
     286525,
     314158,
     339737,
     382100,
     337352,
     303005,
     269814,
     276568,
     284155,
     274585,
     300637,
     301022,
     84337
    ]
   },
   {
    "name": "24 News HD",
    "total": 2669101,
    "span": "2024 to 2026",
    "counts": [
     3710,
     5829,
     4884,
     4140,
     6369,
     9847,
     5538,
     6431,
     6752,
     8785,
     260016,
     268562,
     256232,
     293642,
     278449,
     284967,
     292045,
     312134,
     290628,
     70141
    ],
    "tip": "About 35 videos a month from July 2024 to April 2025, then roughly 1,900 a month."
   },
   {
    "name": "Dunya News",
    "total": 293401,
    "span": "2025 to 2026",
    "counts": [
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     5631,
     23531,
     21763,
     20393,
     24830,
     28230,
     23955,
     26548,
     27479,
     24499,
     24926,
     31839,
     9777
    ],
    "tip": "Only 2,639 videos have scores."
   },
   {
    "name": "ARY News",
    "total": 0,
    "span": "not scored",
    "counts": [
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0
    ]
   },
   {
    "name": "Samaa TV",
    "total": 0,
    "span": "not scored",
    "counts": [
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0
    ]
   },
   {
    "name": "Express News",
    "total": 0,
    "span": "not scored",
    "counts": [
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0
    ]
   },
   {
    "name": "Hum News",
    "total": 0,
    "span": "not scored",
    "counts": [
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0
    ]
   },
   {
    "name": "Aaj TV",
    "total": 0,
    "span": "not scored",
    "counts": [
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0
    ]
   },
   {
    "name": "PTV News",
    "total": 0,
    "span": "not scored",
    "counts": [
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0
    ]
   }
  ]
 },
 "samples": {
  "label": "Sample scored sentences",
  "items": [
   {
    "excerpt": "Even though the players were practicing on the same ground, they didn't even bother to look at each other.",
    "source": "BOL News",
    "title": "Heavy Rainfall And Flood | Emergency Alert | BOL News Bulletin At 8 AM",
    "note": "9 Sep 2025 · emotion: disgust 0.60 · sentiment: neutral 0.55"
   },
   {
    "excerpt": "Present, Trump, his people were always there.",
    "source": "BOL News",
    "title": "Field Marshal Played Important Role In Iran-Israel Ceasefire",
    "note": "24 Jun 2025 · emotion: neutral 0.91 · sentiment: positive 0.58"
   },
   {
    "excerpt": "I will appear on TV today, the full plan is to watch the match together, God willing.",
    "source": "Geo News",
    "title": "Seven passengers offloaded, gunned down in Barkhan | Geo News 12 PM Bulletin",
    "note": "19 Feb 2025 · emotion: neutral 0.70 · sentiment: positive 0.82"
   }
  ]
 },
 "questions": [
  {
   "q": "How much of TV news speech carries <b>any emotion</b> at all?",
   "a": "Under a third, by this measure. 69% of the 17.3 million sentences come out neutral for emotion, and 71% come out neutral for sentiment."
  },
  "Does <b>Geo News</b> sound angrier than <b>BOL News</b> on the same day's news?",
  "Does <b>fear</b> rise in the week after a major attack, and how long does it last?",
  "Which channel leans more on the language of <b>evidence</b>, and which on <b>intuition</b>?",
  "When do anchors reach for <b>moral language</b>: in elections, court verdicts or wars?"
 ],
 "gaps": {
  "label": "Known gaps",
  "items": [
   "<b>Four channels only</b>: ARY News, Samaa TV, Express News, Hum News, Aaj TV and PTV News have no scores",
   "<b>Dunya News</b>: only 2,639 of its videos have scores",
   "<b>24 News HD</b>: about 35 videos a month from July 2024 to April 2025, then <span data-tip=\"14,951 of its videos were written out in Hindi letters, have no English translation, and so have no scores.\" tabindex=\"0\">roughly 1,900 a month</span>",
   "<b>Odd scores</b>: the software was made for other kinds of English text, and some scores are plainly off. \"I was about to talk to you just a little while ago\" scores 0.46 for joy",
   "<b>Translation</b>: every score is read from the English, so a mistake in the translation becomes a mistake in the score",
   "<b>Filler</b>: promos and small talk are scored like the news. \"Subscribe and press the bell\" appears 15,408 times and \"Okay.\" 10,406 times. About 5% of sentences are three words or fewer",
   "<b>Broken sentences</b>: a sentence is cut after Mr., Dr., Mrs. and Ms., which leaves 13,981 sentences that are only a title"
  ]
 },
 "qa": [
  {
   "q": "What do the scores mean?",
   "a": "For each sentence the software gives three numbers for sentiment that add up to 1, and seven numbers for emotion that add up to 1. The largest is taken as the sentence's label. \"Kamala Harris is losing her popularity\" comes out as sadness (0.73) and negative (0.85). The label is the software's reading. No person rated the sentences."
  },
  {
   "q": "What is the score for evidence against intuition?",
   "a": "A number for whether a sentence leans toward the language of evidence or the language of intuition. It is how close the sentence is to a list of evidence words, minus how close it is to a list of intuition words."
  },
  {
   "q": "What are moral-emotional words?",
   "a": "Words that are on both a list of moral words and a list of emotional words. We count how many each sentence has."
  },
  {
   "q": "Which channels are here, and how much of each?",
   "a": "Geo News has 8.43 million sentences and BOL News 5.93 million. Together they are 83% of the total. 24 News HD has 2.67 million and Dunya News 0.29 million."
  },
  {
   "q": "How is a sentence dated?",
   "a": "By the day the channel posted its video. 2,902 of the videos have only an approximate date."
  },
  {
   "q": "Can this data be shared outside the collective?",
   "a": "We do not share this data outside the collective, because it is built on broadcasts that are under copyright. If you are a researcher with a question it could answer, email us at hello@semicolon.pk."
  }
 ],
 "table": {
  "label": "A few scored sentences",
  "columns": [
   {
    "name": "channel",
    "tip": "TV channel",
    "width": "11%"
   },
   {
    "name": "date",
    "tip": "The day the channel posted the video",
    "width": "11%"
   },
   {
    "name": "sentence",
    "tip": "One sentence of the English (machine translated) text",
    "width": "34%"
   },
   {
    "name": "emotion",
    "tip": "The strongest emotion and its score",
    "width": "12%"
   },
   {
    "name": "sentiment",
    "tip": "The strongest sentiment and its score",
    "width": "12%"
   },
   {
    "name": "evidence vs intuition",
    "tip": "Above zero leans toward evidence words, below zero toward intuition words",
    "width": "11%"
   },
   {
    "name": "moral words",
    "tip": "Count of moral-emotional words",
    "width": "9%"
   }
  ],
  "rows": [
   [
    "Geo News",
    "2025-05-12",
    "You see that, which on our off today, that is...",
    "neutral 0.82",
    "neutral 0.87",
    "-0.78",
    0
   ],
   [
    "Geo News",
    "2024-10-23",
    "Kamala Harris is losing her popularity.",
    "sadness 0.73",
    "negative 0.85",
    "-1.49",
    0
   ],
   [
    "Geo News",
    "2024-09-30",
    "so that some kind of explosion could be prepared.",
    "fear 0.69",
    "negative 0.52",
    "0.77",
    0
   ],
   [
    "BOL News",
    "2025-09-28",
    "Boys, play with energy, fight with energy, God willing, victory will be yours.",
    "neutral 0.81",
    "positive 0.87",
    "-1.19",
    1
   ],
   [
    "Geo News",
    "2025-10-22",
    "I have seen that he has been involved in so many heinous crimes, it is not possible for him",
    "disgust 0.89",
    "negative 0.88",
    "-0.10",
    0
   ],
   [
    "Geo News",
    "2025-05-04",
    "Hundreds of thousands of incidents are happening, yes, yes.",
    "neutral 0.91",
    "negative 0.56",
    "-0.57",
    0
   ]
  ],
  "notes": [
   {
    "column": "sentence",
    "note": "One sentence of the English (machine translated) text. The speech is predominantly in Urdu."
   },
   {
    "column": "emotion",
    "note": "Seven scores that add up to 1: anger, disgust, fear, joy, sadness, surprise, neutral. The preview shows the largest."
   },
   {
    "column": "sentiment",
    "note": "Three scores that add up to 1: negative, neutral, positive. The preview shows the largest."
   },
   {
    "column": "evidence vs intuition",
    "note": "Closeness to a list of evidence words minus closeness to a list of intuition words."
   },
   {
    "column": "moral words",
    "note": "How many words in the sentence are on both a list of moral words and a list of emotional words."
   }
  ],
  "fine": "Each sentence also has all seven emotion scores, all three sentiment scores and its place in the video."
 }
};
