// One data sheet. Every fact here comes from the dataset cards, their METHODS.md, the build note, the findings page, and queries made on 2026-12-01.
// Reworked 2026-12-06 from the review comments.
window.SHEET = {
 "id": "tv-pk",
 "kind": "Raw data",
 "family": "TV news",
 "title": "Pakistani TV news",
 "lead": "<b>506,000 videos</b>",
 "facts": [
  "<b>TV news</b> here means the videos that <span data-tip=\"Geo News, ARY News, Dunya News, BOL News, Aaj News, Express News, 24 News HD, HUM News, Samaa TV and PTV News.&#10;&#10;Videos on Aaj News average 3.8 minutes of speech. On PTV News they average 30 minutes.\" tabindex=\"0\">ten Pakistani news channels</span> post on their YouTube channels, from short breaking-news clips to full bulletins",
  "The speech is predominantly in <b>Urdu</b>",
  "Nine of the ten account for <span data-tip=\"Share of news-channel viewing on TV sets, financial year 2023-24: Geo 24.5%, ARY 15.8%, Dunya 9.6%, Samaa 7.0%, Hum News 5.5%, Express 5.4%, 24 News 2.9%, Bol 2.4%, Aaj 2.3%. PTV News is not listed separately.&#10;&#10;Measured by Medialogic on a panel of urban cable and satellite homes. Published by Aurora and Gallup Pakistan, May 2025.\" tabindex=\"0\"><b>75% of TV news viewing</b></span>, and the ten channels together had <span data-tip=\"The views YouTube showed in October 2026 for the 2.34 million videos these channels list: Geo News 11.2 billion, Samaa TV 8.5 billion, ARY News 7.0 billion, Dunya News 5.7 billion, 24 News HD 4.5 billion, BOL News 4.1 billion, Express News 2.4 billion, HUM News 0.9 billion, Aaj News 0.7 billion, PTV News 0.04 billion.&#10;&#10;The 506,000 videos we hold account for 6.0 billion of these views.\" tabindex=\"0\"><b>45 billion views on YouTube</b></span> by October 2026",
  "Spans <b>May 2024 to May 2026</b>, with <span data-tip=\"Nine channels stop in January or February 2026. Only PTV News runs on to May 2026. Samaa TV starts on 24 August 2025.\" tabindex=\"0\">most videos from July 2024 to January 2026</span>",
  "We have the words spoken in <b>506,000 videos</b> (55,500 hours of speech), <span data-tip=\"The text was written out from the sound by speech-recognition software. There are 54.1 million lines of speech, and half of them are 3.4 seconds or shorter. Each line carries the channel, the date, the time it was said in the video and a speaker label.\" tabindex=\"0\">written out as text</span>"
 ],
 "actions": [],
 "coverage": {
  "label": "Videos by channel and month",
  "firstMonth": "2024-05",
  "unit": "transcribed videos",
  "series": [
   {
    "name": "Geo News",
    "tip": "8,289 hours of speech. Another 2,828 videos have no date and are not plotted.",
    "total": 74143,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     3195,
     3106,
     3475,
     3799,
     3966,
     3945,
     3896,
     3621,
     3905,
     3788,
     4159,
     4218,
     4109,
     4712,
     4357,
     4687,
     3828,
     4459,
     2918,
     0,
     0,
     0,
     0
    ]
   },
   {
    "name": "ARY News",
    "tip": "7,703 hours of speech.",
    "total": 70884,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     2310,
     2833,
     3052,
     3402,
     3365,
     3278,
     3370,
     3005,
     3293,
     3357,
     3752,
     3923,
     4404,
     4351,
     4402,
     4557,
     4188,
     4087,
     4680,
     1275,
     0,
     0,
     0
    ]
   },
   {
    "name": "Dunya News",
    "tip": "7,518 hours of speech. Another 171 videos have no date and are not plotted.",
    "total": 69948,
    "span": "2024 to 2026",
    "counts": [
     0,
     1180,
     3744,
     3648,
     2946,
     2937,
     3350,
     3553,
     3835,
     3186,
     3409,
     3559,
     3782,
     3709,
     4019,
     3712,
     3655,
     3645,
     3549,
     3715,
     3769,
     1046,
     0,
     0,
     0
    ]
   },
   {
    "name": "BOL News",
    "tip": "5,637 hours of speech. Another 81 videos have no date and are not plotted.",
    "total": 66162,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     3044,
     3669,
     3694,
     3920,
     3790,
     3514,
     3810,
     3250,
     3652,
     3706,
     4374,
     3664,
     3447,
     3118,
     3179,
     3083,
     2883,
     2869,
     2786,
     710,
     0,
     0,
     0
    ]
   },
   {
    "name": "Aaj News",
    "tip": "4,017 hours of speech. Its videos are short, averaging 3.8 minutes.",
    "total": 63813,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     1053,
     3460,
     3301,
     3531,
     3601,
     3002,
     3793,
     3305,
     2736,
     3491,
     3293,
     3096,
     3824,
     3816,
     3475,
     3699,
     3438,
     3555,
     3370,
     974,
     0,
     0,
     0
    ]
   },
   {
    "name": "Express News",
    "tip": "7,023 hours of speech. Another 66 videos have no date and are not plotted.",
    "total": 62031,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     1266,
     2733,
     2958,
     2897,
     2988,
     2764,
     3304,
     3278,
     3609,
     3594,
     3784,
     3701,
     3549,
     3591,
     3692,
     3499,
     3173,
     3618,
     3146,
     887,
     0,
     0,
     0
    ]
   },
   {
    "name": "24 News HD",
    "tip": "4,724 hours of speech. 14,951 of its videos (43%) are written out in Hindi letters instead of Urdu.",
    "total": 34839,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     1261,
     1736,
     1624,
     1791,
     1653,
     1751,
     1777,
     1665,
     1654,
     1754,
     2178,
     1986,
     1896,
     2139,
     1956,
     1874,
     1793,
     1915,
     1916,
     520,
     0,
     0,
     0
    ]
   },
   {
    "name": "HUM News",
    "tip": "3,428 hours of speech.",
    "total": 33455,
    "span": "2024 to 2026",
    "counts": [
     0,
     0,
     932,
     1573,
     1417,
     1763,
     2001,
     1973,
     1807,
     1522,
     1545,
     1884,
     2007,
     1740,
     1950,
     1628,
     1323,
     1825,
     1985,
     2009,
     2014,
     557,
     0,
     0,
     0
    ]
   },
   {
    "name": "Samaa TV",
    "tip": "2,601 hours of speech. Starts on 24 August 2025.",
    "total": 18066,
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
     869,
     3384,
     3352,
     3105,
     3382,
     3117,
     857,
     0,
     0,
     0
    ]
   },
   {
    "name": "PTV News",
    "tip": "4,539 hours of speech. Fewer videos, but they average 30 minutes each.",
    "total": 9135,
    "span": "2024 to 2026",
    "counts": [
     66,
     402,
     444,
     346,
     342,
     218,
     311,
     424,
     315,
     273,
     194,
     476,
     731,
     529,
     492,
     731,
     362,
     333,
     385,
     352,
     377,
     317,
     293,
     373,
     49
    ]
   }
  ]
 },
 "samples": {
  "label": "Sample videos",
  "items": [
   {
    "picture": "img/tv-pk/aaj.jpg",
    "focus": "50% 50%",
    "excerpt": "بھارت کے خاص طور پر جو عثمانی جو ان کے مفادات ہیں ان کو بھی نشانہ بنایا جائے گا پھر معاملہ جو ہے وہ ایک ایسی ایک ایسی لارڈ سکیل وار ہوگی",
    "source": "Aaj News",
    "title": "Pakistan Warns India of Severe Consequences Ahead - Breaking - Aaj News",
    "note": "10 May 2025 · 161 s · 40 lines of speech"
   },
   {
    "picture": "img/tv-pk/geo.jpg",
    "focus": "50% 50%",
    "excerpt": "ترجمان دفتر خارجہ کے مطابق پاکستان اور بنگلہ دیش نے دو طرفہ تعاون مزید مضبوط بنانے کے عظم کا اعادہ کیا ہے",
    "source": "Geo News",
    "title": "Phone Call Between Ishaq Dar and Bangladesh Foreign Affairs Advise - Breaking News",
    "note": "no date · 35 s · 4 lines of speech"
   },
   {
    "picture": "img/tv-pk/ary.jpg",
    "focus": "50% 50%",
    "excerpt": "چین کے دورے پر معلوم ہوا ان کی سپرین کورٹ میں 367 ججز ہیں چین کی سپریم کورٹ میں کوئی مقدمہ زیر التوہ نہیں",
    "source": "ARY News",
    "title": "ARY News 7 PM Headlines || 6th May 2025 - Seven soldiers martyred in Mach IED blast: ISPR",
    "note": "6 May 2025 · 15 min · 210 lines of speech"
   },
   {
    "picture": "img/tv-pk/n24.jpg",
    "focus": "50% 50%",
    "excerpt": "पाकिसान के अंदर जो पार्टी के हैं, उन सब को कि उन्होंने किसी तरीके से वहाँ से लोगों को इकठा करके लाना है",
    "source": "24 News HD",
    "title": "Ali Amin Gandapur Announced Strong Protest! - Breaking News - 24 News HD",
    "note": "3 Nov 2024 · written out in Hindi letters · 14,951 videos like this"
   },
   {
    "picture": "img/tv-pk/bol.jpg",
    "focus": "50% 50%",
    "excerpt": "ہمارا آپریشن بنیان میں مرسو شروع ہوا ہے پانچ بج کے پندر سوہ پانچ بجے اور آپ نے کل عساق دار صاحب کی تقریر سنی ہوگی سوہ آٹھ بجے امریکی جو سیکریٹی آف سٹیٹ ہے",
    "source": "BOL News",
    "title": "Pakistan 26 Places Completely Destroyed In Just 3 Hours | Pak-India Ceasefire | Breaking News",
    "note": "16 May 2025 · 525 s · 184 lines of speech"
   }
  ],
  "aspect": "16/9"
 },
 "questions": [
  "When a big story breaks, how many days do the channels stay on it before moving on?",
  "Does <b>PTV News</b> lead with different stories from the other nine channels on the same day?",
  "Do some channels lean <b>for or against</b> particular parties or the establishment?",
  "How did the ten channels cover the <b>May 2025 crisis with India</b>, and did their accounts differ?",
  "How much of the news is about <b>politics</b>, and how much about prices, crime and the weather?"
 ],
 "gaps": {
  "label": "Known gaps",
  "items": [
   "<b>Not every video</b>: we have about one in five of the videos these channels list on YouTube, and no Shorts or live streams",
   "<b>After February 2026</b>: nine channels stop in January or February 2026. Only PTV News continues to May 2026, and there is nothing after that",
   "<b>Samaa TV</b>: nothing before 24 August 2025",
   "<b>24 News HD</b>: <span data-tip=\"14,951 of its 34,846 videos, posted from July 2024 to May 2025. The speech is Urdu and only the writing is wrong. 54 BOL News videos have the same problem.\" tabindex=\"0\">43% of its videos</span> are written out in Hindi letters instead of Urdu, so a search for an Urdu word will not find them",
   "<b>Mistakes in the text</b>: <span data-tip=\"The text was written by speech-recognition software and has not been corrected by hand. Mistakes are frequent.&#10;&#10;About 1.25% of Dunya News videos were written out from YouTube's automatic dubbed sound track instead of the original Urdu.\" tabindex=\"0\">names are often misspelt</span>, for example \"ٹرم\" for Trump in the preview below",
   "<b>Dates</b>: the date is the day the channel posted the video on YouTube, which may not be the day it aired. 3,153 videos have no date, 2,828 of them on Geo News",
   "<b>Speakers</b>: each line carries a speaker label, but the labels restart in every video, so they cannot follow one person across videos"
  ]
 },
 "qa": [
  {
   "q": "What is a video here, and where does it come from?",
   "a": "One item posted on a channel's own YouTube channel. It can be a clip of under a minute or a full bulletin. We keep the words spoken, as text. We do not keep the sound or the picture. Each line of text records which YouTube video it came from and the second it was said, so the moment can be found again on YouTube."
  },
  {
   "q": "Does this cover everything these channels put out?",
   "a": "No. The ten channels list 2.38 million videos on YouTube and we have the speech of 506,000 of them. Shorts (201,000) and live streams (110,000) are left out."
  },
  {
   "q": "Why does PTV News look so small in the chart?",
   "a": "The chart counts videos. PTV News posts full bulletins that average 30 minutes of speech, against 4 to 9 minutes on the other channels. Its 9,135 videos add up to 4,539 hours of speech."
  },
  {
   "q": "What is a speaker label?",
   "a": "A tag such as SPEAKER_01 on each line, which tells one voice from another inside a single video. It does not name anyone. SPEAKER_01 in two videos is not the same person. Half the videos have two speakers or fewer, and none has more than five."
  },
  {
   "q": "How accurate is the text?",
   "a": "It is a first written version and nobody has corrected it. Names of people and places suffer most. English words said inside an Urdu sentence are written in Urdu letters."
  },
  {
   "q": "Can I get access to this data for research purposes?",
   "a": "Yes. Email us at hello@semicolon.pk and we will share it with you."
  }
 ],
 "table": {
  "label": "A few lines of speech",
  "columns": [
   {
    "name": "channel",
    "tip": "The channel, as YouTube names it",
    "width": "12%"
   },
   {
    "name": "date",
    "tip": "The day the video was posted on YouTube",
    "width": "12%"
   },
   {
    "name": "video",
    "tip": "YouTube's code for the video",
    "width": "13%"
   },
   {
    "name": "start",
    "tip": "Seconds from the start of the video",
    "width": "7%"
   },
   {
    "name": "speaker",
    "tip": "Speaker label, which restarts in every video",
    "width": "13%"
   },
   {
    "name": "written in",
    "tip": "Language the speech was written out in: ur is Urdu, hi is Hindi",
    "width": "7%"
   },
   {
    "name": "text",
    "tip": "The words as the software wrote them, uncorrected",
    "width": "36%"
   }
  ],
  "rows": [
   [
    "Geo News",
    "2024-08-24",
    "v0TikwccaLg",
    554.6,
    "SPEAKER_00",
    "ur",
    "سابق ڈیموکرات صدر جان ایف کینیڈی کے بھتیجے کی جانب سے ڈانلڈ ٹرم کی توسیق سے کئی ڈیموکرات کو حیرانی"
   ],
   [
    "ARY News",
    "2025-02-03",
    "Y5GXq4bFyig",
    181.9,
    "SPEAKER_03",
    "ur",
    "اس حد تک نہ جائیں کہ تمام راستے ہی بند ہو جائیں"
   ],
   [
    "BOL News",
    "2025-03-01",
    "ExUYyZ3_oGc",
    1344,
    "SPEAKER_01",
    "ur",
    "اوپر کوئی ایف آئی آر تو نہیں ہے کوئی پینڈنگ انویسٹگیشن تو نہیں"
   ],
   [
    "Samaa TV",
    "2026-01-06",
    "mCKu7szU8-g",
    17.3,
    "SPEAKER_00",
    "ur",
    "انتہائی اہم پریس کانفرنس آج دو بجے ہوگی"
   ],
   [
    "ARY News",
    "2025-10-01",
    "oZG8s5lwcs4",
    503.5,
    "SPEAKER_01",
    "ur",
    "پاک چین دوستی اکلا زوال اور ناقابل شکست رشتہ ہے جو وقت گزرنے کے ساتھ مزید مضبوط ہوا ہے"
   ],
   [
    "24 News HD",
    "2025-07-16",
    "cyeonoy5UQc",
    201,
    "SPEAKER_04",
    "ur",
    "مزید داخلہ محسن نقوی سے بیجنگ پولس ڈپارٹمنٹ کے وفد کی ملاقات"
   ]
  ],
  "notes": [
   {
    "column": "date",
    "note": "The day the channel posted the video on YouTube. Missing on 3,153 videos, mostly Geo News."
   },
   {
    "column": "start, end",
    "note": "Seconds from the start of the video. Half the lines are 3.4 seconds or shorter."
   },
   {
    "column": "speaker",
    "note": "A label such as SPEAKER_01 that restarts in every video. Missing on 5,358 lines."
   },
   {
    "column": "written in",
    "note": "Urdu on 490,425 videos, Hindi on 15,005, and other languages on about 200. It was set in advance for each video, so it does not show what was spoken."
   },
   {
    "column": "text",
    "note": "The words as the software wrote them, uncorrected. English words spoken inside Urdu sentences appear in Urdu letters."
   }
  ],
  "fine": "Each video's title and length are kept alongside."
 }
};
