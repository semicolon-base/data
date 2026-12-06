// One data sheet. Every fact here comes from the dataset cards, their METHODS.md, the build note, and queries of 2026-12-01.
// Reworked 2026-12-06 from the review comments.
window.SHEET = {
 "id": "elections",
 "kind": "Raw data",
 "family": "Elections",
 "title": "2024 election result forms",
 "lead": "<b>4.19 million vote counts</b>",
 "facts": [
  "<b>Form 48</b> is the official result sheet for one seat, drawn up by its returning officer. It gives <span data-tip=\"One row for each polling station and one column for each candidate, plus the station's valid, invalid, and total votes. It is not the handwritten Form 45 from a single polling station, and it is not the Form 47 summary.\" tabindex=\"0\">each candidate's votes at every polling station</span>",
  "Covers <b>853 of 859 seats</b> contested in the general election of <b>8 February 2024</b>. <span data-tip=\"NA-8, PP-178, PP-266, PK-22, PK-91, and PB-21. They match the six seats listed as polled after 8 February.\" tabindex=\"0\">Six seats have no form here</span>",
  "We have <b>9,099 scanned Form 48 pages</b>, holding <span data-tip=\"A vote cell is one box on the form: the votes of one candidate at one polling station, or that station's valid, invalid, or total votes.\" tabindex=\"0\"><b>4.19 million vote cells</b></span>",
  "Split between the <b>National Assembly</b> (2.01M cells) and <span data-tip=\"Punjab 1.29 million cells (31%), Sindh 456,000 (11%), Khyber Pakhtunkhwa 292,000 (7%), Balochistan 138,000 (3%).\" tabindex=\"0\"><b>four provincial assemblies</b></span> (2.18M)",
  "The numbers were read off the scanned forms by software and checked against <span data-tip=\"At each polling station the candidates' votes should add up to the valid votes, and each candidate's column should add up to the printed total. 96.6% of polling-station rows add up.\" tabindex=\"0\">the form's own arithmetic</span>"
 ],
 "actions": [],
 "samples": {
  "label": "Four form pages (signatures masked)",
  "items": [
   {
    "picture": "img/elections/pp-253_p005.jpg",
    "focus": "50% 60%",
    "popout": "img/elections/pp-253_p005-pop.jpg",
    "source": "PP-253 · Punjab",
    "title": "Govt SE College Bahawalpur (Male)-I",
    "note": "page 5 · votes match the form, station number off by one"
   },
   {
    "picture": "img/elections/na-16_p009.jpg",
    "focus": "50% 60%",
    "popout": "img/elections/na-16_p009-pop.jpg",
    "source": "NA-16 · National Assembly",
    "title": "Government Higher Secondary School Dalola (Female)-I",
    "note": "page 9 · matches the form"
   },
   {
    "picture": "img/elections/pp-101_p016.jpg",
    "focus": "50% 60%",
    "popout": "img/elections/pp-101_p016-pop.jpg",
    "source": "PP-101 · Punjab",
    "title": "Government Girls High School, Chak No.240/GB. (Female)-II",
    "note": "page 16 · matches the form"
   },
   {
    "picture": "img/elections/pp-143_p019.jpg",
    "focus": "50% 40%",
    "popout": "img/elections/pp-143_p019-pop.jpg",
    "source": "PP-143 · Punjab",
    "title": "Government Boys High School Mirza Virkan (Combined)-II",
    "note": "page 19 · a 2 read as 0, where a column shifted"
   }
  ]
 },
 "questions": [
  {
   "q": "In how many seats does <b>every sum on the form</b> add up?",
   "a": "In our reading, 104 of the 853. Row by row the forms mostly add up: in 96.6% of polling-station rows the numbers agree with the totals printed beside them. A seat fails if a single row or column is out, and the cause can be a digit we misread as well as a mistake on the form.",
   "explore": {
    "href": "explore-elections.html",
    "label": "Explore more"
   }
  },
  "Where a seat was won narrowly, were the <b>invalid votes</b> more than the winning margin?",
  "Which polling stations report an unusually high share of <b>invalid votes</b> for their seat?",
  "Do <b>women's polling stations</b> record fewer votes than men's stations in the same seat?"
 ],
 "gaps": {
  "label": "Known gaps & quirks",
  "items": [
   "<b>Spot check</b>: <span data-tip=\"We picked 30 cells at random and compared them with the scanned form. 27 matched. One had a wrong digit because a column had shifted (PP-143). Two had the right number under the wrong polling station (PP-253, PP-219).\" tabindex=\"0\">27 of 30 vote counts</span> that we checked by hand matched the form",
   "<b>Station numbers</b>: misread on some pages, which puts votes under the <span data-tip=\"On a test of 35 pages, 53 rows on five pages had the wrong station number. Most often it was the top row of a page, read as station 1.\" tabindex=\"0\">wrong polling station</span>. Station numbers skip or repeat in 325 of the 853 seats",
   "<b>Shifted columns</b>: where an empty column is dropped or added, votes move to the neighbouring candidate, and the sums still add up",
   "<b>Blanks stored as zero</b>: an empty box becomes 0. 46% of cells are zero, and a real zero cannot be told from a blank",
   "<b>Missing pages</b>: <span data-tip=\"186 pages gave no rows and 78 were never read. Single rows can also be missing from the middle of a page.\" tabindex=\"0\">264 of 9,363 scanned pages</span> gave no numbers",
   "<b>Total rows</b>: each form also has rows for station totals, postal ballots, and the grand total. <span data-tip=\"178,770 polling-station rows, 813 station-total rows, 799 postal rows, and 790 grand-total rows.\" tabindex=\"0\">Adding up every row</span> roughly triples the vote",
   "<b>Candidate names</b> are kept as read off the form, with spelling errors, and no party is recorded"
  ]
 },
 "qa": [
  {
   "q": "What is Form 48?",
   "a": "The consolidated tally of the count for one constituency, issued by its returning officer. Every polling station in the seat is a row and every candidate is a column, with the valid, invalid, and total votes for each station. Form 45 is the handwritten slip from a single polling station, and Form 47 is a summary. Neither is here."
  },
  {
   "q": "Where do the forms come from?",
   "a": "Form 48 is a public document, issued for each seat after the count. We hold scanned copies of the forms for 853 seats."
  },
  {
   "q": "What is a vote cell?",
   "a": "One box on the form: the votes one candidate received at one polling station, or that station's valid, invalid, or total votes. The cells sit in 178,770 polling-station rows."
  },
  {
   "q": "How accurate are the numbers?",
   "a": "On a test of 35 pages, 98.8% of cells agreed (15,677 of 15,860). That test was itself made by software, with each page read twice by a separate program, and it has no pages from the Punjab Assembly, which is 31% of all cells."
  },
  {
   "q": "What does the arithmetic check show?",
   "a": "That the numbers we read add up to the totals printed on the form. It does not show that each number sits under the right candidate or the right polling station. Half of the 3.59 million cells we could test add up both along the row and down the column."
  },
  {
   "q": "Can I get access to this data for research purposes?",
   "a": "Yes. Email us at hello@semicolon.pk and we will share it with you."
  }
 ],
 "table": {
  "label": "Table preview: Form 48 cells",
  "columns": [
   {
    "name": "constituency",
    "tip": "Seat code: NA (National), or PP, PS, PK, PB (provincial)",
    "width": "10%"
   },
   {
    "name": "serial",
    "tip": "Polling-station number as read off the form",
    "width": "7%"
   },
   {
    "name": "polling station",
    "tip": "Polling-station name as read off the form, not corrected",
    "width": "29%"
   },
   {
    "name": "form column",
    "tip": "Candidate's name, or Valid, Invalid, Total",
    "width": "21%"
   },
   {
    "name": "votes",
    "tip": "The number in this box",
    "width": "8%"
   },
   {
    "name": "readings agree",
    "tip": "How many readings of the page agreed on this row",
    "width": "14%"
   },
   {
    "name": "sums add up",
    "tip": "Whether this row adds up to its printed totals",
    "width": "11%"
   }
  ],
  "rows": [
   [
    "NA-72",
    "249",
    "Government Girls Primary School Khewa Bajwa . (Combined)-I",
    "Muhamamd Asif Bajwa",
    1,
    "null",
    "yes"
   ],
   [
    "NA-50",
    "430",
    "BOYS HIGHER SECONDARY SCHOOL KHUNDA (Male)-II",
    "Malik Muhammad Asim Raza (RTD)",
    1,
    "consensus3",
    "yes"
   ],
   [
    "PK-90",
    "68",
    "Government Primary School Sultan Khel Combined-II",
    "Total",
    550,
    "consensus2",
    "yes"
   ],
   [
    "NA-74",
    "61",
    "Government Girls High School Sahowala (Male)-I",
    "Qamar Zaman Cheema",
    27,
    "REVIEW_ambiguous",
    "yes"
   ],
   [
    "PB-16",
    "114",
    "Grand Total:-",
    "Asfand Yar Jamali",
    132,
    "base",
    "yes"
   ],
   [
    "NA-265",
    "211",
    "Govt Primary School Nali Batezai (Female)-I",
    "Fazl Ur Rahman",
    111,
    "single",
    "yes"
   ]
  ],
  "notes": [
   {
    "column": "serial",
    "note": "Polling-station number as read. It is misread on some pages, most often the first row of a page read as 1, so it cannot be relied on to match stations."
   },
   {
    "column": "form column",
    "note": "The candidate's name from the head of the column, with misspellings, or Valid, Invalid, Total. Station-total, postal, and grand-total rows are in the same table."
   },
   {
    "column": "votes",
    "note": "Blank boxes are stored as 0. 6,544 cells are empty and 4 are negative."
   },
   {
    "column": "readings agree",
    "note": "Each page was read three times. consensus3: all three readings agree. consensus2: two agree. single: one. 16.8% of rows have no label."
   },
   {
    "column": "sums add up",
    "note": "Yes when the candidates' votes add up to Valid, and Valid plus Invalid equals Total. A row can add up and still have a number in the wrong column."
   }
  ],
  "fine": "One row per vote cell. Other columns record the page each number came from. The sample pages above were turned upright and the returning officers' signatures masked."
 }
};
