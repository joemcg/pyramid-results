// Integrity checks on the live data in data/scores.js. Catches transcription slips from board photos.
const test = require("node:test");
const assert = require("node:assert/strict");

require("../data/scores.js");
const C = require("../src/calc.js");
const DATA = globalThis.PYRAMID;

test("every tested person's computed total matches their board total", () => {
  for (const p of DATA.people) {
    for (const [key, t] of Object.entries(p.tests)) {
      if (!t || t.boardTotal == null) continue;
      assert.equal(C.summarise(t).total, t.boardTotal, `${p.name} ${key}`);
    }
  }
});

test("every test has four pieces per machine and a full machine order", () => {
  for (const p of DATA.people) {
    for (const [key, t] of Object.entries(p.tests)) {
      if (!t) continue;
      assert.deepEqual([...t.order].sort(), [...DATA.machines].sort(), `${p.name} ${key} order`);
      for (const m of DATA.machines) assert.equal(t.pieces[m].length, 4, `${p.name} ${key} ${m}`);
    }
  }
});

test("Rich's board: Echo 138, Row 144, Ski 123", () => {
  const s = C.summarise(DATA.people.find((p) => p.name === "Rich").tests.week1);
  assert.deepEqual([s.machines.echo.total, s.machines.row.total, s.machines.ski.total, s.total], [138, 144, 123, 405]);
});

test("every person has a week1 and a week8 slot", () => {
  for (const p of DATA.people) assert.deepEqual(Object.keys(p.tests).sort(), ["week1", "week8"], p.name);
});

test("spreadsheet of 2026-11-19: machine totals for Jay, Jo and Joe", () => {
  const expected = { Jay: [152, 159, 151, 462], Jo: [104, 123, 103, 330], Joe: [123, 201, 136, 460] };
  for (const [name, want] of Object.entries(expected)) {
    const s = C.summarise(DATA.people.find((p) => p.name === name).tests.week1);
    assert.deepEqual([s.machines.echo.total, s.machines.row.total, s.machines.ski.total, s.total], want, name);
  }
});

test("every copied pace fits the calculator's pattern (catches copying slips)", () => {
  const band = { target: [1.365, 1.495], recovery: { echo: [0.845, 0.977], row: [0.976, 1.105], ski: [0.976, 1.105] } };
  let checked = 0;
  for (const p of DATA.people) {
    if (!p.paces) continue;
    const s = C.summarise(p.tests.week1);
    for (const m of DATA.machines) {
      const avg = s.machines[m].total / 13 * 60;
      const toUnit = (calhr) => (m === "echo" ? calhr / 3 : calhr);
      const want = { target: band.target, recovery: band.recovery[m] };
      for (const kind of ["target", "recovery"]) {
        p.paces[m][kind].forEach((v, i) => {
          const expect = toUnit(avg * want[kind][i]);
          assert.ok(Math.abs(v - expect) / expect < 0.015, `${p.name} ${m} ${kind}[${i}]: ${v} vs ~${expect.toFixed(0)}`);
          checked++;
        });
      }
    }
  }
  assert.equal(checked, 10 * 3 * 4, "paces present for all 10 tested people");
});

test("Lindsay's week 1 (2026-11-23): Echo 110, Row 150, Ski 128, started on the Ski", () => {
  const t = DATA.people.find((p) => p.name === "Lindsay").tests.week1;
  const s = C.summarise(t);
  assert.deepEqual([s.machines.echo.total, s.machines.row.total, s.machines.ski.total, s.total], [110, 150, 128, 388]);
  assert.equal(t.order[0], "ski");
});

test("Joel's week 1: Echo 131, Row 156, Ski 145", () => {
  const s = C.summarise(DATA.people.find((p) => p.name === "Joel").tests.week1);
  assert.deepEqual([s.machines.echo.total, s.machines.row.total, s.machines.ski.total, s.total], [131, 156, 145, 432]);
});

test("roster is the ten people in the group, Joel included", () => {
  assert.deepEqual(DATA.people.map((p) => p.name).sort(),
    ["Anto", "Jay", "Jo", "Joe", "Joel", "Julie", "Lindsay", "Matt", "Rich", "Sanna"]);
  assert.deepEqual(C.testedCount(DATA.people, "week1"), { tested: 10, of: 10 });
});

test("cycleStart is a real ISO date and resultsUrl is null or an Apps Script URL", () => {
  assert.match(DATA.cycleStart, /^\d{4}-\d{2}-\d{2}$/);
  const [y, m, d] = DATA.cycleStart.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  assert.deepEqual([dt.getFullYear(), dt.getMonth() + 1, dt.getDate()], [y, m, d]);
  assert.ok(DATA.resultsUrl === null || DATA.resultsUrl.startsWith("https://script.google.com/"), String(DATA.resultsUrl));
});

test("session rows: known names, cycle weeks, valid sets and machines, one row per section", () => {
  const names = DATA.people.map((p) => p.name);
  for (const s of DATA.sessions) {
    const seen = new Set();
    for (const r of s.rows) {
      assert.ok(names.includes(r.name), r.name);
      assert.ok(DATA.machines.includes(r.machine), r.machine);
      assert.ok(C.session(s.week).sections.some((x) => x.set === r.set), `week ${s.week} set ${r.set}`);
      const k = `${r.name}-${r.set}-${r.machine}`;
      assert.ok(!seen.has(k), "duplicate " + k);
      seen.add(k);
    }
    for (const n of Object.keys(s.notes || {})) assert.ok(n === "group" || names.includes(n), "note for " + n);
  }
});

test("week 2 of 2026-11-28 (Sheet plus Lindsay's board): eight people, Sanna and Lindsay on plan everywhere, 12 machines over plan", () => {
  const s = DATA.sessions.find((x) => x.week === 2);
  const reports = DATA.people.map((p) => C.sessionReport(p, 2, s.rows)).filter(Boolean);
  assert.deepEqual(reports.map((r) => r.name).sort(), ["Jay", "Jo", "Joe", "Julie", "Lindsay", "Matt", "Rich", "Sanna"]);
  for (const n of ["Sanna", "Lindsay"]) assert.deepEqual(reports.find((r) => r.name === n).machines.map((m) => m.status), ["on", "on", "on"], n);
  assert.deepEqual(C.sessionSummary(reports), { people: 8, on: 12, above: 12, below: 0, machines: 24, held: 20, pairs: 24 });
});

test("week 3 of 2026-12-04 (Sheet plus Sanna's, Lindsay's and Joe's boards): eight people, Sanna and Lindsay on plan everywhere, 14 machines over plan", () => {
  const s = DATA.sessions.find((x) => x.week === 3);
  const reports = DATA.people.map((p) => C.sessionReport(p, 3, s.rows)).filter(Boolean);
  assert.deepEqual(reports.map((r) => r.name).sort(), ["Jay", "Jo", "Joe", "Julie", "Lindsay", "Matt", "Rich", "Sanna"]);
  for (const n of ["Sanna", "Lindsay"]) assert.deepEqual(reports.find((r) => r.name === n).machines.map((m) => m.status), ["on", "on", "on"], n);
  assert.deepEqual(C.sessionSummary(reports), { people: 8, on: 10, above: 14, below: 0, machines: 24, held: 18, pairs: 24 });
});

test("Jo uses the machines Bike (Echo), Row, Ski from week 4; week 1 test and weeks 2 and 3 unchanged", () => {
  const jo = DATA.people.find((p) => p.name === "Jo");
  assert.deepEqual(jo.tests.week1.order, ["ski", "echo", "row"]);
  assert.deepEqual(C.sessionOrder(jo, 3), ["ski", "echo", "row"]);
  assert.deepEqual(C.sessionOrder(jo, 4), ["echo", "row", "ski"]);
  for (const ses of DATA.sessions.filter((s) => s.week < 4)) {
    assert.deepEqual(C.sessionReport(jo, ses.week, ses.rows).machines.map((m) => m.machine), ["ski", "echo", "row"], `week ${ses.week} report`);
  }
});

test("week 4 of 2026-12-11 (Sheet plus Rich's, Joe's, Jo's, Lindsay's and Sanna's boards): eight people, 12 machines over plan, Joe's cut-short Row under", () => {
  const s = DATA.sessions.find((x) => x.week === 4);
  const reports = DATA.people.map((p) => C.sessionReport(p, 4, s.rows)).filter(Boolean);
  assert.deepEqual(reports.map((r) => r.name).sort(), ["Jay", "Jo", "Joe", "Julie", "Lindsay", "Matt", "Rich", "Sanna"]);
  assert.equal(reports.find((r) => r.name === "Joe").machines.find((m) => m.machine === "row").status, "below");
  assert.deepEqual(C.sessionSummary(reports), { people: 8, on: 11, above: 12, below: 1, machines: 24, held: 15, pairs: 24 });
});

test("week 5 of 2026-12-18 (Sheet plus Jo's, Sanna's, Julie's and Lindsay's boards): seven people, Jay and Lindsay on plan everywhere", () => {
  const s = DATA.sessions.find((x) => x.week === 5);
  const reports = DATA.people.map((p) => C.sessionReport(p, 5, s.rows)).filter(Boolean);
  assert.deepEqual(reports.map((r) => r.name).sort(), ["Jay", "Jo", "Julie", "Lindsay", "Matt", "Rich", "Sanna"]);
  for (const n of ["Jay", "Lindsay"]) assert.deepEqual(reports.find((r) => r.name === n).machines.map((m) => m.status), ["on", "on", "on"], n);
  assert.deepEqual(C.sessionSummary(reports), { people: 7, on: 12, above: 8, below: 1, machines: 21, held: 18, pairs: 21 });
});

test("week 6 of 2026-12-26 (Sheet): four people, Jay on plan everywhere", () => {
  const s = DATA.sessions.find((x) => x.week === 6);
  const reports = DATA.people.map((p) => C.sessionReport(p, 6, s.rows)).filter(Boolean);
  assert.deepEqual(reports.map((r) => r.name).sort(), ["Jay", "Julie", "Matt", "Sanna"]);
  assert.deepEqual(reports.find((r) => r.name === "Jay").machines.map((m) => m.status), ["on", "on", "on"]);
  assert.deepEqual(C.sessionSummary(reports), { people: 4, on: 8, above: 3, below: 1, machines: 12, held: 8, pairs: 12 });
});

test("week 7 of 2026-12-30 (Sheet): six people, Julie and Rich on plan everywhere, Jay under on all three; rounds of different lengths are not compared", () => {
  const s = DATA.sessions.find((x) => x.week === 7);
  const reports = DATA.people.map((p) => C.sessionReport(p, 7, s.rows)).filter(Boolean);
  assert.deepEqual(reports.map((r) => r.name).sort(), ["Jay", "Jo", "Joe", "Julie", "Matt", "Rich"]);
  for (const n of ["Julie", "Rich"]) assert.deepEqual(reports.find((r) => r.name === n).machines.map((m) => m.status), ["on", "on", "on"], n);
  assert.deepEqual(reports.find((r) => r.name === "Jay").machines.map((m) => m.status), ["below", "below", "below"]);
  for (const r of reports) assert.deepEqual(r.machines.map((m) => m.sets[2].plan), [null, null, null], r.name);
  assert.deepEqual(C.sessionSummary(reports), { people: 6, on: 10, above: 2, below: 6, machines: 18, held: 0, pairs: 0 });
});
