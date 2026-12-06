// One data sheet. Every fact here comes from the dataset cards, their METHODS.md, the build notes, and queries of 2026-12-01.
// Reworked 2026-12-06 from the review comments.
window.SHEET = {
 "id": "tv-eval-and-reference",
 "kind": "Evaluation data",
 "family": "TV",
 "title": "Checks and reference lists for TV news",
 "lead": "<b>10 lists</b>",
 "facts": [
  "Ten short lists that sit behind our analysis of Pakistani TV news: <span data-tip=\"Test examples:&#10;Stories with a frame from two language models: 1,000&#10;Stories picked to include rare frames: 2,000&#10;Of those, stories given a frame: 500&#10;Speech-recognition test results: 20&#10;Spoken-language test results: 9&#10;Name checks done by a person: 134&#10;&#10;Reference lists:&#10;Channels: 50&#10;Issue definitions: 623&#10;Frame definitions: 9&#10;Names of people, parties and institutions: 1,217\" tabindex=\"0\">six sets of test examples and four reference lists</span>",
  "The <b>reference lists</b> define the channels, the issues, the frames, and the people, parties and institutions whose mentions we follow",
  "The <b>test examples</b> check three things: the frame given to a story, how well speech is written out as text, and whether the spoken language is recognised",
  "A person checked <b>134 entries</b> by hand. Every other label here was given by a language model",
  "We have <b>5,562 entries</b> across the ten lists"
 ],
 "actions": [],
 "samples": {
  "label": "Sample entries",
  "items": [
   {
    "excerpt": "مجید برگیٹ",
    "source": "Name checks",
    "title": "Urdu name for BLA / Baloch armed groups: yes",
    "note": "checked by a person · one of 121 yes, 13 no"
   },
   {
    "excerpt": "Prevention of Electronic Crimes Act",
    "source": "Names list",
    "title": "PECA and the fake-news offence",
    "note": "English name · one of 1,217"
   }
  ]
 },
 "questions": [
  {
   "q": "When two language models read the same 1,000 news stories, how often do they pick the <b>same frame</b>?",
   "a": "On 649 of the 1,000. One of the two marked 13.1% of the stories as having no frame at all."
  },
  {
   "q": "Can speech-recognition software tell <b>Urdu from Hindi</b>?",
   "a": "Not reliably. Asked to name the language of 60 Pakistani news videos, it called 48 of them Urdu and 10 Hindi."
  },
  "On which <b>frames</b> do two language models disagree most?",
  "Do they disagree more on <b>talk shows</b> than on news bulletins?",
  "How many different <b>names</b> does one politician go by on air, in Urdu and in English?"
 ],
 "gaps": {
  "label": "Known gaps",
  "items": [
   "<b>Checked by hand</b>: only the 134 name checks. Each frame in the test examples was given by a language model in a single reading",
   "<b>Frames</b>: the test stories are all from August 2025 and <span data-tip=\"Of the 1,000: Geo News 409, 24 News HD 303, BOL News 263 and Dunya News 25.\" tabindex=\"0\">from four of the ten channels</span>",
   "<b>Rare frames</b>: the set of 2,000 stories was picked to include rare frames, so it does not show how common each frame is",
   "<b>Speech test</b>: it uses recordings of people reading aloud rather than broadcast news, and it has no Urdu",
   "<b>Issues, claims and stance</b>: there are no test examples for these. The tests cover frames, speech and language only",
   "<b>Issue definitions</b>: Pakistan's 70 issues appear twice, grouped in two different ways. The lists for other countries were drawn up separately and do not match Pakistan's"
  ]
 },
 "qa": [
  {
   "q": "What is this?",
   "a": "Ten short lists used to define and to check the labels we put on Pakistani TV news. Four are reference lists: the channels, the definitions of the issues, the definitions of the frames, and the names by which people, parties and institutions are recognised. Six are test examples, which compare a label or a piece of text with a second reading."
  },
  {
   "q": "What is in the frame test?",
   "a": "1,000 stories drawn at random from August 2025. Each has the frame chosen by the language model that labelled all our stories and the frame chosen by a second language model. A further 2,000 stories were picked to include rare frames, and 500 of them were given a frame by a language model."
  },
  {
   "q": "What did the person check?",
   "a": "134 names on the list of people, parties and institutions. For each, the question was whether the name really refers to its target, yes or no. 121 were yes and 13 were no."
  },
  {
   "q": "How good is the speech recognition?",
   "a": "In a test on 150 read-aloud clips in six languages, the software got between 3.6% and 16.2% of the words wrong in most of them, and 49.5% wrong in Bengali. Urdu was not in the test, and neither was sound from real news broadcasts."
  },
  {
   "q": "How is the language of a video known?",
   "a": "It is set in advance for each channel, because the software's own guess at the language was unreliable on Pakistani broadcasts."
  },
  {
   "q": "Can this data be shared outside the collective?",
   "a": "We do not share this data outside the collective, because it is built on broadcasts that are under copyright. If you are a researcher with a question it could answer, email us at hello@semicolon.pk."
  }
 ],
 "table": {
  "label": "Table preview: stories used to test frames",
  "columns": [
   {
    "name": "channel",
    "tip": "Pakistani TV channel",
    "width": "11%"
   },
   {
    "name": "date",
    "tip": "Date of the video",
    "width": "11%"
   },
   {
    "name": "format",
    "tip": "Bulletin, talk show, short clip, or mixed",
    "width": "10%"
   },
   {
    "name": "text",
    "tip": "English (machine translated) text of the story, cut short here",
    "width": "40%"
   },
   {
    "name": "our frame",
    "tip": "The frame in our data",
    "width": "14%"
   },
   {
    "name": "second reading",
    "tip": "The frame chosen by a second language model",
    "width": "14%"
   }
  ],
  "rows": [
   [
    "24 News HD",
    "2025-08-16",
    "talk_show",
    "Please tell us, Mughal Sahib, whether the Prime Minister Sahib has also made contact. CM Sahib, Punjab CM Maryam Nawaz Sahib has also contacted him. Nawaz Shari",
    "political",
    "capacity_resources"
   ],
   [
    "BOL News",
    "2025-08-02",
    "bulletin",
    "The issue is that… There isn't a consistent approach. We leave the attacks in the middle. After Operation Azb, the post-conflict phase is the most critical. incl",
    "security_defense",
    "security_defense"
   ],
   [
    "Geo News",
    "2025-08-16",
    "short_clip",
    "Why do people take *jumahi*? A surprising reason has been revealed. Taking a deep breath is a common, natural process. We do this before sleeping and after waki",
    "none",
    "none"
   ],
   [
    "BOL News",
    "2025-08-06",
    "short_clip",
    "We will talk about Independence Day and then we will turn to Faisalabad, where preparations have begun to celebrate Independence Day with great fanfare. Flags a",
    "cultural_identity",
    "cultural_identity"
   ],
   [
    "Geo News",
    "2025-08-18",
    "bulletin",
    "The Pakistan Army's flood relief operation is underway in Swat, Shangla, and Bajaur. Pakistan Army helicopters are delivering rations and other essential items ",
    "capacity_resources",
    "capacity_resources"
   ],
   [
    "BOL News",
    "2025-08-18",
    "bulletin",
    "There is also an unusual situation, not just for the morning, but there as well. Many thanks also to the other institutions that are working. Amjad Khan Sahib a",
    "health_safety",
    "health_safety"
   ]
  ],
  "notes": [
   {
    "column": "text",
    "note": "English (machine translated) text of the story, uncorrected."
   },
   {
    "column": "our frame",
    "note": "The frame in our data, chosen by a language model from the list of 22."
   },
   {
    "column": "second reading",
    "note": "The frame chosen by a second language model. It is \"none\" on 13.1% of the 1,000 stories. The two readings match on 649."
   }
  ],
  "fine": "Other columns hold the Urdu text, confidence scores and runner-up frames."
 }
};
