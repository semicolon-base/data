// One data sheet. Every fact comes from the tv-stance cards, the 2026-11-30 build note, the findings page, and queries of 2026-12-01.
// Reworked 2026-12-06 from the review comments.
window.SHEET = {
 "id": "tv-stance",
 "kind": "Derived data",
 "family": "TV",
 "title": "Stance in TV news",
 "lead": "<b>2.94 million evaluations</b>",
 "facts": [
  "<b>Stance</b> is how someone on air speaks of a person, party, institution or country: for it, against it, or neither",
  "A language model read the news in English translation and marked each passage that judges one of <span data-tip=\"40 people, 24 institutions, 15 countries, eight parties and 23 others.\" tabindex=\"0\"><b>110 political targets</b></span>",
  "Each evaluation has its target, a score from <b>-2 (against) to +2 (for)</b>, the words it rests on, and who is speaking",
  "<b>2.37 million</b> evaluations come from quoted speakers, and <b>568,000</b> from the channels' own anchors and reporters",
  "Built from the Pakistani TV news transcripts, on <span data-tip=\"Dunya News, ARY News, Geo News, Express News, BOL News, PTV News, Hum News, Aaj TV, 24 News and Samaa TV.\" tabindex=\"0\">ten channels</span>",
  "Spans <b>May 2024 to May 2026</b>, with <span data-tip=\"Eight channels end on 9 February 2026. Only PTV News and Samaa TV have anything after that, up to 5 May 2026.\" tabindex=\"0\">eight channels ending in February 2026</span>",
  "We have <b>2.94 million evaluations</b>, and 4.93 million neutral mentions of the same targets"
 ],
 "actions": [],
 "coverage": {
  "label": "Evaluations by channel and month",
  "firstMonth": "2024-05",
  "unit": "evaluations",
  "series": [
   {
    "name": "Dunya News",
    "total": 487668,
    "span": "2024 to 2026",
    "counts": [
     0,
     6556,
     21704,
     20694,
     22654,
     22046,
     19454,
     20886,
     19766,
     20799,
     19796,
     28792,
     46424,
     30133,
     21691,
     21106,
     24623,
     32838,
     26366,
     29634,
     22948,
     7438,
     0,
     0,
     0
    ],
    "tip": "1,320 evaluations have no date and are not plotted."
   },
   {
    "name": "ARY News",
    "total": 461947,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     17338,
     20509,
     23058,
     22568,
     19360,
     19065,
     17982,
     17457,
     18679,
     25304,
     41356,
     29174,
     23752,
     23611,
     25685,
     34293,
     26535,
     29373,
     22881,
     3967,
     0,
     0,
     0
    ]
   },
   {
    "name": "Geo News",
    "total": 431509,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     17846,
     18388,
     24441,
     22574,
     20191,
     19542,
     17989,
     18835,
     17054,
     22543,
     40825,
     28870,
     19828,
     20278,
     22247,
     28609,
     22696,
     23509,
     18433,
     2218,
     0,
     0,
     0
    ],
    "tip": "4,593 evaluations have no date and are not plotted."
   },
   {
    "name": "Express News",
    "total": 385705,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     8616,
     16255,
     19088,
     18524,
     16923,
     15802,
     16073,
     16695,
     14935,
     23851,
     42149,
     27843,
     18780,
     19422,
     20764,
     24989,
     21050,
     22629,
     17440,
     3877,
     0,
     0,
     0
    ]
   },
   {
    "name": "BOL News",
    "total": 292130,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     10038,
     13421,
     15651,
     17334,
     14291,
     12558,
     12559,
     11129,
     9690,
     16997,
     36431,
     18421,
     13122,
     12802,
     13009,
     16858,
     14364,
     16582,
     12986,
     3887,
     0,
     0,
     0
    ]
   },
   {
    "name": "PTV News",
    "total": 223764,
    "span": "2024 to 2026",
    "counts": [
     1857,
     7496,
     9096,
     8326,
     9427,
     6278,
     5417,
     10661,
     7622,
     6619,
     4456,
     12540,
     19270,
     10371,
     7528,
     9762,
     9147,
     9179,
     10242,
     10738,
     11588,
     10036,
     10135,
     14265,
     1674
    ],
    "tip": "34 evaluations have no date and are not plotted."
   },
   {
    "name": "Hum News",
    "total": 194631,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     7411,
     9949,
     10306,
     9990,
     9102,
     8850,
     8866,
     8737,
     7739,
     12004,
     16889,
     10683,
     9443,
     7661,
     7503,
     10642,
     11003,
     12142,
     12203,
     3508,
     0,
     0,
     0
    ]
   },
   {
    "name": "Aaj TV",
    "total": 184861,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     2886,
     8110,
     8977,
     9544,
     7659,
     7937,
     8206,
     8320,
     5422,
     9315,
     15834,
     11454,
     9203,
     10015,
     11227,
     12437,
     9924,
     11544,
     10466,
     6381,
     0,
     0,
     0
    ]
   },
   {
    "name": "24 News",
    "total": 145318,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     189,
     262,
     206,
     191,
     206,
     291,
     285,
     241,
     114,
     759,
     25051,
     17698,
     11546,
     13175,
     14647,
     16852,
     13452,
     14747,
     12154,
     3252,
     0,
     0,
     0
    ],
    "tip": "Very little from July 2024 to April 2025."
   },
   {
    "name": "Samaa TV",
    "total": 134184,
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
     3068,
     22870,
     27731,
     24403,
     26289,
     23056,
     6557,
     0,
     0,
     210
    ],
    "tip": "Starts in August 2025. Nothing in March and April 2026."
   }
  ]
 },
 "samples": {
  "label": "Sample evaluations and mentions",
  "items": [
   {
    "excerpt": "There is consensus that reforms are needed in the justice system, civil judges.",
    "source": "Hum News",
    "title": "Quoted speaker, evaluation",
    "note": "21 Oct 2024 · Supreme Court · score -1"
   },
   {
    "excerpt": "The Prime Minister expressed gratitude for the invitation to participate in the Victory Day ceremony of Azerbaijan.",
    "source": "24 News",
    "title": "Quoted speaker, evaluation",
    "note": "7 Nov 2025 · Shehbaz Sharif · score +1"
   },
   {
    "excerpt": "You could also call this a beautiful year in Pakistan's history.",
    "source": "Express News",
    "title": "Quoted speaker, evaluation",
    "note": "30 Dec 2024 · Pakistan · score +1"
   },
   {
    "excerpt": "occupied Kashmir was the only area where internet… There was a closure, and the students there, especially the children, were deprived of education.",
    "source": "PTV News",
    "title": "Quoted speaker, neutral report",
    "note": "23 Jun 2024 · India · neutral report"
   }
  ]
 },
 "questions": [
  {
   "q": "Do the channels pass judgment in their <b>own voice</b>, or leave it to the people they quote?",
   "a": "Mostly they leave it to the people they quote. Of 2.94 million evaluations, 2.37 million (81%) are by quoted speakers such as guests and politicians, and 568,000 are by the channel's own anchors and reporters. On the scale from -2 to +2, the channels' own voice averages +0.03. All evaluations taken together average -0.19."
  },
  {
   "q": "How often is a politician or an institution <b>named without being judged</b>?",
   "a": "More often than not. Of 7.87 million mentions of the 110 targets, 63% are neutral reports. 2.94 million carry a judgment."
  },
  "Which <b>countries</b> are spoken of most warmly on air, and which most harshly?",
  "Which kinds of <b>quoted speakers</b> do most of the judging: ministers, opposition politicians or analysts?"
 ],
 "gaps": {
  "label": "Known gaps",
  "items": [
   "<b>Checked by a second program only</b>: a second language model went over the labels. <span data-tip=\"By the same check, the label of evaluation or neutral report was right on 69%. The score was within one point on 66%, and had the wrong sign on 3.2%.\" tabindex=\"0\">It agreed on the target for 90% and on who was speaking for 88%</span>. No person has gone through them",
   "<b>Missed evaluations</b>: by the same check, only about 55% of the evaluations on air were found. A passage with none recorded may still hold one",
   "<b>Only named targets</b>: a passage was read only if it names one of the 110 targets. <span data-tip=\"2.75 million of 3.48 million passages of about 175 words each.\" tabindex=\"0\">About four passages in five do</span>",
   "<b>Who is speaking</b>: for quoted evaluations, the speaker is tied to a known person or body <span data-tip=\"305,348 of 2.37 million. A name as heard is recorded on 29%.\" tabindex=\"0\">on only 13%</span>",
   "<b>IPP</b>: the short name of the Istehkam-e-Pakistan Party is also short for independent power producer. 1,571 evaluations are caught by this",
   "<b>Thin stretches</b>: 24 News has <span data-tip=\"200 to 500 passages a month, against about 16,000 a month from May 2025.\" tabindex=\"0\">very little from July 2024 to April 2025</span>. Eight channels end on 9 February 2026",
   "<b>Dates</b>: the date is the day the channel posted the video. 15,872 mentions have no date"
  ]
 },
 "qa": [
  {
   "q": "What is an evaluation?",
   "a": "A passage in which someone on air speaks for or against a target. \"You could also call this a beautiful year in Pakistan's history\" is an evaluation of Pakistan with a score of +1. A neutral report names the target without judging it."
  },
  {
   "q": "Who are the 110 targets?",
   "a": "40 people, 24 institutions, 15 countries, eight parties and 23 others. Examples are Shehbaz Sharif, the Supreme Court, India and PTI. Each target is recognised by the names it goes by in Urdu and in English."
  },
  {
   "q": "What does the score mean?",
   "a": "It runs from -2, against the target, to +2, for it. The language model gave the score from the words of the passage."
  },
  {
   "q": "What is the channel's own voice?",
   "a": "The channel's anchor or reporter speaking. A quoted speaker is anyone else: a guest, a politician, or a clip of someone talking. A few passages are marked unclear."
  },
  {
   "q": "How was the news read?",
   "a": "The English translation of each video was divided into passages of about 175 words. A language model read every passage that names a target and marked each evaluation or neutral mention it found."
  },
  {
   "q": "Can this data be shared outside the collective?",
   "a": "We do not share this data outside the collective, because it is built on broadcasts that are under copyright. If you are a researcher with a question it could answer, email us at hello@semicolon.pk."
  }
 ],
 "table": {
  "label": "A few evaluations and mentions",
  "columns": [
   {
    "name": "channel",
    "tip": "TV channel",
    "width": "12%"
   },
   {
    "name": "date",
    "tip": "The day the channel posted the video",
    "width": "11%"
   },
   {
    "name": "target",
    "tip": "The target being spoken of",
    "width": "18%"
   },
   {
    "name": "kind",
    "tip": "Evaluation or neutral report",
    "width": "13%"
   },
   {
    "name": "voice",
    "tip": "The channel's own voice or a quoted speaker",
    "width": "9%"
   },
   {
    "name": "words",
    "tip": "The English words the label rests on",
    "width": "37%"
   }
  ],
  "rows": [
   [
    "Geo News",
    "2026-02-02",
    "Bilawal Bhutto Zardari",
    "neutral report",
    "own",
    "And today we have come from Karachi. … Bilawal."
   ],
   [
    "Aaj TV",
    "2024-11-22",
    "Army / the establishment",
    "neutral report",
    "own",
    "In Balochistan, there is a military operation."
   ],
   [
    "Geo News",
    "2026-01-03",
    "Pakistan",
    "neutral report",
    "quoted",
    "the events of last year raised the heads of Pakistanis living around the world with pride"
   ],
   [
    "Express News",
    "2025-06-18",
    "India",
    "evaluation",
    "quoted",
    "They have been discredited in front of the whole world, and at the military level as well, they..."
   ],
   [
    "Hum News",
    "2025-01-30",
    "PTI",
    "neutral report",
    "quoted",
    "Pervez Khattak will also not remain Chairman PTI for much longer."
   ],
   [
    "Dunya News",
    "2025-11-15",
    "Pakistan",
    "neutral report",
    "quoted",
    "Amend Pakistan, amend it"
   ]
  ],
  "notes": [
   {
    "column": "target",
    "note": "One of the 110 targets."
   },
   {
    "column": "kind",
    "note": "An evaluation judges the target. A neutral report only describes it. 63% are neutral reports."
   },
   {
    "column": "voice",
    "note": "\"own\" is the channel's anchor or reporter. \"quoted\" is a guest, a politician or a clip."
   },
   {
    "column": "words",
    "note": "A short piece of the English (machine translated) text, often a single clause."
   }
  ],
  "fine": "Each evaluation also has its score from -2 to +2 and, where it could be identified, the name of the quoted speaker."
 }
};
