/* Book 1: SEBI Financial Education Booklet (Nov 2020) */
const C=(h,b,t,n)=>({h,b,t,n});
const Q=(q,o,a,e)=>({q,o,a,e});
window.FE={id:'fe',title:'Financial Education Booklet',sub:'SEBI · November 2020',icon:'💰',chapters:[

{id:'fe1',t:'Intro, Savings & Investments',e:'🌱',src:'Booklet Ch 1–2',cards:[
C('Why financial literacy?',`<p>Financial literacy is a <b>life skill</b> every individual needs to manage personal finances. People face:</p><ul><li>Complex financial products</li><li>Fraudulent and Ponzi schemes</li><li>The need for funds for a good quality of life after retirement</li></ul><p>Financial education helps you build a positive attitude towards managing <b>income, expenditure, assets and liabilities</b>, leading to better <b>financial well-being</b>.</p>`,`Financial planning goes beyond savings. It is "an investment with a purpose": a plan to save and spend future income, carefully budgeted.`),
C('What are Savings?',`<p><b>Savings = surplus of income over expenditure.</b></p><ul><li><b>Income</b>: money earned (salary, wages, etc.)</li><li><b>Expenditure</b>: money spent on essential and non-essential items</li></ul><p>People usually meet <b>short-term goals</b> with savings. A bank savings account earns a small interest and money is easy to withdraw. You can save in savings bank accounts, Post Office savings accounts, etc.</p>`),
C('What are Investments?',`<p>Investment is deploying money <b>out of savings</b> into financial or non-financial products, expecting <b>higher returns</b> over time.</p><ul><li><b>Financial</b>: fixed deposit, shares, mutual funds</li><li><b>Non-financial</b>: land, gold, silver</li></ul><p>Investments can be short, medium or long term. Returns can rise or fall and that is quite normal.</p>`),
C('Savings vs Investments',`<ul><li><b>Meaning</b>: Savings = part of income not spent. Investment = putting money in products to make it grow.</li><li><b>Purpose</b>: Savings keep liquidity for short-term/urgent needs. Investments grow money by creating assets.</li><li><b>Risk</b>: Savings low/negligible. Investments depend on the asset.</li><li><b>Liquidity</b>: Savings highly liquid. Investments comparatively less liquid.</li></ul>`),
C('Why save and invest early?',`<p>Investing makes money grow. Any increase in value or income gets you closer to goals like <b>owning a house, child's education, retirement</b>. The earlier you start, the better placed you are.</p>`),
C('Assets, Liabilities and Debt',`<ul><li><b>Asset</b>: something you own with economic value (e.g., a fixed deposit).</li><li><b>Liability</b>: something you owe/borrowed (e.g., a bank loan).</li><li><b>Debt</b>: money borrowed to meet a shortfall when expenses are more than the funds you have in hand.</li></ul>`)
],quiz:[
Q('Savings are best defined as:',['Total money in your bank','Surplus of income over expenditure','Money borrowed from a bank','Profit from shares'],1,'Savings = income minus expenditure, the surplus left over.'),
Q('Which is a NON-financial investment?',['Fixed deposit','Mutual fund','Land or gold','Shares'],2,'Land, gold and silver are non-financial products. FDs, shares and mutual funds are financial.'),
Q('Which is typically more liquid?',['Money in a savings account','Land','Long-term investment products','Gold jewellery'],0,'Savings are highly liquid; investments are comparatively less liquid.'),
Q('"Debt" means:',['Money you own','Money borrowed to cover a shortfall of funds','Interest earned on FD','Your net worth'],1,'Debt is borrowed money used when expenses exceed available funds.'),
Q('An FD is a ___ and a bank loan is a ___ for you.',['liability, asset','asset, liability','asset, asset','liability, liability'],1,'What you own is an asset; what you owe is a liability.'),
Q('The booklet calls financial planning:',['A way to avoid savings','A one-time budget','An investment with a purpose','Only for rich people'],2,'Planning goes beyond savings, it is an investment with a purpose.')
]},

{id:'fe2',t:'Money Maths',e:'🧮',src:'Booklet Ch 2',cards:[
C('Time value of money',`<p>₹500 today is worth <b>more</b> than ₹500 five years from now. Same note, but if you have it now you can invest it and earn interest or capital appreciation.</p><p>Time literally is money: the value of money now is not the same as in the future.</p>`),
C('Inflation',`<p>Inflation = <b>rise in prices</b>. Each rupee buys less over time, so <b>purchasing power</b> falls.</p><p>Example: a Vada Pav costing ₹2 five years ago now costs ₹7, not because of quality, but inflation.</p><ul><li>Work out your <b>real rate of return</b> = return after factoring in inflation.</li><li>Aim to invest at a rate <b>equal to or higher than inflation</b>.</li></ul>`),
C('Power of compounding',`<p><b>Simple interest</b>: earned only on the original principal.<br><b>Compound interest</b>: earned on principal <i>and</i> previously earned interest.</p><p>₹1,000 at 9%: Year 1 → ₹1,090; Year 2 → ₹1,188; Year 10 → ₹2,367; Year 20 → ₹5,604; <b>Year 40 → ₹31,409</b>.</p><p>With simple interest (₹90/yr) it grows to only about ₹4,600 in 40 years.</p>`,`Each year's principal + return becomes the next year's principal.`),
C('Rule of 72',`<p>Years to double your money ≈ <b>72 ÷ interest rate</b>.</p><p>At 6%: 72 ÷ 6 = <b>12 years</b> (₹200 → ₹400). At 3% → 24 years.</p>`),
C('Rupee cost averaging',`<p>Invest a <b>fixed amount at regular intervals</b>, whatever the market does. You buy <b>more units when prices are low</b> and fewer when high.</p><p>Booklet example: ₹2,000 every month for 12 months = ₹24,000 → 466 units → average cost ₹51.50 per unit (24,000 ÷ 466).</p><p>You avoid the impossible job of timing the market.</p>`)
],quiz:[
Q('Why is ₹500 today worth more than ₹500 after five years?',['Notes lose colour','It can be invested to earn returns','Banks charge it','It is taxed'],1,'Money in hand now can be invested and grow, that is the time value of money.'),
Q('Using the Rule of 72, money at 9% interest doubles in about:',['6 years','8 years','9 years','12 years'],1,'72 ÷ 9 = 8 years.'),
Q('Compound interest differs from simple interest because it:',['Is always lower','Is earned on principal plus earlier interest','Needs a bank','Is paid daily only'],1,'Compounding earns interest on interest.'),
Q('₹1,000 at 9% for 40 years grows (compounded) to about:',['₹4,600','₹9,000','₹15,000','₹31,409'],3,'The booklet shows ₹31,409 with compounding vs ~₹4,600 simple.'),
Q('Rupee cost averaging means you:',['Invest everything at the market low','Invest a fixed amount regularly regardless of market','Sell when prices rise','Avoid investing in volatile times'],1,'Fixed amount, regular intervals, more units when cheap.'),
Q('Inflation mainly reduces:',['Your income tax','Purchasing power of money','Bank branches','KYC requirements'],1,'Rising prices reduce what each rupee can buy.')
]},

{id:'fe3',t:'Financial Planning',e:'🎯',src:'Booklet Ch 3',cards:[
C('The planning process',`<p>Financial planning = estimating your financial needs and implementing a plan to meet them over your lifetime through investment (child's birth, education, house, marriage, illness, accident, calamities).</p><p><b>Cycle:</b> Determine current financial position → Identify and set goals → Identify suitable investment avenues → Evaluate alternatives & strategise → Create & implement action plan → Review & revise.</p>`),
C('Know your net worth',`<p><b>Net worth = Assets − Liabilities.</b></p><p>Booklet example: Assets ₹55,25,000 (car 25,000 + bank 5,00,000 + house 50,00,000) − Liabilities ₹20,10,000 (house loan 20,00,000 + car loan 10,000) = <b>₹35,15,000</b>.</p>`),
C('Goals: the four categories + SMART',`<ul><li>Basic (food, clothing, shelter)</li><li>Secondary/advanced (education, house, marriage)</li><li>Retirement planning</li><li>Estate planning</li></ul><p><b>SMART</b> = Specific, Measurable, Achievable, Realistic, Time-bound. Example: "I will save ₹50,000 every year for the next 10 years for my daughter's marriage."</p>`,`Buffett: "Don't save what is left after spending; spend what is left after saving." So: Income − Savings = Expenditure.`),
C('Five-step approach to goals',`<ol><li>Identify specific goals and the money needed</li><li>Classify: <b>short-term</b> (few months to 1 year), <b>medium-term</b> (1–8 years), <b>long-term</b> (8+ years)</li><li>Decide <b>asset allocation</b></li><li>Choose investments with <b>diversification</b></li><li><b>Review and revise</b> regularly</li></ol>`),
C('Asset allocation & diversification',`<p>Asset allocation balances risk and reward by splitting a portfolio across asset classes (equity, debt, gold, real estate) based on age, goals, risk tolerance and horizon.</p><p>Examples (Equity/Debt/Gold): 70/15/15, 40/50/10, 60/25/15.</p><p><b>Diversification</b> reduces risk by spreading across instruments, industries and asset classes that react differently to the same event. It gives <b>no guarantee against loss</b>, but is the key to long-term goals.</p>`,`Don't put all your eggs in one basket.`),
C('Three pillars & returns',`<ul><li><b>Safety</b>: is your principal and return protected?</li><li><b>Liquidity</b>: how easily can you encash at fair value?</li><li><b>Return</b>: income (interest/dividend) and/or capital appreciation.</li></ul><p>Example: 100 shares bought at ₹50 (₹5,000) sold at ₹65 (₹6,500) → capital gain ₹1,500.</p>`),
C('Risk vs return',`<p>Risk = probability of loss relative to expected returns. Equities = high risk (depend on company performance and economy). Debt = relatively low risk. Government bonds are considered effectively "risk free".</p><ul><li>No such thing as a risk-free investment</li><li>Risk and return are a trade-off</li><li>Risk can't be eliminated but can be managed through diversification</li></ul>`)
],quiz:[
Q('Net worth is calculated as:',['Income − Expenses','Assets − Liabilities','Savings + Loans','Assets + Liabilities'],1,'Net worth = assets you own minus liabilities you owe.'),
Q('Which goal is SMART?',['I will save money','I will become a millionaire','I will save ₹50,000 every year for 10 years for my daughter\'s marriage','I will pay off most dues soon'],2,'It is specific, measurable, achievable and time-bound.'),
Q('Per the booklet, a medium-term goal is typically:',['Under 3 months','1 to 8 years','8+ years','Retirement only'],1,'Short: months to 1 yr. Medium: 1–8 yrs. Long: 8+ yrs.'),
Q('Diversification:',['Guarantees no loss','Reduces risk by spreading investments','Means investing only in equity','Removes inflation'],1,'It reduces risk but does not guarantee against loss.'),
Q('The three pillars of investment are:',['Tax, loan, insurance','Safety, liquidity, return','Equity, debt, gold','Income, rent, profit'],1,'Safety, liquidity and return influence investment decisions.'),
Q('You buy 100 shares at ₹50 and sell at ₹65. Your capital gain is:',['₹500','₹1,000','₹1,500','₹6,500'],2,'(65 − 50) × 100 = ₹1,500.'),
Q('Which asset class is considered relatively low risk?',['Equity shares','Debt instruments','Derivatives','Unregistered schemes'],1,'Debt is relatively low risk; government bonds are effectively risk-free.')
]},

{id:'fe4',t:'Banking & Savings Products',e:'🏦',src:'Booklet Ch 4 (A–F)',cards:[
C('Why keep money in banks?',`<p>Cash at home is <b>unsafe</b> (theft, calamities), loses <b>growth opportunity</b> (no interest) and gives <b>no/low credit eligibility</b>.</p><p>Commercial banks are regulated by the <b>RBI</b>, face mandatory inspections and audits. Deposits are lower risk and valued for <b>liquidity and safety</b>. You can get a loan against an FD up to <b>75–90%</b> of the deposit.</p>`),
C('Deposit insurance & KYC',`<p>Central Government deposit insurance covers deposits up to <b>₹5 lakh per customer per bank</b>.</p><p><b>KYC</b> = Know Your Customer. Documents: photograph, proof of identity (PAN, Aadhaar), proof of address (electricity bill, driving licence, passport, Aadhaar).</p>`,`Booklet figures date from 2020. Check RBI for current rules.`),
C('Types of bank accounts',`<ul><li><b>Savings Bank</b>: low interest, highly liquid, ATM access. No TDS on SB interest but it's taxable. Minors can have accounts via guardian (above 10 years: net banking, ATM card, cheque book).</li><li><b>BSBDA</b>: zero-balance, for financial inclusion; free ATM card and passbook; can't hold another savings account in that bank.</li><li><b>Fixed Deposit</b>: fixed term, fixed rate; TDS beyond a limit; senior citizens may get extra interest.</li><li><b>Recurring Deposit</b>: fixed monthly amounts; higher interest than savings.</li><li><b>Special Bank Term Deposit</b>: 80C relief, <b>5-year lock-in</b>, no premature withdrawal or loan.</li></ul>`),
C('Digital fund transfers',`<ul><li><b>NEFT</b>: no min/max limit; takes a few hours to credit.</li><li><b>RTGS</b>: high-value; real-time, completed instantly.</li><li><b>IMPS</b>: instant; account no. + IFSC (or MMID, a 7-digit number, on mobile banking).</li><li><b>UPI</b>: instant via smartphone using VPA; <b>24×7</b>.</li></ul><p>IFSC = unique code per bank branch.</p>`),
C('New categories of banks',`<ul><li><b>Payment Bank</b>: savings/current accounts, accepts demand deposits but not recurring/fixed deposits; ATM/debit cards but not credit cards; <b>cannot give loans</b>.</li><li><b>Small Finance Bank</b>: small deposits and small loans to unserved/underserved sections, small businesses, farmers.</li><li><b>Business Correspondent</b>: bank's representative reaching remote customers for account opening, deposits, transfers, etc.</li></ul>`)
],quiz:[
Q('Deposit insurance (per booklet) covers up to:',['₹1 lakh','₹2 lakh','₹5 lakh per customer per bank','₹10 lakh'],2,'₹5 lakh per customer in that particular bank.'),
Q('A loan against an FD can be up to roughly:',['25%','50%','75–90%','150%'],2,'Banks give loans against FDs up to 75–90% of the deposit.'),
Q('Which transfer works 24×7 in real time via VPA?',['NEFT','RTGS','UPI','Cheque'],2,'UPI offers 24×7 instant transfer using a Virtual Payment Address.'),
Q('Special Bank Term Deposit has a lock-in of:',['1 year','3 years','5 years','10 years'],2,'5-year lock-in with Section 80C relief.'),
Q('A Payment Bank CANNOT:',['Offer savings accounts','Issue debit cards','Give loans','Accept demand deposits'],2,'Payment banks cannot lend, and can\'t accept fixed/recurring deposits.'),
Q('BSBDA stands out because it is:',['Zero-balance','High-interest','For companies only','Lock-in 5 yrs'],0,'Basic Savings Bank Deposit Account needs no minimum balance.')
]},

{id:'fe5',t:'Cards, Digital Safety & RBI',e:'💳',src:'Booklet Ch 4 (F–K)',cards:[
C('Digital payment Do\'s & Don\'ts',`<p><b>Do</b>: password-protect devices and change passwords regularly; visit your bank's secure site directly; log out after use; update the banking app and phone; report suspected unauthorised transactions immediately (within <b>3 working days</b>).</p><p><b>Don't</b>: save mobile banking login on the phone; use net banking on unsecured Wi-Fi (railway stations, airports, cyber-cafés); leave a logged-in handset unattended; download apps from untrustworthy sources; ignore statements.</p>`),
C('Credit card vs Debit card',`<ul><li><b>Source of funds</b>: Credit = lending bank's credit facility. Debit = your own savings/current account.</li><li><b>Interest</b>: Credit = charged if not paid on time. Debit = none.</li><li><b>Credit history</b>: relevant for credit cards, not for debit cards.</li><li><b>Issuer relationship</b>: Credit = no need for an account with the issuer. Debit = account with issuing bank is a must.</li></ul>`),
C('ATM card safety',`<ul><li>Change the PIN immediately; never write it down or share it</li><li>Prefer ATMs inside bank premises or with a 24×7 guard</li><li>Use the virtual keyboard online</li><li>Register for SMS alerts (banks may charge)</li><li>If the card is lost, tell the bank at once</li></ul><p>The bank has <b>no liability</b> if you hand your ATM card to someone else.</p>`),
C('Customer liability for unauthorised transactions',`<p>Per RBI: <b>zero liability</b> when the fraud is due to bank deficiency or contributory negligence by the bank. Also zero liability if the fault lies elsewhere in the system, provided you notify the bank within <b>3 days</b> of the alert. If the fraud is due to <b>your negligence</b>, you bear the entire loss until you report it.</p>`),
C('Reserve Bank of India',`<p>Central bank, established <b>1 April 1935</b> under the RBI Act. Formulates and monitors monetary policy, maintains price stability, regulates currency and credit, supervises banks, financial institutions and NBFCs, is banker to the Government and lender of last resort.</p>`)
],quiz:[
Q('Report an unauthorised transaction within:',['Same hour','3 working days','30 days','1 year'],1,'Report immediately or at least within three working days.'),
Q('A debit card requires:',['A credit history','An account with the issuing bank','No bank account','A loan'],1,'Debit cards need an account with the issuing bank.'),
Q('RBI was established in:',['1935','1947','1992','2014'],0,'1 April 1935.'),
Q('Customer has zero liability when:',['Customer shares PIN','Fraud arises from bank deficiency','Customer is negligent','Card handed to a friend'],1,'Bank-side deficiency means no customer liability.'),
Q('Which is a DON\'T for digital banking?',['Log out after transaction','Use unsecured public Wi-Fi for net banking','Update the app','Visit bank\'s secure website'],1,'Avoid net banking on unsecured Wi-Fi.'),
Q('RBI acts as:',['Stock exchange','Lender of last resort for banks','Mutual fund','Insurance regulator'],1,'It is lender of last resort and banker to the Government.')
]},

{id:'fe6',t:'Risks, Accounts & Primary Market',e:'⚠️',src:'Booklet Ch 5 (part 1)',cards:[
C('The seven risks',`<ol><li><b>Market/Systematic</b>: overall market and macro factors (bubbles, crashes)</li><li><b>Unsystematic</b>: a particular company or industry (new competitor, regulation, management change, product recall)</li><li><b>Inflation</b>: purchasing power falls</li><li><b>Liquidity</b>: can't sell/convert to cash quickly enough</li><li><b>Business</b>: business may stop operating</li><li><b>Volatility</b>: stock prices fluctuate even if the company isn't failing</li><li><b>Currency</b>: exchange-rate losses on foreign investments</li></ol>`),
C('Mitigating risk',`<ul><li><b>Asset allocation</b> and diversification across sectors and companies</li><li>Manage volatility through <b>SIPs</b> or buying equities in smaller lots over time</li><li>Understand company fundamentals</li><li>Ignore <b>rumours and unsolicited messages</b></li></ul><p>Securities market gains are taxable: short-term and long-term capital gains and dividends.</p>`),
C('Three accounts needed',`<ul><li><b>Savings bank account</b></li><li><b>Trading account</b> with a SEBI registered stock broker (to buy/sell on exchange)</li><li><b>Demat account</b> with a SEBI recognised Depository Participant (DP) to hold securities electronically</li></ul><p>Two depositories: <b>NSDL</b> and <b>CDSL</b>.</p>`),
C('Primary market & IPO',`<p>When a company issues new stocks/bonds publicly for the first time (often an <b>IPO</b>). SEBI examines the prospectus. Companies hire <b>merchant bankers</b> to prepare the prospectus and handle compliance, allotment and listing.</p>`),
C('ASBA and UPI in IPOs',`<p><b>ASBA</b> = Application Supported by Blocked Amount. For all investors in public issues since <b>1 May 2010</b>. Your bank blocks the application money in your account; the blocked amount <b>keeps earning interest</b>; it is debited only if shares are allotted, otherwise released. No refund worries.</p><p><b>UPI in ASBA</b>: create a UPI ID and PIN; funds are blocked via a mandate request; eases the process and reduces listing time.</p>`)
],quiz:[
Q('Risk specific to one company or industry is:',['Systematic','Unsystematic','Currency','Inflation'],1,'Unsystematic risk is company/industry specific.'),
Q('The three accounts needed for equity investing are:',['Savings, trading, demat','Current, loan, demat','Savings, FD, RD','Trading, PPF, NPS'],0,'Bank (savings), trading and demat accounts.'),
Q('In ASBA, money is:',['Sent to the company immediately','Blocked in your account and debited only on allotment','Paid in cash','Never refunded'],1,'It stays in your account, keeps earning interest, and is released if no allotment.'),
Q('Which risk is managed by SIP / buying in smaller lots?',['Currency','Volatility','Business','Liquidity'],1,'SIPs help manage volatility risk.'),
Q('Who prepares the prospectus and handles listing compliance for an issuer?',['RBI','Merchant bankers','Depositories','Brokers'],1,'Merchant bankers act on behalf of the company.'),
Q('Depositories in India are:',['BSE & NSE','NSDL & CDSL','SEBI & RBI','MCX & NCDEX'],1,'NSDL and CDSL.'),
Q('Currency risk affects investors who:',['Only buy gold','Hold foreign-currency investments','Use UPI','Hold FDs'],1,'It arises from exchange-rate movements.')
]},

{id:'fe7',t:'Secondary Market, KYC & Settlement',e:'📈',src:'Booklet Ch 5 (part 2)',cards:[
C('Secondary market',`<p>Where securities are traded <b>after</b> being issued in the primary market. Major SEBI-recognised exchanges: <b>BSE</b> and <b>NSE</b>. Anyone can buy at the prevailing price, so research the company's background, prospects and financial strength first.</p>`),
C('KYC',`<p>Mandatory under the <b>Prevention of Money Laundering Act, 2002</b>. Submit Officially Valid Documents (OVDs): PAN, Aadhaar, passport, voter ID, driving licence. Can be done online via <b>Aadhaar e-KYC</b> (investor enters Aadhaar number, receives OTP, details come from UIDAI) or offline.</p><p>KYC is a <b>one-time</b> exercise, valid across intermediaries (broker, DP, mutual fund).</p>`),
C('Placing orders',`<p>Via broker's website/online account, mobile app, phone (Call & Trade) or visiting the office. <b>Always trade only through a SEBI registered stock broker.</b></p>`),
C('Trading & settlement cycle',`<p>Trading happens on weekdays except exchange holidays. Buyer pays the broker before the <b>pay-in day</b>; seller delivers shares to the broker's demat before pay-in.</p><ul><li><b>Pay-in</b>: broker pays funds/delivers securities to the exchange</li><li><b>Pay-out</b>: exchange pays funds/securities to the broker</li><li>Booklet: <b>T+2</b> rolling settlement (T = trade day), so a Monday trade settles Wednesday. Broker must pay out to client within <b>24 hours</b> of pay-out.</li></ul>`,'','📌 Update since 2020: Indian equity markets moved to T+1 settlement (fully by Jan 2023). The exam-style answer from this booklet is T+2, but real-world today is T+1.'),
C('Margin and pledge',`<p>Margin = the percentage of the price paid upfront; the rest by the pay-in date. Or pay the full price via <b>early pay-in</b>. Margin can be cash, FDs, bank guarantees, securities, MF units, government securities, T-bills (demat).</p><p>Securities as margin only through a <b>margin pledge</b> created in the client's demat account, via instruction in physical form or electronically via <b>SPEED-e (NSDL)</b> / <b>Easiest (CDSL)</b>.</p>`)
],quiz:[
Q('KYC is mandatory under:',['Companies Act 2013','Prevention of Money Laundering Act 2002','SEBI Act 1992','Depositories Act 1996'],1,'PMLA 2002 and its Rules.'),
Q('Per the booklet, settlement cycle is:',['T+0','T+1','T+2','T+5'],2,'T+2 rolling (note that markets have since moved to T+1).'),
Q('Pay-out day is when:',['Investor pays broker','Exchange pays funds/securities to the broker','KYC is done','IPO opens'],1,'Pay-out: exchange → broker.'),
Q('Securities given as margin must be:',['Handed physically','Pledged via margin pledge','Sold','Gifted'],1,'Through a margin pledge in the client\'s demat account.'),
Q('KYC needs to be done:',['For every broker separately','Only once; valid across intermediaries','Every year','Only for IPOs'],1,'It is a one-time exercise valid across intermediaries.'),
Q('Orders for shares should be placed through:',['Anyone online','A SEBI registered stock broker','A friend','Any bank clerk'],1,'Always use a SEBI registered broker.')
]},

{id:'fe8',t:'Demat, Mutual Funds & SIP',e:'🧺',src:'Booklet Ch 5 (part 3)',cards:[
C('Contract note',`<p>Legal evidence of the trade: securities, price, time, brokerage. Physical or electronic (electronic needs your specific authorisation and email; digitally signed and encrypted).</p>`),
C('Basic Services Demat Account (BSDA)',`<p>For retail investors to cut demat costs. Benefits: nil/low AMC, free periodic statements, 2 free physical statements, at least 2 Delivery Instruction Slips.</p><table><tr><th>Debt holdings</th><th>Equity holdings</th><th>AMC</th></tr><tr><td>Up to ₹1,00,000</td><td>Up to ₹50,000</td><td>NIL</td></tr><tr><td>₹1,00,001–2,00,000</td><td>₹50,001–2,00,000</td><td>Max ₹100</td></tr><tr><td>&gt; ₹2,00,000</td><td>&gt; ₹2,00,000</td><td>Regular charges</td></tr></table>`),
C('Mutual funds: what and why',`<p>A pool of money from many investors invested in stocks, bonds, money-market instruments etc. Must be registered with SEBI.</p><ul><li>Professional management</li><li>Diversification</li><li>Economy of scale</li><li>Liquidity</li><li>Simplicity (small minimums)</li><li>Tax benefits differ by category</li></ul>`),
C('Five categories',`<ol><li><b>Equity</b> schemes</li><li><b>Debt</b> schemes</li><li><b>Hybrid</b> (two or more asset classes)</li><li><b>Solution-oriented</b> (retirement, child education)</li><li><b>Other</b> (index funds, sectoral, etc.)</li></ol><p>Risk-o-meter levels: Low, Low to Moderate, Moderate, Moderately High, High, Very High.</p>`),
C('SIP, SWP, STP',`<p><b>SIP</b>: invest a fixed sum at regular intervals (weekly/monthly/quarterly), from as low as <b>₹500</b>. Benefits: discipline, no need to time the market, rupee cost averaging, compounding, light on the wallet.</p><ul><li><b>SWP</b>: withdraw fixed amounts regularly</li><li><b>STP</b>: transfer funds from one scheme to another regularly</li></ul>`)
],quiz:[
Q('BSDA has NIL AMC when equity holdings are up to:',['₹10,000','₹50,000','₹1,00,000','₹2,00,000'],1,'Up to ₹50,000 equity (and ₹1,00,000 debt).'),
Q('SIP can start from as low as:',['₹100','₹500','₹5,000','₹25,000'],1,'Booklet says ₹500.'),
Q('Which is NOT one of the five MF categories?',['Equity','Hybrid','Solution oriented','Commodity futures'],3,'Equity, Debt, Hybrid, Solution-oriented, Other.'),
Q('STP means:',['Withdraw regularly','Transfer from one scheme to another regularly','Single transaction plan','Stock transfer permit'],1,'Systematic Transfer Plan.'),
Q('A contract note is:',['A marketing flyer','Legal evidence of a trade','A loan form','An insurance policy'],1,'It contains securities, price, time, brokerage.'),
Q('The Risk-o-meter has ___ levels.',['3','4','5','6'],3,'Low → Very High: six levels.')
]},

{id:'fe9',t:'Commodity Derivatives',e:'🌾',src:'Booklet Ch 5 (part 4)',cards:[
C('Commodities & price risk',`<p>Commodities: agricultural (food and non-food crops), non-agricultural (metals, energy, polymers) and others (cattle, juices). Major groups: edible oilseeds, food grains, bullion (gold, silver), metals & energy, spices, fibres, others.</p><p><b>Commodity price risk</b>: price uncertainty hurting producers and users (steel prices ↑ → car costs ↑). Drivers: politics/regulation, season, weather, technology, market.</p>`),
C('Hedging and benefits',`<p><b>Hedging</b> = protecting against price risk. A hedge guarantees a consumer supply at a set price and a producer a known price.</p><ul><li><b>Price discovery</b> for a future date</li><li><b>Price risk management</b>: lock in profit margin</li></ul>`),
C('Exchanges',`<ul><li><b>MCX</b>: mostly non-agricultural (gold, silver, aluminium, copper, nickel, lead, zinc, crude, natural gas)</li><li><b>NCDEX</b>: mostly agricultural (pulses, cereals, sugar)</li></ul><p>Regulated by SEBI; settlement guaranteed by the exchange/clearing house.</p>`),
C('Forwards, futures, options',`<ul><li><b>Forward</b>: private OTC agreement to buy/sell at a fixed price later</li><li><b>Futures</b>: standardised, exchange-traded, guaranteed by the clearing house. Buyer = long, seller = short.</li><li><b>Options</b>: right but not obligation. <b>Call</b> = right to buy; <b>Put</b> = right to sell; buyer pays a <b>premium</b>.</li></ul><p>F&amp;O is generally cash-settled and riskier because it is time dependent.</p>`),
C('Farmers in commodity markets',`<p>Farmers form a society/trust/FPO → deposit produce in the exchange warehouse → quality assayed → exchange issues a <b>warehouse receipt</b> (loans possible against it) → farmers place a bid at the desired price → deliver on the exchange platform → funds paid on satisfactory delivery.</p>`)
],quiz:[
Q('Hedging means:',['Speculating','Protecting against price risk','Avoiding taxes','Delivering late'],1,'A hedge locks a price to offset adverse movement.'),
Q('Exchange mainly for agricultural commodities:',['MCX','NCDEX','BSE','NSE'],1,'NCDEX = agri; MCX = non-agri.'),
Q('A put option gives the right to:',['Buy','Sell','Neither','Borrow'],1,'Put = right to sell; Call = right to buy.'),
Q('Futures differ from forwards as they are:',['Private','Standardised and exchange traded','Not enforceable','Only for farmers'],1,'Forwards are OTC; futures are exchange-traded.'),
Q('Buyer of an option pays a:',['Margin refund','Premium','Dividend','Coupon'],1,'Option buyers are charged a premium.'),
Q('A farmer gets a ___ after depositing produce in the exchange warehouse.',['Demat statement','Warehouse receipt','Contract note','PRAN'],1,'Loans can be obtained against it.')
]},

{id:'fe10',t:'Do\'s & Don\'ts of Investing',e:'✅',src:'Booklet Ch 5 (end)',cards:[
C('Do\'s',`<ul><li>Consult a SEBI-registered Investment Adviser</li><li>Invest as per your objective and risk appetite</li><li>Insist on a valid <b>contract note within 24 hours</b>; track your demat portfolio</li><li>Read all documents before signing; note all charges/brokerage</li><li>Keep records of signed documents, statements, contract notes, payments</li><li>Pay only via <b>banking channels</b></li><li>Keep your address, bank, email, mobile updated</li><li>Use <b>nomination</b>; multiple nominations allowed in demat</li><li>Regularly check SMS/email from the exchange</li></ul>`),
C('Don\'ts (part 1)',`<ul><li><b>Don't borrow money</b> for investment</li><li>Don't deal with unregistered brokers/intermediaries</li><li>Don't pay more than the agreed brokerage</li><li>Don't sign any <b>blank form or Delivery Instruction Slip</b></li><li>Don't issue a <b>general PoA</b> in favour of broker/DP; if needed, make a very specific one</li></ul>`),
C('Don\'ts (part 2)',`<ul><li><b>Dabba trading is illegal</b>: informal cash trading among traders betting on price fluctuations</li><li>Don't act on <b>hot tips</b>; spreading them is illegal. Report to SEBI.</li><li>Never share your online account password</li><li>Don't fall for Ponzi, unregistered chit funds, collective investment or deposit schemes</li><li>Strike off blank spaces in KYC documents</li><li>Don't opt for digital contracts if you're not familiar with computers</li></ul>`)
],quiz:[
Q('A contract note should reach you within:',['24 hours','7 days','30 days','At month end'],0,'Insist on contract note within 24 hours of the trade.'),
Q('Dabba trading is:',['Legal and safe','Illegal informal trading outside exchanges','A mutual fund type','A tax saving option'],1,'It offers no safe, guaranteed exchange trades.'),
Q('You should NOT:',['Pay through banking channels','Sign blank forms/DIS','Use nomination','Keep records'],1,'Never sign blank forms or DIS.'),
Q('Regarding PoA, the booklet advises:',['Issue a general PoA to the broker','Never use any PoA','If needed, issue a very specific one','Give it to friends'],2,'Avoid general PoA; be specific.'),
Q('Hot tips are:',['A reliable research source','To be reported if spread illegally; don\'t base decisions on them','Mandatory reading','Issued by SEBI'],1,'Disseminating hot tips is illegal.'),
Q('Borrowing money to invest is a:',['Do','Don\'t','Requirement','Tax benefit'],1,'Don\'t borrow money for investment.')
]},

{id:'fe11',t:'Insurance',e:'☂️',src:'Booklet Ch 6',cards:[
C('What is insurance?',`<p>A form of <b>risk management</b>: a promise of compensation for specific potential future losses in exchange for a periodic payment called <b>premium</b>. The company = <b>insurer</b>; the buyer = <b>insured / policy holder</b>; the contract = <b>policy</b>.</p>`),
C('Life insurance types',`<ul><li><b>Term</b>: nominees receive the "Sum Assured" if you die within the term</li><li><b>Endowment</b>: lump sum on maturity or death; typical maturities 10/15/20 years</li><li><b>Whole life</b>: active as long as you pay premiums</li><li><b>Unit Linked (ULIP)</b>: part of premium for cover, the rest invested in equity/debt</li></ul>`),
C('General insurance types',`<ul><li><b>Personal accident</b>: injury, disability or death caused solely by accident</li><li><b>Motor</b>: cars, trucks, motorcycles</li><li><b>Health</b>: medical and surgical expenses</li><li><b>Travel</b>: lost luggage, cancellation, medical costs abroad (emergency medical, death/disability, liability, luggage)</li><li><b>Property</b>: homeowner's, renters, flood, earthquake</li><li><b>Group</b>: covers a defined group (employees, society members)</li></ul>`),
C('IRDAI',`<p>The <b>Insurance Regulatory and Development Authority of India</b> regulates the sector, protects policyholders' interests and ensures systematic growth.</p>`)
],quiz:[
Q('The periodic payment for insurance is called:',['Premium','Principal','Coupon','Margin'],0,'Premium.'),
Q('Which combines insurance with investment?',['Term','ULIP','Motor','Travel'],1,'Unit Linked Insurance Plans invest part of the premium.'),
Q('Term insurance pays the sum assured:',['Always at term end','To nominees on death in the term','On every birthday','Never'],1,'On unfortunate demise during the policy term.'),
Q('The insurance regulator is:',['SEBI','RBI','IRDAI','PFRDA'],2,'IRDAI.'),
Q('A policy covering employees of an employer is:',['Group insurance','Whole life','Motor','Endowment'],0,'Group insurance covers a defined group.')
]},

{id:'fe12',t:'Pension & Retirement',e:'🧓',src:'Booklet Ch 7 (part 1)',cards:[
C('Pension and pensioners',`<p>Pension = regular payment after retirement. Schemes let you accumulate savings and receive regular income via an <b>annuity plan</b>.</p><ul><li>No need for a separate account; can transfer to another branch/bank</li><li>Submit the <b>Life Certificate</b> in <b>November</b> each year, or use digital <b>Jeevan Pramaan</b> (Aadhaar + mobile)</li></ul><p>Old/sick/incapacitated persons can withdraw using thumb impression with two independent witnesses known to the bank.</p>`),
C('National Pension System (NPS)',`<p>Open to all citizens (18–60), voluntary since 1 May 2009. Unique <b>PRAN</b> for life, usable anywhere in India.</p><table><tr><th></th><th>Tier I</th><th>Tier II</th></tr><tr><td>Type</td><td>Mandatory retirement account</td><td>Voluntary savings</td></tr><tr><td>Eligibility</td><td>All citizens</td><td>Anyone with an active Tier I</td></tr><tr><td>Bank account</td><td>Not mandatory</td><td>Mandatory</td></tr><tr><td>Withdrawal</td><td>Restricted, as per conditions</td><td>Free, any time</td></tr><tr><td>Fund transfer</td><td>Not possible</td><td>Can transfer Tier II → Tier I</td></tr><tr><td>Tax benefit</td><td>Yes</td><td>No</td></tr></table>`),
C('NPS investment options',`<ul><li><b>E</b> Equity: high return, high risk</li><li><b>C</b> Corporate bonds: medium</li><li><b>G</b> Government securities: low</li><li><b>A</b> Alternative investments (CMBS, MBS, REITs, AIFs, InvITs): high risk; not for Tier II</li></ul><p><b>Active Choice</b>: you pick; equity ≤ <b>75%</b>, A ≤ <b>5%</b>. <b>Auto Choice</b>: lifecycle fund; equity falls and safer assets rise with age.</p>`),
C('Exit from NPS',`<ul><li><b>Before 60</b>: only 20% can be withdrawn; 80% must buy an annuity</li><li><b>60–70</b>: up to 60% withdrawn; at least 40% annuity</li><li><b>On death</b>: nominee can withdraw everything at once</li></ul><p>Regulator: <b>PFRDA</b>.</p>`),
C('Retirement planning',`<ul><li>Start early (age 25 → 35 years to invest)</li><li>Plan wisely: set aside for medical and emergencies</li><li>Track and review regularly</li><li><b>Don't dip into retirement savings</b> pre-retirement</li></ul>`)
],quiz:[
Q('Life certificate for pensioners should be submitted in:',['January','April','November','December 31 only'],2,'November each year (or via Jeevan Pramaan).'),
Q('NPS Tier II account:',['Is mandatory','Is voluntary with no tax benefit','Has lock-in until 60','Needs no Tier I'],1,'Tier II is voluntary savings without tax benefit.'),
Q('In Active Choice, maximum equity allocation is:',['50%','60%','75%','100%'],2,'Equity ≤ 75%; A ≤ 5%.'),
Q('Exiting NPS before 60, you may withdraw:',['100%','80%','50%','20%'],3,'Only 20% lump sum; 80% buys an annuity.'),
Q('The pension regulator is:',['IRDAI','PFRDA','SEBI','NABARD'],1,'PFRDA.')
]},

{id:'fe13',t:'Estate Planning',e:'📜',src:'Booklet Ch 7 (part 2)',cards:[
C('What is estate planning?',`<p>Planning during your lifetime so assets pass to beneficiaries smoothly and cheaply after death. Making a <b>Will</b> is essential.</p>`),
C('Will',`<p>A written legal declaration for distributing assets after death.</p><ol><li>List movable and immovable assets</li><li>Decide who gets what</li><li>Name the executor</li><li>Preferably get it witnessed by a doctor and lawyer</li><li>Registration is <b>not compulsory but preferable</b></li><li>Can be on plain paper</li></ol><p><b>Without a Will</b>: distribution by personal laws, possible expensive litigation, long and costly succession disputes.</p>`),
C('Nomination',`<p>A nominee is a <b>custodian</b> of the money on the account holder's death, <b>not the owner</b>. Example: Suresh nominates Ramesh for his FD; Ramesh gets the money but must transfer it to Suresh's legal heirs. Not mandatory for demat, but advisable.</p>`),
C('Power of Attorney',`<p>Legal document letting another person act for you. <b>Principal</b> = giver; <b>agent</b> = receiver.</p><ul><li><b>General PoA</b>: agent can do anything the principal could do</li><li><b>Special PoA</b>: limited powers, a specific transaction</li></ul>`),
C('After death',`<p>Legal heirs approach banks, depositories, MFs and insurers with the <b>death certificate</b> and <b>legal heir certificate</b>. With a Will, assets follow the Will; without one, only to legal heirs.</p>`)
],quiz:[
Q('A nominee is legally:',['Full owner','Custodian of the money','Executor','Auditor'],1,'Nominee holds it as custodian; legal heirs ultimately get it.'),
Q('Registration of a Will is:',['Compulsory','Not compulsory but preferable','Illegal','Required for FD only'],1,'Preferable but not compulsory.'),
Q('A special PoA gives the agent:',['Unlimited powers','Limited powers for specific tasks','No powers','Ownership'],1,'General = anything; special = specific.'),
Q('Without a Will, assets pass:',['As per personal laws / legal heirs','To the government','To the nominee as owner','To the bank'],0,'Per personal laws, which can mean litigation.'),
Q('Heirs claiming assets present:',['Salary slips','Death certificate + legal heir certificate','Only PAN','Nothing'],1,'Both certificates are presented.')
]},

{id:'fe14',t:'Borrowing',e:'🏠',src:'Booklet Ch 8',cards:[
C('Borrowing basics',`<p>Borrowing = taking money and repaying over time, used when savings are inadequate. <b>EMI</b> (Equated Monthly Instalment) is a popular repayment mode.</p><p><b>Collateral</b> = asset pledged as security; lender can seize it if you default. Lender's claim = <b>lien</b>.</p>`),
C('Loan types',`<ul><li><b>Personal</b>: any purpose, no collateral</li><li><b>Vehicle</b>: new or used, personal or commercial</li><li><b>Education</b>: need an admission offer first</li><li><b>Gold</b>: gold as security</li><li><b>Housing</b>: construction, renovation, extension, buying property/land</li><li><b>Agriculture</b>: farm operations, horticulture, sericulture</li><li><b>Consumer durable</b>: TV, fridge etc.</li></ul><p>Documents: ID proof, address proof, 3 months' bank statement, 3 months' salary slips, 2 photos, collateral proofs.</p>`),
C('5 Cs of credit',`<ul><li><b>Capacity</b> to repay</li><li><b>Character</b> (trustworthiness)</li><li><b>Capital</b> you have at risk</li><li><b>Collateral</b></li><li><b>Conditions</b> (purpose of the loan)</li></ul>`),
C('Credit score & bureaus',`<p>Lenders first check your <b>credit score and report</b>. A low score may mean early rejection; a high score gets the application reviewed. <b>CIBIL</b> is India's first credit information company; bureaus are licensed by RBI under the CIC (Regulation) Act 2005 and must give <b>one free full credit report per year</b>. The decision to lend rests solely with the lender.</p>`),
C('Avoid the debt trap',`<ul><li>Don't buy more than you can afford; avoid "want" items</li><li>Longest tenure isn't necessarily best</li><li>Credit cards are for payment, not borrowing; never treat as free money</li><li>Stop debt-causing activities; save more</li><li>A debit card eliminates overspending risk</li><li>Spend within your means</li></ul>`)
],quiz:[
Q('A lender\'s claim on a borrower\'s collateral is a:',['Premium','Lien','Coupon','Pledge note'],1,'Lien.'),
Q('Which loan needs no collateral?',['Personal loan','Gold loan','Housing loan','Vehicle loan (secured)'],0,'Personal loans are unsecured.'),
Q('Which is NOT one of the 5 Cs?',['Capacity','Character','Currency','Conditions'],2,'Capacity, Character, Capital, Collateral, Conditions.'),
Q('A free full credit report is given to consumers:',['Monthly','Once every year','Never','Every 5 years'],1,'RBI requires one free report a year.'),
Q('Credit cards should be used:',['As free money','To facilitate payment, not borrow','To avoid saving','For gambling'],1,'Use them for payment convenience.')
]},

{id:'fe15',t:'Government Schemes',e:'🇮🇳',src:'Booklet Ch 9',cards:[
C('Savings & small deposits',`<ul><li><b>Sukanya Samriddhi</b>: girl child ≤ 10 years; up to two girls (three for twins); 80C; withdrawal for higher education/marriage after 18</li><li><b>Kisan Vikas Patra</b>: doubles investment over time; min ₹1,000 in multiples of ₹100; from post office</li><li><b>PPF</b>: tax-free; post office or bank; <b>one account, no joint accounts</b>; 80C; loans possible</li><li><b>NSC</b>: tax saving; post office; joint allowed; 80C</li></ul>`),
C('PMJDY',`<p>Launched <b>August 2014</b> for financial inclusion. Zero-balance account, RuPay debit card, accident insurance, overdraft (one account per household), mobile banking, Direct Benefit Transfer, access to pension and insurance.</p>`),
C('Insurance schemes',`<ul><li><b>PMSBY</b>: accident cover; ages <b>18–70</b>; auto-debit premium</li><li><b>PMJJBY</b>: life cover; ages <b>18–50</b></li><li><b>Ayushman Bharat (PM-JAY)</b>: free hospital treatment for eligible poor/deprived families, no limit on family size</li><li><b>PMFBY</b>: crop insurance; compulsory for farmers with institutional loans; post-harvest losses covered up to 14 days</li></ul>`),
C('Pension & borrowing schemes',`<ul><li><b>Atal Pension Yojana</b>: unorganised sector; ages <b>18–40</b>; exit before 60 generally not permitted</li><li><b>Vidyalakshmi portal</b>: single form for education loans from multiple banks</li><li><b>PM Awas Yojana (CLSS)</b>: interest subsidy for first-time home buyers</li><li><b>PM MUDRA</b>: business loans: Shishu, Kishor, Tarun</li><li><b>Stand-Up India</b>: SC/ST and/or women entrepreneurs above 18</li></ul>`)
],quiz:[
Q('PMJJBY provides life cover for ages:',['18–40','18–50','18–70','5–15'],1,'PMJJBY 18–50; PMSBY 18–70.'),
Q('PPF allows:',['Joint accounts','Only one account per citizen','Unlimited accounts','No tax benefit'],1,'One account, no joint.'),
Q('MUDRA loan categories include:',['Gold, Silver, Bronze','Shishu, Kishor, Tarun','Small, Medium, Large','A, B, C'],1,'Shishu, Kishor, Tarun.'),
Q('Sukanya Samriddhi account is for a girl aged:',['≤ 10 years','≤ 18 years','≥ 21 years','Any'],0,'Opened by guardian where the child is 10 or younger.'),
Q('Atal Pension Yojana joining age:',['18–40','25–60','40–70','Any'],0,'18–40 years.')
]},

{id:'fe16',t:'Tax Saving',e:'🧾',src:'Booklet Ch 10',cards:[
C('Income tax basics',`<p>Governed by the <b>Income Tax Act, 1961</b>. Year runs 1 April–31 March. The year income is earned = <b>Previous Year</b>; the year it is taxed = <b>Assessment Year</b>. Payable by individuals, HUFs, AOPs, BOIs, companies, firms, etc.</p>`),
C('Key deductions',`<ul><li><b>80C</b>: life insurance, PF, ELSS, 5-year bank deposit, NPS Tier I, NSC, housing loan principal</li><li><b>80CCD(1B)</b>: NPS investment, over and above 80C</li><li><b>80D</b>: medical insurance for self, spouse, dependents</li><li><b>80G</b>: donations</li><li><b>80TTA</b>: interest on savings bank, post office or co-operative bank accounts; only individual/HUF; subject to limits</li><li><b>Section 24</b>: interest on housing loan for acquisition, construction or repair; applies to loans taken after 1 April 1999</li></ul>`,'','📌 Rules and regimes change every Budget. Booklet details are from 2020; check the current Income Tax rules.'),
C('Filing',`<p>Booklet: last date for individuals to file ITR is <b>31 July</b> each financial year, subject to change by Government.</p>`)
],quiz:[
Q('Year in which income is earned is called:',['Assessment Year','Previous Year','Fiscal Year only','Tax Year'],1,'Previous Year; taxed in Assessment Year.'),
Q('NPS extra deduction over 80C falls under:',['80D','80G','80CCD(1B)','80TTA'],2,'Section 80CCD(1B).'),
Q('Which section covers medical insurance premium?',['80C','80D','80G','24'],1,'80D.'),
Q('Housing loan interest deduction is in:',['Section 24','80G','80TTA','80D'],0,'Section 24.')
]},

{id:'fe17',t:'Ponzi Schemes & Advisers',e:'🚨',src:'Booklet Ch 11',cards:[
C('How a Ponzi scheme works',`<p>A fraudulent investment promising high returns; returns to earlier investors are paid from <b>later investors' money</b>, not real profit. It needs an ever-increasing inflow and collapses when new money slows. The promoter often vanishes with the remaining money. Named after Charles Ponzi.</p>`),
C('How to spot one',`<ul><li><b>High returns with little/no risk</b></li><li><b>Overly consistent returns</b></li><li><b>Unregistered investments</b></li><li><b>Unlicensed sellers</b></li><li><b>Non-transparent disclosure</b> (can't get full information; statement errors)</li><li><b>Difficulty receiving payments</b> (offered higher returns to stay invested)</li></ul><p>Indian examples cited: <b>Sharada chit fund</b> (West Bengal) and <b>Sahara</b> illegal fund mobilisation.</p>`),
C('Types of fraud',`<ul><li><b>Mass marketing fraud</b>: fake emails/links from "legitimate" companies</li><li><b>Lottery scam</b>: pay a fee to claim a prize</li><li><b>Investment fraud</b>: recruit new members; promoters vanish</li><li><b>Credit/debit card fraud</b>: never share your PIN</li><li><b>Affinity fraud</b>: trust exploited within religious/social groups</li></ul>`),
C('Unregistered Investment Advisers',`<p>Advisers must be registered with SEBI under the <b>SEBI (Investment Advisers) Regulations, 2013</b>. It is <b>illegal</b> to advise for a fee without registration. Advisers should only advise, not handle cash or securities.</p><p>Malpractices: assured returns, exorbitant fees, mis-selling against risk profile, trading on behalf of clients, upgrading to riskier products without consent, poor service/refund issues.</p>`),
C('Do\'s & Don\'ts with advisers',`<p><b>Do</b>: deal with registered IAs, check registration number, pay only advisory fees via banking channels with receipts, ask for risk profiling, get terms in writing, report assured-return offers to SEBI.</p><p><b>Don't</b>: deal with unregistered entities, give them your money to invest, fall for assured returns or stock tips, act only on phone calls/messages, be swayed by discounts or gifts.</p>`)
],quiz:[
Q('In a Ponzi scheme, early investors\' returns come from:',['Real profits','Later investors\' money','Government grants','Stock dividends'],1,'It is a fraud paid from new investors\' funds.'),
Q('Red flag:',['Registered, transparent scheme','Guaranteed high return with little risk','Moderate, variable returns','Written terms'],1,'Higher return = higher risk; guarantees are suspicious.'),
Q('An investment adviser should NOT:',['Charge advisory fee','Handle your cash/securities','Do risk profiling','Provide written terms'],1,'They should limit themselves to advice.'),
Q('Which regulation registers investment advisers?',['SEBI (IA) Regulations 2013','Companies Act 2013','RBI Act','Depositories Act'],0,'SEBI (Investment Advisers) Regulations, 2013.'),
Q('"Affinity fraud" exploits:',['Credit card limits','Trust within a group','Lottery tickets','Margin pledges'],1,'Fraudsters win trust via shared causes or communities.')
]},

{id:'fe18',t:'Grievances, Regulators & SEBI',e:'📞',src:'Booklet Ch 12–15',cards:[
C('SCORES',`<p><b>SEBI COmplaints REdress System</b> (scores.gov.in or mobile app). First approach the company/exchange/broker. If unresolved, file on SCORES within <b>3 years</b> of the cause. Register, choose category (listed companies/RTAs; brokers/exchanges; DPs/depositories; mutual funds; other entities; info to SEBI), enter details; attach PDFs up to <b>2 MB</b>. You get a <b>unique registration number</b> and can track status.</p><p>Not considered complaints: incomplete/vague, no supporting documents, seeking suggestions/guidance, illiquidity/non-trading, unhappy with trading price, private-offer non-listing, private agreement disputes.</p>`),
C('SEBI helpline',`<p>Toll-free <b>1800 266 7575</b> or <b>1800 22 7575</b>; 8 languages; <b>9:30 am–5:30 pm</b> on all days. Provides info and procedural help but <b>no legal opinion or investment advice</b>.</p>`),
C('Other grievance paths',`<ul><li><b>Banking</b>: bank → branch manager → <b>Banking Ombudsman</b> if rejected, unsatisfied, or no reply in 1 month (free of charge)</li><li><b>Insurance</b>: insurer → IRDAI IGMS portal / call centre (155255 or 1800 4254 732) → Ombudsman/Consumer forum</li><li><b>Pension</b>: PFRDA (CRA portal, toll free 1-800-2220)</li></ul>`),
C('Who regulates what?',`<ul><li>NBFC deposits, Nidhi/mutual benefit societies: <b>RBI</b></li><li>Gold saving schemes by jewellers: <b>MCA / RBI</b></li><li>Company deposits (S.73): <b>MCA</b></li><li>Co-op societies, chit funds, MLM/pyramid: <b>State Governments</b></li><li>Insurance & ULIP: <b>IRDAI</b></li><li>NPS: <b>PFRDA</b></li><li>Housing finance: <b>National Housing Bank</b></li><li>Securities market: <b>SEBI</b></li></ul>`),
C('About SEBI',`<p>Statutory body set up by Parliament in <b>1992</b> (began in 1988 by Government order) to protect investors and regulate and develop the securities market. HQ: Mumbai; regional offices in Delhi, Kolkata, Chennai, Ahmedabad. It regulates exchanges, brokers, depositories, DPs, portfolio managers, merchant bankers, share transfer agents and mutual funds, and educates investors.</p>`,'',' 📌 SEBI has since rolled out SCORES 2.0 and changed some processes. Check scores.sebi.gov.in for the latest.')
],quiz:[
Q('A complaint on SCORES should be filed within:',['30 days','6 months','3 years','10 years'],2,'Within three years of the cause of complaint.'),
Q('Before using SCORES you should first:',['Go to court','Approach the concerned company/broker','Wait a year','Email RBI'],1,'Approach the entity directly first.'),
Q('Banking complaints can go to the ___ if unresolved.',['SEBI','Banking Ombudsman','IRDAI','PFRDA'],1,'Banking Ombudsman; free of charge.'),
Q('Chit funds and pyramid schemes are handled by:',['SEBI','RBI','State Governments','IRDAI'],2,'State Governments.'),
Q('Does the SEBI helpline give investment advice?',['Yes','No, no legal opinion or investment advice','Only on Sundays','Only in English'],1,'It provides information and guidance, not advice.'),
Q('SEBI regional offices include:',['Delhi, Kolkata, Chennai, Ahmedabad','Pune only','Goa and Surat','Bengaluru only'],0,'Per the booklet.')
]}

]};
