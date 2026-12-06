// One data sheet. Every fact here comes from the dataset cards, their METHODS.md, the build notes, the extraction run books, and queries of 2026-12-01.
// Reworked 2026-12-06 from the review comments.
window.SHEET = {
 "id": "tv-claims",
 "kind": "Derived data",
 "family": "TV",
 "title": "Claims in TV news",
 "lead": "<b>16.3 million claims</b>",
 "facts": [
  "A <b>claim</b> is one statement of fact made on air that could be checked, such as \"Since the ceasefire, the death toll has exceeded four hundred\"",
  "A language model read each story in Urdu and in English translation and wrote out the claims it found, each as one English sentence",
  "Each claim records <span data-tip=\"Also any number given, and whether the statement was asserted, reported, hedged, hypothetical or denied.\" tabindex=\"0\">who did what, where and when</span>, who it was credited to, and the Urdu and English words it rests on",
  "Built from the Pakistani TV news transcripts, on <span data-tip=\"ARY News, Geo News, Dunya News, Express News, BOL News, Aaj News, Hum News, Samaa, 24 News and PTV News.\" tabindex=\"0\">ten channels</span>",
  "Spans <b>May 2024 to May 2026</b>, with <span data-tip=\"Eight channels end on 9 February 2026. PTV News stops in April 2025. All 784 claims from May 2026 are from Samaa.\" tabindex=\"0\">eight channels ending in February 2026</span>",
  "We have <b>16.3 million claims</b> from 2.81 million stories"
 ],
 "actions": [],
 "coverage": {
  "label": "Claims by channel and month",
  "firstMonth": "2024-05",
  "unit": "claims",
  "series": [
   {
    "name": "ARY News",
    "total": 2734439,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     108390,
     131923,
     130768,
     132956,
     138180,
     144050,
     141587,
     120443,
     145438,
     132291,
     126584,
     129499,
     158894,
     156341,
     159993,
     162147,
     154148,
     158690,
     173238,
     28879,
     0,
     0,
     0
    ]
   },
   {
    "name": "Geo News",
    "total": 2713380,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     121559,
     125797,
     135123,
     141078,
     144158,
     146025,
     146736,
     127449,
     141506,
     130324,
     137110,
     137806,
     144288,
     158910,
     153577,
     158470,
     135378,
     146463,
     145795,
     35828,
     0,
     0,
     0
    ]
   },
   {
    "name": "Dunya News",
    "total": 2502409,
    "span": "2024 to 2026",
    "counts": [
     0,
     38280,
     122190,
     111332,
     115690,
     121666,
     125208,
     128166,
     142290,
     113926,
     121732,
     130852,
     124893,
     124642,
     132643,
     133255,
     125785,
     134946,
     131954,
     139821,
     141535,
     41603,
     0,
     0,
     0
    ]
   },
   {
    "name": "Express News",
    "total": 2080396,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     52358,
     102036,
     101447,
     106853,
     113106,
     107052,
     119507,
     111645,
     108713,
     113123,
     113425,
     114084,
     125680,
     127153,
     126212,
     105874,
     99989,
     104623,
     103084,
     24432,
     0,
     0,
     0
    ]
   },
   {
    "name": "BOL News",
    "total": 1944647,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     85072,
     104992,
     100963,
     107983,
     113122,
     100437,
     111194,
     94855,
     98325,
     105855,
     116453,
     105911,
     107180,
     94791,
     97176,
     93057,
     90642,
     93736,
     96924,
     25979,
     0,
     0,
     0
    ]
   },
   {
    "name": "Aaj News",
    "total": 1420734,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     19889,
     65377,
     63526,
     67076,
     65752,
     75877,
     72704,
     64642,
     50562,
     66644,
     62512,
     68302,
     92501,
     89865,
     88431,
     86779,
     83932,
     90507,
     101120,
     44736,
     0,
     0,
     0
    ]
   },
   {
    "name": "Hum News",
    "total": 1174920,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     39900,
     66871,
     56082,
     62102,
     63306,
     58566,
     61713,
     57787,
     56020,
     63461,
     59786,
     55215,
     69137,
     61028,
     48546,
     58943,
     64603,
     66648,
     80074,
     25132,
     0,
     0,
     0
    ]
   },
   {
    "name": "Samaa",
    "total": 822939,
    "span": "2025 to 2026",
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
     40044,
     147883,
     136945,
     134554,
     151832,
     170295,
     40602,
     0,
     0,
     784
    ],
    "tip": "Starts in August 2025. Nothing in March and April 2026."
   },
   {
    "name": "24 News",
    "total": 684813,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     1731,
     2337,
     1713,
     1453,
     1710,
     2191,
     1940,
     1539,
     1510,
     2459,
     66570,
     69693,
     65154,
     77415,
     72019,
     73090,
     70560,
     75522,
     77029,
     19178,
     0,
     0,
     0
    ],
    "tip": "Few claims before May 2025."
   },
   {
    "name": "PTV News",
    "total": 223306,
    "span": "2024 to 2025",
    "counts": [
     5591,
     29803,
     32093,
     22774,
     18928,
     12420,
     16642,
     28643,
     20926,
     19919,
     8059,
     7508,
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
    ],
    "tip": "Stops in April 2025. 117,600 of its stories were never read for claims."
   }
  ]
 },
 "samples": {
  "label": "Sample claims",
  "items": [
   {
    "excerpt": "پارلیمان کے اندر بھی جواب نہیں دیتے",
    "source": "Dunya News",
    "title": "They don't even answer inside the parliament.",
    "note": "14 Sep 2024 · own voice"
   },
   {
    "excerpt": "پچھلے دنوں صدر آصف علی زدادی صاحب کے حوالے سے خبریں آئیں",
    "source": "ARY News",
    "title": "News has come regarding President Asif Ali Zardari in the past few days.",
    "note": "7 Aug 2025 · reported, named source"
   }
  ]
 },
 "questions": [
  {
   "q": "How many <b>claims of fact</b> does one news story make?",
   "a": "About six. We have 16.3 million claims from 2.81 million stories. A claim is usually a single sentence of about 65 characters, and many are routine remarks."
  },
  {
   "q": "How often does a channel <b>repeat</b> the same claim within a day?",
   "a": "About one claim in eight is a repeat. 18.68 million claims were found in all. Where a channel made the same claim more than once on the same day we count it once, which leaves 16.30 million."
  },
  "Which channel is <b>first</b> with a claim that the others then repeat?",
  "Do some channels <b>hedge</b> their claims more often than they state them outright?",
  "How often do the <b>numbers</b> in a claim, such as a death toll, differ from one channel to the next?"
 ],
 "gaps": {
  "label": "Known gaps",
  "items": [
   "<b>Said on air</b>: a claim records what was said. Nothing here says whether it is true",
   "<b>Mistakes</b>: the claims were written by a language model, which marked 22% of its own claims as unsure. <span data-tip=\"The English words match the story on 98.9% of claims and the Urdu words on 97.2%. This was checked by software.\" tabindex=\"0\">The words quoted in support nearly always appear in the story</span>",
   "<b>Who said it</b>: <span data-tip=\"13.16 million of 16.30 million.\" tabindex=\"0\">81% of claims</span> are marked as the channel's own voice. That only means no sign of a quotation was found, so a claim made by a guest can be marked as the channel's own",
   "<b>Who it is about</b>: 35% of claims do not say who acted, and another 1.64 million give only a pronoun or the word \"unknown\"",
   "<b>Numbers and negatives</b>: \"eight to ten people\" is recorded as 18, and rewording a sentence can turn a yes into a no",
   "<b>PTV News and talk shows</b>: PTV News stops in April 2025, and 117,600 of its stories were never read for claims. Talk shows were left out",
   "<b>24 News and Samaa</b>: few or no claims from 24 News before May 2025 and from Samaa before August 2025"
  ]
 },
 "qa": [
  {
   "q": "What is a claim?",
   "a": "One statement of fact that could be checked, for example that something happened or that a number stands at a certain figure. Each claim is written as one short English sentence, with the Urdu and English words from the broadcast that it rests on."
  },
  {
   "q": "Are the claims true?",
   "a": "We do not know. A claim records what was said on air, and many are routine or trivial remarks."
  },
  {
   "q": "What does \"credited to\" tell me?",
   "a": "Whether the claim was put in someone's mouth. It is marked as a named source, as the channel's own voice, or as undetermined. Own voice is the label given when no sign of a quotation was found."
  },
  {
   "q": "Does a story with no claims mean nothing was said?",
   "a": "No. 458,438 stories were read and gave no claims, and for 15,443 the reading failed. Stories that were never read, such as most of PTV News and the talk shows, have no claims either."
  },
  {
   "q": "What is a story?",
   "a": "One stretch of a news broadcast about one subject: an item in a bulletin, or a stretch of a talk show."
  },
  {
   "q": "Can this data be shared outside the collective?",
   "a": "We do not share this data outside the collective, because it is built on broadcasts that are under copyright. If you are a researcher with a question it could answer, email us at hello@semicolon.pk."
  }
 ],
 "table": {
  "label": "A few claims",
  "columns": [
   {
    "name": "channel",
    "tip": "TV channel",
    "width": "11%"
   },
   {
    "name": "date",
    "tip": "Date of the story",
    "width": "10%"
   },
   {
    "name": "claim",
    "tip": "The claim as the language model wrote it, in English",
    "width": "32%"
   },
   {
    "name": "how stated",
    "tip": "Asserted, reported, hedged, hypothetical, or denied",
    "width": "10%"
   },
   {
    "name": "credited to",
    "tip": "Own voice, named source, or undetermined",
    "width": "11%"
   },
   {
    "name": "Urdu words",
    "tip": "The Urdu words the claim rests on",
    "width": "26%"
   }
  ],
  "rows": [
   [
    "Samaa",
    "2025-10-28",
    "The remains returned yesterday were part of the bodies that were given previously.",
    "asserted",
    "own voice",
    "کل جو باقیات واپس کی وہ پہلے دی گئی لاشوں کا حصہ تھی"
   ],
   [
    "ARY News",
    "2025-08-22",
    "They come inside, within a safe environment, to Stout.",
    "asserted",
    "own voice",
    "تاکہ یہ ایک سیف انوائرمنٹ کے اندر سٹوٹ کے اندر آئے"
   ],
   [
    "Geo News",
    "2024-10-23",
    "In October, at eight o'clock, Belgium's theatre play 'Party Revolution' will be performed.",
    "asserted",
    "own voice",
    "اکتوبر کو رات آٹھ بجے بیلجیم کا تھیئرٹر پلے بارٹی ریولوشن"
   ],
   [
    "ARY News",
    "2024-08-29",
    "The university also received angry, demanding emails.",
    "reported",
    "named source",
    "یونیورسٹی کو غصے سے بھری مطالب ایمیلز بھی ملی"
   ],
   [
    "Geo News",
    "2025-07-07",
    "There are still fifty more buildings in Lyari that are dilapidated.",
    "asserted",
    "own voice",
    "ابھی بھی پچاس ایسی عمارتیں اور ہیں لیاری میں جو مخدوش ہیں"
   ],
   [
    "Aaj News",
    "2025-12-21",
    "Since the ceasefire, the death toll has exceeded four hundred.",
    "asserted",
    "own voice",
    "جنگ بندی موہدے کے بعد سے شہدتی چار سو سے زائد ہو گئی"
   ]
  ],
  "notes": [
   {
    "column": "claim",
    "note": "One checkable statement, written in English by a language model. A placeholder such as [something] marks a word it could not fill."
   },
   {
    "column": "how stated",
    "note": "Asserted, reported, hedged, hypothetical or denied."
   },
   {
    "column": "credited to",
    "note": "\"Own voice\" means no sign of a quotation was found. It does not mean the channel itself made the claim."
   },
   {
    "column": "Urdu words",
    "note": "The words the claim rests on, copied from the story. 2.8% do not match the story."
   }
  ],
  "fine": "Each claim also has who acted, the place, the time and any number mentioned, the English words it rests on, how many times it was repeated that day, and the issue of its story."
 }
};
