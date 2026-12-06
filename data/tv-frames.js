// One data sheet. Every fact here comes from the dataset cards, their METHODS.md, the build note, the findings page, and queries of 2026-12-01.
// Reworked 2026-12-06 from the review comments.
window.SHEET = {
 "id": "tv-frames",
 "kind": "Derived data",
 "family": "TV",
 "title": "Frames in TV news",
 "lead": "<b>4.27 million stories</b>",
 "facts": [
  "A <b>frame</b> is the angle a story is told from, such as politics, the economy, or security",
  "A language model read each story in English translation and chose its main frame from <span data-tip=\"14 general frames, such as political, economic, and security and defence. Eight more are specific to Pakistan, such as cricket nationalism and India as an enemy. A story with no frame is marked none.\" tabindex=\"0\"><b>a list of 22</b></span>",
  "Each story has a <b>main frame</b>, up to three secondary frames, and a runner-up",
  "<span data-tip=\"89.3% of 4.15 million stories.\" tabindex=\"0\"><b>About nine stories in ten</b></span> were given a frame. The rest are marked none",
  "Built from the Pakistani TV news transcripts, on <span data-tip=\"Geo News, ARY News, Express News, Dunya News, BOL News, Aaj TV, Hum News, PTV News, Samaa TV and 24 News HD.\" tabindex=\"0\">ten channels</span>",
  "Spans <b>May 2024 to May 2026</b>, with <span data-tip=\"Eight channels end on 9 February 2026. Only PTV News and Samaa TV have stories after that, up to 5 May 2026.\" tabindex=\"0\">eight channels ending in February 2026</span>",
  "We have frames for <span data-tip=\"4,266,850 stories.\" tabindex=\"0\"><b>4.27 million stories</b></span>"
 ],
 "actions": [],
 "coverage": {
  "label": "Labelled stories by channel and month",
  "firstMonth": "2024-05",
  "unit": "stories",
  "series": [
   {
    "name": "Geo News",
    "total": 693222,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     32170,
     31598,
     36862,
     37502,
     37016,
     38084,
     37361,
     32861,
     37997,
     34811,
     36716,
     37169,
     36158,
     37492,
     36337,
     39113,
     34159,
     35824,
     35650,
     8342,
     0,
     0,
     0
    ]
   },
   {
    "name": "ARY News",
    "total": 635585,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     26126,
     31238,
     31134,
     30924,
     31009,
     33102,
     32517,
     28212,
     37439,
     30873,
     29568,
     31648,
     36093,
     34758,
     37762,
     35289,
     35262,
     37398,
     38442,
     6791,
     0,
     0,
     0
    ]
   },
   {
    "name": "Express News",
    "total": 577816,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     14222,
     26564,
     27093,
     29200,
     28821,
     28946,
     32815,
     31080,
     33208,
     34172,
     33739,
     31883,
     33445,
     32935,
     33870,
     30148,
     28895,
     31281,
     28676,
     6823,
     0,
     0,
     0
    ]
   },
   {
    "name": "Dunya News",
    "total": 544849,
    "span": "2024 to 2026",
    "counts": [
     0,
     9732,
     28730,
     25327,
     25193,
     26958,
     26709,
     28055,
     30343,
     25050,
     26511,
     28491,
     28021,
     27828,
     27328,
     25740,
     26949,
     28645,
     27941,
     30598,
     31247,
     9453,
     0,
     0,
     0
    ]
   },
   {
    "name": "BOL News",
    "total": 442168,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     19988,
     24371,
     23890,
     25079,
     25687,
     23389,
     25402,
     22046,
     25061,
     25057,
     25824,
     24056,
     23119,
     19926,
     19678,
     20197,
     19839,
     21302,
     21999,
     6258,
     0,
     0,
     0
    ]
   },
   {
    "name": "Aaj TV",
    "total": 369853,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     5466,
     16348,
     14773,
     16999,
     15773,
     19646,
     18227,
     16191,
     12211,
     16463,
     16677,
     18939,
     23172,
     22862,
     25517,
     24490,
     24073,
     25181,
     25363,
     11482,
     0,
     0,
     0
    ]
   },
   {
    "name": "Hum News",
    "total": 298157,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     11112,
     17044,
     14787,
     15912,
     15680,
     14601,
     15425,
     15511,
     14436,
     15693,
     14704,
     13571,
     16846,
     14100,
     12560,
     15916,
     17117,
     16379,
     20206,
     6557,
     0,
     0,
     0
    ]
   },
   {
    "name": "PTV News",
    "total": 269729,
    "span": "2024 to 2026",
    "counts": [
     2311,
     11688,
     13898,
     8292,
     7705,
     5203,
     5774,
     10464,
     8437,
     8379,
     6050,
     13047,
     15930,
     15012,
     14509,
     14956,
     13018,
     12702,
     13668,
     12810,
     14604,
     11757,
     13131,
     14635,
     1749
    ]
   },
   {
    "name": "Samaa TV",
    "total": 221571,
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
     8822,
     39312,
     37123,
     35223,
     43141,
     46352,
     11323,
     0,
     0,
     275
    ],
    "tip": "Begins in August 2025. Nothing in March and April 2026."
   },
   {
    "name": "24 News HD",
    "total": 213900,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     258,
     510,
     401,
     324,
     457,
     711,
     445,
     489,
     516,
     727,
     19161,
     22285,
     21489,
     23737,
     21725,
     22994,
     24082,
     23840,
     24024,
     5725,
     0,
     0,
     0
    ],
    "tip": "Fewer than 1,000 stories a month from July 2024 to April 2025."
   }
  ]
 },
 "samples": {
  "label": "Sample labelled stories",
  "items": [
   {
    "excerpt": "The sentences of nineteen convicts in the Nowshera incident have been commuted. The due process of law has been completed. The accused were sentenced to two years...",
    "source": "Express News",
    "title": "Commuted sentences, May 9th incident convicts",
    "note": "2 Jan 2025 · frame: legality and jurisprudence"
   },
   {
    "excerpt": "The Deputy Prime Minister and Foreign Minister Ishaq Dar said that there are neither negotiations with PTI happening, nor is there any possibility of them. Let the case of...",
    "source": "Geo News",
    "title": "PTI negotiations, Swat law, Oxford election",
    "note": "8 Sep 2024 · frame: political"
   },
   {
    "excerpt": "Ahsan reduced his socializing and meeting with his friend due to a demand for a refund. Upon which Abdullah's annoyance and anger were increasing. One day, Abdullah called Ahsan.",
    "source": "Express News",
    "title": "Dispute over money and friendship",
    "note": "29 Dec 2024 · no frame"
   }
  ]
 },
 "questions": [
  {
   "q": "How much of the news is told <b>without any frame</b>?",
   "a": "About one story in ten. 89.3% of 4.15 million stories were given one of the 22 frames, and the rest were marked none."
  },
  "How does the share of stories framed as <b>security and defence</b> move from month to month?",
  "Which frames turn up in <b>talk shows</b> far more than in bulletins?",
  "How do the channels frame stories about the <b>cost of living</b>?",
  "When is <b>cricket</b> told as a matter of national honour?"
 ],
 "gaps": {
  "label": "Known gaps",
  "items": [
   "<b>Checked by a second program only</b>: we compared 1,000 stories from August 2025 with frames chosen by a second language model. <span data-tip=\"Running the same labelling twice gave a different frame on 13.3% of stories.\" tabindex=\"0\">The two agreed on 64.9%</span>",
   "<b>Confidence score</b>: each frame comes with a score from 1 to 5 given by the language model. <span data-tip=\"Keeping only scores of 4 or 5 leaves out 48.4% of the stories. In one check the share marked none fell from 11.83% to 4.87%, and the India frame rose from 3.00% to 4.96%.\" tabindex=\"0\">Keeping only the confident ones changes the mix of frames</span>",
   "<b>No frame recorded</b>: 6,214 stories (0.15%) have no usable label, 5,139 of them on Geo News, PTV News and Samaa TV",
   "<b>Filler</b>: of 310,977 stories of programme filler, 95,396 were still given a frame",
   "<b>24 News HD</b>: fewer than 1,000 stories a month from July 2024 to April 2025",
   "<b>Samaa TV</b>: begins in August 2025, with nothing in March and April 2026",
   "<b>After February 2026</b>: eight channels end on 9 February 2026"
  ]
 },
 "qa": [
  {
   "q": "What is a frame?",
   "a": "The angle from which a story is told, as distinct from its subject. In our data a story on rising sugar prices in Lahore is framed as economic. A story on the cricket squad for the World Cup is framed as cricket nationalism and honour. A story can also have no frame."
  },
  {
   "q": "What are the 22 frames?",
   "a": "14 are general, such as political, economic, and security and defence. Eight are specific to Pakistan, such as cricket nationalism and India as an enemy. Each of the eight sits under one of the general frames. Cricket nationalism, for example, sits under cultural identity."
  },
  {
   "q": "Who decided the frame?",
   "a": "A language model. It read the English translation of each story and chose the main frame, any secondary frames and a runner-up from the list of 22."
  },
  {
   "q": "What is a story?",
   "a": "One stretch of a news broadcast about one subject: an item in a bulletin, or a stretch of a talk show."
  },
  {
   "q": "What are the secondary frames and the runner-up?",
   "a": "Secondary frames are up to three further frames found in the same story. The runner-up is the frame the language model ranked second. On 1.73 million stories the runner-up is also one of the secondary frames."
  },
  {
   "q": "Does every story have a frame?",
   "a": "Every story was read. 6,214 of the 4,266,850 have no usable label, and about one in ten of the rest was marked as having no frame."
  },
  {
   "q": "Can this data be shared outside the collective?",
   "a": "We do not share this data outside the collective, because it is built on broadcasts that are under copyright. If you are a researcher with a question it could answer, email us at hello@semicolon.pk."
  }
 ],
 "table": {
  "label": "A few labelled stories",
  "columns": [
   {
    "name": "channel",
    "tip": "TV channel",
    "width": "13%"
   },
   {
    "name": "date",
    "tip": "Date of the video",
    "width": "12%"
   },
   {
    "name": "format",
    "tip": "Bulletin, talk show, mixed, or short clip",
    "width": "12%"
   },
   {
    "name": "subject",
    "tip": "A few words on what the story is about",
    "width": "35%"
   },
   {
    "name": "frame",
    "tip": "Main frame, or none",
    "width": "28%"
   }
  ],
  "rows": [
   [
    "BOL News",
    "2025-05-10",
    "bulletin",
    "pakistan military response to attacks",
    "india_enemy_sovereignty_threat"
   ],
   [
    "Hum News",
    "2025-11-02",
    "bulletin",
    "pakistan wins t20 series south africa",
    "none"
   ],
   [
    "Geo News",
    "2025-10-21",
    "bulletin",
    "border ceasefire violation and lahore smog",
    "security_defense"
   ],
   [
    "Geo News",
    "2025-05-01",
    "mixed",
    "cricket bowling performance and player changes",
    "cricket_nationalism_honour"
   ],
   [
    "24 News HD",
    "2025-07-01",
    "bulletin",
    "rising sugar prices in lahore stores",
    "economic"
   ],
   [
    "Samaa TV",
    "2026-01-25",
    "bulletin",
    "pakistan world cup cricket squad",
    "cricket_nationalism_honour"
   ]
  ],
  "notes": [
   {
    "column": "format",
    "note": "Bulletin (2.45 million stories), mixed (842,000), talk show (734,000) or short clip (242,000)."
   },
   {
    "column": "subject",
    "note": "A few words on what the story is about, written by a language model."
   },
   {
    "column": "frame",
    "note": "The main frame, shown as it is stored. security_defense is security and defence, india_enemy_sovereignty_threat is India as an enemy, and none means no frame."
   }
  ],
  "fine": "Each story also has its secondary frames, its runner-up, the 1 to 5 confidence score, its issue and its length."
 }
};
