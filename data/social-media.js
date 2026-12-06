// One data sheet. Every fact here comes from the four social cards, their METHODS.md, the build note, the findings page, and queries made on 2026-12-01.
// Reworked 2026-12-06 from the review comments.
window.SHEET = {
 "id": "social-media",
 "kind": "Raw data",
 "family": "Social media",
 "title": "Pakistani social media accounts",
 "lead": "<b>1.69 million accounts</b>",
 "facts": [
  "A collection of <b>accounts on X, YouTube, and TikTok</b>, and of <b>TikTok videos</b>, that are <span data-tip=\"The link is a loose one: a country tag, the language, a mention of Pakistan, or a place named on the profile. Many of the accounts are not Pakistani.\" tabindex=\"0\">linked to Pakistan</span>",
  "Most are <b>ordinary accounts</b> and not those of political or public figures. <span data-tip=\"The median X account in the collection has 69 followers.\" tabindex=\"0\">Half the X accounts have 69 followers or fewer</span>",
  "X accounts were opened between <b>2006 and 2026</b>. The TikTok videos were posted from <b>September 2025</b> to October 2026",
  "We have <b>1.69 million accounts</b>: <b>X</b> (1.04M), <b>YouTube</b> (539K), and <b>TikTok</b> (109K)",
  "We have <b>26.2 million TikTok videos</b>, <span data-tip=\"The 1.24 million videos with at least 10,000 views have 95.2% of those views. Only they come with a caption, hashtags, on-screen text, and engagement figures.\" tabindex=\"0\">viewed 337.5 billion times</span> in all",
  "For 1,899 X accounts we also have <span data-tip=\"585,466 following links. A following link is one X account following another.\" tabindex=\"0\">the accounts they follow</span>"
 ],
 "actions": [],
 "coverage": {
  "label": "Accounts, following links, and videos by year",
  "firstYear": 2006,
  "unit": "records",
  "series": [
   {
    "name": "X accounts",
    "unit": "accounts",
    "tip": "By the year the account was opened. Only 224,822 X accounts have that date. The other 812,976 X accounts, and all YouTube and TikTok accounts, do not.",
    "total": 224822,
    "span": "2006 to 2026",
    "counts": [
     44,
     546,
     1862,
     8772,
     7776,
     9648,
     9680,
     8833,
     9315,
     7559,
     7717,
     8781,
     9707,
     11177,
     15172,
     18969,
     28953,
     20041,
     14029,
     12386,
     13855
    ]
   },
   {
    "name": "X following links",
    "unit": "following links",
    "tip": "All shown under 2026, the year we recorded them. We do not know when each follow began. They are the following lists of 1,899 accounts.",
    "total": 585466,
    "span": "2026",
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
     585466
    ]
   },
   {
    "name": "TikTok videos",
    "unit": "videos",
    "tip": "By the year the video was posted, from September 2025 to 3 October 2026. 22.1 million are tagged as from Pakistan. About 4.2 million are tagged with another country, 2.4 million of them the United States, and are here because of their language or mentions.",
    "total": 26242601,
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
     0,
     0,
     0,
     0,
     6005643,
     20236958
    ]
   }
  ]
 },
 "samples": {
  "label": "Six independent public accounts",
  "round": true,
  "previous": [
   {
    "picture": "img/social-media/imran-khan.jpg",
    "focus": "50% 75%",
    "excerpt": "Chairman Pakistan Tehreek-e-Insaf & former Prime Minister of Islamic Republic of Pakistan",
    "source": "X",
    "title": "Imran Khan",
    "note": "20.6M followers in November 2026"
   },
   {
    "picture": "img/social-media/tariq-jamil.jpg",
    "focus": "50% 35%",
    "excerpt": "The History of Pakistan by Molana Tariq Jamil · Lecture To Politicians By Molana Tariq Jamil",
    "source": "YouTube",
    "title": "Tariq Jamil",
    "note": "8.82M subscribers"
   },
   {
    "picture": "img/social-media/ispr.jpg",
    "focus": "50% 50%",
    "excerpt": "Tri Services Joint Press Conference · Press release on Babur Cruise Missile launch",
    "source": "YouTube",
    "title": "ISPR Official",
    "note": "6.29M subscribers"
   },
   {
    "excerpt": "ARY News is a leading news channel of Pakistan. - Har Lamha Bakhabar",
    "source": "TikTok",
    "title": "ARY NEWS",
    "note": "14.6M followers in October 2026"
   }
  ],
  "items": [
   {
    "picture": "img/social-media/pakistan-experience.jpg",
    "focus": "50% 50%",
    "excerpt": "Nawaz Sharif, Imran Khan, 9th May, TTP and Afghan Refugees · Pakistan's Legal and Constitutional Crisis - Salman Akram Raja",
    "source": "YouTube",
    "title": "The Pakistan Experience",
    "note": "318K subscribers"
   },
   {
    "picture": "img/social-media/imran-riaz-khan.jpg",
    "source": "YouTube",
    "title": "Imran Riaz Khan",
    "excerpt": "A journalist's own channel, mostly on Pakistani politics",
    "note": "5.99M subscribers"
   },
   {
    "picture": "img/social-media/matiullah-jan.jpg",
    "source": "X",
    "title": "Matiullah Jan",
    "excerpt": "Journalist, Court reporter, writer, RTs no endorsement. host of #MJtv",
    "note": "1.22M followers in November 2026"
   },
   {
    "picture": "img/social-media/engineer-mirza.jpg",
    "source": "YouTube",
    "title": "Engineer Muhammad Ali Mirza",
    "excerpt": "Imran Khan Vs Nawaz Sharif, Judiciary Vs Pak Army · Army Chief 12 points, Mufti Usmani vs Marwat",
    "note": "3.11M subscribers"
   },
   {
    "picture": "img/social-media/mufti-tariq-masood.jpg",
    "source": "YouTube",
    "title": "Ask Mufti Tariq Masood",
    "excerpt": "Islamic rulings and religious guidance",
    "note": "2.06M subscribers"
   },
   {
    "picture": "img/social-media/ghamidi.jpg",
    "source": "X",
    "title": "Javed Ahmad Ghamidi",
    "excerpt": "Official account of Javed Ghamidi. Tweets are Javed Ghamidi's own words. Tweets from the team are signed TG",
    "note": "140K followers in November 2026"
   }
  ]
 },
 "questions": [
  {
   "q": "How much of the <b>TikTok audience</b> goes to a handful of videos?",
   "a": "Most of it. The 52,473 videos with at least a million views are 0.2% of the 26.2 million videos, and they have 63% of the 337.5 billion views. The 1.24 million videos with at least 10,000 views, about 5% of the total, have 95.2%."
  },
  "How much of Pakistan's most-watched TikTok is about <b>politics</b>, and how much about <b>religion</b>?",
  "Do <b>religious</b> channels on YouTube draw more subscribers than <b>political</b> ones?",
  "Which accounts turn up most often in the <b>following lists</b> we hold from X?",
  "Which <b>hashtags</b> draw the most TikTok views in Pakistan?"
 ],
 "gaps": {
  "label": "Known gaps & quirks",
  "items": [
   "<b>A broad pool</b>: many accounts are ordinary, apolitical, or not Pakistani at all. Being in the collection does not make an account a political one",
   "<b>Country</b>: not recorded for any of the 1.58 million X and YouTube accounts. About 4.2 million of the 26.2 million TikTok videos are tagged with a country other than Pakistan, 2.4 million of them the United States",
   "<b>X profiles</b>: the date an account was opened, its bio, and its post count are known for <span data-tip=\"224,822 accounts. For the other 812,976 we have only the handle, name, location, and follower count.\" tabindex=\"0\">225K of the 1.04 million X accounts</span> only",
   "<b>X following lists</b>: <span data-tip=\"1,031 of the 1,899 lists reach 400 or more. 2,061 links appear twice.\" tabindex=\"0\">cut off at about 400 accounts each</span>, and they do not say when a follow began. We have lists for 1,899 of the 5,683 accounts we set out to cover",
   "<b>TikTok captions and language</b>: 25.0 million videos (95%) have no caption or engagement figures. 16.7 million have no known language, and <span data-tip=\"The language tag is TikTok's own. The author's handle is known for 184,372 videos.\" tabindex=\"0\">Roman Urdu is sometimes marked as Hindi</span>",
   "<b>Topic labels</b>: the labels for politics, religion, and format were made by software and <span data-tip=\"Pakistani politics is marked on 8.8% of videos and politics in general on 6%, which cannot both be right. On YouTube the religion label is set off by the word Islamabad. The labels cover 16,797 YouTube channels and the 1.24 million most-viewed TikTok videos. X accounts have none.\" tabindex=\"0\">have known faults</span>"
  ]
 },
 "qa": [
  {
   "q": "Is this a list of Pakistani politicians and influencers?",
   "a": "No. Well-known accounts are in it, and the six shown above are journalists, religious scholars, and a podcast. They are a small part of a pool that is mostly ordinary people."
  },
  {
   "q": "Where does it come from?",
   "a": "It brings together public profile information that we collected and material shared with us by other research groups."
  },
  {
   "q": "How do I know an account is Pakistani?",
   "a": "Often you cannot. No country is recorded for X or YouTube accounts. On X, 773,760 accounts carry a flag that marks them as core Pakistani accounts, and 21% name Pakistan in their profile location."
  },
  {
   "q": "What do we know about each account and video?",
   "a": "For an account: the platform, the name, the follower or subscriber count, and the handle where there is one. For 225K X accounts there is also the bio, the date the account was opened, and the number of posts. For a video: when it was posted and how many times it was viewed. The 1.24 million most-viewed videos also have their caption, hashtags, and on-screen text."
  },
  {
   "q": "What is a following link?",
   "a": "A record that one X account follows another. The links come from the following lists of 1,899 accounts, and each list stops at about 400."
  },
  {
   "q": "Is the collection still growing?",
   "a": "What is described here stops in November 2026. The newest TikTok video was posted on 3 October 2026."
  },
  {
   "q": "Can I get access to this data for research purposes?",
   "a": "Yes. Email us at hello@semicolon.pk and we will share it with you."
  }
 ],
 "table": {
  "label": "Table preview: social accounts (private handles masked)",
  "columns": [
   {
    "name": "platform",
    "tip": "X, YouTube, or TikTok",
    "width": "11%"
   },
   {
    "name": "handle",
    "tip": "Public handle. Private individuals are masked on this sheet",
    "width": "19%"
   },
   {
    "name": "followers",
    "tip": "Followers or subscribers",
    "width": "11%"
   },
   {
    "name": "posts",
    "tip": "Number of posts or videos (counted differently on each platform)",
    "width": "9%"
   },
   {
    "name": "created",
    "tip": "Date the account was opened (some X accounts only)",
    "width": "12%"
   },
   {
    "name": "location",
    "tip": "Location as written on the X profile, or the declared country on TikTok",
    "width": "18%"
   },
   {
    "name": "found by",
    "tip": "How the account came into the collection",
    "width": "20%"
   }
  ],
  "rows": [
   [
    "X",
    "(private account)",
    4,
    "null",
    "null",
    "Mother Russia",
    "stream registry"
   ],
   [
    "X",
    "(private account)",
    0,
    "null",
    "null",
    "Dammam, Kingdom of Saudi Arabi",
    "stream registry"
   ],
   [
    "YouTube",
    "(private account)",
    1020,
    2,
    "null",
    "null",
    "shortlists, rounds 0 and 1"
   ],
   [
    "YouTube",
    "(private account)",
    255,
    2,
    "null",
    "null",
    "shortlists, rounds 0 and 1"
   ],
   [
    "TikTok",
    "(private account)",
    3441,
    149,
    "null",
    "null",
    "author lookup, political lane"
   ],
   [
    "TikTok",
    "(private account)",
    1496,
    795,
    "null",
    "US",
    "author lookup, general lane"
   ]
  ],
  "notes": [
   {
    "column": "handle",
    "note": "The real public handle is in the underlying table. Private individuals are masked in this preview. Only 1,256 YouTube channels have a handle."
   },
   {
    "column": "posts",
    "note": "As reported for the account. Its meaning varies by platform, and on YouTube it may count only some of a channel's videos."
   },
   {
    "column": "created",
    "note": "The date the account was opened, for 224,822 X accounts only. Empty everywhere else."
   },
   {
    "column": "country",
    "note": "Not recorded for X and YouTube accounts. On TikTok it is the country the profile declares, where it declares one."
   },
   {
    "column": "Pakistan flag",
    "note": "Marks 773,760 X accounts as core Pakistani accounts. We do not have the rule by which it was set."
   }
  ],
  "fine": "One row per account. Following links, TikTok videos, and topic labels are kept in separate tables."
 }
};
