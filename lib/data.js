// ─── STATE DATA ───────────────────────────────────────────────────────────────
// weeklyMax, weeklyMaxDep (with the dependents' allowance) and avgWeeks (most weeks payable): US Department of Labor,
// "Significant Provisions of State UI Laws", July 2026: https://oui.doleta.gov/unemploy/content/sigpros/2020-2029/July2026.pdf
// Where weeks depend on the state unemployment rate (GA, ID, NC, TN) the lower usual figure is kept.
// MN: $983 from the DEED handbook effective 2026-10-25. MI switches to $614 by itself for claims filed from 2027-01-01. Checked 2026-12-27.
// appealDays: never set longer than the state's own figure. DOL publishes a new table every January and July.
export const MI_MAX = Date.now() >= Date.UTC(2027, 0, 1, 5) ? 614 : 530 // switches at midnight Eastern, January 1, 2027
export const STATE_DATA = {
  AL:{name:"Alabama",slug:"alabama",portal:"https://labor.alabama.gov/UC/",weeklyMax:275,appealDays:15,phone:"1-800-361-4524",avgWeeks:14,minWage:7.25,stateWage:7.25},
  AK:{name:"Alaska",slug:"alaska",portal:"https://jobs.alaska.gov/RR/unemployment.htm",weeklyMax:370,weeklyMaxDep:442,appealDays:30,phone:"1-888-252-2557",avgWeeks:26,minWage:10.85,stateWage:10.85},
  AZ:{name:"Arizona",slug:"arizona",portal:"https://des.az.gov/unemployment",weeklyMax:320,appealDays:15,phone:"1-877-600-2722",avgWeeks:24,minWage:14.35,stateWage:14.35},
  AR:{name:"Arkansas",slug:"arkansas",portal:"https://www.dws.arkansas.gov/unemployment/",weeklyMax:451,appealDays:20,phone:"1-800-422-7390",avgWeeks:12,minWage:11.00,stateWage:11.00},
  CA:{name:"California",slug:"california",portal:"https://edd.ca.gov/unemployment/",weeklyMax:450,appealDays:30,phone:"1-800-300-5616",avgWeeks:26,minWage:16.00,stateWage:16.00},
  CO:{name:"Colorado",slug:"colorado",portal:"https://cdle.colorado.gov/unemployment",weeklyMax:884,appealDays:20,phone:"1-303-318-9000",avgWeeks:26,minWage:14.42,stateWage:14.42},
  CT:{name:"Connecticut",slug:"connecticut",portal:"https://www.ct.gov/dol/unemployment",weeklyMax:721,weeklyMaxDep:796,appealDays:21,phone:"1-860-263-6000",avgWeeks:26,minWage:15.69,stateWage:15.69},
  DE:{name:"Delaware",slug:"delaware",portal:"https://ui.delawareworks.com/",weeklyMax:450,appealDays:10,phone:"1-302-761-8446",avgWeeks:26,minWage:13.25,stateWage:13.25},
  FL:{name:"Florida",slug:"florida",portal:"https://connect.myflorida.com/",weeklyMax:275,appealDays:20,phone:"1-800-297-0586",avgWeeks:12,minWage:13.00,stateWage:13.00},
  GA:{name:"Georgia",slug:"georgia",portal:"https://www.dol.georgia.gov/ui",weeklyMax:365,appealDays:15,phone:"1-877-709-8185",avgWeeks:14,minWage:7.25,stateWage:7.25},
  HI:{name:"Hawaii",slug:"hawaii",portal:"https://labor.hawaii.gov/ui/",weeklyMax:868,appealDays:10,phone:"1-808-586-8970",avgWeeks:26,minWage:14.00,stateWage:14.00},
  ID:{name:"Idaho",slug:"idaho",portal:"https://www.labor.idaho.gov/dnn/Unemployment/",weeklyMax:624,appealDays:14,phone:"1-208-332-3570",avgWeeks:20,minWage:7.25,stateWage:7.25},
  IL:{name:"Illinois",slug:"illinois",portal:"https://www2.illinois.gov/ides/",weeklyMax:628,weeklyMaxDep:859,appealDays:30,phone:"1-800-244-5631",avgWeeks:26,minWage:14.00,stateWage:14.00},
  IN:{name:"Indiana",slug:"indiana",portal:"https://www.in.gov/dwd/unemployment/",weeklyMax:390,appealDays:15,phone:"1-800-891-6499",avgWeeks:26,minWage:7.25,stateWage:7.25},
  IA:{name:"Iowa",slug:"iowa",portal:"https://www.iowaworkforcedevelopment.gov/unemployment-insurance",weeklyMax:644,weeklyMaxDep:790,appealDays:10,phone:"1-866-239-0843",avgWeeks:16,minWage:7.25,stateWage:7.25},
  KS:{name:"Kansas",slug:"kansas",portal:"https://www.getkansasbenefits.gov/",weeklyMax:663,appealDays:16,phone:"1-785-296-5000",avgWeeks:16,minWage:7.25,stateWage:7.25},
  KY:{name:"Kentucky",slug:"kentucky",portal:"https://kewes.ky.gov/",weeklyMax:720,appealDays:15,phone:"1-502-564-2900",avgWeeks:24,minWage:7.25,stateWage:7.25},
  LA:{name:"Louisiana",slug:"louisiana",portal:"https://www.laworks.net/unemployment/",weeklyMax:282,appealDays:15,phone:"1-866-783-5567",avgWeeks:20,minWage:7.25,stateWage:7.25},
  ME:{name:"Maine",slug:"maine",portal:"https://www.maine.gov/unemployment/",weeklyMax:649,weeklyMaxDep:1135,appealDays:15,phone:"1-800-593-7660",avgWeeks:26,minWage:14.15,stateWage:14.15},
  MD:{name:"Maryland",slug:"maryland",portal:"https://www.dllr.state.md.us/employment/unemployment.shtml",weeklyMax:430,appealDays:15,phone:"1-410-949-0022",avgWeeks:26,minWage:15.00,stateWage:15.00},
  MA:{name:"Massachusetts",slug:"massachusetts",portal:"https://www.mass.gov/unemployment",weeklyMax:1105,appealDays:10,phone:"1-617-626-6800",avgWeeks:30,minWage:15.00,stateWage:15.00},
  MI:{name:"Michigan",slug:"michigan",portal:"https://www.michigan.gov/uia/",weeklyMax:MI_MAX,appealDays:30,phone:"1-866-500-0017",avgWeeks:26,minWage:10.33,stateWage:10.33},
  MN:{name:"Minnesota",slug:"minnesota",portal:"https://www.uimn.org/",weeklyMax:983,appealDays:20,phone:"1-651-296-3644",avgWeeks:26,minWage:10.85,stateWage:10.85},
  MS:{name:"Mississippi",slug:"mississippi",portal:"https://www.mdes.ms.gov/",weeklyMax:235,appealDays:14,phone:"1-601-493-9427",avgWeeks:26,minWage:7.25,stateWage:7.25},
  MO:{name:"Missouri",slug:"missouri",portal:"https://labor.mo.gov/unemployed-workers",weeklyMax:320,appealDays:30,phone:"1-800-320-2519",avgWeeks:20,minWage:12.30,stateWage:12.30},
  MT:{name:"Montana",slug:"montana",portal:"https://uid.dli.mt.gov/",weeklyMax:767,appealDays:10,phone:"1-406-444-2545",avgWeeks:24,minWage:10.30,stateWage:10.30},
  NE:{name:"Nebraska",slug:"nebraska",portal:"https://www.nebraska.gov/ui/index.cgi",weeklyMax:582,appealDays:20,phone:"1-402-458-2500",avgWeeks:26,minWage:12.00,stateWage:12.00},
  NV:{name:"Nevada",slug:"nevada",portal:"https://detr.nv.gov/",weeklyMax:657,appealDays:11,phone:"1-775-684-0350",avgWeeks:26,minWage:12.00,stateWage:12.00},
  NH:{name:"New Hampshire",slug:"new-hampshire",portal:"https://www.nhes.nh.gov/",weeklyMax:427,appealDays:14,phone:"1-603-271-7700",avgWeeks:26,minWage:7.25,stateWage:7.25},
  NJ:{name:"New Jersey",slug:"new-jersey",portal:"https://www.nj.gov/labor/myunemployment/",weeklyMax:905,appealDays:21,phone:"1-732-761-2020",avgWeeks:26,minWage:15.49,stateWage:15.49},
  NM:{name:"New Mexico",slug:"new-mexico",portal:"https://www.dws.state.nm.us/unemployment/",weeklyMax:624,weeklyMaxDep:674,appealDays:10,phone:"1-877-664-6984",avgWeeks:26,minWage:12.00,stateWage:12.00},
  NY:{name:"New York",slug:"new-york",portal:"https://labor.ny.gov/unemploymentassistance.shtm",weeklyMax:869,appealDays:30,phone:"1-888-209-8124",avgWeeks:26,minWage:16.00,stateWage:16.00},
  NC:{name:"North Carolina",slug:"north-carolina",portal:"https://des.nc.gov/",weeklyMax:350,appealDays:30,phone:"1-888-737-0259",avgWeeks:12,minWage:7.25,stateWage:7.25},
  ND:{name:"North Dakota",slug:"north-dakota",portal:"https://www.jobsnd.com/unemployment-individuals",weeklyMax:815,appealDays:12,phone:"1-701-328-4995",avgWeeks:26,minWage:7.25,stateWage:7.25},
  OH:{name:"Ohio",slug:"ohio",portal:"https://unemployment.ohio.gov/",weeklyMax:624,weeklyMaxDep:842,appealDays:21,phone:"1-877-644-6562",avgWeeks:26,minWage:10.45,stateWage:10.45},
  OK:{name:"Oklahoma",slug:"oklahoma",portal:"https://oklahoma.gov/oesc.html",weeklyMax:649,appealDays:10,phone:"1-405-525-1500",avgWeeks:16,minWage:7.25,stateWage:7.25},
  OR:{name:"Oregon",slug:"oregon",portal:"https://unemployment.oregon.gov/",weeklyMax:902,appealDays:20,phone:"1-877-345-3484",avgWeeks:26,minWage:14.70,stateWage:14.70},
  PA:{name:"Pennsylvania",slug:"pennsylvania",portal:"https://www.uc.pa.gov/",weeklyMax:605,weeklyMaxDep:613,appealDays:21,phone:"1-888-313-7284",avgWeeks:26,minWage:7.25,stateWage:7.25},
  RI:{name:"Rhode Island",slug:"rhode-island",portal:"https://dlt.ri.gov/individuals/unemployment-insurance",weeklyMax:777,weeklyMaxDep:971,appealDays:15,phone:"1-401-243-9100",avgWeeks:26,minWage:14.00,stateWage:14.00},
  SC:{name:"South Carolina",slug:"south-carolina",portal:"https://dew.sc.gov/",weeklyMax:350,appealDays:10,phone:"1-866-831-1724",avgWeeks:20,minWage:7.25,stateWage:7.25},
  SD:{name:"South Dakota",slug:"south-dakota",portal:"https://dlr.sd.gov/ra/individuals/default.aspx",weeklyMax:575,appealDays:15,phone:"1-605-626-2452",avgWeeks:26,minWage:11.20,stateWage:11.20},
  TN:{name:"Tennessee",slug:"tennessee",portal:"https://www.tn.gov/workforce/unemployment.html",weeklyMax:325,appealDays:15,phone:"1-844-224-5818",avgWeeks:12,minWage:7.25,stateWage:7.25},
  TX:{name:"Texas",slug:"texas",portal:"https://www.twc.texas.gov/unemployment-benefits",weeklyMax:605,appealDays:14,phone:"1-800-939-6631",avgWeeks:26,minWage:7.25,stateWage:7.25},
  UT:{name:"Utah",slug:"utah",portal:"https://jobs.utah.gov/ui/home",weeklyMax:806,appealDays:15,phone:"1-801-526-4400",avgWeeks:26,minWage:7.25,stateWage:7.25},
  VT:{name:"Vermont",slug:"vermont",portal:"https://labor.vermont.gov/unemployment-insurance",weeklyMax:751,appealDays:10,phone:"1-877-214-3332",avgWeeks:26,minWage:13.67,stateWage:13.67},
  VA:{name:"Virginia",slug:"virginia",portal:"https://www.vec.virginia.gov/unemployed/",weeklyMax:478,appealDays:30,phone:"1-866-832-2363",avgWeeks:26,minWage:12.00,stateWage:12.00},
  WA:{name:"Washington",slug:"washington",portal:"https://esd.wa.gov/unemployment",weeklyMax:1208,appealDays:30,phone:"1-800-318-6022",avgWeeks:26,minWage:16.28,stateWage:16.28},
  WV:{name:"West Virginia",slug:"west-virginia",portal:"https://workforcewv.org/unemployment",weeklyMax:662,appealDays:8,phone:"1-800-379-1032",avgWeeks:26,minWage:8.75,stateWage:8.75},
  WI:{name:"Wisconsin",slug:"wisconsin",portal:"https://dwd.wisconsin.gov/ui/",weeklyMax:370,appealDays:14,phone:"1-414-435-7069",avgWeeks:26,minWage:7.25,stateWage:7.25},
  WY:{name:"Wyoming",slug:"wyoming",portal:"https://www.wyomingworkforce.org/workers/ui/",weeklyMax:671,appealDays:28,phone:"1-307-473-3789",avgWeeks:26,minWage:7.25,stateWage:7.25},
  DC:{name:"Washington D.C.",slug:"washington-dc",portal:"https://does.dc.gov/service/file-unemployment-claim",weeklyMax:444,appealDays:15,phone:"1-202-724-7000",avgWeeks:26,minWage:17.00,stateWage:17.00},
}

export const STATES = Object.entries(STATE_DATA)
  .map(([code, d]) => ({ code, name: d.name, slug: d.slug }))
  .sort((a, b) => a.name.localeCompare(b.name))

export function computeEligibility({ endReason, employmentLength }) {
  let score = 0
  if (endReason === "layoff") score = 90
  else if (endReason === "reduction") score = 85
  else if (endReason === "company_closed") score = 95
  else if (endReason === "contract_ended") score = 70
  else if (endReason === "fired") score = 40
  else if (endReason === "quit_good_cause") score = 60
  else if (endReason === "quit") score = 15
  if (employmentLength === "2plus") score = Math.min(score + 15, 98)
  else if (employmentLength === "1to2") score = Math.min(score + 10, 95)
  else if (employmentLength === "3to6") score = Math.max(score - 15, 5)
  else if (employmentLength === "under3") score = Math.max(score - 30, 5)
  let likelihood, message, color
  if (score >= 80) { likelihood = "High"; color = "#22c55e"; message = "You very likely qualify for unemployment benefits. Most people in your situation are approved." }
  else if (score >= 55) { likelihood = "Moderate"; color = "#f59e0b"; message = "You may qualify. Your situation has some factors that typically lead to approval, though your state may review your case." }
  else if (score >= 30) { likelihood = "Lower"; color = "#f97316"; message = "Qualifying may be harder in your situation, but it's worth applying. Many people in similar situations do receive benefits." }
  else { likelihood = "Uncertain"; color = "#ef4444"; message = "Qualifying may be difficult, but you should still apply. Every case is reviewed individually and outcomes vary." }
  return { score, likelihood, color, message }
}

export function generateAppealLetter(data) {
  const { firstName, lastName, state, ssn4, claimId, denialDate, termReason, userExplanation, startDate, endDate, wasLayoff } = data
  const si = STATE_DATA[state] || {}
  const sn = si.name || state
  const today = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
  return `${firstName} ${lastName}
[Your Address]
[City, State ZIP]
[Your Phone Number]
[Your Email Address]

${today}

Appeals Office
${sn} Department of Labor / Unemployment Insurance Division
[See official address at: ${si.portal || "your state's unemployment website"}]

RE: Appeal of Unemployment Benefits Denial
Claimant Name: ${firstName} ${lastName}
${ssn4 ? `Last 4 of SSN: ***-**-${ssn4}` : ""}
${claimId ? `Claim / Reference Number: ${claimId}` : ""}
${denialDate ? `Date of Denial Notice: ${denialDate}` : ""}

Dear Appeals Officer,

I am writing to formally appeal the denial of my unemployment insurance benefits. I respectfully request that my claim be reconsidered and that I be granted a hearing to present my case.

BACKGROUND

I was employed from ${startDate || "[start date]"} to ${endDate || "[end date]"}. My employment ended due to ${wasLayoff === "yes" ? "a layoff — a decision made by my employer, not by me" : termReason || "circumstances beyond my control"}.

${userExplanation ? `MY EXPLANATION\n\n${userExplanation}\n` : ""}LEGAL BASIS FOR THIS APPEAL

Under ${sn}'s unemployment insurance statutes, individuals who lose employment through no fault of their own are generally entitled to unemployment benefits. The denial of my claim does not accurately reflect the circumstances of my separation from employment.

${wasLayoff === "yes" ? `I was laid off — a circumstance entirely outside my control. Under established unemployment insurance law, employees who are laid off through no personal fault are eligible for benefits. I did not voluntarily leave my position, nor was I terminated for misconduct.` : `The reason cited for my denial does not accurately represent the facts of my situation. I was not discharged for misconduct as defined under ${sn} unemployment law. My actions were reasonable and consistent with the expectations of my role.`}

REQUEST

I respectfully request:
1. A full review of my unemployment insurance claim
2. An opportunity to present additional evidence and testimony at a formal hearing
3. Reconsideration of the denial in light of the facts stated above
4. Approval of all benefits owed from the date of my original claim

I am available to attend a hearing at the earliest convenience of the Appeals Office. Please contact me at the phone number or email listed above.

I have attached [list any supporting documents: separation notice, employer communications, performance reviews, etc.].

Thank you for your time and consideration.

Respectfully,


${firstName} ${lastName}
[Signature above printed name]

---
IMPORTANT: File this appeal within ${si.appealDays || 30} days of your denial notice.
Submit to: ${si.portal || "your state's unemployment appeals office"}
`
}
