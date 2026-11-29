/* Verified, dated facts for the two "right now" boards.
   To update the site: edit this file, change ASOF, and redeploy.
   Race rows compute their own status (Done / Live / Next / Upcoming) from today's date. */
export const ASOF = '23 Nov 2026'

export const RACES = [
  { start: '2026-09-12', end: '2026-09-13', series: 'F4 Indian Championship', place: 'Kari Motor Speedway, Coimbatore', note: 'Season opener' },
  { start: '2026-10-22', end: '2026-10-23', series: 'Indian Racing League + F4', place: 'Madras International Circuit, Chennai', note: 'IRL 2026 opens' },
  { start: '2026-10-24', end: '2026-10-25', series: 'National Car Racing Championship', place: 'Kari Motor Speedway, Coimbatore', note: 'Round 1 of the new CTR–JK Tyre FMSCI title · record 137 driver and rider registrations' },
  { start: '2026-11-14', end: '2026-11-15', series: 'National Car Racing Championship', place: 'Kari Motor Speedway, Coimbatore', note: 'Round 2 of the CTR–JK Tyre FMSCI title' },
  { start: '2026-10-31', end: '2026-11-01', series: 'Indian Racing League + F4', place: 'Buddh International Circuit, Greater Noida', note: 'First FIA-level racing at Buddh in 13 years · F4 wins: Ntiyiso Mabunda (South Africa), then Aryan Narola (USA) twice' },
  { start: '2026-11-28', end: '2026-11-29', series: 'Indian Racing League + F4', place: 'Buddh International Circuit, Greater Noida', note: 'Second Buddh round' },
  { start: '2026-12-05', end: '2026-12-06', series: 'Indian Racing League + F4', place: 'Navi Mumbai Street Circuit', note: 'Season finale · night street race on a new 3.69 km circuit' },
]

export const F1_TIMELINE = [
  ['ok', '2011–2013', 'India hosts three Formula 1 Grands Prix at the Buddh International Circuit. Sebastian Vettel wins all three. The race is then dropped over tax and regulatory disputes.'],
  ['ok', 'Sep 2023', 'MotoGP holds its first and so far only Indian round at Buddh. It has not returned.'],
  ['ok', 'Feb 2026', 'The sports minister visits Buddh and discusses timelines for restarting a race.'],
  ['part', 'Apr 2026', 'The minister says a Grand Prix will return in 2027. Formula 1 says it will not race in India in 2027. The claim is contested.'],
  ['ok', 'Jul 2026', 'Reuters reports the government is working through tax and regulatory hurdles, targeting 2028. The Adani Group is in the process of taking over the company that formerly owned the circuit. F1’s chief executive says the interest is big but the timing is “not in the very short term.”'],
  ['ok', 'Sep 2026', 'The government forms a 10-member task force with FMSCI, the Uttar Pradesh and Maharashtra governments, and the Buddh and Madras circuits. Its stated aim is a race in 2028.'],
  ['no', '2028', 'A return in 2028 is a target, not an agreement. Formula 1 has not confirmed a date.'],
]

export const MMA_NEW = [
  ['ok', 'Jun 2024', 'Puja Tomar becomes the first Indian-born woman to win a UFC fight.'],
  ['ok', 'Jan 2026', 'A new promotion, Dojo Fight League, is reported to stage its first event in Vadodara.'],
  ['ok', '2 May 2026', 'Matrix Fight Night, India’s long-running domestic promotion, stages its 18th event in Greater Noida.'],
  ['ok', '2026 – 2028', 'The UFC and Sony Pictures Networks India extend their exclusive broadcast partnership for the Indian subcontinent through 2028.'],
  ['ok', 'Sep 2026', 'MMA makes its Asian Games debut in Aichi-Nagoya. Suchika Tariyal wins bronze in the women’s −60 kg category, India’s first Asian Games medal in the sport.'],
]

export const MMA_GOV = [
  ['no', 'No recognised federation', 'Reporting in early 2026 says the Union sports ministry has not formally recognised any MMA federation, even as the sport reaches the Asian Games.'],
  ['part', 'Rival bodies', 'Several organisations claim authority over the sport. The Corner fight card, designed in March 2026, shows three of them and the flag each one carries.'],
  ['part', 'Courts', 'Recognition disputes between rival bodies are being argued in courts, which is why “check the federation first” is the core idea of Corner.'],
  ['ok', 'A new rulebook', 'The National Sports Governance Act, 2025 is now in force. Sports bodies must seek recognition through a National Sports Board, which was still to be set up when the ministry last spoke on it.'],
  ['part', 'A warning from another sport', 'In February 2026, following Delhi High Court directions, the ministry withdrew recognition of the Taekwondo Federation of India and declined to recognise its rival, saying neither fully met the rules. It shows what a federation dispute can cost a sport’s athletes.'],
]

export const MMA_CLAIM = {
  claim: 'MMA is the fastest-growing sport in India and the world.',
  who: 'This is a claim made by MMA federation officials in interviews. I could not find an independent 2026 measurement that proves it.',
  evidence: [
    ['ok', 'MMA debuted at the 2026 Asian Games and India won its first medal.'],
    ['ok', 'The UFC’s India broadcast deal now runs through 2028.'],
    ['ok', 'Domestic promotions keep adding events, and new ones are launching.'],
    ['no', 'No independent, recent data confirms “fastest-growing.”'],
    ['no', 'No MMA federation is formally recognised by the sports ministry.'],
  ],
}

export const LADDER_CHECK = [
  ['part', 'Karting classes', 'Micro, Mini, Junior and Senior Max come from your design. I did not re-verify them this round.'],
  ['no', 'Formula 1600', 'Not found in 2025–26 coverage. The national championship’s intermediate single-seater class now appears as LGB Formula 4, so the Navigator uses that name.'],
  ['no', 'Euro JK 18', 'Appears in 2016–2018 race reports but not in 2025–26 coverage, where the national single-seater classes are LGB Formula 4 and the Novice Cup. The Navigator now points to the FIA-certified F4 Indian Championship for this step.'],
  ['ok', 'MRF Challenge', 'Now run as MRF Formula 2000. The Navigator uses the current name.'],
  ['no', 'FRAC', 'The Formula Regional Asian Championship ran from 2018 to 2022 and no longer exists. “Formula Regional” now means series such as the Formula Regional Middle East and European championships.'],
  ['part', 'International F4', 'F4 UAE is now the UAE4 Series and runs without FIA certification in 2026. F4 South East Asia’s 2026 season was cancelled in June. ADAC F4 ended after 2022.'],
  ['part', 'Costs and timelines', 'These are estimates from the design, not published price lists. Treat them as planning ranges and ask the organisers for current figures.'],
]

export const SRC_INDIA = [
  ['2026 F4 Indian Championship results and calendar (Wikipedia)', 'https://en.wikipedia.org/wiki/2026_F4_Indian_Championship'],
  ['Round 2 of the 2026 national championship (Free Press Journal)', 'https://www.freepressjournal.in/sports/kari-motor-speedway-braces-for-round-2-as-ctr-jk-tyre-fmsci-indian-national-car-racing-championship-2026-resumes-on-november-1415'],
  ['National championship finale and class list, 2025 (Evo India)', 'https://www.evoindia.com/motorsport/motorsport-news/28th-jk-tyre-fmsci-national-racing-championship-season-finale-at-kari-motor-speedway-587244'],
  ['Euro JK 18 race report, 2018 (Evo India)', 'https://evoindia.com/jknrc-2018-round-2/'],
  ['2026 UAE4 Series (Wikipedia)', 'https://en.wikipedia.org/wiki/2026_UAE4_Series'],
  ['2026 Formula 4 South East Asia (Wikipedia)', 'https://en.wikipedia.org/wiki/2026_Formula_4_South_East_Asia'],
  ['Formula Regional series, current and former (Wikipedia)', 'https://en.wikipedia.org/wiki/Formula_Regional'],
  ['Indian Racing Festival 2026 schedule (ANI via Devdiscourse)', 'https://www.devdiscourse.com/article/sports-games/3988400-indian-racing-festival-announces-2026-schedule-set-for-bic-return-and-navi-mumbai-street-race-finale'],
  ['Indian Racing League and F4 India at Buddh (Autocar India)', 'https://www.autocarindia.com/motor-sports-news/indian-racing-league-f4-india-to-make-bic-debut-440955'],
  ['CTR–JK Tyre FMSCI National Car Racing Championship, record entries (The Wire)', 'https://m.thewire.in/article/ptiprnews/ctr-jk-tyre-fmsci-indian-national-car-racing-championship-2026-creates-history-with-record-137-driver-rider-registrations-in-coimbatore'],
  ['India moves to bring Formula One back by 2028 (Reuters via Deccan Chronicle)', 'https://www.deccanchronicle.com/amp/sports/india-moves-to-bring-formula-one-back-to-country-by-2028-1971720'],
  ['Government constitutes task force for Formula 1 (ANI via Deccan Chronicle)', 'https://www.deccanchronicle.com/amp/sports/govt-constitutes-task-force-to-bring-back-formula-1-to-india-1987577'],
  ['Formula 1 rules out India return in 2027 (news.gp)', 'https://www.news.gp/en/formula-1-rules-out-india-return-in-2027-despite-government-claims'],
  ['Kush Maini stays with Alpine in 2027 (ThePrint)', 'https://theprint.in/sport/kush-maini-puts-f1-race-seat-goal-on-hold-but-will-remain-with-alpine-in-2027/3067366/'],
  ['Formula Regional Indian Championship (Wikipedia)', 'https://en.wikipedia.org/wiki/Formula_Regional_Indian_Championship'],
]

export const SRC_MMA = [
  ['India’s first MMA medal at the Asian Games (Asia News Network)', 'https://asianews.network/asian-games-2026-suchika-tariyal-creates-history-with-indias-first-mma-medal/'],
  ['India has MMA fighters. It lacks everything else. (Swarajya)', 'https://swarajyamag.com/sports/india-has-mma-fighters-it-lacks-everything-else'],
  ['UFC and Sony extend India partnership through 2028 (Sportskeeda)', 'https://sportskeeda.com/mma/news-ufc-sony-pictures-networks-india-extend-exclusive-broadcast-partnership-indian-subcontinent-2028'],
  ['Ministry withdraws Taekwondo recognition under the new Governance Act (PTI via Yahoo)', 'https://sports.yahoo.com/articles/government-directs-cricketing-body-drop-155600803.html'],
  ['Matrix Fight Night (Wikipedia)', 'https://en.wikipedia.org/wiki/Matrix_Fight_Night'],
  ['Puja Tomar (Wikipedia)', 'https://en.wikipedia.org/wiki/Puja_Tomar'],
]
