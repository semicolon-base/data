// One data sheet. Every fact here comes from the dataset card, its METHODS.md, the build note, the findings page, and queries of 2026-12-01.
// Reworked 2026-12-06 from the review comments.
window.SHEET = {
 "id": "tv-translations",
 "kind": "Derived data",
 "family": "TV",
 "title": "English translations of TV news",
 "lead": "<b>509,664 videos</b>",
 "facts": [
  "<b>English translations</b> (machine translated) of the words spoken in TV news videos. Each line of speech sits beside its English version",
  "Built from the Pakistani TV news transcripts, which make up <span data-tip=\"52.8 million of the 54.3 million lines are from ten Pakistani channels.&#10;&#10;The rest are from news channels in Brazil (787,014 lines), Germany (478,443), Bangladesh (236,919), the United States (13,856), India (6,448), Britain (500) and Turkey (70).\" tabindex=\"0\"><b>97% of the lines</b></span>",
  "The original speech is predominantly in <b>Urdu</b>",
  "On about a quarter of the lines the translation comes with <span data-tip=\"27% of the Pakistani lines have one. It usually says that a sentence trails off, that a word was misheard, or that English was spoken inside the Urdu.\" tabindex=\"0\">a short note</span>",
  "Spans <b>May 2024 to May 2026</b>, with <span data-tip=\"The newest video is from PTV News, posted on 5 May 2026. The other nine Pakistani channels end by 9 February 2026.\" tabindex=\"0\">nine of the ten Pakistani channels ending in February 2026</span>",
  "We have translations for <b>509,664 videos</b>, which is 54.3 million lines of speech"
 ],
 "actions": [],
 "coverage": {
  "label": "Translated lines by country and month",
  "firstMonth": "2024-05",
  "unit": "lines",
  "series": [
   {
    "name": "Pakistan",
    "total": 52801364,
    "span": "2024 to 2026",
    "counts": [
     42301,
     368422,
     1945984,
     2247659,
     2287009,
     2312156,
     2258465,
     2432876,
     2446101,
     2183282,
     2324647,
     2487267,
     2829944,
     2779513,
     2733616,
     2861426,
     3331241,
     3326531,
     3187292,
     3381845,
     3362548,
     943134,
     185851,
     207344,
     29247
    ],
    "tip": "Ten channels. 305,663 lines from 3,153 videos have no date and are not plotted."
   },
   {
    "name": "Brazil",
    "total": 787014,
    "span": "2024 to 2025",
    "counts": [
     0,
     0,
     0,
     0,
     0,
     206194,
     0,
     0,
     0,
     148001,
     53296,
     0,
     0,
     194433,
     0,
     0,
     0,
     0,
     185090,
     0,
     0,
     0,
     0,
     0,
     0
    ],
    "tip": "111,090 lines (14%) were left in Portuguese."
   },
   {
    "name": "Germany",
    "total": 478443,
    "span": "2024 to 2025",
    "counts": [
     0,
     0,
     0,
     0,
     0,
     91647,
     0,
     0,
     0,
     73848,
     36246,
     0,
     0,
     116243,
     0,
     0,
     0,
     0,
     153166,
     7293,
     0,
     0,
     0,
     0,
     0
    ],
    "tip": "23,413 lines (5%) were left in German."
   },
   {
    "name": "Bangladesh",
    "total": 236919,
    "span": "2024 to 2025",
    "counts": [
     0,
     0,
     0,
     0,
     0,
     54126,
     0,
     0,
     0,
     44095,
     16064,
     0,
     0,
     57228,
     0,
     0,
     0,
     0,
     64248,
     213,
     0,
     0,
     0,
     0,
     0
    ],
    "tip": "945 lines have no date and are not plotted."
   },
   {
    "name": "United States",
    "total": 13856,
    "span": "2024 to 2025",
    "counts": [
     0,
     0,
     0,
     0,
     0,
     5181,
     0,
     0,
     0,
     3384,
     0,
     0,
     0,
     4923,
     0,
     0,
     0,
     0,
     368,
     0,
     0,
     0,
     0,
     0,
     0
    ]
   },
   {
    "name": "India",
    "total": 6448,
    "span": "2024 to 2025",
    "counts": [
     0,
     0,
     0,
     0,
     0,
     5436,
     0,
     0,
     0,
     699,
     160,
     0,
     0,
     74,
     0,
     0,
     0,
     0,
     79,
     0,
     0,
     0,
     0,
     0,
     0
    ]
   },
   {
    "name": "Britain",
    "total": 500,
    "span": "Oct 2024",
    "counts": [
     0,
     0,
     0,
     0,
     0,
     500,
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
    "name": "Turkey",
    "total": 70,
    "span": "Nov 2025",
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
     70,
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
  "label": "Sample translated lines",
  "items": [
   {
    "excerpt": "اسلام علیکم خوش آمدی صبح خیر دنیا بول ہے کے ساتھ میں ہوں سید فیصل کریم",
    "source": "BOL News",
    "title": "Assalamu alaikum, welcome. Good morning, Dunia Bol is with me, Syed Faisal Karim.",
    "note": "16 Jan 2026 · from Urdu"
   },
   {
    "excerpt": "تک تو آپ کو سٹیبلیٹی اور کنسسٹنسی نظر آ رہی ہے پاکستان کی",
    "source": "Geo News",
    "title": "So far, you see stability and consistency in Pakistan's",
    "note": "4 Dec 2025 · from Urdu"
   },
   {
    "excerpt": "নেত্রকনায় দোলিতো সম্প্রদায়ের ঘার বারে উছেদের অভিজো কোঠেছে স্থানিয় প্রভাপ শালেদের বিরোথে",
    "source": "Channel 24",
    "title": "An eviction campaign has been launched against the homes of the Dalit community in Netrakona",
    "note": "16 Jun 2025 · from Bengali"
   }
  ]
 },
 "questions": [
  {
   "q": "How often is a line of TV speech <b>hard to put into English</b>?",
   "a": "The translation carries a note on 27% of the Pakistani lines. The note usually says that the sentence trails off, that a word was misheard, or that the speaker moved into English in the middle of the Urdu."
  },
  "Which <b>English words</b> do anchors and guests reach for in the middle of an Urdu sentence?",
  "Which Urdu <b>political slogans</b> and catchphrases come out differently in English each time?",
  "Which <b>names</b> of people and places are most often garbled between speech and English?"
 ],
 "gaps": {
  "label": "Known gaps",
  "items": [
   "<b>Names</b>: names of people and places are often garbled, for example \"Yameen Gardeh Poor\" for Ali Amin Gandapur",
   "<b>24 News HD</b>: <span data-tip=\"14,951 of them were written out in Hindi letters instead of Urdu and were not translated.\" tabindex=\"0\">16,561 of its videos</span> have no English",
   "<b>Geo News</b>: <span data-tip=\"2.01 million lines, from July 2025 to January 2026.\" tabindex=\"0\">21,000 of its 76,971 videos</span> were translated by a different language model from the one used for the other Pakistani channels, so its English can read differently",
   "<b>Brazil and Germany</b>: 14% of the Brazilian lines and 5% of the German lines were left in the original language",
   "<b>Lines out of step</b>: in 132 videos, 88 of them on PTV News, the English may sit beside the wrong line of the original",
   "<b>Dates</b>: 3,153 Pakistani videos, mostly on Geo News, have no date",
   "<b>Empty lines</b>: 1,815 lines have no English"
  ]
 },
 "qa": [
  {
   "q": "What is this?",
   "a": "An English version of what was said in TV news videos, made by a language model from the written-out speech. It keeps the original words and the English side by side, line by line, with the second each line starts at. Most of it comes from ten Pakistani channels. A small part comes from news channels in seven other countries."
  },
  {
   "q": "What is a line?",
   "a": "One short stretch of speech from a video, often a sentence or part of one. A video is made up of many lines, and each is translated on its own."
  },
  {
   "q": "How good is the English?",
   "a": "It was written by a language model and nobody has corrected it. Names of people and places suffer most. Where the original line was misheard or breaks off, the English carries the same fault."
  },
  {
   "q": "What are the notes?",
   "a": "Short remarks the language model added beside a translation. Most point out a sentence that trails off, a misheard word, or English spoken inside the Urdu."
  },
  {
   "q": "Does this cover every video whose speech we have?",
   "a": "No. 16,561 videos from 24 News HD have no English, and 651 videos came out empty."
  },
  {
   "q": "Which languages are translated?",
   "a": "Urdu for the Pakistani channels. For the other countries the speech is in Portuguese, German, Bengali, English, Hindi and Turkish."
  },
  {
   "q": "How is a line dated?",
   "a": "By the day the channel posted the video. 3,153 Pakistani videos, mostly on Geo News, have no date."
  },
  {
   "q": "Can this data be shared outside the collective?",
   "a": "We do not share this data outside the collective, because it is built on broadcasts that are under copyright. If you are a researcher with a question it could answer, email us at hello@semicolon.pk."
  }
 ],
 "table": {
  "label": "A few translated lines",
  "columns": [
   {
    "name": "channel",
    "tip": "TV channel",
    "width": "12%"
   },
   {
    "name": "date",
    "tip": "The day the channel posted the video",
    "width": "12%"
   },
   {
    "name": "start",
    "tip": "Seconds from the start of the video",
    "width": "8%"
   },
   {
    "name": "original",
    "tip": "The words as written out from the speech",
    "width": "34%"
   },
   {
    "name": "English",
    "tip": "English (machine translated)",
    "width": "34%"
   }
  ],
  "rows": [
   [
    "PTV News",
    "2025-01-19",
    1825.45,
    "کہ وہ گورنمنٹ کے ساتھ سپورٹ کریں",
    "that they support the government."
   ],
   [
    "PTV News",
    "2025-12-22",
    901.11,
    "جو ہماری حکومت تھی ان کی پالیسیز یہ تھی کہ ہم نے اپنی فارن پالیسی",
    "The policies of our government were that we had a foreign policy…"
   ],
   [
    "ARY News",
    "2026-01-04",
    657.44,
    "ایر انڈیا کی پرواز نشے میں دھت پائلٹ کی وجہ سے کینیڈا کے ہوای اڈے پر روکی گئی",
    "Air India's flight was stopped at a Canadian airport due to a pilot who was intoxicated."
   ],
   [
    "ARY News",
    "2024-08-09",
    200.12,
    "کیونکہ یہ موقع ڈونڈ رہے تھے I used to say hope is a bad strategy لیکن امید کر رہے ہیں",
    "Because they were looking for an opportunity. I used to say hope is a bad strategy, but we are still hoping."
   ],
   [
    "BOL News",
    "2024-10-07",
    231.83,
    "کو عرش کیا جاتا کون سا اسمان ٹوٹنا تھا آپ کو وہی دلیری سے سارے",
    "Someone was saying, what sky was going to fall? You, with the same courage, [addressed] everyone."
   ],
   [
    "Geo News",
    "2025-04-29",
    17.53,
    "میڈیا سے گفتگو میں فیصل چودری نے کہا ہے کہ بانی پی ٹی آئی نے کہا ہے کہ ہم بھارت کے خلاف متحد ہیں",
    "During a conversation with the media, Faisal Chaudhry said that the founder of PTI said that we are united against India."
   ]
  ],
  "notes": [
   {
    "column": "date",
    "note": "The day the channel posted the video. Missing on 3,153 Pakistani videos."
   },
   {
    "column": "start",
    "note": "Seconds from the start of the video."
   },
   {
    "column": "original",
    "note": "The words as written out from the speech, uncorrected."
   },
   {
    "column": "English",
    "note": "Machine translated and uncorrected. Empty on 1,815 lines."
   }
  ],
  "fine": "Each line also has its end time, a speaker label, the video it came from and the note beside the translation where there is one."
 }
};
