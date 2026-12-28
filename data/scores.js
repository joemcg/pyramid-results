// Pyramid programme scores. JSON-shaped; a .js file so index.html works when opened from disk.
// pieces: calories for the 4, 3, 2 and 1 minute efforts, in that order. null = not recorded.
// Each person has a week1 and a week8 slot; null until that test is done.
// order: the machine order the person did the test in.
// paces: Target and Recovery ranges from the official pace calculator. Echo in watts, Row and Ski in cal/hr.
// cycleStart: the date week 2 starts; later weeks start every 7 days.
// sessions: cycle-session results copied from the results Sheet, one row per section, plus notes written from them.
//   Rows with from: "board" came from a board photo instead of the Sheet.
// sessionOrder: optional { fromWeek, order } for a person who changes machine order for cycle sessions
//   from that week on; the week 1 test order and earlier weeks' results are left as they were.
// overrides: per-person week-8 targets that replace the +5% default, e.g. { Julie: { week8: { row: 140 } } }.
globalThis.PYRAMID = {
  machines: ["echo", "row", "ski"],
  flatUplift: 0.05,
  cycleStart: "2026-11-23", // Monday week 2 (the first cycle session) starts
  resultsUrl: "https://script.google.com/macros/s/AKfycbyhhhjI1Wov8-NT6kwSgNrFoHp6-HQbQDbShzmVw7_kqgt_eHH5rGlCYHJqfX0I0I-8/exec",         // Apps Script web app URL for saving session results; entry hidden while null
  people: [
    { name: "Matt",  tests: { week1: { date: null, order: ["row", "ski", "echo"], boardTotal: 450, pieces: { echo: [48, 32, 21, 11], row: [80, 58, 40, 21], ski: [57, 42, 26, 14] } }, week8: null }, paces: { echo: { target: [235, 258], recovery: [146, 168] }, row: { target: [1254, 1373], recovery: [896, 1015] }, ski: { target: [876, 959], recovery: [626, 709] } } },
    { name: "Julie", tests: { week1: { date: null, order: ["row", "ski", "echo"], boardTotal: 307, pieces: { echo: [32, 22, 15, 7],  row: [52, 38, 24, 12], ski: [42, 32, 21, 10] } }, week8: null }, paces: { echo: { target: [160, 175], recovery: [99, 114] }, row: { target: [794, 869], recovery: [567, 643] }, ski: { target: [662, 725], recovery: [473, 536] } } },
    { name: "Sanna", tests: { week1: { date: null, order: ["echo", "row", "ski"], boardTotal: 293, pieces: { echo: [32, 20, 18, 9],  row: [45, 33, 22, 12], ski: [39, 30, 23, 10] } }, week8: null }, paces: { echo: { target: [166, 182], recovery: [103, 119] }, row: { target: [706, 773], recovery: [504, 571] }, ski: { target: [643, 704], recovery: [459, 520] } } },
    { name: "Anto",  tests: { week1: { date: null, order: ["ski", "echo", "row"], boardTotal: 271, pieces: { echo: [25, 18, 12, 6],  row: [44, 32, 20, 10], ski: [40, 32, 21, 11] } }, week8: null }, paces: { echo: { target: [128, 140], recovery: [79, 92] }, row: { target: [668, 731], recovery: [477, 541] }, ski: { target: [655, 718], recovery: [468, 530] } } },
    { name: "Rich",  tests: { week1: { date: null, order: ["echo", "row", "ski"], boardTotal: 405, pieces: { echo: [60, 39, 25, 14], row: [62, 43, 25, 14], ski: [54, 34, 22, 13] } }, week8: null }, paces: { echo: { target: [290, 317], recovery: [179, 207] }, row: { target: [907, 994], recovery: [648, 734] }, ski: { target: [775, 849], recovery: [554, 627] } } },
    { name: "Joe",   tests: { week1: { date: null, order: ["row", "ski", "echo"], boardTotal: 460, pieces: { echo: [51, 35, 21, 16], row: [82, 58, 40, 21], ski: [57, 40, 26, 13] } }, week8: null }, paces: { echo: { target: [258, 283], recovery: [160, 185] }, row: { target: [1266, 1387], recovery: [905, 1025] }, ski: { target: [857, 938], recovery: [612, 694] } } },
    // Jo: starting machine recorded as "Ski?" on the sheet; order assumed from the usual Echo, Row, Ski rotation.
    // From week 4 Jo does the sessions Bike (Echo), Row, Ski; weeks 2 and 3 stay as logged.
    { name: "Jo",    tests: { week1: { date: null, order: ["ski", "echo", "row"], boardTotal: 330, pieces: { echo: [40, 31, 21, 12], row: [50, 37, 24, 12], ski: [41, 30, 21, 11] } }, week8: null }, paces: { echo: { target: [218, 239], recovery: [135, 156] }, row: { target: [775, 849], recovery: [554, 627] }, ski: { target: [649, 711], recovery: [464, 525] } }, sessionOrder: { fromWeek: 4, order: ["echo", "row", "ski"] } },
    { name: "Jay",   tests: { week1: { date: null, order: ["echo", "row", "ski"], boardTotal: 462, pieces: { echo: [62, 45, 29, 16], row: [68, 45, 30, 16], ski: [64, 43, 28, 16] } }, week8: null }, paces: { echo: { target: [319, 350], recovery: [198, 228] }, row: { target: [1002, 1097], recovery: [716, 811] }, ski: { target: [951, 1042], recovery: [680, 770] } } },
    // Joel: machine order Echo, Row, Ski, confirmed by Joe.
    { name: "Joel",    tests: { week1: { date: null, order: ["echo", "row", "ski"], boardTotal: 432, pieces: { echo: [48, 38, 28, 17], row: [65, 46, 30, 15], ski: [57, 43, 28, 17] } }, week8: null }, paces: { echo: { target: [275, 301], recovery: [170, 197] }, row: { target: [983, 1076], recovery: [702, 796] }, ski: { target: [914, 1000], recovery: [653, 740] } } },
    // Lindsay: started on the Ski; rest of the order assumed from the usual Echo, Row, Ski rotation.
    { name: "Lindsay", tests: { week1: { date: null, order: ["ski", "echo", "row"], boardTotal: 388, pieces: { echo: [44, 33, 22, 11], row: [60, 45, 30, 15], ski: [51, 38, 25, 14] } }, week8: null }, paces: { echo: { target: [231, 253], recovery: [143, 165] }, row: { target: [945, 1035], recovery: [675, 765] }, ski: { target: [806, 883], recovery: [576, 653] } } }
  ],
  sessions: [
    {
      week: 2, date: "2026-11-28",
      rows: [
        { name: "Joe", set: 1, machine: "row", calories: 77, comment: "" },
        { name: "Joe", set: 2, machine: "row", calories: 75, comment: "" },
        { name: "Joe", set: 1, machine: "ski", calories: 58, comment: "Paces felt too easy so went faster." },
        { name: "Joe", set: 2, machine: "ski", calories: 60, comment: "Paces felt too easy so went faster." },
        { name: "Joe", set: 1, machine: "echo", calories: 52, comment: "Paces felt too easy so went faster." },
        { name: "Joe", set: 2, machine: "echo", calories: 58, comment: "Paces felt too easy so went faster." },
        { name: "Sanna", set: 1, machine: "echo", calories: 28, comment: "" },
        { name: "Sanna", set: 2, machine: "echo", calories: 28, comment: "" },
        { name: "Sanna", set: 1, machine: "row", calories: 43, comment: "" },
        { name: "Sanna", set: 2, machine: "row", calories: 43, comment: "" },
        { name: "Sanna", set: 1, machine: "ski", calories: 40, comment: "" },
        { name: "Sanna", set: 2, machine: "ski", calories: 40, comment: "" },
        { name: "Rich", set: 1, machine: "echo", calories: 50, comment: "Target paces good" },
        { name: "Rich", set: 2, machine: "echo", calories: 52, comment: "Target paces good" },
        { name: "Rich", set: 1, machine: "row", calories: 64, comment: "1050-1120 working pace" },
        { name: "Rich", set: 2, machine: "row", calories: 67, comment: "1050-1120 working pace" },
        { name: "Rich", set: 1, machine: "ski", calories: 51, comment: "880-920 working pace" },
        { name: "Rich", set: 2, machine: "ski", calories: 53, comment: "880-920 working pace" },
        { name: "Julie", set: 1, machine: "row", calories: 52, comment: "Pacing felt fine. Upper end of both paces" },
        { name: "Julie", set: 2, machine: "row", calories: 51, comment: "Same as first set" },
        { name: "Julie", set: 1, machine: "ski", calories: 46, comment: "Good" },
        { name: "Julie", set: 2, machine: "ski", calories: 46, comment: "Recovery pace very slow" },
        { name: "Julie", set: 1, machine: "echo", calories: 31, comment: "Most challenging" },
        { name: "Julie", set: 2, machine: "echo", calories: 34, comment: "Recovery pace more challenging than other machines" },
        { name: "Jay", set: 1, machine: "echo", calories: 54, comment: "Paces: 342-350 / 216-230 (the bad echo bike)" },
        { name: "Jay", set: 2, machine: "echo", calories: 55, comment: "Paces: 342-350 / 216-230 (the bad echo bike)" },
        { name: "Jay", set: 1, machine: "row", calories: 65, comment: "Paces: 1100-1200 / 850-900" },
        { name: "Jay", set: 2, machine: "row", calories: 66, comment: "Paces: 1100-1200 / 850-900" },
        { name: "Jay", set: 1, machine: "ski", calories: 63, comment: "Paces: 1040-1080 / 800-850" },
        { name: "Jay", set: 2, machine: "ski", calories: 64, comment: "Paces: 1040-1080 / 800-850" },
        { name: "Matt", set: 1, machine: "row", calories: 78, comment: "" },
        { name: "Matt", set: 2, machine: "row", calories: 76, comment: "" },
        { name: "Matt", set: 1, machine: "ski", calories: 62, comment: "1000+ target, 800 ish recovery" },
        { name: "Matt", set: 2, machine: "ski", calories: 62, comment: "1000+ target, 800 ish recovery" },
        { name: "Matt", set: 1, machine: "echo", calories: 42, comment: "Felt easy" },
        { name: "Matt", set: 2, machine: "echo", calories: 42, comment: "Felt easy" },
        { name: "Jo", set: 1, machine: "ski", calories: 45, comment: "Enjoyed the ski" },
        { name: "Jo", set: 2, machine: "ski", calories: 45, comment: "Need to focus on maintaining a technique" },
        { name: "Jo", set: 1, machine: "echo", calories: 39, comment: "The first minute felt deceptively good, the second target minute was tough." },
        { name: "Jo", set: 2, machine: "echo", calories: 38, comment: "Second round felt more difficult" },
        { name: "Jo", set: 1, machine: "row", calories: 57, comment: "Row felt better than test" },
        { name: "Jo", set: 2, machine: "row", calories: 57, comment: "Second target minute better, need to focus on technique" },
        { name: "Lindsay", set: 1, machine: "ski", calories: 48, comment: "" },
        { name: "Lindsay", set: 2, machine: "ski", calories: 50, comment: "" },
        { name: "Lindsay", set: 1, machine: "echo", calories: 40, comment: "" },
        { name: "Lindsay", set: 2, machine: "echo", calories: 41, comment: "" },
        { name: "Lindsay", set: 1, machine: "row", calories: 56, comment: "" },
        { name: "Lindsay", set: 2, machine: "row", calories: 58, comment: "" }
      ],
      notes: {
        group: [
          "Half the machines came in on plan and half over: 12 and 12 of 24, with none under. Sanna and Lindsay were on plan on everything. Over plan is fine for week 2, whose job is learning the paces, but the plan gets harder from here: weeks 3 and 4 add target time, and weeks 5 and 6 cut recovery.",
          "The Ski stands out. It was over plan for 6 of the 8 people who logged, by 11% to 17%; only Sanna and Lindsay were on plan. The Echo is the opposite: on plan for 6 of 8.",
          "For Joe, Jo, Julie and Jay, the biggest gap is on the machine they did last in the week 1 test. Tired legs at the end of the test may have set that pace low; the week 8 retest will tell.",
          "The extra calories mostly come from recovery. Jay and Matt noted the paces they held, and their recovery sits above their recovery ranges; Julie found recovery pace very slow. Keeping recovery slow keeps target pace honest later in the cycle. Nobody faded: set 2 matched or beat set 1 on 20 of 24 machines."
        ],
        Joe: "On plan on the Row, but 14% over on the Ski and 24% over on the Echo, which matches \"paces felt too easy\". The Echo was Joe's last machine in the week 1 test, so its pace may have been set low. Next week: sit at the top of the target range on the Echo and Ski, and keep recovery at recovery pace.",
        Sanna: "On plan on all three machines, with identical sets. Exactly what week 2 is for. Keep the same paces for week 3.",
        Rich: "Echo on plan, as Rich said. Row and Ski were 20% and 11% over: Rich's working paces (1050 to 1120 on the Row, 880 to 920 on the Ski) sit above the target ranges (907 to 994 and 775 to 849). The week 1 Row and Ski may undersell Rich; the week 8 retest will tell.",
        Julie: "Over plan on all three (8% to 19%), at the upper end of both paces. Julie found recovery pace very slow on the Ski and more challenging on the Echo than elsewhere, so the extra calories likely came from the recovery minutes. The Echo is still the most challenging machine, and it was also the furthest over plan. Next week: let recovery be properly easy.",
        Matt: "Row and Echo on plan (+2% and +4%), though Matt found the Echo easy, so there is room to sit at the top of that target range. The Ski was 17% over: Matt worked at 1000+ target and about 800 recovery, against ranges of 876 to 959 and 626 to 709. Recovery is where most of that gap is. Sets were steady.",
        Jo: "Echo on plan (+3%), though Jo found the second target minute tough and set 2 harder. Row 22% over and Ski 15% over, with identical sets on both; Jo enjoyed the Ski and felt the Row went better than in the test. The Row was Jo's last machine in the week 1 test, so its pace may have been set low; the week 8 retest will tell. Jo's own focus for next week is holding technique on the Row and Ski.",
        Lindsay: "On plan on all three machines: Ski +1%, Echo +2%, Row 0%. Set 2 beat set 1 on every machine and still stayed inside the plan. Exactly what week 2 is for. Keep the same paces for week 3.",
        Jay: "Echo exactly on plan, on what Jay called the bad Echo bike. Row and Ski were 8% and 11% over: Jay held 1100 to 1200 target and 850 to 900 recovery on the Row (ranges 1002 to 1097 and 716 to 811), and 1040 to 1080 and 800 to 850 on the Ski (951 to 1042 and 680 to 770). Recovery ran above the top of the range on both, by 30 to 90 cal/hr. Set 2 beat set 1 on every machine."
      }
    },
    {
      week: 3, date: "2026-12-04",
      rows: [
        { name: "Jay", set: 1, machine: "echo", calories: 68, comment: "" },
        { name: "Jay", set: 2, machine: "echo", calories: 68, comment: "" },
        { name: "Jay", set: 1, machine: "row", calories: 74, comment: "" },
        { name: "Jay", set: 2, machine: "row", calories: 74, comment: "" },
        { name: "Jay", set: 1, machine: "ski", calories: 70, comment: "" },
        { name: "Jay", set: 2, machine: "ski", calories: 70, comment: "" },
        { name: "Matt", set: 1, machine: "row", calories: 87, comment: "" },
        { name: "Matt", set: 2, machine: "row", calories: 86, comment: "" },
        { name: "Matt", set: 1, machine: "ski", calories: 72, comment: "" },
        { name: "Matt", set: 2, machine: "ski", calories: 73, comment: "" },
        { name: "Matt", set: 1, machine: "echo", calories: 50, comment: "" },
        { name: "Matt", set: 2, machine: "echo", calories: 51, comment: "" },
        { name: "Julie", set: 1, machine: "row", calories: 55, comment: "" },
        { name: "Julie", set: 2, machine: "row", calories: 56, comment: "" },
        { name: "Julie", set: 1, machine: "ski", calories: 51, comment: "" },
        { name: "Julie", set: 2, machine: "ski", calories: 51, comment: "" },
        { name: "Julie", set: 1, machine: "echo", calories: 33, comment: "" },
        { name: "Julie", set: 2, machine: "echo", calories: 34, comment: "" },
        { name: "Rich", set: 1, machine: "echo", calories: 59, comment: "" },
        { name: "Rich", set: 2, machine: "echo", calories: 59, comment: "" },
        { name: "Rich", set: 1, machine: "row", calories: 71, comment: "Row still at around 1050 target, 800-ish recovery" },
        { name: "Rich", set: 2, machine: "row", calories: 71, comment: "Row still at around 1050 target, 800-ish recovery" },
        { name: "Rich", set: 1, machine: "ski", calories: 57, comment: "" },
        { name: "Rich", set: 2, machine: "ski", calories: 63, comment: "Held target pace a little too high in this round" },
        { name: "Jo", set: 1, machine: "ski", calories: 50, comment: "" },
        { name: "Jo", set: 2, machine: "ski", calories: 51, comment: "" },
        { name: "Jo", set: 1, machine: "echo", calories: 49, comment: "I still hate the bike" },
        { name: "Jo", set: 2, machine: "echo", calories: 47, comment: "Hate the bike even more on round 2" },
        { name: "Jo", set: 1, machine: "row", calories: 64, comment: "" },
        { name: "Jo", set: 2, machine: "row", calories: 64, comment: "" },
        // From board photos sent by Joe on 2026-12-06 (orange ink: Sanna; green ink: Lindsay); neither has logged week 3 in the Sheet.
        { name: "Sanna", set: 1, machine: "echo", calories: 32, comment: "", from: "board" },
        { name: "Sanna", set: 2, machine: "echo", calories: 32, comment: "", from: "board" },
        { name: "Sanna", set: 1, machine: "row", calories: 50, comment: "", from: "board" },
        { name: "Sanna", set: 2, machine: "row", calories: 50, comment: "", from: "board" },
        { name: "Sanna", set: 1, machine: "ski", calories: 47, comment: "", from: "board" },
        { name: "Sanna", set: 2, machine: "ski", calories: 46, comment: "", from: "board" },
        { name: "Lindsay", set: 1, machine: "ski", calories: 56, comment: "", from: "board" },
        { name: "Lindsay", set: 2, machine: "ski", calories: 57, comment: "", from: "board" },
        { name: "Lindsay", set: 1, machine: "echo", calories: 45, comment: "", from: "board" },
        { name: "Lindsay", set: 2, machine: "echo", calories: 45, comment: "", from: "board" },
        { name: "Lindsay", set: 1, machine: "row", calories: 63, comment: "", from: "board" },
        { name: "Lindsay", set: 2, machine: "row", calories: 65, comment: "", from: "board" },
        // From a board photo sent by Joe on 2026-12-28: Joe did week 3 late, after weeks 4 to 6 had passed.
        { name: "Joe", set: 1, machine: "row", calories: 90, comment: "", from: "board" },
        { name: "Joe", set: 2, machine: "row", calories: 86, comment: "", from: "board" },
        { name: "Joe", set: 1, machine: "ski", calories: 73, comment: "", from: "board" },
        { name: "Joe", set: 2, machine: "ski", calories: 69, comment: "", from: "board" },
        { name: "Joe", set: 1, machine: "echo", calories: 61, comment: "", from: "board" },
        { name: "Joe", set: 2, machine: "echo", calories: 58, comment: "", from: "board" }
      ],
      notes: {
        group: [
          "Week 3 added 30 seconds of target time per machine, and the group absorbed it: 10 of 24 machines on plan, 14 over and none under. Sanna and Lindsay were on plan on everything for the second week running.",
          "The Ski is still the machine most often over plan: over for 6 of the 8 people who logged, by 7% to 20%. The Row was on plan for 5 of 8.",
          "Set 2 matched or beat set 1 on 18 of 24 machines. Three of the six drops were 1 or 2 calories; the other three were Joe's, at 3 or 4 calories on each machine.",
          "Where there are pace notes, the extra still comes partly from recovery: Rich's Row recovery of about 800 sits above the 648 to 734 range. Week 4 makes both target pieces 1:30, and weeks 5 and 6 cut recovery, so easy recovery now protects target pace later. Joe did week 3 late, on 28 December. Anto and Joel have not logged week 3."
        ],
        Jay: "Over plan on all three by a steady 7% to 8% (Echo +8%, Row +7%, Ski +7%), with identical sets on every machine. That is very even pacing. The Echo was exactly on plan in week 2 and is now 8% over. No pace notes this week, so it is not clear whether the extra came from target or recovery.",
        Matt: "Row exactly on plan again (87 and 86 against 82 to 91). The Ski is 20% over, up from 17% in week 2, when Matt noted holding 1000+ target and about 800 recovery against ranges of 876 to 959 and 626 to 709. The Echo moved from on plan to 9% over, which fits finding it easy last week. Sets were steady. The Ski is the one to watch at the week 8 retest.",
        Julie: "Closer to plan than week 2, when all three machines were 8% to 19% over. The Row is now on plan (+1%), the Echo 6% over and the Ski 12% over. Sets were steady, with set 2 matching or beating set 1 everywhere. The Ski is still where the gap is; Julie found recovery pace very slow there last week, so that is the likely source.",
        Rich: "Echo on plan again (+3%), with identical sets. Row 13% over: Rich is still at about 1050 target and 800 recovery, both above the ranges (907 to 994 and 648 to 734). Ski 12% over, and set 2 jumped from 57 to 63; Rich said target pace was held a little too high in that round. The Row and Ski paces may undersell Rich; the week 8 retest will tell.",
        Jo: "Over plan on all three: Ski +13%, Echo +11%, Row +20%. The Echo was on plan in week 2 and is now 11% over, even though Jo hates the bike, and it was the only machine where set 2 dropped (49 to 47). That suggests the Echo started a little hot. The Row is 20% over for the second week with identical sets; it was Jo's last machine in the week 1 test, so its pace may have been set low. The week 8 retest will tell.",
        Sanna: "On plan on all three for the second week: Echo -3%, Row +3%, Ski +5%. Sets were near identical. The Ski sits at the very top of the plan (47 and 46 against 42 to 47). Keep the same paces for week 4.",
        Lindsay: "On plan on all three for the second week: Ski +1%, Echo -1%, Row -2%. Set 2 matched or beat set 1 on every machine. The Row is at the lower end of the plan (63 and 65 against 62 to 69), so there is a little room there. Keep the same paces for week 4.",
        Joe: "Row on plan (+1%), with both sets inside 83 to 92. Ski 20% over and Echo 17% over, the same two machines that were over in week 2 (+14% and +24%) and week 4 (+13% and +19%). Set 2 dropped by 3 or 4 calories on every machine (90 to 86, 73 to 69, 61 to 58), so set 1 may have started a little hot. Starting the Ski and Echo inside the target range should make set 2 easier to match. The Echo was Joe's last machine in the week 1 test, so its pace may have been set low; the week 8 retest will tell. Done late, on 28 December, and logged from a board photo."
      }
    },
    {
      week: 4, date: "2026-12-11",
      rows: [
        { name: "Matt", set: 1, machine: "row", calories: 98, comment: "" },
        { name: "Matt", set: 2, machine: "row", calories: 97, comment: "" },
        { name: "Matt", set: 1, machine: "ski", calories: 81, comment: "Again, fairly easy to hold paces above target: 1000-1100. Recovery 825-875" },
        { name: "Matt", set: 2, machine: "ski", calories: 81, comment: "Same as set 1" },
        { name: "Matt", set: 1, machine: "echo", calories: 56, comment: "Fairly easy to hold paces" },
        { name: "Matt", set: 2, machine: "echo", calories: 57, comment: "Same as set 1" },
        { name: "Jay", set: 1, machine: "echo", calories: 77, comment: "" },
        { name: "Jay", set: 2, machine: "echo", calories: 74, comment: "Tough" },
        { name: "Jay", set: 1, machine: "row", calories: 84, comment: "" },
        { name: "Jay", set: 2, machine: "row", calories: 80, comment: "Well that sucked" },
        { name: "Jay", set: 1, machine: "ski", calories: 77, comment: "" },
        { name: "Jay", set: 2, machine: "ski", calories: 74, comment: "Holding on" },
        { name: "Julie", set: 1, machine: "row", calories: 65, comment: "" },
        { name: "Julie", set: 2, machine: "row", calories: 64, comment: "" },
        { name: "Julie", set: 1, machine: "ski", calories: 58, comment: "" },
        { name: "Julie", set: 2, machine: "ski", calories: 58, comment: "" },
        { name: "Julie", set: 1, machine: "echo", calories: 44, comment: "" },
        { name: "Julie", set: 2, machine: "echo", calories: 44, comment: "" },
        // From board photos sent by Joe: Rich (orange ink) and Joe (green ink) on 2026-12-10, Jo (black ink) and Lindsay (purple ink) on 2026-12-11, Sanna (purple ink) on 2026-12-18. None of them has logged week 4 in the Sheet.
        { name: "Rich", set: 1, machine: "echo", calories: 67, comment: "", from: "board" },
        { name: "Rich", set: 2, machine: "echo", calories: 68, comment: "", from: "board" },
        { name: "Rich", set: 1, machine: "row", calories: 82, comment: "", from: "board" },
        { name: "Rich", set: 2, machine: "row", calories: 82, comment: "", from: "board" },
        { name: "Rich", set: 1, machine: "ski", calories: 66, comment: "", from: "board" },
        { name: "Rich", set: 2, machine: "ski", calories: 68, comment: "", from: "board" },
        { name: "Joe", set: 1, machine: "row", calories: 62, comment: "Stopped part way through this set", from: "board" },
        { name: "Joe", set: 2, machine: "row", calories: 90, comment: "", from: "board" },
        { name: "Joe", set: 1, machine: "ski", calories: 75, comment: "", from: "board" },
        { name: "Joe", set: 2, machine: "ski", calories: 76, comment: "", from: "board" },
        { name: "Joe", set: 1, machine: "echo", calories: 68, comment: "", from: "board" },
        { name: "Joe", set: 2, machine: "echo", calories: 70, comment: "", from: "board" },
        { name: "Jo", set: 1, machine: "echo", calories: 51, comment: "", from: "board" },
        { name: "Jo", set: 2, machine: "echo", calories: 50, comment: "", from: "board" },
        { name: "Jo", set: 1, machine: "row", calories: 67, comment: "", from: "board" },
        { name: "Jo", set: 2, machine: "row", calories: 65, comment: "", from: "board" },
        { name: "Jo", set: 1, machine: "ski", calories: 56, comment: "", from: "board" },
        { name: "Jo", set: 2, machine: "ski", calories: 54, comment: "", from: "board" },
        { name: "Lindsay", set: 1, machine: "ski", calories: 63, comment: "", from: "board" },
        { name: "Lindsay", set: 2, machine: "ski", calories: 64, comment: "", from: "board" },
        { name: "Lindsay", set: 1, machine: "echo", calories: 52, comment: "", from: "board" },
        { name: "Lindsay", set: 2, machine: "echo", calories: 53, comment: "", from: "board" },
        { name: "Lindsay", set: 1, machine: "row", calories: 74, comment: "", from: "board" },
        { name: "Lindsay", set: 2, machine: "row", calories: 75, comment: "", from: "board" },
        { name: "Sanna", set: 1, machine: "echo", calories: 37, comment: "", from: "board" },
        { name: "Sanna", set: 2, machine: "echo", calories: 37, comment: "", from: "board" },
        { name: "Sanna", set: 1, machine: "row", calories: 59, comment: "", from: "board" },
        { name: "Sanna", set: 2, machine: "row", calories: 55, comment: "", from: "board" },
        { name: "Sanna", set: 1, machine: "ski", calories: 50, comment: "", from: "board" },
        { name: "Sanna", set: 2, machine: "ski", calories: 50, comment: "", from: "board" }
      ],
      notes: {
        group: [
          "Eight people logged week 4: Matt, Jay and Julie in the Sheet, Rich, Joe, Jo, Lindsay and Sanna from board photos. 11 of 24 machines were on plan, 12 over and 1 under. Lindsay and Sanna were on plan on everything for the third week running. The one under is Joe's Row, where Joe stopped part way through set 1.",
          "The Ski is still the machine most often over plan: over for 5 of 8 people (Matt +19%, Julie +13%, Joe +13%, Rich +11%, Jo +9%). Jay (+2%), Lindsay (+1%) and Sanna (0%) were on plan there.",
          "Set 2 matched or beat set 1 on 15 of 24 machines. Jay and Jo dropped on every machine, by 1 to 4 calories; Jay still landed set 2 on plan on all three.",
          "Week 5 cuts recovery (1:30 target, 1:00 recovery, 1:00 target, 0:30 recovery) and has no rest between machines, so working above target pace now will cost more next week. Anto and Joel have not logged week 4."
        ],
        Matt: "Row on plan for the third week running (98 and 97 against 93 to 102). Ski 19% over: Matt again held 1000 to 1100 target and 825 to 875 recovery, against ranges of 876 to 959 and 626 to 709, and found it fairly easy. Echo 7% over, also fairly easy. Sets were identical or within 1 calorie. Recovery is still where most of the Ski gap is; the week 8 retest will tell whether the Ski pace undersells Matt.",
        Jay: "Closer to plan than week 3, when all three machines were 7% to 8% over: Ski on plan (+2%), Echo 6% over, Row 5% over. Set 1 was over plan on the Echo and Row and set 2 came back inside it, 3 to 4 calories lower on every machine. Jay's comments say it was hard (\"Tough\", \"Well that sucked\", \"Holding on\"). Starting set 1 at the bottom of the target range should make set 2 easier to hold in week 5, when recovery gets shorter.",
        Rich: "Echo on plan for the third week running (+4%), with sets of 67 and 68. Row 16% over and Ski 11% over, both with steady sets. That matches weeks 2 and 3, when Rich worked at about 1050 on the Row against a target range of 907 to 994. The Row and Ski paces may undersell Rich; the week 8 retest will tell. Logged from a board photo, so no comments this week.",
        Julie: "Row on plan (+4%), with set 1 at 65, just over the top of 59 to 65. Ski 13% over, about where it was in week 3 (+12%). Echo 23% over (44 and 44 against 34 to 38), up from 6% in week 3. The Echo has been Julie's hardest machine, so holding the bottom of 160 to 175 W next week would bring it back toward plan. Sets were steady throughout.",
        Joe: "Joe stopped part way through Row set 1 (62) and completed the rest of the session, so the Row shows 23% under. Set 2 on the Row was 90, just under the 93 to 104 plan. Ski 13% over and Echo 19% over, with set 2 beating set 1 on both. In week 2 Joe found the paces too easy and was 14% over on the Ski and 24% over on the Echo, so the pattern holds. The Echo was Joe's last machine in the week 1 test, so its pace may have been set low; the week 8 retest will tell. Logged from a board photo.",
        Jo: "First week on the new order (Bike, Row, Ski), and the closest to plan Jo has been so far: Echo on plan (+3%), Row 9% over and Ski 9% over, down from +11%, +20% and +13% in week 3. The Echo was steady at 51 and 50. Set 2 dropped by 1 or 2 calories on every machine, so set 1 may be starting a little hot. The Row is over plan for the third week running; it was Jo's last machine in the week 1 test, so its pace may have been set low. The week 8 retest will tell. Logged from a board photo.",
        Lindsay: "On plan on all three for the third week running: Ski +1%, Echo +2%, Row +1%. Set 2 beat set 1 by 1 calorie on every machine and still stayed inside the plan. The Row, which sat at the lower end of the plan in week 3, is now in the middle (74 and 75 against 70 to 77). The longer target pieces made no difference. Keep the same paces for week 5. Logged from a board photo.",
        Sanna: "On plan on all three for the third week running: Echo -1%, Row +4%, Ski 0%. The Echo and Ski sets were identical. Row set 1 was 59, just over the 52 to 58 plan, and set 2 dropped to 55, inside it; starting the Row at the bottom of 706 to 773 would even the two sets out. Logged from a board photo."
      }
    },
    {
      week: 5, date: "2026-12-18",
      rows: [
        { name: "Jay", set: 1, machine: "echo", calories: 60, comment: "" },
        { name: "Jay", set: 2, machine: "echo", calories: 60, comment: "" },
        { name: "Jay", set: 1, machine: "row", calories: 65, comment: "" },
        { name: "Jay", set: 2, machine: "row", calories: 65, comment: "" },
        { name: "Jay", set: 1, machine: "ski", calories: 60, comment: "" },
        { name: "Jay", set: 2, machine: "ski", calories: 60, comment: "" },
        { name: "Matt", set: 1, machine: "row", calories: 78, comment: "" },
        { name: "Matt", set: 2, machine: "row", calories: 78, comment: "" },
        { name: "Matt", set: 1, machine: "ski", calories: 62, comment: "" },
        { name: "Matt", set: 2, machine: "ski", calories: 62, comment: "" },
        { name: "Matt", set: 1, machine: "echo", calories: 45, comment: "" },
        { name: "Matt", set: 2, machine: "echo", calories: 45, comment: "" },
        { name: "Rich", set: 1, machine: "echo", calories: 53, comment: "" },
        { name: "Rich", set: 2, machine: "echo", calories: 53, comment: "" },
        { name: "Rich", set: 1, machine: "row", calories: 64, comment: "" },
        { name: "Rich", set: 2, machine: "row", calories: 64, comment: "" },
        { name: "Rich", set: 1, machine: "ski", calories: 53, comment: "" },
        { name: "Rich", set: 2, machine: "ski", calories: 54, comment: "" },
        // From board photos sent by Joe on 2026-12-18 (black ink: Jo; lime green ink: Sanna; purple ink: Julie; green ink: Lindsay); none of them has logged week 5 in the Sheet. Rich's board matched his Sheet rows.
        { name: "Jo", set: 1, machine: "echo", calories: 40, comment: "", from: "board" },
        { name: "Jo", set: 2, machine: "echo", calories: 38, comment: "", from: "board" },
        { name: "Jo", set: 1, machine: "row", calories: 50, comment: "", from: "board" },
        { name: "Jo", set: 2, machine: "row", calories: 49, comment: "", from: "board" },
        { name: "Jo", set: 1, machine: "ski", calories: 44, comment: "", from: "board" },
        { name: "Jo", set: 2, machine: "ski", calories: 44, comment: "", from: "board" },
        { name: "Sanna", set: 1, machine: "echo", calories: 29, comment: "", from: "board" },
        { name: "Sanna", set: 2, machine: "echo", calories: 29, comment: "", from: "board" },
        { name: "Sanna", set: 1, machine: "row", calories: 41, comment: "", from: "board" },
        { name: "Sanna", set: 2, machine: "row", calories: 43, comment: "", from: "board" },
        { name: "Sanna", set: 1, machine: "ski", calories: 40, comment: "", from: "board" },
        { name: "Sanna", set: 2, machine: "ski", calories: 40, comment: "", from: "board" },
        { name: "Julie", set: 1, machine: "row", calories: 53, comment: "", from: "board" },
        { name: "Julie", set: 2, machine: "row", calories: 53, comment: "", from: "board" },
        { name: "Julie", set: 1, machine: "ski", calories: 45, comment: "", from: "board" },
        { name: "Julie", set: 2, machine: "ski", calories: 45, comment: "", from: "board" },
        { name: "Julie", set: 1, machine: "echo", calories: 34, comment: "", from: "board" },
        { name: "Julie", set: 2, machine: "echo", calories: 33, comment: "", from: "board" },
        { name: "Lindsay", set: 1, machine: "ski", calories: 51, comment: "", from: "board" },
        { name: "Lindsay", set: 2, machine: "ski", calories: 52, comment: "", from: "board" },
        { name: "Lindsay", set: 1, machine: "echo", calories: 41, comment: "", from: "board" },
        { name: "Lindsay", set: 2, machine: "echo", calories: 42, comment: "", from: "board" },
        { name: "Lindsay", set: 1, machine: "row", calories: 59, comment: "", from: "board" },
        { name: "Lindsay", set: 2, machine: "row", calories: 59, comment: "", from: "board" }
      ],
      notes: {
        group: [
          "Seven people logged week 5: Jay, Matt and Rich in the Sheet, Jo, Sanna, Julie and Lindsay from board photos. 12 of 21 machines were on plan, 8 over and 1 under: the highest share on plan so far. Jay and Lindsay were on plan on all three.",
          "The Ski is still the machine most often over plan (Matt +13%, Rich +10%, Julie +8%, Jo +8%), but every one of those gaps is smaller than in week 4.",
          "Shorter recovery did not cause a fade: set 2 matched or beat set 1 on 18 of 21 machines, and 14 pairs were identical. The only under-plan machine is Sanna's Row, where set 1 was 1 calorie short.",
          "Week 6 makes the first target piece 2:00 with 0:30 recoveries (2:00 target, 0:30 recovery, 1:00 target, 0:30 recovery). Anto, Joe and Joel have not logged week 5."
        ],
        Jay: "On plan on all three for the first time: Echo +4%, Row +3%, Ski +1%, with identical sets on every machine. In week 4 set 1 ran over and set 2 dropped back; this week both sets sat inside the plan from the start. That is the pacing the shorter recovery needs.",
        Matt: "Row on plan for the fourth week running (78 and 78 against 75 to 83). Ski 13% over, down from 19% in week 4. Echo 6% over, with both sets at 45, just over the top of 40 to 45. Identical sets on every machine. No pace notes this week; in week 4 Matt held 1000 to 1100 target on the Ski against 876 to 959, so the Ski is still the one to watch at the week 8 retest.",
        Rich: "Echo on plan for the fourth week running (+1%, 53 and 53). Row 13% over and Ski 10% over, both a little closer to plan than week 4 (+16% and +11%). Sets were identical or within 1 calorie. The Row and Ski have been over plan every week, which suggests those paces undersell Rich; the week 8 retest will tell.",
        Julie: "The Ski (8% over, from 13%) and Echo (16% over, from 23%) both came down from week 4. The Row moved from on plan (+4%) to 6% over, with 53 and 53 just above 47 to 52. The Echo is still the furthest over (34 and 33 against 27 to 30), so the bottom of 160 to 175 W is still the place to aim. Sets were steady. Logged from a board photo.",
        Sanna: "Echo (-4%) and Ski (-1%) on plan, with identical sets. The Row shows 5% under only because set 1 was 41, 1 calorie under the 42 to 46 plan; set 2 was 43, inside it. Sanna has been on plan on all three every week before this, so this is a near miss, not a trend. Keep the same paces for week 6. Logged from a board photo.",
        Jo: "Echo and Row on plan (-1% and +2%). The Row is on plan for the first time, after three weeks over (+22%, +20%, +9%). Ski 8% over (44 and 44 against 39 to 43). Set 2 dropped on the Echo (40 to 38) and Row (50 to 49), the same small fade as week 4, but both stayed inside the plan. Second week on the Bike, Row, Ski order, and the closest to plan so far. Logged from a board photo.",
        Lindsay: "On plan on all three for the fourth week running: Ski +2%, Echo -1%, Row 0%. Set 2 matched or beat set 1 on every machine, so the shorter recovery made no difference. Keep the same paces for week 6. Logged from a board photo."
      }
    },
    {
      week: 6, date: "2026-12-26",
      rows: [
        { name: "Julie", set: 1, machine: "row", calories: 54, comment: "" },
        { name: "Julie", set: 2, machine: "row", calories: 54, comment: "" },
        { name: "Julie", set: 1, machine: "ski", calories: 44, comment: "" },
        { name: "Julie", set: 2, machine: "ski", calories: 44, comment: "" },
        { name: "Julie", set: 1, machine: "echo", calories: 32, comment: "" },
        { name: "Julie", set: 2, machine: "echo", calories: 32, comment: "" },
        { name: "Jay", set: 1, machine: "echo", calories: 63, comment: "" },
        { name: "Jay", set: 2, machine: "echo", calories: 61, comment: "" },
        { name: "Jay", set: 1, machine: "row", calories: 65, comment: "" },
        { name: "Jay", set: 2, machine: "row", calories: 64, comment: "" },
        { name: "Jay", set: 1, machine: "ski", calories: 62, comment: "" },
        { name: "Jay", set: 2, machine: "ski", calories: 62, comment: "" },
        { name: "Matt", set: 1, machine: "row", calories: 81, comment: "" },
        { name: "Matt", set: 2, machine: "row", calories: 80, comment: "" },
        { name: "Matt", set: 1, machine: "ski", calories: 62, comment: "" },
        { name: "Matt", set: 2, machine: "ski", calories: 63, comment: "" },
        { name: "Matt", set: 1, machine: "echo", calories: 50, comment: "" },
        { name: "Matt", set: 2, machine: "echo", calories: 50, comment: "" },
        { name: "Sanna", set: 1, machine: "echo", calories: 31, comment: "" },
        { name: "Sanna", set: 2, machine: "echo", calories: 32, comment: "" },
        { name: "Sanna", set: 1, machine: "row", calories: 42, comment: "" },
        { name: "Sanna", set: 2, machine: "row", calories: 44, comment: "" },
        { name: "Sanna", set: 1, machine: "ski", calories: 41, comment: "" },
        { name: "Sanna", set: 2, machine: "ski", calories: 40, comment: "" }
      ],
      notes: {
        group: [
          "Four people have logged week 6 so far: Jay, Matt, Julie and Sanna, all in the Sheet. 8 of 12 machines were on plan, 3 over and 1 under, the highest share on plan so far. Jay was on plan on all three.",
          "The Ski is no longer the machine most often over plan: only Matt was over there (+10%). The Echo was over for Matt (+12%) and Julie (+5%).",
          "The 2:00 target piece and 0:30 recoveries did not cause a real fade. Set 2 matched or beat set 1 on 8 of 12 machines, and the four drops were 1 or 2 calories.",
          "Week 7 is the last hard session before the retest: a 4:00 round, a 3:00 round, then a tough minute on each machine. Anto, Jo, Joe, Joel, Lindsay and Rich have not logged week 6."
        ],
        Jay: "On plan on all three for the second week running: Echo +2%, Row -1%, Ski 0%. Set 2 dropped by 2 on the Echo (63 to 61) and 1 on the Row (65 to 64), and both stayed inside the plan. The Ski was 62 and 62. The longer target piece did not move Jay off the paces.",
        Matt: "Row on plan for the fifth week running (81 and 80 against 78 to 86). Ski 10% over, down from 13% in week 5 and 19% in week 4. Echo 12% over (50 and 50 against 43 to 47), up from 6% in week 5 and the furthest over it has been. Sets were within 1 calorie on every machine, so the extra pace held up. The Ski has been over plan every week; the week 8 retest will tell whether its pace undersells Matt.",
        Julie: "The closest to plan Julie has been so far: Row +5% (54 and 54, at the top of 49 to 54) and Ski +2% on plan, Echo 5% over. The Ski is on plan for the first time, and the Echo is down from 23% in week 4 and 16% in week 5. Sets were identical on every machine.",
        Sanna: "Echo (0%) and Ski (-3%) on plan. The Row is 6% under, as in week 5 (-5%): set 1 was 42, under the 44 to 48 plan, and set 2 was 44, just inside it. Set 1 started low on the Row both weeks, so starting it at the middle of 706 to 773 would bring it back into the plan."
      }
    },
    {
      week: 7, date: "2026-12-28",
      rows: [
        { name: "Jay", set: 1, machine: "echo", calories: 67, comment: "The ‘bad’ bike" },
        { name: "Jay", set: 2, machine: "echo", calories: 44, comment: "" },
        { name: "Jay", set: 3, machine: "echo", calories: 16, comment: "" },
        { name: "Jay", set: 1, machine: "row", calories: 76, comment: "" },
        { name: "Jay", set: 2, machine: "row", calories: 49, comment: "" },
        { name: "Jay", set: 3, machine: "row", calories: 16, comment: "" },
        { name: "Jay", set: 1, machine: "ski", calories: 70, comment: "" },
        { name: "Jay", set: 2, machine: "ski", calories: 51, comment: "" },
        { name: "Jay", set: 3, machine: "ski", calories: 16, comment: "" }
      ],
      notes: {
        group: [
          "Jay is the first to log week 7. All three machines came in under plan across the two target rounds: Echo -13%, Row -8%, Ski -6%.",
          "The gap was in the 3:00 round, which was under plan on every machine. In the 4:00 round the Row and Ski were on plan and the Echo was 2 calories short.",
          "Week 7 has 24 minutes at target pace, the most of any cycle week, and only 0:30 recoveries, so some fade is no surprise. The tough minute is all out and has no plan, so it does not count in the percentages.",
          "The week 8 retest is next. Everyone except Jay has yet to log week 7."
        ],
        Jay: "The 4:00 round was close: Row 76 and Ski 70 on plan, Echo 67 against 69 to 76, on what Jay called the bad bike. The 3:00 round dropped off everywhere: Echo 44 against 53 to 58, Row 49 against 56 to 62, Ski 51 against 53 to 59. The tough minute was 16 on every machine, exactly what Jay scored in the 1 minute efforts in the week 1 test, so the top-end effort was still there at the end. Jay was on plan on all three in weeks 5 and 6, so this looks like the longer session, not the paces."
      }
    }
  ],
  overrides: {}
};
