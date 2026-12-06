// One data sheet. Every fact here comes from the dataset cards, their METHODS.md, the build notes, and queries of 2026-12-01.
// Reworked 2026-12-06 from the review comments.
window.SHEET = {
 "id": "tv-intl",
 "kind": "Raw data",
 "family": "TV news",
 "title": "TV news from other countries",
 "lead": "<b>26,569 videos</b>",
 "facts": [
  "News videos that <span data-tip=\"Five channels each in Bangladesh, Brazil, Egypt, Germany, India, Turkey, the UK and the US. 34 of the 40 channels have speech here.\" tabindex=\"0\">40 channels in eight countries</span> posted on their YouTube channels, collected for comparison with Pakistani TV news",
  "Brazil, Bangladesh, the United States, Germany and India make up <span data-tip=\"Brazil 1,041 hours, Bangladesh 923, United States 874, Germany 712, India 476. Egypt has 14 hours, Turkey 10 and the UK half an hour.\" tabindex=\"0\"><b>99% of the speech</b></span>",
  "The speech is in <span data-tip=\"Portuguese 1,041 hours, Bengali 923, English 875, German 712, Hindi 476, Arabic 14, Turkish 10. The language is the one each channel broadcasts in.\" tabindex=\"0\"><b>seven languages</b></span>, led by <b>Portuguese</b> and <b>Bengali</b>",
  "Spans <b>October 2024 to November 2025</b>, in <span data-tip=\"14 to 20 October 2024, 24 February to 2 March 2025, 16 to 22 June 2025, and 24 to 30 November 2025. A few videos are dated the day after a week ends.\" tabindex=\"0\"><b>four separate weeks</b></span>",
  "We have the words spoken in <b>26,569 videos</b> (4,050 hours of speech), <span data-tip=\"The text was written out from the sound by speech-recognition software. There are 2.62 million lines of speech, and half of them are 4.5 seconds or shorter. Each line carries the channel, the country, the date, the time it was said in the video and a speaker label.\" tabindex=\"0\">written out as text</span>"
 ],
 "actions": [],
 "coverage": {
  "label": "Hours of speech by country and month",
  "firstMonth": "2024-10",
  "unit": "hours of speech",
  "series": [
   {
    "name": "Brazil",
    "tip": "Five channels. Jovem Pan News alone accounts for 672 hours (65%).",
    "total": 1041,
    "span": "4 weeks",
    "counts": [
     261.5,
     0,
     0,
     0,
     191.2,
     61.1,
     0,
     0,
     271.3,
     0,
     0,
     0,
     0,
     255.5,
     0
    ]
   },
   {
    "name": "Bangladesh",
    "tip": "Five channels. Jamuna TV leads with 293 hours.",
    "total": 923,
    "span": "4 weeks",
    "counts": [
     204.6,
     0,
     0,
     0,
     176,
     61.4,
     0,
     0,
     225.4,
     0,
     0,
     0,
     0,
     253.5,
     0.7
    ]
   },
   {
    "name": "United States",
    "total": 874,
    "span": "4 weeks",
    "counts": [
     200,
     0,
     0,
     0,
     192.2,
     39.1,
     0,
     0,
     258.8,
     0,
     0,
     0,
     0,
     184.3,
     0
    ]
   },
   {
    "name": "Germany",
    "tip": "Five channels. WELT alone accounts for 536 hours (75%), and 90% of WELT's lines have no speaker label.",
    "total": 712,
    "span": "4 weeks",
    "counts": [
     140.5,
     0,
     0,
     0,
     110.7,
     53,
     0,
     0,
     176.3,
     0,
     0,
     0,
     0,
     221.3,
     9.8
    ]
   },
   {
    "name": "India",
    "total": 476,
    "span": "4 weeks",
    "counts": [
     248.9,
     0,
     0,
     0,
     53.4,
     32.5,
     0,
     0,
     71.4,
     0,
     0,
     0,
     0,
     70.2,
     0
    ]
   },
   {
    "name": "Egypt",
    "tip": "86 videos (14 hours). 82 of the 85 checked are written out in the wrong language. One channel, dmc, has nothing.",
    "total": 14,
    "span": "4 weeks",
    "counts": [
     9.1,
     0,
     0,
     0,
     0.03,
     0.2,
     0,
     0,
     3.4,
     0,
     0,
     0,
     0,
     1.1,
     0
    ]
   },
   {
    "name": "Turkey",
    "total": 10,
    "span": "4 weeks",
    "counts": [
     6.1,
     0,
     0,
     0,
     0,
     0.2,
     0,
     0,
     0.2,
     0,
     0,
     0,
     0,
     3.8,
     0
    ]
   },
   {
    "name": "UK",
    "tip": "One video (half an hour). Four of the five UK channels have nothing.",
    "total": 0.5,
    "span": "1 week",
    "counts": [
     0.5,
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
  "label": "Sample videos",
  "items": [
   {
    "picture": "img/tv-intl/ahaber.jpg",
    "focus": "50% 50%",
    "excerpt": "Benim Türkiye ile ilgili bir sorunum yok desin. Yarın Çin'den, Rusya'dan, Orta Doğu'dan, Körfez'den yüz milyarlarca dolar bu ülkeye para girer.",
    "source": "A Haber",
    "title": "İsrail, Beyrut Refik Hariri Uluslararası Havalimanı'nın çevresini vurdu!",
    "note": "20 Oct 2024 · Turkish · 23 min"
   },
   {
    "picture": "img/tv-intl/on.jpg",
    "focus": "50% 50%",
    "excerpt": "وأنا أظن دي هتبقى لجان قليلة إلا في بعض القرى اللي هي فيها مرشحين من القرى نفسها هذه نقطة بعد ذلك بيتم تجميع الحصر العددي للجان الفرعية",
    "source": "ON",
    "title": "ماذا سيحدث في الساعات القادمة بعد إغلاق صناديق الاقتراع؟",
    "note": "25 Nov 2025 · Arabic · 5 min"
   },
   {
    "picture": "img/tv-intl/welt.jpg",
    "focus": "50% 50%",
    "excerpt": "solche Pläne sofort zurückgreifen können. Sie müssen abgesegnet dann sein, also mit anderen Worten, Donald Trump muss nur noch sein Go geben.",
    "source": "WELT",
    "title": "KRIEG GEGEN IRAN: Donnerschlag! Countdown läuft! Israel erwartet Entscheidung der USA",
    "note": "20 Jun 2025 · German · 11-hour stream"
   },
   {
    "picture": "img/tv-intl/aajtak.jpg",
    "focus": "50% 50%",
    "excerpt": "Navi Mumbai Police needed local police help to catch Sharpshooter Sukha. In such a situation, Mumbai Police with the help of officials takes the help of Panipat Police.",
    "source": "Aaj Tak",
    "title": "Salman Khan Vs Lawrence Bishnoi News LIVE Updates: Mumbai Police का 'ऑपरेशन शार्प शूटर'",
    "note": "19 Oct 2024 · written out in English · one of 294 videos in the wrong language"
   }
  ],
  "aspect": "16/9"
 },
 "questions": [
  "How much airtime did channels in each country give <b>Gaza</b> in the same week?",
  "Which stories ran in <b>several countries</b> in the same week, and which stayed at home?",
  "How much of each country's news is about <b>other countries</b>, and which ones?",
  "How long does one <b>speaker</b> hold the floor on US channels compared with Brazilian ones?"
 ],
 "gaps": {
  "label": "Known gaps",
  "items": [
   "<b>Four weeks only</b>: there is nothing from the months between them",
   "<b>Egypt, Turkey and the UK</b> are nearly empty, with 86, 45 and 1 videos. Six of the 40 channels have no speech at all",
   "<b>Wrong language</b>: <span data-tip=\"Among them are 82 of the 85 Egyptian videos checked and 169 Indian videos. They came out in Portuguese, English or German.\" tabindex=\"0\">294 videos</span> are written out in a language that was not spoken. The text reads fluently but is not what was said",
   "<b>Bangladesh</b>: the Bengali text is poor. In our test <span data-tip=\"A test of the Bengali text found 49.5% of words wrong. Spelling mistakes are frequent.\" tabindex=\"0\">about half the words were wrong</span>",
   "<b>India</b>: 1,726 of 1,987 videos hold only <span data-tip=\"Nine 15-minute stretches of airtime, picked at random, for each channel on each day. The rest of each broadcast is not here.\" tabindex=\"0\">15-minute stretches</span> of a broadcast",
   "<b>Speakers</b>: 19.3% of lines have no speaker label, including 90% of the lines from Germany's WELT",
   "<b>Dubbed sound</b>: some German, Brazilian and US videos were written out from YouTube's automatic dubbed sound track instead of the original (up to 6.6% on ZDFheute), and nothing marks which ones"
  ]
 },
 "qa": [
  {
   "q": "What is a video here, and where does it come from?",
   "a": "One item posted on a news channel's own YouTube channel. Some are clips of a few minutes and some are streams that run for hours. We keep the words spoken, as text. We do not keep the sound or the picture. Each line of text records which YouTube video it came from and when in the video it was said."
  },
  {
   "q": "Does this cover everything these channels put out?",
   "a": "No. It covers four separate weeks, and within those weeks we have the speech of 26,569 of the 98,570 videos the channels listed."
  },
  {
   "q": "Why are Egypt, Turkey and the UK nearly empty?",
   "a": "Egypt and Turkey list 9,374 and 6,232 videos in these weeks, but we have the speech of only 86 and 45. The UK has a single video. In practice this is a collection from five countries."
  },
  {
   "q": "Is each country spread evenly across its five channels?",
   "a": "No. Jovem Pan News accounts for 672 of Brazil's 1,041 hours (65%), and WELT for 536 of Germany's 712 hours (75%). Jamuna TV leads Bangladesh with 293 of 923 hours."
  },
  {
   "q": "What is a speaker label?",
   "a": "A tag such as SPEAKER_01 on each line, which tells one voice from another inside a single video. It does not name anyone, and it restarts in every video, so it cannot follow a person from one video to the next. No video has more than five."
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
    "width": "13%"
   },
   {
    "name": "country",
    "tip": "The channel's country",
    "width": "10%"
   },
   {
    "name": "date",
    "tip": "The day the video was posted on YouTube",
    "width": "11%"
   },
   {
    "name": "start",
    "tip": "Time in the video (h:mm:ss)",
    "width": "8%"
   },
   {
    "name": "speaker",
    "tip": "Speaker label, which restarts in every video",
    "width": "11%"
   },
   {
    "name": "written in",
    "tip": "Language the speech was written out in",
    "width": "7%"
   },
   {
    "name": "text",
    "tip": "The words as the software wrote them, uncorrected",
    "width": "40%"
   }
  ],
  "rows": [
   [
    "Jovem Pan News",
    "Brazil",
    "2025-06-23",
    "6:11:10",
    "null",
    "pt",
    "Isso, exatamente. A Força de Defesa Israelense mantém um canal no Twitter em persa"
   ],
   [
    "WELT",
    "Germany",
    "2025-11-30",
    "11:01:50",
    "null",
    "de",
    "Er hat die militärischen Probleme. Er hat die Probleme mit den Amerikanern, die Druck auf ihn ausüben,"
   ],
   [
    "ABC News",
    "United States",
    "2025-11-25",
    "7:20:12",
    "SPEAKER_03",
    "en",
    "pretty much with what the president wants to do but again the sequence of events is extraordinary"
   ],
   [
    "WELT",
    "Germany",
    "2024-10-17",
    "7:55:19",
    "null",
    "de",
    "Die Lösung zur Beendigung des Krieges könne nicht in einem Handel mit ukrainischem Territorium oder gar seiner Souveränität bestehen, so Zelensky."
   ],
   [
    "Jovem Pan News",
    "Brazil",
    "2024-10-17",
    "1:55:35",
    "SPEAKER_02",
    "pt",
    "Eu vou perder boa parte do que eu paguei para a incorporadora,"
   ],
   [
    "Jamuna TV",
    "Bangladesh",
    "2025-11-24",
    "0:25:29",
    "SPEAKER_04",
    "bn",
    "আমরা আসে পাসে আছি, যে কোয়েক জন্য মানস উপরে আছি"
   ]
  ],
  "notes": [
   {
    "column": "date",
    "note": "The day the channel posted the video on YouTube, by world time (UTC). Missing on 945 lines from 13 Bangladeshi videos."
   },
   {
    "column": "start",
    "note": "Time from the start of the video. For India's 15-minute stretches, the time is counted from the start of the full broadcast."
   },
   {
    "column": "speaker",
    "note": "A label such as SPEAKER_00 that restarts in every video. 19.3% of lines have none, shown as null."
   },
   {
    "column": "written in",
    "note": "pt is Portuguese, de German, en English, bn Bengali. It was set in advance for each video, and on 294 videos it is not the language that was spoken."
   },
   {
    "column": "text",
    "note": "The words as the software wrote them, uncorrected and untranslated."
   }
  ],
  "fine": ""
 }
};
