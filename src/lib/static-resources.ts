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
      'IRDAI Third-Party insurance premiums are fixed by law across every insurer in India. Here is the exact GST-inclusive rate chart for Activa, bikes, and cars—plus how to get your official PDF in 5 minutes without spam calls.',
    tag: 'Third-Party Tariff',
    tag_color: 'emerald',
    read_time: '4 min read',
    published_date: 'December 2, 2026',
    updated_at: '2026-12-02T00:00:00.000Z',
    is_published: true,
    content: `
      <p>If your bike, scooter, or car policy is expiring—or already expired—you might wonder why different apps and agents quote slightly different numbers for Third-Party (TP) insurance. The truth is simple: <strong>Third-Party base premiums in India are 100% government-fixed by IRDAI</strong>. Every insurer charges the exact same base tariff.</p>

      <h2>Two-Wheeler Third-Party Rates (Incl. 18% GST)</h2>
      <ul>
        <li><strong>Up to 75cc (Mopeds):</strong> ₹635 total (₹538 base + 18% GST)</li>
        <li><strong>75cc – 150cc (Activa, Access, Jupiter, Shine, Pulsar 125):</strong> ₹843 total (₹714 base + 18% GST)</li>
        <li><strong>150cc – 350cc (Classic 350, Hunter, Apache, FZ25):</strong> ₹1,612 total (₹1,366 base + 18% GST)</li>
        <li><strong>Above 350cc (Himalayan 450, Interceptor 650):</strong> ₹3,309 total (₹2,804 base + 18% GST)</li>
      </ul>

      <h2>Private Car Third-Party Rates (Incl. 18% GST)</h2>
      <ul>
        <li><strong>Up to 1000cc (Alto, WagonR, Tiago):</strong> ₹2,471 total (₹2,094 base + 18% GST)</li>
        <li><strong>1000cc – 1500cc (Swift, Creta, Nexon, City):</strong> ₹4,031 total (₹3,416 base + 18% GST)</li>
        <li><strong>Above 1500cc (XUV700, Scorpio-N, Innova):</strong> ₹9,318 total (₹7,897 base + 18% GST)</li>
      </ul>

      <h2>Why Buy Through an Independent Advisor Instead of Spammy Portals?</h2>
      <p>Since the price is identical everywhere, what actually matters is <strong>speed, zero telemarketing harassment, and instant Parivahan / mParivahan sync</strong>. Need an official Tata AIG or IndusInd TP policy PDF on WhatsApp in 5 minutes? <a href="/tp-insurance">Issue your TP policy here in 15 seconds</a>.</p>
    `,
  },
  {
    slug: 'mahindra-xev-9s-and-xuv-7xo-insurance-cost-dealer-vs-outside',
    title: 'Mahindra XEV 9S & XUV 7XO Insurance Cost: Showroom Quote vs Real Market Breakup',
    excerpt:
      'Showrooms routinely quote ₹1.05L–₹1.25L+ for new Mahindra SUVs while skipping critical EV battery or RTI covers. Compare real Tata AIG benchmarks before paying.',
    tag: 'New Car Intelligence',
    tag_color: 'blue',
    read_time: '5 min read',
    published_date: 'December 2, 2026',
    updated_at: '2026-12-02T00:00:00.000Z',
    is_published: true,
    content: `
      <p>When you book a ₹20L–₹31L SUV like the <strong>Mahindra XEV 9S</strong> or <strong>Mahindra XUV 7XO</strong>, the dealership handover sheet usually includes a lump-sum insurance figure—often padded by 20% to 40%.</p>

      <h2>Verified Tata AIG Benchmarks (Metro &amp; Tier-1 RTOs)</h2>
      <ul>
        <li><strong>Mahindra XEV 9S (Pack 3 Above 79kWh):</strong> 1+3 Top Plan at <strong>₹83,878</strong> (Base plan from ₹50,846; 3+3 Full Shield at ₹1,37,666)</li>
        <li><strong>Mahindra XUV 7XO (AX7 Diesel AT):</strong> 1+3 Top No-Deductible Plan at <strong>₹84,238</strong> (Base plan from ₹72,398; 3+3 Full Shield at ₹1,07,857)</li>
      </ul>

      <h2>4 Must-Have Covers Dealers Quietly Skip</h2>
      <ol>
        <li><strong>Return to Invoice (RTI):</strong> Pays the full on-road invoice value (including RTO &amp; GST) in a total loss or theft—not just depreciated IDV.</li>
        <li><strong>Battery &amp; Charger Protect (for XEV 9S):</strong> Covers high-voltage EV battery packs and home wallbox chargers against water ingress and short circuits.</li>
        <li><strong>Engine &amp; Hydrostatic Lock (for XUV 7XO):</strong> Essential during Indian monsoons when water enters the engine block.</li>
        <li><strong>Zero Depreciation + Consumables:</strong> Ensures nuts, bolts, coolant, and 100% fiber/metal parts are covered without deduction.</li>
      </ol>

      <p>Want to test numbers for your city or compare your showroom PDF line-by-line? Try our <a href="/calculator">Live Insurance Calculator</a> or submit your quote on <a href="/new-car-audit">New Car Quote Audit</a>.</p>
    `,
  },
  {
    slug: 'buying-new-car-insurance-from-dealer-or-outside-india',
    title: 'Should You Buy New Car Insurance From the Dealer or Outside? (5 Myths Exposed)',
    excerpt:
      'Dealers often claim outside insurance voids cashless claims or delays delivery. Here is how IRDAI rules and insurer surveyors actually work in India.',
    tag: 'Dealer Audit',
    tag_color: 'amber',
    read_time: '5 min read',
    published_date: 'December 2, 2026',
    updated_at: '2026-12-02T00:00:00.000Z',
    is_published: true,
    content: `
      <p>Almost every new car buyer in India hears the same line at the showroom desk: <em>"If you take insurance from outside, our workshop won't give you cashless claims."</em> That is false.</p>

      <h2>How Cashless Claims Actually Work</h2>
      <p>Whether your policy was issued by a dealership desk or an independent IRDAI-licensed advisor, <strong>the claim approval comes from the insurance company's surveyor—never the car salesperson</strong>. If Tata AIG or IndusInd has a cashless tie-up with your authorized service center, your repair is cashless regardless of who sold the policy.</p>

      <h2>3 Reasons Dealers Push In-House Insurance</h2>
      <ul>
        <li><strong>High Hidden Markups:</strong> Showrooms routinely earn 25%–40% commissions on inflated quotes.</li>
        <li><strong>Lump-Sum Quotes:</strong> Many dealers refuse to share the full PDF breakup before payment—hiding missing RTI or Consumables riders.</li>
        <li><strong>Zero Post-Sale Accountability:</strong> Once the car rolls out, the salesperson moves to the next booking.</li>
      </ul>

      <p>Before paying your showroom, verify local workshops on our <a href="/garages">Cashless Garage Network</a> or get an unbiased breakdown on <a href="/new-car-audit">New Car Quote Audit</a>.</p>
    `,
  },
  {
    slug: 'when-to-claim-car-insurance-vs-pay-out-of-pocket-ncb-math',
    title: 'When Filing a Car Insurance Claim Costs More Than Paying Out of Pocket (NCB Math)',
    excerpt:
      'A ₹8,000 bumper scratch claim can easily cost you ₹7,500+ in lost No Claim Bonus and renewal loading. Here is the exact threshold math.',
    tag: 'Claim Strategy',
    tag_color: 'ruby',
    read_time: '4 min read',
    published_date: 'December 2, 2026',
    updated_at: '2026-12-02T00:00:00.000Z',
    is_published: true,
    content: `
      <p>Not every dent or cracked tail-lamp should go through your Own Damage (OD) policy. Filing a small claim resets your <strong>No Claim Bonus (NCB)</strong>—which climbs from 20% in year 1 up to 50% in year 5—back to 0% on renewal.</p>

      <h2>The ₹8,000 Claim Trap</h2>
      <p>Suppose your annual OD premium is ₹18,000 and you enjoy a 35%–50% NCB discount. On an ₹8,000 garage bill:</p>
      <ul>
        <li>You pay the mandatory <strong>₹1,000–₹2,000 compulsory deductible</strong> + any uncovered consumables.</li>
        <li>The insurer pays ~₹6,500.</li>
        <li>Next renewal, losing your 50% NCB adds <strong>₹7,500–₹10,000+</strong> to your premium across the next 2–3 years until NCB rebuilds.</li>
      </ul>

      <h2>Smart Claim Thresholds</h2>
      <ul>
        <li><strong>Mass-market cars:</strong> Pay out of pocket below <strong>₹10,000–₹15,000</strong>.</li>
        <li><strong>Luxury / EV SUVs (₹25L+):</strong> Pay out of pocket below <strong>₹20,000–₹35,000</strong> unless NCB Protect is active.</li>
      </ul>

      <p>Need help estimating your real renewal math or planning your next policy? Check our <a href="/calculator">Live Calculator</a> or browse city-wise guides at <a href="/insurance">Insurance by City</a>.</p>
    `,
  },
];
