// One data sheet. Every fact here comes from the dataset cards, their METHODS.md, the build notes, and queries run on 2026-12-01.
// Reworked 2026-12-06 from the review comments.
window.SHEET = {
 "id": "tv-story-units",
 "kind": "Derived data",
 "family": "TV",
 "title": "Stories in TV news",
 "lead": "<b>4.27 million stories</b>",
 "facts": [
  "A <b>story</b> here is one stretch of a news broadcast about one subject: an item in a bulletin, or a stretch of a talk show",
  "Built from the Pakistani TV news transcripts, on <span data-tip=\"Geo News, ARY News, Express News, Dunya News, BOL News, Aaj News, Hum News, PTV News, Samaa and 24 News.\" tabindex=\"0\">ten channels</span>",
  "A typical story runs about <b>30 seconds</b> and 90 words",
  "Each story has its channel, its date, its start and end in the video, and its text in <span data-tip=\"The speech is predominantly in Urdu. The English was written by a language model and has not been corrected.\" tabindex=\"0\">English (machine translated)</span>",
  "Spans <b>May 2024 to May 2026</b>, with <span data-tip=\"Eight channels end on 9 February 2026. Only PTV News runs on to 5 May 2026, along with 275 Samaa stories on 4 and 5 May 2026.\" tabindex=\"0\">eight channels ending in February 2026</span>",
  "We have <b>4.27 million stories</b> from 489,000 videos, about 55,150 hours of broadcast"
 ],
 "actions": [],
 "coverage": {
  "label": "Stories by channel and month",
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
    ],
    "tip": "Thin in January and February 2026."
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
    "name": "Aaj News",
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
    ],
    "tip": "The only channel that runs through to May 2026."
   },
   {
    "name": "Samaa",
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
    "name": "24 News",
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
    "tip": "Fewer than 1,000 stories a month before May 2025."
   }
  ]
 },
 "samples": {
  "label": "Sample stories",
  "items": [
   {
    "excerpt": "Prime Minister Shehbaz Sharif is undertaking a two-day official visit to Belarus. Visiting Victory Square, flowers were laid at the memorial. The Prime Minister received a grand welcome upon arriving at Mansehra.",
    "source": "Express News",
    "title": "Trump tariffs: US to charge 145% on Chinese goods | 3 AM News Headlines",
    "note": "10 Apr 2025 · bulletin · 25 s"
   },
   {
    "excerpt": "A meeting of the Supreme Judicial Council, headed by Chief Justice Yahya Fareedi, was held with Justice Mansoor Ali Shah and Justice Munib Akhtar as part of the council.",
    "source": "Express News",
    "title": "America beware! Big warning from Iranian Supreme Leader | 1 PM News Headlines",
    "note": "12 Jul 2025 · bulletin · 52 s"
   },
   {
    "excerpt": "Former captain and star batsman Babar Azam's birthday. Congratulations to the PCB staff, friends, and players, and best wishes. Fans arrived at the stadium carrying flexes with Babar Azam's picture.",
    "source": "24 News",
    "title": "Pak-Afghan Ceasefire Announced | 6am News Headlines",
    "note": "16 Oct 2025 · bulletin · 16 s"
   }
  ]
 },
 "questions": [
  {
   "q": "How long is a <b>news story</b> on Pakistani TV?",
   "a": "A typical story runs about 30 seconds and 90 words. 251,000 of the 489,000 videos hold a single story, and most of those are short clips."
  },
  {
   "q": "How much of the news is <b>bulletin</b>, and how much is <b>talk show</b>?",
   "a": "By count of stories, 57% come from bulletins, 17% from talk shows, 20% from videos that mix the two, and 6% from short clips. Software sorted the videos by how they sound, so a headline programme read by one anchor can be counted as a talk show."
  },
  {
   "q": "How many <b>voices</b> are heard in one story?",
   "a": "Usually one. 76% of stories have a single speaker, and none has more than five."
  },
  "Does <b>PTV News</b> give each story more time than the private channels do?",
  "How many stories does one <b>talk show</b> episode move through?"
 ],
 "gaps": {
  "label": "Known gaps",
  "items": [
   "<b>Several stories in one</b>: fast headline round-ups were not divided, so <span data-tip=\"One 56-second story holds a cricket score, the stock exchange, a celebrity remark and a report about a deer.\" tabindex=\"0\">one story can hold several unrelated items</span>",
   "<b>Bulletin or talk show</b>: the labels come from how a video sounds. Headline programmes read by one anchor are counted as talk shows, and <span data-tip=\"We estimate that panel shows make up as much as 13.3% of the stories labelled bulletin.\" tabindex=\"0\">talk shows with guests are counted as bulletins or mixed</span>",
   "<b>Filler</b>: about 115,000 stories are marked as filler, and about 2,600 are garbled text",
   "<b>The English</b>: the text is machine translated and uncorrected. Fragments and garbled lines are common",
   "<b>Samaa and 24 News</b>: Samaa starts on 24 August 2025. 24 News has fewer than 1,000 stories a month before May 2025",
   "<b>After February 2026</b>: eight channels end on 9 February 2026. Geo News is thin in January and February 2026",
   "<b>Wrong channel</b>: 13,519 stories come from videos filed under the wrong channel, and another 9,256 are suspected"
  ]
 },
 "qa": [
  {
   "q": "What is a story?",
   "a": "One stretch of a news broadcast about one subject. In a bulletin it is one item. In a talk show it is one stretch of the conversation. Software divided each video into stories at the points where the speaker paused, the speaker changed, or the subject changed."
  },
  {
   "q": "Does this cover everything these channels aired?",
   "a": "No. It covers the videos whose speech we have in English translation, about one in five of the videos these channels list. Eight of the ten channels end on 9 February 2026."
  },
  {
   "q": "What do bulletin, talk show, mixed and short clip mean?",
   "a": "They describe the video a story comes from. Software sorted the videos by how they sound, for example how many people speak and for how long. It did not use the name of the programme, so the label can differ from what the channel calls the show."
  },
  {
   "q": "How is a story dated?",
   "a": "By the day the channel posted the video on YouTube, which may not be the day it aired. The day is counted in world time, so it begins at 5 a.m. in Pakistan."
  },
  {
   "q": "Is the original Urdu kept?",
   "a": "The story text here is the English translation. Each story records which video it came from and where in the video it starts and ends."
  },
  {
   "q": "Can this data be shared outside the collective?",
   "a": "We do not share this data outside the collective, because it is built on broadcasts that are under copyright. If you are a researcher with a question it could answer, email us at hello@semicolon.pk."
  }
 ],
 "table": {
  "label": "A few stories",
  "columns": [
   {
    "name": "channel",
    "tip": "TV channel",
    "width": "11%"
   },
   {
    "name": "date",
    "tip": "The day the channel posted the video on YouTube",
    "width": "11%"
   },
   {
    "name": "video",
    "tip": "Title of the YouTube video the story came from",
    "width": "25%"
   },
   {
    "name": "format",
    "tip": "Bulletin, talk show, mixed or short clip",
    "width": "10%"
   },
   {
    "name": "seconds",
    "tip": "Length of the story in seconds",
    "width": "8%"
   },
   {
    "name": "text",
    "tip": "English (machine translated), cut short here",
    "width": "35%"
   }
  ],
  "rows": [
   [
    "ARY News",
    "2024-10-04",
    "ARY News 7 AM Headlines 4th Oct 2024 | Middle East conflict | iran vs",
    "talk show",
    45,
    "Now that the water has receded, everyone knows the country has come back on track. Therefore, a plan was made to drop the bodies. Now, after the water receded,"
   ],
   [
    "PTV News",
    "2024-06-10",
    "CAPITAL VIEW | NAHEED CHAUDHARY | PTV News | 10 JUNE 2024",
    "talk show",
    69,
    "We need to take a break, and when we return after the break, we'll talk about the budget… We will also talk about it, as well as the monetary policy. It has bee"
   ],
   [
    "BOL News",
    "2025-07-21",
    "PTI Divisions: Party Members Upset | Allegations On Barrister Saif | P",
    "bulletin",
    23,
    "There is a matter. Now, if you open one new Pandora's box... We will definitely try to find out about this from PTI. The TI, the oath-taking that has happened,"
   ],
   [
    "PTV News",
    "2024-10-04",
    "12PM KHABRAIN  | 04 10 2024",
    "mixed",
    30,
    "In China, the ATP Masters Thousand, the Shanghai Masters Tennis Tournament, Switzerland’s Stan Wawrinka and Italy’s Matteo Berrettini have reached the second ro"
   ],
   [
    "Geo News",
    "2024-11-08",
    "Pakistan won the toss, elects to field in 2nd ODI against Australia",
    "mixed",
    12,
    "Let's understand what things Pakistan needs to especially pay attention to in today's match. In the previous match, we saw that Pakistan gave away a lot of extr"
   ],
   [
    "PTV News",
    "2026-04-26",
    "Real Pakistani | Mona Khan | PTV News | 26-04-2026",
    "talk show",
    35,
    "You are from a certain environment... You come. Then you go to the public. That is a different *muhawal*. How, in this thing… You adjust yourself. It's a little"
   ]
  ],
  "notes": [
   {
    "column": "date",
    "note": "The day the channel posted the video on YouTube."
   },
   {
    "column": "format",
    "note": "Bulletin, mixed, talk show or short clip, sorted by software from how the video sounds. It can differ from what the channel calls the programme."
   },
   {
    "column": "seconds",
    "note": "A typical story runs about 30 seconds."
   },
   {
    "column": "text",
    "note": "English (machine translated), uncorrected. Fragments and garbled lines are common."
   }
  ],
  "fine": "Each story also has its start and end in the video and the number of speakers heard in it."
 }
};
