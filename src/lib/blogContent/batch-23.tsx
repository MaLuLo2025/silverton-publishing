import type { ReactNode } from "react";

// Blog-cycle 2026-11-30 additions.
export const batch23Content: Record<string, ReactNode> = {
  "using-customer-data-to-train-ai-privacy-policy": (
    <>
      <p>Your business has years of customer emails, support chats, call recordings and order history. An AI vendor tells you that tuning a model on that data would make its chatbot sound like you and answer like your best employee. Before you upload anything, read what your own privacy policy promised those customers. Using personal information for a new purpose is where the legal risk sits, and changing the policy afterward doesn&apos;t fix it.</p>

      <h2>The FTC&apos;s warning: you can&apos;t quietly rewrite the deal</h2>

      <p>In a February 13, 2024 <a href="https://www.ftc.gov/policy/advocacy-research/tech-at-ftc/2024/02/ai-other-companies-quietly-changing-your-terms-service-could-be-unfair-or-deceptive" target="_blank" rel="noopener noreferrer">technology blog post</a>, FTC staff said it &ldquo;may be unfair or deceptive&rdquo; for a company to adopt more permissive data practices, such as using consumers&apos; data for AI training, and to tell consumers only through a surreptitious, retroactive amendment to its terms of service or privacy policy.</p>

      <p>The post was written with AI companies in mind, but its reasoning is not new and is not limited to them. It cites the FTC&apos;s 2004 case against Gateway Learning Corporation, which changed its privacy policy to allow sharing customer data with third parties without notice or consent, and a 2023 case against a genetic testing company that retroactively expanded the third parties it could share data with. The principle: a business that collected data under one set of promises can&apos;t unilaterally back out of them after the fact.</p>

      <p>A staff blog post is guidance, not a rule, and the FTC&apos;s priorities have shifted since 2024. The underlying law, Section 5 of the FTC Act, hasn&apos;t changed, and state attorneys general enforce similar consumer-protection statutes.</p>

      <h2>State privacy laws make it explicit</h2>

      <p>If your business is covered by a comprehensive state privacy law, the new-purpose question has a specific answer.</p>

      <ul>
        <li><strong>California.</strong> Under the CCPA regulations (Cal. Code Regs. tit. 11, &sect; 7002), collecting, using, retaining or sharing personal information must be reasonably necessary and proportionate to the purpose the consumer would reasonably expect, or to another disclosed purpose compatible with that context. For any other purpose, the business must obtain the consumer&apos;s consent before collecting or processing the data for it.</li>
        <li><strong>Colorado.</strong> The Colorado Privacy Act rules treat processing for a purpose that isn&apos;t reasonably necessary to or compatible with the purposes disclosed at collection as a <strong>secondary use</strong> that requires the consumer&apos;s consent (4 CCR 904-3, Rule 6.08). Disclosing the new purpose in an updated privacy notice is not, by itself, consent.</li>
        <li><strong>Other states.</strong> Most of the other state privacy laws, including those in Connecticut, Virginia and Texas, contain a similar limit: no processing for purposes that aren&apos;t reasonably necessary to or compatible with the disclosed purposes unless the consumer consents.</li>
      </ul>

      <p>These laws have applicability thresholds, and many small businesses fall below them. See our overview of <a href="/blog/state-privacy-laws-small-business-2026">state privacy laws for small businesses</a> to check yours. If you are below every threshold, the FTC Act and state unfair-practices laws still apply.</p>

      <h2>Questions to answer before you train or tune</h2>

      <ol>
        <li><strong>What did the policy say when you collected the data?</strong> &ldquo;To provide and improve our services&rdquo; is not the same as &ldquo;to train AI models,&rdquo; and the version in effect at collection is the one that matters.</li>
        <li><strong>Would a customer expect this use?</strong> Using support transcripts to improve your own support is closer to the original purpose than letting a vendor train a model it sells to others.</li>
        <li><strong>Where does the data go?</strong> Read the vendor&apos;s terms. Some AI services use customer inputs to improve their own models unless you opt out or buy a business tier. If the vendor keeps or reuses your customers&apos; data, that is a disclosure to a third party, not just a new internal use. Our <a href="/blog/ai-vendor-contract-negotiation-checklist">AI vendor contract checklist</a> lists the terms to ask for.</li>
        <li><strong>Can you use less?</strong> Removing names, account numbers, contact details and other identifiers before upload reduces the risk, though truly de-identifying conversation data is hard.</li>
        <li><strong>Is any of it sensitive?</strong> Health, financial, precise location, children&apos;s and biometric data carry stricter rules and often require opt-in consent from the start.</li>
      </ol>

      <h2>If the policy doesn&apos;t cover it</h2>

      <ul>
        <li>Use only data collected after you update your privacy policy to describe the AI use, and give clear notice before the change takes effect.</li>
        <li>For data you already hold, ask for consent: an email that explains the new use and asks customers to opt in, not a notice that they are deemed to agree.</li>
        <li>Or don&apos;t use the personal data at all. A model can often be tuned on your product documentation, help articles and policies instead.</li>
      </ul>

      <p>Write the decision down, including which data you used and why, as part of your <a href="/blog/ai-data-classification-policy-small-business">AI data classification policy</a>.</p>

      <p><em>This article reflects the FTC staff post of February 13, 2024 (read on the FTC site November 27, 2026) and the California and Colorado regulations cited. It is general information, not legal advice for your business.</em></p>
    </>
  ),

  "ai-laws-taking-effect-january-1-2027": (
    <>
      <p>January 1 brings a cluster of new AI laws. Most of them are aimed at large developers, big platforms or companies that make high-stakes decisions about people, not at a small business that uses a chatbot and a writing assistant. Here is each law, who it reaches, and what, if anything, a small business has to do before the first of the year. Each item links to our fuller guide where we have one.</p>

      <h2>Laws that can reach ordinary businesses</h2>

      <h3>Colorado ADMT Act (SB 26-189)</h3>
      <p>Colorado repealed its 2024 AI Act and replaced it with a narrower notice-and-explanation law that takes effect January 1, 2027. It applies when you use automated decision-making technology in consequential decisions about consumers, such as employment, lending, housing, insurance, health care or education. The Colorado Department of Law <a href="https://coag.gov/ai/" target="_blank" rel="noopener noreferrer">adopted implementing rules on November 19, 2026</a>; they become final 20 days after publication, once the Attorney General&apos;s formal opinion is issued and they are filed.</p>
      <p>Enforcement is the open question. Under a stipulated order in <em>X.AI LLC v. Weiser</em>, the Attorney General agreed not to begin enforcement of the old law or its replacement until 14 days after the court rules on xAI&apos;s preliminary-injunction motion, which xAI may file within 28 days after the rules are final. The obligations still start January 1, and the enforcement pause could end on short notice. Details: <a href="/blog/colorado-ai-act-repealed-replaced-sb-189-2026">Colorado&apos;s AI Act, repealed and replaced</a>.</p>

      <h3>Colorado Chatbot Safety Act (HB 26-1263)</h3>
      <p>Effective January 1, 2027, this law covers an <strong>operator</strong>, defined as a person that develops and makes available a conversational AI service accessible to the general public. If a reasonable person would be misled into thinking they are talking to a human, the operator must disclose that it is AI. Operators also owe protections for users they know or reasonably believe are minors, a suicide and self-harm protocol, and an annual report to the Attorney General. Violations are deceptive trade practices, with a $1,000 civil penalty per violation, according to the <a href="https://leg.colorado.gov/bills/hb26-1263" target="_blank" rel="noopener noreferrer">legislature&apos;s summary</a>.</p>
      <p>Whether a business that only puts a vendor&apos;s chat widget on its website is an &ldquo;operator&rdquo; is not settled. The safe course is the one we recommend everywhere: tell people up front that they are talking to a bot. See <a href="/blog/website-chatbot-disclosure-laws-2026">website chatbot disclosure laws</a>.</p>

      <h3>California ADMT regulations (CCPA)</h3>
      <p>If you are covered by the California Consumer Privacy Act and already use automated decision-making technology for significant decisions about consumers, including job applicants and employees, the notice, opt-out and access requirements apply from January 1, 2027. Most small businesses fall below the CCPA thresholds. Details: <a href="/blog/ccpa-automated-decisionmaking-rules-2027">California&apos;s automated decision-making rules</a>.</p>

      <h3>California workplace AI laws</h3>
      <p>Two of the workplace AI laws signed in September 2026 take effect January 1: SB 951, which requires a Cal-WARN notice to say when a mass layoff is caused in whole or in substantial part by AI, and AB 1883, which bars AI workplace surveillance tools that infer employees&apos; emotional states. The No Robo Bosses Act, SB 947, follows on July 1, 2027. Details: <a href="/blog/california-ai-employer-laws-2027">California&apos;s new AI employer laws</a>.</p>

      <h2>Laws aimed at large developers and platforms</h2>

      <ul>
        <li><strong>New York RAISE Act.</strong> Takes effect January 1, 2027, as amended in March 2026. It applies to developers of frontier AI models, with added duties for those with more than $500 million in annual revenue. A business that only uses AI products is not covered.</li>
        <li><strong>California AI Transparency Act, as amended by AB 853.</strong> From January 1, 2027, large online platforms (public-facing social media, file-sharing, mass-messaging platforms and stand-alone search engines meeting the law&apos;s size test) must detect and display provenance data embedded in content. Requirements for camera and recording-device makers follow in 2028. If you post AI-generated images on those platforms, you may start seeing labels; you have no new duty yourself.</li>
      </ul>

      <h2>A short checklist for small businesses</h2>

      <ol>
        <li>List the software that scores, ranks or screens people for jobs, credit, housing, insurance, health care or education. If you have Colorado or California consumers or employees, check it against the Colorado and California rules.</li>
        <li>Make sure every customer-facing chatbot says it&apos;s a bot at the start of the conversation.</li>
        <li>If you are planning layoffs in California, read the new Cal-WARN AI disclosure before you send notices.</li>
        <li>Ask your HR and hiring vendors in writing which of these laws they believe apply to their tools, and what notices or settings they provide.</li>
        <li>Calendar July 1, 2027 for California&apos;s SB 947 and check back on the Colorado litigation.</li>
      </ol>

      <p><em>This article reflects the laws, rules and court orders cited as of November 27, 2026. The Colorado rules were adopted but not yet final, and enforcement of SB 26-189 depends on pending litigation. It is general information, not legal advice for your business.</em></p>
    </>
  ),

  "minimum-wage-increases-january-2027": (
    <>
      <p>Minimum wages rise in more than a dozen states on January 1, 2027. The federal minimum is still $7.25 an hour, so the state rate (or a higher local rate) is the one that governs most of your hourly payroll. Below are the new rates in the states announced by their labor departments or set by statute, what changes for tipped and salaried employees, and a checklist for the first payroll of the year.</p>

      <h2>New state rates on January 1, 2027</h2>

      <ul>
        <li><strong>Washington: $17.73</strong>, up from $17.13. Workers aged 14 and 15 may be paid $15.07. Source: <a href="https://lni.wa.gov/MinWage" target="_blank" rel="noopener noreferrer">Washington L&amp;I</a>.</li>
        <li><strong>Connecticut: $17.48</strong>, up from $16.94. Source: <a href="https://portal.ct.gov/governor/news/press-releases/2026/08-2026/governor-lamont-announces-minimum-wage-will-increase" target="_blank" rel="noopener noreferrer">Governor&apos;s announcement, August 5, 2026</a>.</li>
        <li><strong>California: $17.40</strong>, up from $16.90, for all employers regardless of size. Industry rates such as the $20 fast-food minimum are separate. Source: <a href="https://dir.ca.gov/DIRNews/2026/2026-66.html" target="_blank" rel="noopener noreferrer">California DIR</a>.</li>
        <li><strong>Rhode Island: $17.00</strong>, up from $16.00, set by statute (R.I. Gen. Laws &sect; 28-12-3(q)).</li>
        <li><strong>New Jersey: $16.48</strong> for most employers, up from $15.92. Seasonal and small employers (fewer than 6 employees): $16.25. Agricultural employers: $15.00. Tipped employees&apos; cash wage: $6.61. Source: <a href="https://www.nj.gov/labor/lwdhome/press/2026/20260929_min_wage.shtml" target="_blank" rel="noopener noreferrer">NJ Department of Labor</a>.</li>
        <li><strong>Colorado: $15.71</strong>, up from $15.16, with a tipped cash wage of $12.69, as announced by the Colorado Department of Labor and Employment on August 13, 2026.</li>
        <li><strong>Michigan: $15.00</strong>, up from $13.73. The tipped cash wage rises to $6.30 (42% of the minimum). Source: <a href="https://www.michigan.gov/leo/bureaus-agencies/ber/wage-and-hour/min-wage" target="_blank" rel="noopener noreferrer">Michigan LEO</a>.</li>
        <li><strong>Virginia: $13.75</strong>, up from $12.77, under 2026 legislation that sets $15.00 for 2028 (Va. Code &sect; 40.1-28.10). Farm workers are no longer exempt starting January 1, 2027. Source: <a href="https://law.lis.virginia.gov/vacode/title40.1/section40.1-28.10/" target="_blank" rel="noopener noreferrer">Code of Virginia</a>.</li>
        <li><strong>South Dakota: $12.30</strong>, up from $11.85. Source: <a href="https://dlr.sd.gov/employment_laws/minimum_wage.aspx" target="_blank" rel="noopener noreferrer">South Dakota DLR</a>.</li>
      </ul>

      <p>Several other states, including Arizona, Maine, Minnesota, Montana, Nebraska, Ohio and Vermont, also index their minimums for inflation and have announced January increases. Check your state labor department for the exact figure.</p>

      <h2>No change, or a later date</h2>

      <ul>
        <li><strong>New York</strong> stays at $17.00 in New York City, Long Island and Westchester and $16.00 elsewhere. The state says one of the law&apos;s &ldquo;off-ramp&rdquo; conditions was met, so <a href="https://www.ny.gov/new-york-states-minimum-wage" target="_blank" rel="noopener noreferrer">no inflation increase applies on January 1, 2027</a>. Tipped cash wages and tip credits are also unchanged.</li>
        <li><strong>Alaska</strong> rises to $15.00 on July 1, 2027, not January 1.</li>
      </ul>

      <h2>Local rates</h2>

      <p>Many cities and counties set higher minimums, including Seattle and other Washington cities, Denver and other Colorado localities, and dozens of California cities. Some change on January 1 and others on July 1. You owe the highest rate that applies where the employee works. Your state labor department usually lists local rates.</p>

      <h2>It&apos;s not only hourly pay</h2>

      <ul>
        <li><strong>Exempt salaries.</strong> California and Washington tie the minimum salary for overtime-exempt employees to the state minimum wage. California&apos;s rises to $72,384 a year on January 1, 2027. See <a href="/blog/exempt-salary-thresholds-2027-overtime">the 2027 exempt salary thresholds</a>.</li>
        <li><strong>Tipped employees.</strong> Where a state allows a tip credit, the cash wage and the total of cash wage plus tips both have to meet the new figures.</li>
        <li><strong>Overtime rates</strong> for employees at or near the minimum go up automatically, since overtime is figured on the regular rate.</li>
        <li><strong>Posters.</strong> Most states require the updated minimum wage poster at the worksite. Download the 2027 version from your state&apos;s labor department.</li>
      </ul>

      <h2>Checklist for the first payroll of 2027</h2>

      <ol>
        <li>Identify every employee paid below the new state or local rate, by work location.</li>
        <li>Update rates in your payroll system effective for hours worked on and after January 1. A pay period that spans the date may need two rates.</li>
        <li>Check exempt employees&apos; salaries against the new state thresholds.</li>
        <li>Recheck tipped employees&apos; cash wages and tip-credit calculations.</li>
        <li>Replace minimum wage posters, including the electronic copies remote employees can see.</li>
        <li>Consider compression: if a new hire now earns close to what an experienced employee earns, decide whether to adjust.</li>
      </ol>

      <p><em>Rates are as announced by each state&apos;s labor department or set by statute, read November 27, 2026. Local rates and industry-specific minimums are not included. This is general information, not legal advice for your business.</em></p>
    </>
  ),
};
