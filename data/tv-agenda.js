// One data sheet. Every fact here comes from the dataset cards, their METHODS.md, the build note, the findings page, and queries of 2026-12-01.
// Reworked 2026-12-06 from the review comments.
window.SHEET = {
 "id": "tv-agenda",
 "kind": "Derived data",
 "family": "TV",
 "title": "Issues in TV news",
 "lead": "<b>4.27 million stories</b>",
 "facts": [
  "Every story in Pakistani TV news, labelled with the <b>issue</b> it is about, such as the security situation, the Israel-Palestine conflict, or political rallies",
  "A language model read each story in English translation and chose one issue from <span data-tip=\"The 70 issues are grouped under 11 broader subjects. 4,254 stories (0.10%) fitted none of the 70.\" tabindex=\"0\"><b>a fixed list of 70</b></span>",
  "Each story also has <span data-tip=\"Usually four to eight words written by the language model, such as &quot;terrorist arrests near afghanistan border&quot;.\" tabindex=\"0\">a short subject line</span>",
  "<b>3.39 million</b> stories are about public affairs. The other 0.87 million fall under <span data-tip=\"The eight are national cricket, cricket administration, South Asian sports, other sports and events, weather, personal lives, kite flying and programme filler.\" tabindex=\"0\">eight issues such as sport, weather and programme filler</span>",
  "Built from the Pakistani TV news transcripts, on <span data-tip=\"Geo News, ARY News, Express News, Dunya News, BOL News, Aaj TV, Hum News, PTV News, Samaa TV and 24 News HD.\" tabindex=\"0\">ten channels</span>",
  "Spans <b>May 2024 to May 2026</b>, with <span data-tip=\"Eight channels stop on 9 February 2026. PTV News runs to 4 May 2026 and Samaa TV to 5 May 2026.\" tabindex=\"0\">eight channels ending in February 2026</span>",
  "We have an issue for each of <span data-tip=\"4,266,850 stories.\" tabindex=\"0\"><b>4.27 million stories</b></span>"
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
    "tip": "Starts on 24 August 2025. Nothing in March and April 2026."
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
    "excerpt": "The Punjab government has placed a bounty of one crore on the heads of twenty dacoits. Hezbollah and Israel are attacking each other.",
    "source": "ARY News",
    "title": "israel hezbollah conflict escalation attacks",
    "note": "25 Aug 2024 · Israel Palestine Conflict"
   },
   {
    "excerpt": "Which party is it that is no longer part of this government that 'drowned' PIA? I want to make this clear to all my friends, it is not my responsibility to fix PIA.",
    "source": "ARY News",
    "title": "pia sale and government responsibility",
    "note": "3 Nov 2024 · Pakistani Institutions & Media"
   },
   {
    "excerpt": "We, on the 9th… We are, God willing, holding a large gathering in Swabi. Upon which, God willing, a liveable [or 'limbal'] update will be given going forward.",
    "source": "Dunya News",
    "title": "pti rally announcement swabi rights",
    "note": "2 Nov 2024 · Political Rallies & Public Protest"
   }
  ]
 },
 "questions": [
  {
   "q": "How much of what news channels air is <b>sport, weather and filler</b>?",
   "a": "About one story in five. Of 4.27 million stories, 0.87 million fall under eight issues: national cricket, cricket administration, South Asian sports, other sports and events, weather, personal lives, kite flying and programme filler. The other 3.39 million are about public affairs."
  },
  {
   "q": "How often do <b>several channels</b> carry the same story on the same day?",
   "a": "We grouped stories that cover the same news on the same day into 685,063 events. 70% of the events are a single story on a single channel. 48,106 events, about 7%, run on three or more channels. Talk shows are left out of this grouping."
  },
  "Which issues get far more airtime on <b>one channel</b> than on the other nine?",
  "Which issues drop out of the news when a <b>political crisis</b> takes over?",
  "Do <b>talk shows</b> and bulletins give their time to the same issues?"
 ],
 "gaps": {
  "label": "Known gaps",
  "items": [
   "<b>Labels can shift</b>: the issues were chosen by a language model. When the same labelling was run again on a different computer, 7.6% of stories got a different issue",
   "<b>One issue per story</b>: a story that touches two issues is filed under one of them",
   "<b>No names</b>: the people, parties and places in a story are not labelled",
   "<b>24 News HD</b>: fewer than 1,000 stories a month from July 2024 to April 2025, then about 22,000 a month",
   "<b>Samaa TV</b>: nothing before 24 August 2025, and nothing in March or April 2026",
   "<b>After February 2026</b>: eight channels stop on 9 February 2026",
   "<b>Events</b>: <span data-tip=\"825,157 stories, from talk shows and programme filler, are left out of the grouping.\" tabindex=\"0\">talk shows are not grouped into events</span>. A story that runs across the end of a month is split into two events"
  ]
 },
 "qa": [
  {
   "q": "What is an issue?",
   "a": "The subject a story is about, chosen from a fixed list of 70. Examples are Pakistan Security Situation, Israel Palestine Conflict, Political Rallies & Public Protest, and Deaths and Accidents. The 70 issues are grouped under 11 broader subjects. Every story gets exactly one issue."
  },
  {
   "q": "What is a story?",
   "a": "One stretch of a news broadcast about one subject: an item in a bulletin, or a stretch of a talk show."
  },
  {
   "q": "Who decided which issue a story is about?",
   "a": "A language model. It read the English translation of each story, picked the issue from the list of 70, and wrote the short subject line."
  },
  {
   "q": "What counts as public affairs?",
   "a": "Every issue except eight: national cricket, cricket administration, South Asian sports, other sports and events, weather, personal lives, kite flying and programme filler."
  },
  {
   "q": "What is an event?",
   "a": "A group of stories that cover the same news on the same day, across all ten channels. 3.44 million stories fall into 685,063 events. Most events are a single story."
  },
  {
   "q": "Does every story have an issue?",
   "a": "Yes. Each of the 4,266,850 stories has exactly one. 4,254 of them, or 0.10%, fitted none of the 70 issues and are marked that way."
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
    "width": "11%"
   },
   {
    "name": "date",
    "tip": "Date of the story",
    "width": "11%"
   },
   {
    "name": "issue",
    "tip": "One of the 70 issues",
    "width": "21%"
   },
   {
    "name": "subject",
    "tip": "Short subject line written by the language model",
    "width": "22%"
   },
   {
    "name": "text",
    "tip": "English (machine translated), cut short here",
    "width": "35%"
   }
  ],
  "rows": [
   [
    "Hum News",
    "2024-11-27",
    "PTI Founder Imprisonment Proceedings",
    "bushra bibi car incident firing reports",
    "After that, it was said about the container that the generator, it is damaged, so all the lights went off. The generator moved forward. Bushra Sahiba messaged me"
   ],
   [
    "Geo News",
    "2025-03-06",
    "Pakistan Security Situation",
    "terrorist arrests near afghanistan border",
    "Security forces yesterday, in an operation in the Toba Kakri area close to the Pakistan-Afghanistan border in Balochistan, successfully arrested four major terrorists."
   ],
   [
    "24 News HD",
    "2025-09-21",
    "Personal Lives & Society",
    "remembering qawwal maqbool ahmed sabri",
    "The renowned qawwal, Maqbool Ahmed Sabri, has been gone for fourteen years. The Sabri Brothers, who gained fame throughout the world through Qawwali and the singing"
   ],
   [
    "ARY News",
    "2025-10-24",
    "Personal Lives & Society",
    "family grief, abusive videos, police response",
    "Some are hitting, some are kicking, some are cursing and shouting. They kept us roaming around all day. Around seven or eight o'clock, they brought us here to eat."
   ],
   [
    "PTV News",
    "2026-03-21",
    "Deaths and Accidents",
    "father mourns son's death in conflict",
    "Sir, my son was also martyred before this. After that, I am also standing here. And there are children, they are also standing behind the army. Shama Kashana are standing."
   ],
   [
    "Hum News",
    "2024-10-06",
    "Program Filler Content",
    "unintelligible speech filling broadcast time",
    "Our tradition is... Our tradition is... that in bad times Left in the public, left in power. Now IG Sahib, after that… They have begun to break courage. Thank you."
   ]
  ],
  "notes": [
   {
    "column": "issue",
    "note": "One of 70 issues, chosen by a language model. 4,254 stories fitted none of them."
   },
   {
    "column": "subject",
    "note": "A few words on what the story is about, as the language model wrote them."
   },
   {
    "column": "text",
    "note": "English (machine translated), uncorrected. The speech is predominantly in Urdu."
   }
  ],
  "fine": "Each story also has its broader subject, a mark for public affairs, a mark for filler, and the event it belongs to."
 }
};
