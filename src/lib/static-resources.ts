export interface ResourceArticle {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  tag: string;
  tag_color: string;
  read_time: string;
  published_date: string;
  updated_at?: string;
  is_published: boolean;
}

export const STATIC_RESOURCES: ResourceArticle[] = [
  {
    slug: 'third-party-insurance-rates-india-bike-scooter-car-gst',
    title: 'Third-Party (TP) Insurance Rates in India (2026): Bike, Scooter & Car Guide with GST',
    excerpt:
      'IRDAI Third-Party base rates are identical across every insurer in India. Here is the exact GST-inclusive chart for Activa, bikes, and cars—plus why you should never pay extra or suffer spam calls for a TP policy.',
    tag: 'Third-Party Tariff',
    tag_color: 'emerald',
    read_time: '6 min read',
    published_date: 'December 2, 2026',
    updated_at: '2026-12-02T00:00:00.000Z',
    is_published: true,
    content: `
      <p>Let&apos;s clear up the biggest myth in Indian motor insurance first: <strong>no insurer or app can legally give you a "cheaper" Third-Party (TP) base rate</strong>. Under IRDAI regulations, Third-Party liability premiums are fixed by the government every year based strictly on engine cubic capacity (cc) or EV kW rating.</p>

      <p>If an online portal promises a massive "70% discount" on a Third-Party policy, they are either quoting a wrong vehicle class, showing pre-GST numbers, or running a bait-and-switch into a high-commission bundle.</p>

      <h2>Two-Wheeler Third-Party Rates in India (Incl. 18% GST)</h2>
      <p>For single-year renewals (1+0 Third-Party), here is the exact final amount you pay:</p>
      <ul>
        <li><strong>Up to 75cc (Mopeds):</strong> ₹635 total (₹538 base + 18% GST)</li>
        <li><strong>75cc – 150cc (Activa, Access, Jupiter, Shine, Pulsar 125):</strong> ₹843 total (₹714 base + 18% GST)</li>
        <li><strong>150cc – 350cc (Classic 350, Hunter, Apache RTR, FZ25):</strong> ₹1,612 total (₹1,366 base + 18% GST)</li>
        <li><strong>Above 350cc (Himalayan 450, Interceptor 650, Superbikes):</strong> ₹3,309 total (₹2,804 base + 18% GST)</li>
      </ul>

      <h2>Private Car Third-Party Rates in India (Incl. 18% GST)</h2>
      <ul>
        <li><strong>Up to 1000cc (Alto, WagonR, Tiago, Celerio):</strong> ₹2,471 total (₹2,094 base + 18% GST)</li>
        <li><strong>1000cc – 1500cc (Swift, Creta, Seltos, Nexon, City):</strong> ₹4,031 total (₹3,416 base + 18% GST)</li>
        <li><strong>Above 1500cc (XUV700, XUV 7XO, Scorpio-N, Innova Hycross):</strong> ₹9,318 total (₹7,897 base + 18% GST)</li>
      </ul>

      <h2>What About Compulsory Personal Accident (CPA) Cover?</h2>
      <p>Owner-driver Personal Accident cover (₹15 lakh sum insured) is separate from the TP base tariff and usually adds ~₹300–₹400 + GST if you don&apos;t already hold a standalone CPA policy or valid 15-lakh PA cover. Always check if CPA is already active on another vehicle you own—you do <strong>not</strong> need to pay for duplicate CPA on every bike and car.</p>

      <h2>What Happens If Your TP Policy Already Expired?</h2>
      <p>Unlike Comprehensive (Own Damage) insurance, <strong>Third-Party renewal usually does not require lengthy physical car inspection</strong> on most two-wheelers, though insurers enforce a short cooling period or quick verification for expired policies. And remember: driving without valid TP insurance invites a <strong>₹2,000 fine (₹4,000 on repeat offence)</strong> under the Motor Vehicles Act and zero legal protection if a third party is injured.</p>

      <h2>How to Get Your Official TP PDF Without Telemarketer Harassment</h2>
      <p>Most comparison websites sell your mobile number to 15+ call centers the second you enter your registration number. Because the price is fixed by IRDAI anyway, the smart play is paying the <strong>official Tata AIG / IndusInd payment link directly</strong> through an accountable advisor. <a href="/tp-insurance">Share your vehicle type and registration number on our 15-second TP page</a> and get your Vahan-synced PDF on WhatsApp in 5 minutes.</p>
    `,
  },
  {
    slug: 'mahindra-xev-9s-and-xuv-7xo-insurance-cost-dealer-vs-outside',
    title: 'Mahindra XEV 9S & XUV 7XO Insurance Cost: Showroom Quote vs Real Market Breakup',
    excerpt:
      'Showrooms routinely quote ₹1.05L–₹1.30L+ on ₹20L–₹31L Mahindra SUVs while skipping Battery Protect or Return to Invoice. Here are real Tata AIG benchmarks and exact rider checklists.',
    tag: 'New Car Intelligence',
    tag_color: 'blue',
    read_time: '7 min read',
    published_date: 'December 2, 2026',
    updated_at: '2026-12-02T00:00:00.000Z',
    is_published: true,
    content: `
      <p>When you book a high-ticket SUV like the <strong>Mahindra XEV 9S</strong> (ex-showroom ~₹30.90L) or <strong>Mahindra XUV 7XO AX7</strong> (ex-showroom ~₹21.11L), the dealership handover sheet usually hides one of the easiest markups in the entire car-buying process: <strong>a lump-sum insurance quote padded by 20% to 40%</strong>.</p>

      <p>Worse, most buyers only look at the final number—never asking for the line-by-line PDF. Across dozens of showroom quotes we audit every month, dealers frequently charge top-tier pricing while quietly dropping Return to Invoice (RTI) or EV Battery water-ingress riders.</p>

      <h2>Verified Tata AIG Benchmarks (Metro &amp; Tier-1 RTOs)</h2>
      <ul>
        <li><strong>Mahindra XEV 9S (Pack 3 Above 79kWh):</strong> 1+3 Top Plan at <strong>₹83,878</strong> (Base plan from ₹50,846; 3+3 Full Shield at ₹1,37,666)</li>
        <li><strong>Mahindra XUV 7XO (AX7 Diesel AT):</strong> 1+3 Top No-Deductible Plan at <strong>₹84,238</strong> (Base plan from ₹72,398; 3+3 Full Shield at ₹1,07,857)</li>
      </ul>

      <h2>Why Two Quotes Look Similar on Price But Pay Differently at Claims</h2>
      <p>Two policies priced ₹2,000 apart can have completely different outcomes when your car enters a workshop:</p>
      <ol>
        <li><strong>Battery &amp; Charger Protect (Mandatory for XEV 9S):</strong> High-voltage lithium-ion packs can cost 40%–60% of an EV&apos;s price. Standard comprehensive policies treat flood water ingress or short-circuit battery damage as consequential loss unless Battery Protect is explicitly endorsed. Manufacturer warranty covers manufacturing defects—<em>not</em> road hits or monsoon flooding.</li>
        <li><strong>Return to Invoice (RTI):</strong> The day your SUV leaves the showroom, standard IDV drops to 95% of ex-showroom—leaving road tax and GST uncovered if the car is stolen or totaled. RTI bridges the full gap back to your on-road invoice value.</li>
        <li><strong>Engine &amp; Hydrostatic Lock (Mandatory for XUV 7XO):</strong> Driving through waterlogged roads during monsoon can seize a diesel turbo engine. Without Engine Secure, insurers routinely repudiate hydrostatic lock repairs as "driver negligence."</li>
        <li><strong>Zero Depreciation + Consumables + Zero Compulsory/Voluntary Deductible:</strong> Basic Zero Dep still excludes engine oil, coolant, nuts, bolts, and AC gas—easily ₹6,000–₹15,000 out of pocket on major bodyshop work unless Consumables is added.</li>
      </ol>

      <h2>The 3-Step Checklist Before You Sign Your Booking Sheet</h2>
      <ul>
        <li>Demand the <strong>full insurer quote PDF</strong> (not a typed Excel row from the salesperson).</li>
        <li>Verify that <strong>IDV is 95% of ex-showroom</strong> and check whether claims per year under Zero Dep are unlimited or capped at 2.</li>
        <li>Run your city and variant in our <a href="/calculator">Live Insurance Calculator</a> or send your dealer quote through <a href="/new-car-audit">New Car Quote Audit</a>—you get an official Tata AIG / IndusInd comparison on WhatsApp in 10 minutes with zero spam calls.</li>
      </ul>
    `,
  },
  {
    slug: 'buying-new-car-insurance-from-dealer-or-outside-india',
    title: 'Should You Buy New Car Insurance From the Dealer or Outside? (5 Myths Exposed)',
    excerpt:
      'Dealers threaten denied cashless claims, voided warranty, or delayed delivery if you buy insurance outside. Here is the legal IRDAI reality and how showroom surveyors actually work.',
    tag: 'Dealer Audit',
    tag_color: 'amber',
    read_time: '6 min read',
    published_date: 'December 2, 2026',
    updated_at: '2026-12-02T00:00:00.000Z',
    is_published: true,
    content: `
      <p>Almost every new car buyer in India hears the exact same script at the dealership desk: <em>"Sir, if you buy insurance from outside, our workshop won&apos;t give you cashless claims—and your delivery will get delayed."</em></p>

      <p>Let&apos;s break down the real mechanics from an advisor&apos;s desk who coordinates directly with surveyors and showroom bodyshops across India.</p>

      <h2>Myth 1: "Showrooms refuse cashless claims on outside policies"</h2>
      <p><strong>Reality:</strong> Cashless claim approval is issued by the <strong>insurance company&apos;s appointed surveyor</strong>, not your car salesperson. While showroom bodyshop advisors can be biased in conversation, if your insurer (like Tata AIG or IndusInd) has an active cashless tie-up with that authorized workshop, they process the claim identically regardless of who sold the policy.</p>

      <h2>Myth 2: "Outside insurance voids your manufacturer warranty"</h2>
      <p><strong>Reality:</strong> Under IRDAI and Competition Commission of India (CCI) norms, bundling forced dealership insurance is illegal. Your vehicle warranty comes from Mahindra, Hyundai, Kia, or Tata Motors—not from the dealer&apos;s insurance desk.</p>

      <h2>Myth 3: "Dealer policies always include 'everything'"</h2>
      <p><strong>Reality:</strong> "Everything is covered" is a verbal sales line, not a policy wording. We regularly inspect ₹95,000+ dealer quotes that include Zero Dep but quietly omit <strong>Return to Invoice (RTI)</strong>, <strong>Engine Protect</strong>, or <strong>Tyre/Rim Secure</strong> to protect dealer margin.</p>

      <h2>Myth 4: "You can&apos;t match dealer convenience outside"</h2>
      <p><strong>Reality:</strong> You only need your allotment/chassis details and invoice copy. An accountable advisor generates the official insurer payment link—you pay Tata AIG or IndusInd directly, and the policy copy reaches the showroom within minutes for registration.</p>

      <h2>What to Do Before Paying</h2>
      <p>First, verify active cashless workshops near you on our <a href="/garages">Cashless Garage Network</a>. Second, ask your dealer for their PDF breakup and let them match an outside quote—or get a clean, line-by-line alternative via <a href="/new-car-audit">New Car Quote Audit</a>.</p>
    `,
  },
  {
    slug: 'when-to-claim-car-insurance-vs-pay-out-of-pocket-ncb-math',
    title: 'When Filing a Car Insurance Claim Costs More Than Paying Out of Pocket (NCB Math)',
    excerpt:
      'Filing an ₹8,000 dent or tail-lamp claim can wipe out a 50% No Claim Bonus and cost ₹7,500–₹12,000+ over the next 3 renewals. Here is the exact threshold math.',
    tag: 'Claim Strategy',
    tag_color: 'ruby',
    read_time: '6 min read',
    published_date: 'December 2, 2026',
    updated_at: '2026-12-02T00:00:00.000Z',
    is_published: true,
    content: `
      <p>Every minor bumper scrape feels tempting to put on insurance—"after all, why am I paying ₹25,000 a year?" But filing a small Own Damage (OD) claim without checking your <strong>No Claim Bonus (NCB)</strong> math is one of the easiest ways to lose money.</p>

      <h2>How NCB Compounds (20% → 50%)</h2>
      <ul>
        <li><strong>1 claim-free year:</strong> 20% off OD premium</li>
        <li><strong>2 claim-free years:</strong> 25% off OD premium</li>
        <li><strong>3 claim-free years:</strong> 35% off OD premium</li>
        <li><strong>4 claim-free years:</strong> 45% off OD premium</li>
        <li><strong>5+ claim-free years:</strong> 50% off OD premium</li>
      </ul>
      <p>The moment you file even one OD claim (unless you bought an NCB Protect add-on), your NCB resets from <strong>50% straight down to 0%</strong>—and takes <strong>five clean years</strong> to climb back.</p>

      <h2>Real Example: The ₹8,000 Garage Bill Trap</h2>
      <p>Assume your car&apos;s base OD premium is ₹18,000 and you currently enjoy a 50% NCB (paying ₹9,000 OD). Now you get an ₹8,000 repair quote:</p>
      <ul>
        <li><strong>Compulsory Deductible:</strong> You pay ₹1,000–₹2,000 out of pocket anyway.</li>
        <li><strong>Net Insurer Payout:</strong> ~₹6,000–₹6,500.</li>
        <li><strong>Cost Over Next 3 Renewals:</strong> Losing 50% NCB + potential base premium loading easily adds <strong>₹7,500–₹12,000+</strong> to your future renewals. You literally pay more to save ₹6,000 today.</li>
      </ul>

      <h2>Rule-of-Thumb Thresholds + 2 Critical NCB Rules</h2>
      <ul>
        <li><strong>Mass-market cars (₹8L–₹18L):</strong> Usually pay out of pocket for repairs under <strong>₹10,000–₹15,000</strong>.</li>
        <li><strong>Premium / EV SUVs (₹22L+):</strong> Usually pay out of pocket under <strong>₹20,000–₹35,000</strong> unless NCB Protect is active.</li>
        <li><strong>The 90-Day Expiry Trap:</strong> If your policy stays expired for more than 90 days, your entire accumulated NCB is permanently wiped out.</li>
        <li><strong>NCB Belongs to You, Not the Car:</strong> Selling your old car? Request an NCB Retention Certificate and transfer your 50% discount straight onto your brand-new car&apos;s OD premium.</li>
      </ul>

      <p>Check your next car or renewal math on our <a href="/calculator">Live Calculator</a> or browse city-wise guides at <a href="/insurance">Insurance by City</a>.</p>
    `,
  },
  {
    slug: 'car-insurance-claim-rejected-india-irdai-ombudsman-guide',
    title: 'Car Insurance Claim Rejected or Under-Settled in India? Exact IRDAI & Ombudsman Playbook',
    excerpt:
      'Top 5 reasons Indian insurers reject motor claims (late intimation, flood hydro-lock, pre-authorization gaps)—and the exact free escalation ladder up to the Insurance Ombudsman.',
    tag: 'Claims & IRDAI',
    tag_color: 'indigo',
    read_time: '7 min read',
    published_date: 'December 2, 2026',
    updated_at: '2026-12-02T00:00:00.000Z',
    is_published: true,
    content: `
      <p>Most car insurance disputes in India don&apos;t happen because the customer lied—they happen because of avoidable procedural mistakes in the first 24 hours after an accident, or missing riders that weren&apos;t explained at purchase.</p>

      <h2>5 Most Common Reasons Claims Get Rejected</h2>
      <ol>
        <li><strong>Late Intimation (24–48 Hour Rule):</strong> Repairing the vehicle or waiting a week before informing the insurer denies the surveyor a chance to inspect the original damage. Always intimate immediately and click clear photos on the spot.</li>
        <li><strong>Starting Repairs Before Surveyor Pre-Authorization:</strong> Even inside a cashless garage, never approve dismantling before the insurer&apos;s surveyor inspects and issues pre-approval.</li>
        <li><strong>Consequential Damage (Flood / Hydrostatic Lock):</strong> Trying to crank an engine after water enters the intake causes connecting-rod damage—which base policies reject unless <strong>Engine Protect</strong> is active.</li>
        <li><strong>Expired License or Wrong Vehicle Class:</strong> Driving with an expired DL or using a private white-plate car for commercial hire results in instant repudiation.</li>
        <li><strong>Non-Network Garage Surprise:</strong> Taking your car to a workshop without verifying the insurer&apos;s active cashless list forces you onto reimbursement with tighter part deductions.</li>
      </ol>

      <h2>What to Do If Your Valid Claim Is Rejected (Free Escalation Ladder)</h2>
      <p>You do <strong>not</strong> need to hire an expensive lawyer for a motor claim dispute under ₹50 lakh. Under IRDAI rules, follow this exact sequence:</p>
      <ul>
        <li><strong>Step 1 — Grievance Redressal Officer (GRO):</strong> Email the insurer&apos;s official GRO with your claim number, surveyor report, workshop estimate, and photos. They are mandated to respond within <strong>14 days</strong>.</li>
        <li><strong>Step 2 — IRDAI Bima Bharosa Portal:</strong> If unresolved or unsatisfactorily closed, escalate on <strong>bimabharosa.irdai.gov.in</strong>—this puts the complaint directly on the regulator&apos;s SLA clock.</li>
        <li><strong>Step 3 — Insurance Ombudsman (Free &amp; Binding):</strong> For claims up to <strong>₹50 lakh</strong>, file a free complaint with your regional Insurance Ombudsman within 1 year of the insurer&apos;s final rejection letter. The Ombudsman&apos;s award is legally binding on the insurer.</li>
      </ul>

      <p>Need help verifying cashless garages before a repair or auditing your next policy so these gaps never hit you? Check our <a href="/garages">Cashless Garage Network</a> or <a href="/emergency">Emergency Claim Guide</a>.</p>
    `,
  },
];
