// One data sheet. Every fact here comes from the dataset card, its METHODS.md, and the build notes.
// Reworked 2026-12-06 from the review comments.
window.SHEET = {
 "id": "newspaper-articles",
 "kind": "Raw data",
 "family": "Newspapers",
 "title": "Online news articles",
 "lead": "<b>4.83 million articles</b>",
 "facts": [
  "<b>News articles</b> as they were published online, each with its headline, date, byline and full text",
  "Written in <b>Urdu</b> (2.77 million of them) and <b>English</b> (2.04 million)",
  "Spans <b>1999 to 2026</b>, with <span data-tip=\"Dawn starts in 1999 and has about a hundred articles a year until 2001. The newest articles are dated July 2026. One BBC Urdu article carries the date 1993.\" tabindex=\"0\">most articles from 2002 onward</span>, though the years covered differ sharply from one website to the next",
  "We have <b>4.83 million articles</b> from <span data-tip=\"Dawn, Jang, Nawa-i-Waqt, BBC Urdu, Express, Geo, The News and Express Tribune.\" tabindex=\"0\">eight Pakistani news websites</span>",
  "Five of the eight are the <span data-tip=\"Estimated monthly visits from Pakistan, October 2026 (Semrush): dawn.com 3.97 million, tribune.com.pk 1.82 million, jang.com.pk 1.37 million, express.pk 1.31 million, geo.tv 757,000.&#10;&#10;These are modelled estimates of visits. They do not count readers. No source measures what share of online news reading these eight sites account for, and BBC Urdu is not measured on its own.\" tabindex=\"0\"><b>five most visited</b> Pakistani news websites</span>"
 ],
 "actions": [],
 "coverage": {
  "label": "Articles by website and year",
  "firstYear": 1993,
  "unit": "articles",
  "series": [
   {
    "name": "Dawn",
    "icon": "img/newspaper-articles/ico-dawn.png",
    "total": 1346172,
    "span": "1999 to 2026",
    "counts": [
     0,
     0,
     0,
     0,
     0,
     0,
     96,
     112,
     13551,
     67404,
     63852,
     44042,
     50467,
     55048,
     57697,
     114363,
     162058,
     136820,
     78911,
     85279,
     75864,
     68060,
     66182,
     63248,
     60482,
     12656,
     5,
     2,
     1,
     2,
     3,
     20,
     43582,
     23801
    ]
   },
   {
    "name": "Jang",
    "icon": "img/newspaper-articles/ico-jang.png",
    "total": 1247148,
    "span": "2008 to 2026",
    "counts": [
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     2,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     2000,
     4334,
     4573,
     3800,
     2551,
     5934,
     5327,
     3046,
     195532,
     176305,
     83483,
     60314,
     85831,
     101002,
     113220,
     113693,
     106203,
     97568,
     27475
    ]
   },
   {
    "name": "Nawa-i-Waqt",
    "icon": "img/newspaper-articles/ico-nawaiwaqt.png",
    "total": 652826,
    "span": "2008 to 2026",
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
     14,
     315,
     521,
     582,
     2440,
     3425,
     2868,
     6843,
     11211,
     14114,
     39477,
     58324,
     62000,
     30475,
     134139,
     82468,
     82525,
     75710,
     45375
    ]
   },
   {
    "name": "BBC Urdu",
    "icon": "img/newspaper-articles/ico-bbcurdu.png",
    "total": 479516,
    "span": "2009 to 2026",
    "counts": [
     1,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     0,
     2,
     2,
     1,
     5,
     2,
     1,
     7632,
     8707,
     9450,
     20037,
     25982,
     29600,
     27127,
     31938,
     44836,
     34217,
     35312,
     42607,
     33484,
     36352,
     29474,
     23172,
     22941,
     14014
    ]
   },
   {
    "name": "Express",
    "icon": "img/newspaper-articles/ico-express.png",
    "total": 432954,
    "span": "2013 to 2026",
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
     0,
     35034,
     31039,
     27498,
     27921,
     29442,
     32125,
     29648,
     25725,
     27372,
     31125,
     31975,
     42546,
     48217,
     13287
    ]
   },
   {
    "name": "Geo",
    "icon": "img/newspaper-articles/ico-geo.png",
    "total": 342976,
    "span": "2010 to 2022",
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
     6510,
     33394,
     45366,
     41714,
     28010,
     15033,
     24121,
     33395,
     20454,
     16983,
     27729,
     35261,
     14491,
     1,
     1,
     0,
     0
    ]
   },
   {
    "name": "The News",
    "icon": "img/newspaper-articles/ico-thenews.png",
    "total": 327928,
    "span": "2015 to 2026",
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
     0,
     0,
     2,
     32263,
     14943,
     13258,
     18450,
     22747,
     22518,
     25495,
     34093,
     43244,
     37795,
     46224,
     16857
    ]
   },
   {
    "name": "Tribune",
    "icon": "img/newspaper-articles/ico-tribune.png",
    "total": 494,
    "span": "2010 to 2011",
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
     82,
     412,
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
  "label": "Sample articles",
  "items": [
   {
    "picture": "img/newspaper-articles/dawn.jpg",
    "focus": "50% 22%",
    "popout": "img/newspaper-articles/dawn.jpg",
    "icon": "img/newspaper-articles/ico-dawn.png",
    "source": "Dawn",
    "title": "Stocks lose 1,015 points on profit-taking, foreign sell-off",
    "note": "14 Feb 2016"
   },
   {
    "picture": "img/newspaper-articles/art-express.webp",
    "focus": "50% 30%",
    "popout": "img/newspaper-articles/express.jpg",
    "icon": "img/newspaper-articles/ico-express.png",
    "source": "Express",
    "title": "پاکستان روایتی حریف بھارت کو ہرا کر کبڈی کا عالمی چیمپئن بن گیا",
    "note": "16 Feb 2020"
   },
   {
    "picture": "img/newspaper-articles/art-jang.jpg",
    "focus": "50% 40%",
    "popout": "img/newspaper-articles/jang.jpg",
    "icon": "img/newspaper-articles/ico-jang.png",
    "source": "Jang",
    "title": "شمالی کوریا کا ہائیڈروجن بم تجربہ،اثرات کا جائزہ لینے والی چینی ٹیم کا کام مکمل",
    "note": "13 Jan 2016"
   },
   {
    "picture": "img/newspaper-articles/nawaiwaqt.jpg",
    "focus": "100% 33%",
    "popout": "img/newspaper-articles/nawaiwaqt.jpg",
    "icon": "img/newspaper-articles/ico-nawaiwaqt.png",
    "source": "Nawa-i-Waqt",
    "title": "ایران دشمن کے سامنے نہیں جھکےگا، ہرگز پیچھے نہیں ہٹیں گے: ایرانی سپریم لیڈر",
    "note": "3 Jan 2026 · shown without the site's styling"
   },
   {
    "picture": "img/newspaper-articles/express404.jpg",
    "focus": "50% 48%",
    "popout": "img/newspaper-articles/express404.jpg",
    "icon": "img/newspaper-articles/ico-express.png",
    "source": "Express",
    "title": "Page not found",
    "note": "no article at this address · 2.28 million such addresses are left out of the count"
   }
  ]
 },
 "questions": [
  "Do the <b>Urdu and English</b> websites cover different stories on the same day?",
  "Which stories ran on <b>every website</b>, and which appeared on only one?",
  "How much of the news carries a <b>reporter's name</b>, and how much is credited to a news desk?",
  "Which <b>cities and provinces</b> does the news come from, and which are rarely heard from?",
  "Which <b>minorities</b> get covered, and has that changed over the years?"
 ],
 "gaps": {
  "label": "Known gaps",
  "items": [
   "<b>Dawn</b>: almost nothing from 2019 to 2024, and 2018 is thin",
   "<b>Geo</b>: stops after 2022. <span data-tip=\"For these we have only the web address, with no page or text. They are not part of the 4.83 million.\" tabindex=\"0\">1.1 million more Geo addresses</span> have no text and are not counted",
   "<b>Express Tribune</b>: only 494 articles, all from 2010 and 2011",
   "<b>Jang</b>: few articles before 2016, and its text sometimes carries stray bits of the web page around the story",
   "<b>BBC Urdu</b>: roughly 40,000 of its entries are topic pages and live blogs rather than single articles",
   "<b>Leftovers in the text</b>: share prompts, embedded captions and footer lines such as \"Published in Dawn\" are still in the article text",
   "<b>No sections</b>: nothing marks an article as politics, sport or opinion"
  ]
 },
 "qa": [
  {
   "q": "What counts as an article?",
   "a": "One story page on a news website: its headline, the date printed on the page, the byline and the body text."
  },
  {
   "q": "Which websites are in it, and for which years?",
   "a": "Dawn (1.35 million articles, 1999 to 2026), Jang (1.25 million, 2008 to 2026), Nawa-i-Waqt (653,000, 2008 to 2026), BBC Urdu (480,000, 2009 to 2026), Express (433,000, 2013 to 2026), Geo (343,000, 2010 to 2022), The News (328,000, 2015 to 2026) and Express Tribune (494, 2010 to 2011)."
  },
  {
   "q": "Can I rely on the publication dates?",
   "a": "Yes, at least to the calendar day. Around 55,000 Jang articles have no date at all, and many older Dawn and Jang pieces give the day without a time."
  },
  {
   "q": "What does the byline show?",
   "a": "The author line as printed on the page. It is often a news desk, such as \"Web Desk\" or \"Staff Reporter\", or the outlet's own name, rather than a reporter."
  },
  {
   "q": "Can I get access to this data for research purposes?",
   "a": "Yes. Email us at hello@semicolon.pk and we will share it with you."
  }
 ],
 "table": {
  "label": "A few articles",
  "columns": [
   {
    "name": "outlet",
    "tip": "News website",
    "width": "13%"
   },
   {
    "name": "date",
    "tip": "Publication date printed on the page",
    "width": "15%"
   },
   {
    "name": "lang",
    "tip": "Urdu, English or mixed",
    "width": "9%"
   },
   {
    "name": "headline",
    "tip": "Original headline, untouched",
    "width": "21%"
   },
   {
    "name": "byline",
    "tip": "Author line as printed, often a news desk rather than a person",
    "width": "13%"
   },
   {
    "name": "words",
    "tip": "Approximate word count",
    "width": "7%"
   },
   {
    "name": "text",
    "tip": "Full article text (cut short here)",
    "width": "21%"
   }
  ],
  "rows": [
   [
    "Dawn",
    "2016-02-14",
    "English",
    "Stocks lose 1,015 points on profit-taking, foreign sell-off",
    "Our Equities Correspondent",
    315,
    "KARACHI: The Pakistan Stock Exchange (PSX) succumbed to selling pressure in the outgoing week as investors were spooked by the global equity meltdown and unabat"
   ],
   [
    "Jang",
    "2024-08-26",
    "Urdu",
    "پولیس اہلکار شہریوں کی تذلیل وتضحیک کے عمل میں مصروف ہیں ،پشتونخوامیپ ",
    "اسٹاف رپورٹر",
    464,
    "کوئٹہ ( پ ر) پشتونخواملی عوامی پارٹی کے جاری کردہ بیان میں کہا گیا ہے کہ کوئٹہ شہرمیں پولیس کے غیر ضروری ناکوں اور عوام کو بیجا تنگ کرنے کا نوٹس لیا جائے، پولیس"
   ],
   [
    "Express",
    "2020-02-16",
    "Urdu",
    "پاکستان روایتی حریف بھارت کو ہرا کر کبڈی کا عالمی چیمپئن بن گیا",
    "Web Desk",
    466,
    "کھیل ختم ہونے سے قبل بھارتی آفیشلز میدان میں آگئے اور اپنے کھلاڑیوں کو میدان چھوڑنے کا کہہ دیا ۔ فوٹو : اے پی پی کبڈی ورلڈ کپ 2020ء کے فائنل میں پاکستان روایت"
   ],
   [
    "Nawa-i-Waqt",
    "2019-09-27",
    "Urdu",
    "وزیراعظم کا جنرل اسمبلی سے خطاب دنیا کی سوچ تبدیل کردیگا:ہمایوں اختر",
    "Nawaiwaqt",
    284,
    "لاہور(خصوصی نامہ نگار )پاکستان تحریک انصاف کے سینئر مرکزی رہنما و سابق وفاقی وزیر ہمایوں اختر خان نے کہا ہے کہ وزیر اعظم عمران خان کاجنرل اسمبلی میں کشمیر کے مع"
   ],
   [
    "Geo",
    "2018-08-23",
    "English",
    "Hopeful that Pakistan will win Kulbhushan Jadhav case in ICJ: FM Qureshi",
    "Web Desk",
    288,
    "MULTAN: Foreign Minister Shah Mehmood Qureshi on Thursday said he is hopeful that Pakistan will win the case against Indian spy Kulbhushan Jadhav in the Interna"
   ],
   [
    "The News",
    "2026-02-21",
    "English",
    "Hailey Bieber reveals how having ovarian cysts is 'never fun'",
    "Sadaf Naushad",
    254,
    "Hailey Bieber has been vocal about her health journey. In recent years, the runway star opened up about her experience of ovarian cysts. Taking to her Instagram"
   ]
  ],
  "notes": [
   {
    "column": "date",
    "note": "The publication date printed on the page. Dates before 1990 or after November 2026 are treated as mistakes and left blank."
   },
   {
    "column": "lang",
    "note": "Urdu, English or mixed, judged from the letters used. Other languages written in the same letters as Urdu, such as Pashto, are counted as Urdu."
   },
   {
    "column": "byline",
    "note": "The author line from the page. It often gives a news desk or the outlet's own name rather than a reporter."
   },
   {
    "column": "words",
    "note": "Approximate."
   },
   {
    "column": "text",
    "note": "The full article text. It may keep website footers, share prompts or embedded captions."
   }
  ],
  "fine": ""
 }
};
