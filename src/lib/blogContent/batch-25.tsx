import type { ReactNode } from "react";

// Blog-cycle 2026-12-14 additions.
export const batch25Content: Record<string, ReactNode> = {
  "ai-tools-patient-data-hipaa-section-1557": (
    <>
      <p>Small practices are adopting AI faster than their paperwork is. An AI scribe drafts the visit note, a chatbot answers after-hours questions, a scheduling tool predicts no-shows, a vendor&apos;s software flags which patients need follow-up. Each of these can touch protected health information, and some of them help decide what care a patient gets. Two sets of federal rules apply: HIPAA, which governs who may handle patient data and on what terms, and the Section 1557 nondiscrimination rule, which reaches the tools that support clinical decisions. Here is how each works for a practice with a handful of providers and no compliance department.</p>

      <h2>HIPAA: the vendor is a business associate</h2>

      <p>If an AI vendor creates, receives, maintains or transmits protected health information on your behalf, it is a business associate, and HIPAA requires a written business associate agreement before you share the data (<a href="https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-E/section-164.504" target="_blank" rel="noopener noreferrer">45 CFR 164.504(e)</a>). HHS has been explicit that this holds for cloud providers even when they only store encrypted data and have no key: lacking the key does not take them out of business associate status (<a href="https://www.hhs.gov/hipaa/for-professionals/special-topics/health-information-technology/cloud-computing/index.html" target="_blank" rel="noopener noreferrer">HHS cloud computing guidance</a>).</p>

      <p>That has a practical consequence. The free, consumer version of a general-purpose chatbot will not sign a BAA. Pasting a patient&apos;s history into it to draft a letter is a disclosure to a vendor with no agreement in place. Enterprise and healthcare-specific versions of many AI products will sign one. Your staff policy should say which is which, by name.</p>

      <h3>What to read in an AI vendor&apos;s BAA</h3>

      <ul>
        <li><strong>Permitted uses.</strong> HHS&apos;s <a href="https://www.hhs.gov/hipaa/for-professionals/covered-entities/sample-business-associate-agreement-provisions/index.html" target="_blank" rel="noopener noreferrer">sample BAA provisions</a> note that the parties should say whether the business associate may use PHI to create de-identified data. For an AI vendor, that is the clause that decides whether your patients&apos; notes can become training data. Read it, and ask if it&apos;s silent.</li>
        <li><strong>Subcontractors.</strong> AI products often run on someone else&apos;s model and cloud. The BAA should require the vendor to bind its subcontractors to the same terms.</li>
        <li><strong>Breach reporting.</strong> How fast the vendor must tell you about a security incident, and what it must tell you.</li>
        <li><strong>Return or destruction.</strong> What happens to recordings, transcripts and derived data when you leave.</li>
      </ul>

      <p>The HIPAA Security Rule overhaul proposed in January 2025 is not final; HHS&apos;s regulatory agenda now lists July 2027 as its target. The existing Security Rule applies in the meantime, including the risk analysis it requires, and an AI tool that handles ePHI belongs in that analysis.</p>

      <h2>Section 1557: tools that support clinical decisions</h2>

      <p>Section 1557 of the Affordable Care Act prohibits discrimination on the basis of race, color, national origin, sex, age or disability in health programs that receive federal financial assistance. HHS&apos;s 2024 rule treats Medicare Part B payments as federal financial assistance, which brings many physician practices within its reach. The rule added a section aimed at clinical algorithms and AI, <a href="https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-A/part-92/subpart-C/section-92.210" target="_blank" rel="noopener noreferrer">45 CFR 92.210</a>:</p>

      <ul>
        <li>A covered entity must not discriminate on those grounds &ldquo;through the use of patient care decision support tools.&rdquo;</li>
        <li>It has an &ldquo;ongoing duty to make reasonable efforts to identify&rdquo; tools that use input variables or factors measuring race, color, national origin, sex, age or disability.</li>
        <li>For each tool it identifies, it must &ldquo;make reasonable efforts to mitigate the risk of discrimination.&rdquo;</li>
      </ul>

      <p>The identification and mitigation duties applied from May 1, 2025. &ldquo;Patient care decision support tool&rdquo; is defined broadly to include any automated or non-automated tool used to support clinical decision-making, from a risk calculator to a machine-learning triage model. An AI scribe that only drafts documentation is less likely to qualify than a tool that scores risk or recommends who gets seen first.</p>

      <p><strong>Where things stand.</strong> A federal court in <em>Tennessee v. Kennedy</em> vacated parts of the 2024 rule that extended sex discrimination to gender identity. HHS&apos;s June 2026 notice of that vacatur (<a href="https://www.govinfo.gov/content/pkg/FR-2026-06-02/html/2026-11015.htm" target="_blank" rel="noopener noreferrer">91 FR, June 2, 2026</a>) says the other provisions of the rule remain in force, and section 92.210 was not among the vacated provisions. How actively HHS&apos;s Office for Civil Rights will enforce section 92.210 is a separate and genuinely unsettled question. The regulation is on the books, private suits under Section 1557 itself remain possible in many courts, and enforcement priorities can change. A short, documented review costs little either way.</p>

      <h2>A one-afternoon checklist</h2>

      <ol>
        <li><strong>Inventory.</strong> List every AI or algorithmic tool in the practice, including features buried in your EHR, billing and scheduling software.</li>
        <li><strong>Sort by data.</strong> Mark which ones touch PHI. Each of those needs a BAA, or needs to stop touching PHI.</li>
        <li><strong>Sort by decision.</strong> Mark which ones support clinical decisions. For those, ask the vendor in writing what inputs the tool uses, and whether race, sex, age or disability is among them or is proxied by something else.</li>
        <li><strong>Document mitigation.</strong> For any tool that uses those factors, write down what you do about it: clinician review of every recommendation, limits on how the score is used, or a different tool.</li>
        <li><strong>Write the staff rule.</strong> Which AI tools may be used with patient information, and which may not, by product name.</li>
      </ol>

      <p>Consider a four-provider physical therapy clinic that adds an AI note-taker and a vendor tool that predicts which patients will drop out of a plan of care. The note-taker needs a BAA with a clear answer on training use. The dropout predictor touches PHI too, and if the clinic uses its score to decide who gets outreach or extra visits, it is arguably a patient care decision support tool. The clinic should ask what drives the score. If age is an input, a documented decision to have a clinician review every flagged patient is the kind of reasonable mitigation the rule describes.</p>

      <p><em>This article reflects 45 CFR 164.504 and 92.210 as published on eCFR, HHS guidance pages, and the Federal Register notice cited, as read in December 2026. It is general information, not legal advice for your practice. State health privacy laws may add requirements.</em></p>
    </>
  ),

  "ai-tenant-screening-fcra-small-landlords": (
    <>
      <p>A rental application now often comes back with a score: a single number or a recommendation to accept, decline or ask for more deposit, produced by a screening company&apos;s algorithm. For a landlord with a few units, it is tempting to treat that output as the decision. The Fair Credit Reporting Act treats it as a consumer report, and that brings duties that did not change when federal agencies withdrew their guidance in 2025.</p>

      <h2>The score is part of a consumer report</h2>

      <p>A tenant screening company that assembles credit, eviction or criminal records to evaluate applicants is generally a consumer reporting agency, and the report it sends you, including any score or recommendation, is a consumer report. As the landlord, you are a &ldquo;user&rdquo; of that report under the FCRA. The FTC continues to bring FCRA cases in this market; in July 2026 it announced a proposed $2.25 million settlement with a tenant screening company over alleged FCRA violations.</p>

      <h2>If you deny, or approve on worse terms</h2>

      <p>When you take adverse action based in whole or in part on information in a consumer report, <a href="https://www.law.cornell.edu/uscode/text/15/1681m" target="_blank" rel="noopener noreferrer">15 U.S.C. 1681m(a)</a> requires you to give the applicant:</p>

      <ul>
        <li>notice of the adverse action;</li>
        <li>any numerical credit score you used, with the related disclosures the statute lists;</li>
        <li>the name, address and telephone number of the screening company;</li>
        <li>a statement that the screening company did not make the decision and cannot explain why it was made; and</li>
        <li>notice of the applicant&apos;s right to a free copy of the report within 60 days and to dispute its accuracy.</li>
      </ul>

      <p>&ldquo;Adverse action&rdquo; is not limited to a flat denial. Requiring a larger deposit, a co-signer or higher rent because of what the report shows generally counts. An AI recommendation does not change any of this. If the score influenced the decision, the notice is due.</p>

      <h2>What changed in 2025 and 2026, and what didn&apos;t</h2>

      <ul>
        <li><strong>CFPB guidance withdrawn.</strong> In May 2025 the CFPB withdrew dozens of guidance documents, including interpretations aimed at tenant screening such as its advisory opinion on &ldquo;name-only&rdquo; matching. In October 2025 it withdrew its 2022 interpretive rule on FCRA preemption of state laws.</li>
        <li><strong>HUD guidance withdrawn or removed.</strong> HUD formally withdrew its 2024 guidance on AI-targeted housing advertising and its criminal-records guidance, among others, in notices published in 2026. HUD&apos;s May 2024 guidance on tenant screening, which addressed algorithms, is no longer on HUD&apos;s website. It does not appear on either 2026 list of formally withdrawn documents, so its status is unclear.</li>
        <li><strong>The statutes did not change.</strong> Guidance explains how an agency reads a law; withdrawing it does not repeal the law. The FCRA&apos;s duties, the Fair Housing Act, and state screening laws all still apply, and private plaintiffs can sue under the FCRA.</li>
      </ul>

      <p>The practical effect is less federal explanation and more variation by state. Several states and cities regulate tenant screening directly, for example by limiting the use of eviction or criminal records or requiring individualized review. Whether a given state rule is preempted by the FCRA is a question courts are still sorting out.</p>

      <h2>Using AI screening without making it the decision</h2>

      <ol>
        <li><strong>Write down your criteria first.</strong> Income, rental history, and what records you will and won&apos;t consider, applied the same way to every applicant.</li>
        <li><strong>Read the report, not just the score.</strong> If the score says decline, look at why. Name-only matches and records for the wrong person are common enough that the FCRA gives applicants a dispute right for exactly that reason.</li>
        <li><strong>Send the adverse action notice every time.</strong> Most screening companies provide a template. Use it, and keep a copy.</li>
        <li><strong>Ask the vendor how the score works</strong> and what it uses. If it can&apos;t tell you, you can&apos;t explain or defend a decision that relied on it.</li>
        <li><strong>Check state and local law</strong> where the property is, especially on criminal and eviction records.</li>
      </ol>

      <p>Consider a landlord with six units who receives a &ldquo;high risk&rdquo; flag on an applicant and asks for a double deposit. The flag came from an eviction record that belongs to someone with a similar name. The applicant never learns why, because no adverse action notice was sent, and moves on. That is the scenario the FCRA&apos;s notice and dispute rights were written for, and a landlord who skipped the notice has exposure regardless of what the algorithm got wrong.</p>

      <p><em>This article reflects 15 U.S.C. 1681m as published, Federal Register notices from the CFPB and HUD, and public FTC actions as of December 2026. FCRA preemption of state screening laws is unsettled. It is general information, not legal advice; landlord-tenant law varies by state and city.</em></p>
    </>
  ),

  "hiring-your-children-family-business-tax": (
    <>
      <p>Paying your children to work in the business is one of the few tax moves the IRS describes as an advantage on its own website. Done properly, wages shift income from your bracket to theirs, may be exempt from payroll taxes, and can fund a Roth IRA. Done carelessly, it looks like a disguised allowance. The difference is mostly the entity you operate through and the records you keep.</p>

      <h2>Whether payroll taxes apply depends on your entity</h2>

      <p>Under the IRS&apos;s <a href="https://www.irs.gov/businesses/small-businesses-self-employed/family-employees" target="_blank" rel="noopener noreferrer">family employee rules</a>, when a child works for a parent&apos;s sole proprietorship, or for a partnership in which each partner is a parent of the child:</p>

      <ul>
        <li>wages to a child <strong>under 18</strong> are not subject to Social Security and Medicare taxes;</li>
        <li>wages to a child <strong>under 21</strong> are not subject to federal unemployment (FUTA) tax; and</li>
        <li>income tax withholding rules apply regardless of age.</li>
      </ul>

      <p>A single-member LLC that is disregarded for income tax is treated as a corporation for most employment tax purposes, but Treasury regulations make an exception for these family rules: the owner is treated as the employer, so the same exemptions apply (<a href="https://www.law.cornell.edu/cfr/text/26/31.3121(b)(3)-1" target="_blank" rel="noopener noreferrer">26 CFR 31.3121(b)(3)-1</a>).</p>

      <p>The exemption is <strong>not</strong> available when the employer is a corporation, including an S corporation, or a partnership with a partner who is not the child&apos;s parent. Many small businesses elect S corporation status for other reasons. If yours has, your child&apos;s wages are subject to Social Security, Medicare and FUTA like anyone else&apos;s, although the income-shifting benefit below can still apply.</p>

      <h2>The income tax side</h2>

      <p>Wages are earned income, and a dependent child&apos;s standard deduction is the greater of $1,350 or earned income plus $450, up to the regular standard deduction, which is $16,100 for a single filer in 2026 (Rev. Proc. 2025-32). In practice, a child with only wage income can usually earn up to that amount without owing federal income tax, while the business deducts the wages. The &ldquo;kiddie tax&rdquo; applies to a child&apos;s unearned income, not to wages.</p>

      <p>A child with earned income can also contribute to an IRA, including a Roth IRA, up to the lesser of their earned income or the annual limit, which is $7,500 for 2026. Many parents treat this as the real prize: decades of tax-free growth on money that was deductible to the business.</p>

      <h2>What makes it hold up</h2>

      <p>The deduction depends on the wages being real pay for real work. The IRS and the Tax Court look at substance. A child who is too young to do the work claimed, wages well above what you&apos;d pay anyone else for the same job, or pay with no records behind it are the patterns that fail.</p>

      <ul>
        <li><strong>Real tasks, appropriate to age.</strong> Filing, cleaning, social media, inventory, data entry, product photos.</li>
        <li><strong>Reasonable pay.</strong> What you would pay an unrelated person for the same work.</li>
        <li><strong>Records.</strong> Timesheets, a short job description, and pay by check or transfer to an account in the child&apos;s name.</li>
        <li><strong>Payroll paperwork.</strong> A Form W-4 for the child and a Form W-2 at year-end, as with any employee. Not having to withhold FICA does not mean not having to report wages.</li>
      </ul>

      <h2>Labor law still applies</h2>

      <p>Under the federal child labor rules, children of any age may generally work in a business owned entirely by their parents, but those under 16 may not be employed in mining or manufacturing, and no one under 18 may work in occupations the Secretary of Labor has declared hazardous (<a href="https://www.dol.gov/agencies/whd/fact-sheets/43-child-labor-non-agriculture" target="_blank" rel="noopener noreferrer">DOL Fact Sheet #43</a>). State child labor and work-permit laws can be stricter and apply on top.</p>

      <p>Consider an owner whose single-member LLC runs an online shop and who pays her 15-year-old an hourly wage, at the rate she would pay a part-time assistant, to photograph products and pack orders after school. With timesheets and payroll records, the wages are deductible to the business, exempt from FICA and FUTA, and likely tax-free to the child up to the standard deduction, and the child can put some of it into a Roth IRA. If the same shop had elected S corporation status, the income-tax and Roth benefits would remain but the payroll-tax exemption would not.</p>

      <p><em>This article reflects IRS guidance, Treasury regulations, Rev. Proc. 2025-32 and IRS News Release IR-2025-111 as read in December 2026. Amounts are for tax year 2026 and change annually. It is general information, not tax or legal advice; state rules vary.</em></p>
    </>
  ),
};
