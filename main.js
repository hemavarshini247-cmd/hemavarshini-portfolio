(function(){
  var $=function(s,r){return (r||document).querySelector(s)};
  var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
  var ic=function(n){return '<svg class="ico"><use href="#i-'+n+'"/></svg>'};
  var K={r:'From my resume',c:'Concept explainer',p:'Results not shown here'};
  var R=function(h){return {k:'r',h:h}},C=function(h){return {k:'c',h:h}},P=function(h){return {k:'p',h:h}};

  /* ---------- skills ---------- */
  var SKILLS=[
   {id:'excel',n:'Microsoft Excel',i:'sheet',sub:'Data organization, financial tables and reporting',
    what:'A spreadsheet application used to store, structure, calculate and present tabular data.',
    know:['Organising raw data into clean, consistent tables','Building financial tables and managing data sets','Preparing reports that present financial information clearly'],
    can:['Clean and arrange survey or transaction data','Prepare summary tables and reports for a reader who has little time','Structure financial information so it can be checked and compared'],
    use:'Finance teams use Excel for month-end schedules, MIS reports, budgets, reconciliations and for tidying data exported from accounting software before it is analysed.',
    fin:'Financial statements, budgets and cost schedules are all tables. Clean tables make the numbers auditable and make trends visible.',
    scope:'Used in both academic projects to clean survey data and produce summary reports.'},
   {id:'tally',n:'Tally ERP',i:'book',sub:'Accounting concepts, vouchers and transactions',
    what:'Accounting and business management software widely used by Indian businesses to record transactions, maintain ledgers and handle GST-related bookkeeping.',
    know:['Core accounting concepts behind ledgers and entries','Voucher and transaction management','Basic accounting operations'],
    can:['Understand how a transaction becomes a voucher and then a ledger entry','Record routine transactions through the right voucher type, with guidance','Follow the trail from a ledger to a report'],
    use:'Small and mid-size companies use it as their book of accounts. Accounts staff post vouchers daily, and the same data later feeds GST returns, audits and financial statements.',
    fin:'Every financial statement starts as vouchers. Knowing how entries are made helps me read the statements that come out of them.',
    scope:'My knowledge is at the level of basic accounting operations. I do not claim advanced Tally administration.'},
   {id:'jamovi',n:'Jamovi',i:'stats',sub:'Statistical analysis, hypothesis testing and survey interpretation',
    what:'A free, spreadsheet-style statistical software package used to run descriptive statistics and tests and to produce clear result tables.',
    know:['Statistical data analysis and hypothesis testing','Interpreting survey data','Presenting statistical results in a report'],
    can:['Move cleaned survey data from Excel into Jamovi','Summarise responses and test whether differences between groups are meaningful','Explain results in plain business language'],
    use:'Companies use statistics to check customer, employee and market data before spending money on a decision, for example whether a pattern in a survey is real or noise.',
    fin:'Finance analysts are asked to back recommendations with evidence. Hypothesis testing is a disciplined way to do that.',
    scope:'Applied in the Market Brand Awareness &amp; Consumer Perception Evaluation project.'},
   {id:'fin',n:'Finance and Accounting',i:'chart',sub:'Statements, budgets, cost flows and reporting',
    what:'The core of a finance function: recording what happened (accounting) and using it to judge performance and plan ahead (finance).',
    know:['Financial statement analysis','Budgeting and forecasting','Cost flow evaluation','Financial reporting'],
    can:['Read a set of financial statements and identify what to look at more closely','Understand how a budget compares with actual figures','Trace how cost moves through operations, as observed at GT Electronics'],
    use:'Management relies on these reports to control spending, price products, decide on investment and explain performance to owners, lenders and regulators.',
    fin:'This is the discipline itself. Excel, Tally and Jamovi are the tools I use to carry it out.',
    scope:'Built through my B.Com and MBA coursework, the finance internship and the trainee role.'},
   {id:'tax',n:'Taxation and Compliance',i:'shield',sub:'Income Tax, GST, MSME and MCA documentation',
    what:'The set of statutory filings a business must complete on time: direct tax (Income Tax), indirect tax (GST), and registry or ministry filings (MSME, MCA).',
    know:['Income Tax filing documentation','GST filing and compliance procedures','MSME and MCA filing support'],
    can:['Collect and organise the documents and figures a filing depends on','Follow checklists and deadlines for compliance work','Support a senior team member who prepares and submits the filing'],
    use:'Every registered business has recurring deadlines. Missed or inaccurate filings bring penalties and notices, so compliance support work protects the company.',
    fin:'Tax and compliance sit on top of the books. The quality of accounting data decides how smooth a filing is.',
    scope:'Gained as an intern who assisted with this documentation. My resume does not state that I independently filed returns, and I do not claim that.'}
  ];
  var tl=$('#tablist'),pn=$('#panel');
  function showSkill(i){
    var s=SKILLS[i];
    $$('.tab',tl).forEach(function(b,j){b.setAttribute('aria-selected',j===i?'true':'false');b.tabIndex=j===i?0:-1});
    var li=function(a){return '<ul>'+a.map(function(x){return '<li>'+x+'</li>'}).join('')+'</ul>'};
    pn.innerHTML='<h3>'+s.n+'</h3><p class="sub">'+s.sub+'</p><div class="qa">'+
     '<div class="q"><h4>What it is</h4><p>'+s.what+'</p></div>'+
     '<div class="q"><h4>What I know</h4>'+li(s.know)+'</div>'+
     '<div class="q"><h4>What I can do</h4>'+li(s.can)+'</div>'+
     '<div class="q"><h4>In a company</h4><p>'+s.use+'</p></div>'+
     '<div class="q"><h4>Link to finance</h4><p>'+s.fin+'</p></div></div>'+
     '<div class="scope"><strong>Scope:</strong> '+s.scope+'</div>';
  }
  SKILLS.forEach(function(s,i){
    var b=document.createElement('button');b.type='button';b.className='tab';b.setAttribute('role','tab');
    b.innerHTML=ic(s.i)+'<span>'+s.n+'</span>';
    b.addEventListener('click',function(){showSkill(i)});
    b.addEventListener('keydown',function(e){
      if(e.key==='ArrowDown'||e.key==='ArrowRight'){e.preventDefault();var n=(i+1)%SKILLS.length;showSkill(n);$$('.tab',tl)[n].focus()}
      if(e.key==='ArrowUp'||e.key==='ArrowLeft'){e.preventDefault();var p=(i-1+SKILLS.length)%SKILLS.length;showSkill(p);$$('.tab',tl)[p].focus()}
    });
    tl.appendChild(b);
  });
  showSkill(0);

  /* ---------- experience ---------- */
  var INTERN=[
   {t:'Income Tax filing documentation',
    meaning:'Income Tax is the direct tax charged on a person&rsquo;s or company&rsquo;s income. Filing means reporting that income, the allowed deductions and the tax payable to the tax department, supported by records.',
    why:'Filing on time and accurately avoids penalties and notices, and it gives the business a clean tax record for lenders, auditors and future years.',
    work:'A finance intern typically collects income and expense records, matches them to books, organises supporting documents and prepares working papers that a senior accountant reviews.',
    mine:'My resume states that I assisted with Income Tax filing documentation.',
    mba:'This connects to taxation topics in my MBA finance coursework, such as how taxable income is derived from accounting profit.'},
   {t:'GST filing and compliance procedures',
    meaning:'GST (Goods and Services Tax) is the indirect tax on supply of goods and services in India. Registered businesses report sales and tax credits through periodic returns.',
    why:'Returns must match the books and invoices. Errors affect input tax credit and can lead to interest, penalties or notices.',
    work:'Typical intern work includes collecting sales and purchase invoices, arranging them for a return period, checking data for gaps, and keeping a compliance calendar.',
    mine:'My resume states that I assisted with GST filing and compliance procedures.',
    mba:'It links the accounting records studied in class with a live statutory obligation that depends on them.'},
   {t:'Financial data preparation',
    meaning:'Turning raw transactions and records into organised, consistent data that can be used for filings, reports and analysis.',
    why:'Every filing and management report is only as reliable as the data behind it. Preparation reduces rework and errors later.',
    work:'Sorting and tagging records, reconciling figures between sources, formatting schedules in Excel and flagging anything that does not agree.',
    mine:'My resume states that I assisted with financial data preparation.',
    mba:'This is the practical side of financial reporting and analysis topics, and it uses the Excel skills I built in my projects.'},
   {t:'MSME filing workflows',
    meaning:'MSME stands for Micro, Small and Medium Enterprises. MSME-related filings can include registration details and disclosures that businesses submit to government portals.',
    why:'Correct MSME information affects a company&rsquo;s eligibility for schemes and its statutory disclosures, so it has to be accurate and current.',
    work:'Gathering the business details and figures a form asks for, checking them against company records, and preparing them for the person who submits.',
    mine:'My resume states that I supported MSME filing workflows.',
    mba:'It shows how business size classification and regulation reach the finance function, a theme in banking and business finance.'},
   {t:'MCA financial statement filing workflows',
    meaning:'MCA refers to the Ministry of Corporate Affairs. Companies in India file their annual financial statements and related documents with the registrar through the MCA portal.',
    why:'It is a legal requirement for companies and creates the public record of a company&rsquo;s financial position. Late filing carries additional fees.',
    work:'Collecting the final balance sheet, profit and loss statement and supporting schedules, checking that figures tie, and arranging documents for filing.',
    mine:'My resume states that I supported MCA financial statement filing workflows.',
    mba:'It uses financial statement analysis directly, since I had to understand what each statement contains before it could be filed.'}
  ];
  var xp=$('#xp');
  function blk(k,title,body){return '<div class="blk '+k+'"><h5><span class="k '+k+'">'+K[k==='c'?'c':'r']+'</span>'+title+'</h5>'+body+'</div>'}
  var kc={r:'From my resume',c:'Process explained'};
  function b2(k,title,body){return '<div class="blk '+k+'"><h5><span class="k '+k+'">'+kc[k]+'</span>'+title+'</h5>'+body+'</div>'}
  xp.innerHTML=
   '<article class="card role-card"><div class="role-top"><div><div class="eyebrow" style="color:var(--gold)">Internship</div><h3 style="margin-top:8px">Finance Intern</h3><p>Deffo Tech Private Limited</p></div><span class="date">27 Aug 2026 &ndash; 27 Oct 2026</span></div><div class="role-body">'+
   '<div class="mine"><span class="k r" style="width:fit-content">From my resume</span><p>I assisted with Income Tax and GST filing documentation, compliance procedures, financial data preparation, and MSME and MCA financial statement filing workflows.</p></div>'+
   '<p style="color:var(--muted)">Open each area for a general explanation of the process, why a company needs it, and how it relates to my MBA. These explanations describe the work itself. They do not claim that I independently completed any filing.</p><div>'+
   INTERN.map(function(a,i){return '<details class="ar"'+(i===0?' open':'')+'><summary>'+ic(['file','file','sheet','brief','bank'][i])+a.t+'</summary><div class="in">'+
     b2('r','What I did',  '<p>'+a.mine+' I worked in an assisting role, not as the person who submitted the filing.</p>')+
     b2('c','What the process means','<p>'+a.meaning+'</p>')+
     b2('c','Why companies need it','<p>'+a.why+'</p>')+
     b2('c','What a finance intern may do','<p>'+a.work+'</p>')+
     b2('c','Link to my MBA Finance studies','<p>'+a.mba+'</p>')+
   '</div></details>'}).join('')+
   '</div><div class="blk c"><h5><span class="k c">Process explained</span>Exposure gained</h5><p>Seeing statutory filing from the preparation side taught me that compliance depends on tidy records, correct dates and consistent figures across documents. That is the practical reason accurate accounting matters.</p></div>'+
   '</div></article>'+
   '<article class="card role-card"><div class="role-top"><div><div class="eyebrow" style="color:var(--gold)">Trainee</div><h3 style="margin-top:8px">Finance &amp; Operations Trainee</h3><p>GT Electronics India Pvt. Ltd., Puducherry</p></div><span class="date">Dec 2023 &ndash; Jan 2024</span></div><div class="role-body">'+
   '<div class="mine"><span class="k r" style="width:fit-content">From my resume</span><p>I observed production workflows, inventory movement and cross-departmental coordination to evaluate cost flows, operational efficiency and financial planning support.</p></div>'+
   '<div>'+
   [['Production workflows','cog','A manufacturer turns materials, labour and machine time into finished goods. Each stage adds cost, so understanding the sequence explains where money is spent.','Observed how production was organised, which is the starting point for understanding product cost.'],
    ['Inventory movement','tag','Inventory moves from raw material to work-in-progress to finished goods to dispatch. Its value sits on the balance sheet until sold, then moves to cost of goods sold.','Observed how stock moves between stages. Slow or excess stock ties up cash and adds storage cost, which is why finance tracks it.'],
    ['Cross-departmental coordination','users','Production, stores, purchase, sales and finance depend on each other. A delay in one shows up as cost or missed revenue in another.','Observed how departments coordinated, which showed how operational decisions become financial figures.'],
    ['Cost flows and operational efficiency','chart','Cost flow is the path cost takes from purchase through production to sale. Efficiency means getting the same output for less waste, time or cost.','Evaluated cost flows and efficiency from what I observed, which links directly to cost flow evaluation in my skills.'],
    ['Financial planning support','flag','Planning uses operational facts such as volumes, lead times and stock levels to estimate future cost and cash needs.','Observed how operational information supports financial planning.']
   ].map(function(x,i){return '<details class="ar"'+(i===0?' open':'')+'><summary>'+ic(x[1])+x[0]+'</summary><div class="in">'+b2('r','What I did','<p>'+x[3]+'</p>')+b2('c','Concept','<p>'+x[2]+'</p>')+'</div></details>'}).join('')+
   '</div><div class="blk c"><h5><span class="k c">Process explained</span>How operations connect to finance</h5><p>Every operational activity leaves a financial trace. Production consumes materials and labour (cost), inventory holds working capital, coordination gaps create delays, and all of it shapes margin and cash. Finance interprets those traces so management can improve business performance.</p></div>'+
   '</div></article>';

  /* ---------- certifications ---------- */
  var CERTS=[
   ['2025','AI for Finance, Accounting &amp; Auditing','Chez IT Solutions','Relates to how AI tools are used in finance, accounting and audit work. It supports my interest in modern finance operations.'],
   ['2026','Business Analytics for Management Decisions','NPTEL','Relates to using data and analytical methods to support management decisions. It complements my survey projects and Jamovi work.'],
   ['2024','E-Business','NPTEL','Relates to how businesses operate and transact online. It adds context on digital business models and processes.'],
   ['2026','Accreditation &amp; Outcome Based Learning','NPTEL','Relates to quality and outcome frameworks in education. It is outside core finance, so I list it as additional learning.'],
   ['2023','Typewriting English','Listed on resume without an issuer','Relates to typing skill, which supports accurate data entry and document preparation.']
  ];
  $('#certs').innerHTML=CERTS.map(function(c){return '<div class="card cert"><div class="ib" style="margin:0">'+ic('award')+'</div><span class="yr">'+c[0]+'</span><h3>'+c[1]+'</h3><span class="by">'+c[2]+'</span><p>'+c[3]+'</p></div>'}).join('');

  /* ---------- what I bring ---------- */
  var BRING=[
   ['sheet','Organising financial information','I structure raw records into clean Excel tables so figures can be checked, compared and reused.'],
   ['file','Supporting financial reporting','I can prepare summary tables and schedules that a reviewer then builds reports from.'],
   ['chart','Understanding financial statements','I can read statements and identify what needs a closer look, using financial statement analysis.'],
   ['shield','GST and Income Tax documentation','I have assisted with the documentation behind these filings and know the records they depend on.'],
   ['brief','Compliance-related documents','I have supported MSME and MCA filing workflows and understand why deadlines and accuracy matter.'],
   ['stats','Analysing survey and business data','I clean data, run analysis in Excel and Jamovi and explain the result in plain language.'],
   ['book','Excel-based reports','I prepare structured Excel summaries aimed at a reader who has to make a decision.'],
   ['cog','Operations and financial performance','I have observed how production, inventory and coordination turn into cost and planning figures.']
  ];
  $('#bring').innerHTML=BRING.map(function(b){return '<div class="card"><div class="ib">'+ic(b[0])+'</div><h3>'+b[1]+'</h3><p>'+b[2]+'</p></div>'}).join('');

  /* ---------- journey ---------- */
  var J=[
   ['Before 2022','School education','Class X (81%) and Class XII (89%) at Sri Ramakrishna Matric Hr. Sec. School.'],
   ['2022 &ndash; 2025','Bachelor of Commerce (B.Com)','Sri Manakula Vinayagar Engineering College. CGPA 8.14. Foundation in accounting and commerce.'],
   ['Dec 2023 &ndash; Jan 2024','Finance &amp; Operations exposure','Trainee at GT Electronics India Pvt. Ltd., Puducherry. Observed production, inventory and cost flows.'],
   ['2023 &ndash; 2024','Early certifications','Typewriting English (2023) and E-Business, NPTEL (2024).'],
   ['2025 &ndash; 2027','MBA, Finance and Banking','New Prince Shri Bhavani College of Engineering and Technology. CGPA 9.15 so far.'],
   ['2025','AI for Finance, Accounting &amp; Auditing','Certification from Chez IT Solutions.'],
   ['During studies','Academic projects','Employee Commitment &amp; Workforce Retention Study (Dharani Packaging) and Brand Awareness &amp; Consumer Perception Evaluation (International Bakery Product).'],
   ['Aug &ndash; Oct 2026','Finance internship','Deffo Tech Private Limited. Assisted with tax, GST, MSME and MCA filing documentation.'],
   ['2026','Analytics and learning certifications','Business Analytics for Management Decisions and Accreditation &amp; Outcome Based Learning, both NPTEL.'],
   ['Next','Career aspiration','An entry-level finance analyst or accounts role, growing towards financial analysis and planning.']
  ];
  $('#tl').innerHTML=J.map(function(j,i){return '<div class="ti'+(i===J.length-1?' future':'')+'"><div class="d">'+j[0]+'</div><div><h3>'+j[1]+'</h3><p>'+j[2]+'</p></div></div>'}).join('');

  /* ---------- vision ---------- */
  var V=[
   ['chart','Financial analysis','Build the habit of reading statements closely and asking what the numbers imply for the business.'],
   ['book','Accounting and reporting','Grow from supporting reports to preparing accurate, well-structured ones.'],
   ['target','Financial planning','Use budgeting and forecasting skills on real company data and learn how plans are reviewed.'],
   ['shield','Taxation and compliance','Deepen the tax and filing knowledge I started building in my internship.'],
   ['bank','Banking and financial services','Apply my MBA specialisation in Finance and Banking in a bank or financial services firm.'],
   ['stats','Business decision support','Combine finance and data analysis so that recommendations rest on evidence.']
  ];
  $('#vision-grid').innerHTML=V.map(function(v){return '<div class="card"><div class="ib">'+ic(v[0])+'</div><h3>'+v[1]+'</h3><p>'+v[2]+'</p></div>'}).join('');

  /* ---------- case studies ---------- */
  var FLOW1=[['Survey','Structured employee responses'],['Clean &amp; organise','Raw data arranged in Excel'],['Quantitative analysis','Factor analysis of engagement drivers'],['Excel summary reports','Commitment gaps and recommendations']];
  var FLOW2=[['Questionnaire','Designed customer questions'],['Primary data','Compiled survey responses'],['Excel + Jamovi','Organise, then run statistics'],['Insights','Brand recall, preference, visibility opportunities']];
  var NOTE_P='The numerical results of this study (sample size, scores, percentages) are not reproduced on this page, so no figures are shown and none are estimated. I am happy to walk through the findings in an interview.';
  var CASES={
   'case-employee-retention':{
    eye:'Academic project &middot; Human resources analytics',
    title:'Employee Commitment &amp; Workforce Retention Study',
    lead:'A survey-based study for Dharani Packaging Pvt. Ltd. on what shapes employee commitment and whether people stay.',
    tools:['Microsoft Excel','Survey data analysis','Statistical reporting'],
    flow:FLOW1,
    next:'case-brand-awareness',nextT:'Next case study: Brand Awareness &amp; Consumer Perception',
    secs:[
     ['Project Overview',[R('This academic project studied the factors behind employee commitment and retention at Dharani Packaging Pvt. Ltd. I collected structured survey responses, organised the data in Microsoft Excel, ran a quantitative factor analysis of engagement drivers, and delivered Excel summary reports on commitment gaps with recommendations.')]],
     ['Company and Business Context',[R('The organisation studied is Dharani Packaging Pvt. Ltd. The study looked at employees across departments.'),C('In a packaging business, output depends on people running lines, handling stock and meeting dispatch schedules. When experienced people leave, the company bears hiring and training cost and can lose production continuity. That is why HR leadership wants to understand the reasons early.')]],
     ['Problem Statement',[R('HR leadership needed clear visibility into the underlying workplace and organisational factors influencing employee commitment and retention across departments.')]],
     ['Objectives of the Study',[R('From the project description, the objectives were to:'+'<ul><li>Gather structured employee views on workplace and organisational factors.</li><li>Evaluate which factors act as engagement drivers.</li><li>Identify commitment gaps across departments.</li><li>Recommend actions to strengthen workforce stability and productivity.</li></ul>')]],
     ['Why Employee Commitment Matters',[C('Committed employees tend to care about quality, stay through busy periods and need less supervision. Commitment is hard to see directly, which is why a survey is used to measure it. A company that understands commitment can fix problems before they appear as absenteeism or resignations.')]],
     ['Why Employee Retention Is Important',[C('Replacing an employee involves recruitment, onboarding and a learning period. Retention protects accumulated skill, keeps teams stable and reduces recurring cost. For finance, attrition is a real cost line that can be planned for and reduced.')]],
     ['Research Approach',[R('A structured employee survey, data cleaning and organisation in Excel, quantitative factor analysis, and summary reports for HR leadership.'),{k:'flow'}]],
     ['Employee Survey Data Collection',[R('I collected structured employee survey responses for the study.'),C('Structured questions use fixed answer options, so responses can be counted and compared across departments. This is what makes the later analysis quantitative.'),P(NOTE_P)]],
     ['Data Cleaning and Organization Using Excel',[R('I cleaned and organised the raw survey dataset in Microsoft Excel before analysis.'),C('Typical cleaning steps in work like this include checking for blank or duplicate responses, using consistent codes for answers, labelling each question and department, and keeping a copy of the raw data. Clean data makes every later number easier to trust.')]],
     ['Quantitative Analysis',[R('I performed a quantitative factor analysis to evaluate engagement drivers.'),C('In practice this means summarising responses numerically, for example averages and counts for each factor, comparing groups such as departments, and ranking factors by how strongly they relate to commitment. Excel supports this with formulas, pivot tables and charts.')]],
     ['Factors Influencing Employee Engagement',[C('Engagement studies commonly look at categories such as pay and benefits, working conditions, relationship with supervisors, growth and training, recognition, job security and work-life balance. These are general categories used in HR research. The exact factors measured in this study are not listed on this page.')]],
     ['Understanding Commitment Gaps',[R('The summary reports highlighted key commitment gaps.'),C('A commitment gap is a difference between how committed employees are and how committed the company needs them to be, or a difference between groups, such as one department scoring lower on a factor than another. Gaps show management where to act first.')]],
     ['Key Findings',[P(NOTE_P)]],
     ['Recommendations for Improving Employee Retention',[R('The project delivered actionable recommendations to strengthen workforce stability and productivity.'),C('Illustrative only, not this study&rsquo;s results: analyses like this commonly lead to actions such as clearer growth paths, supervisor training, recognition programmes, review of workload and pay structure, and follow-up surveys to track change.')]],
     ['Business Impact',[R('The Excel summary reports gave HR leadership structured visibility into commitment gaps.'),C('Survey information helps management see workforce stability and productivity trends early, direct HR budgets to the departments that need them, and track whether actions work when the survey is repeated.')]],
     ['Skills Demonstrated',[{k:'skills',v:['Survey data handling','Data cleaning in Excel','Quantitative analysis','Excel summary reporting','Statistical reporting','Business recommendations']}]],
     ['My Learning and Experience',[R('Working on this project taught me to treat data preparation as part of the analysis, since cleaning decisions change results. It also showed me how to turn a spreadsheet into a short report that a manager can use without reading every row, and how a people question can be handled with the same discipline as a financial one.')]]
    ]},
   'case-brand-awareness':{
    eye:'Academic project &middot; Marketing analytics',
    title:'Market Brand Awareness &amp; Consumer Perception Evaluation',
    lead:'A primary market research study for International Bakery Product Ltd. on how well customers know the brand and how they perceive it.',
    tools:['Jamovi','Microsoft Excel','Primary market research'],
    flow:FLOW2,
    next:'case-employee-retention',nextT:'Next case study: Employee Commitment &amp; Workforce Retention',
    secs:[
     ['Project Overview',[R('This academic project assessed customer brand recognition and market positioning for International Bakery Product Ltd. I designed customer questionnaires, compiled primary market survey data, and analysed brand recall and consumer preference with Jamovi and Excel. I then presented data-backed insights on visibility opportunities to improve customer reach and brand positioning.')]],
     ['Business Background',[R('The company studied is International Bakery Product Ltd., a bakery products business.'),C('Bakery products are bought often and customers can choose from many local and national brands. In that kind of market, whether a customer remembers and prefers a brand strongly influences what they pick up at the shelf.')]],
     ['Problem Statement',[R('Management required an objective assessment of customer brand recognition and market positioning to guide promotional resource allocation.')]],
     ['Objectives',[R('From the project description, the objectives were to:<ul><li>Measure brand recall among customers.</li><li>Understand consumer preferences.</li><li>Assess how the brand is positioned in the market.</li><li>Identify high-impact visibility opportunities to guide promotional spending.</li></ul>')]],
     ['Importance of Brand Awareness',[C('Customers can only choose a brand they know. Awareness is the first step before consideration and purchase, so it tells a company whether its promotion is reaching people. Without measurement, promotional budgets are spent on assumption.')]],
     ['Understanding Consumer Perception',[C('Perception is what customers believe about a brand, such as quality, price, freshness or trust. It can differ from how the company sees itself. Measuring it shows whether the brand&rsquo;s intended image matches the one customers hold.')]],
     ['Questionnaire Design',[R('I designed the customer questionnaires used in the study.'),C('Good questionnaire design uses clear, neutral wording, one idea per question, sensible answer options and a logical order, so that answers measure what they are meant to and can be analysed afterwards.')]],
     ['Primary Data Collection',[R('I compiled primary market survey data collected directly from customers.'),C('Primary data is collected first-hand for a specific question, which makes it more relevant than general market reports, though it takes more effort to collect.'),P(NOTE_P)]],
     ['Organizing Data Using Excel',[R('I used Microsoft Excel to organise and compile the survey data.'),C('Typical steps include entering responses in one tidy table, coding answers consistently, checking for blanks and errors, and preparing the file so it can be imported into statistical software.'),{k:'flow'}]],
     ['Statistical Analysis Using Jamovi',[R('I used Jamovi to analyse brand recall and consumer preference metrics.'),C('Jamovi lets an analyst summarise responses with descriptive statistics and test whether differences, for example between customer groups, are statistically meaningful instead of random variation.')]],
     ['Brand Recall',[R('Brand recall was one of the metrics analysed.'),C('Recall measures whether customers can name or recognise the brand, with or without prompting. Unprompted recall is a stronger sign of awareness.'),P(NOTE_P)]],
     ['Consumer Preferences',[R('Consumer preference metrics were analysed.'),C('Preference analysis shows which products, features or brands customers favour and whether this differs across groups, which guides product and promotion choices.')]],
     ['Market Positioning',[R('The project assessed market positioning to guide promotional resource allocation.'),C('Positioning is the place a brand holds in customers&rsquo; minds relative to competitors. Evidence on awareness and preference shows whether the brand is positioned where management intends.')]],
     ['Interpretation of Findings',[R('I presented data-backed insights from the analysis.'),P(NOTE_P)]],
     ['Promotional Opportunities',[R('The study identified high-impact visibility opportunities.'),C('Illustrative only, not this study&rsquo;s results: studies like this often point management towards channels or customer groups where awareness is lowest and a small promotional spend could reach the most new customers.')]],
     ['Recommendations',[R('The insights were presented to improve customer reach and brand positioning.'),C('Illustrative only: typical recommendations from awareness studies include prioritising visibility in weak areas, matching messages to what customers say they value, and repeating the survey after a campaign to measure change.')]],
     ['Business Applications',[C('Market research and statistics help a business spend promotional budget where it is most likely to pay off, understand what customers prefer before launching or pricing a product, and check results after a campaign. For a finance team, the same evidence supports the case for a marketing budget and its later review.')]],
     ['Skills Gained',[{k:'skills',v:['Questionnaire design','Primary data collection','Data organisation in Excel','Statistical analysis in Jamovi','Hypothesis testing','Interpreting survey data','Presenting data-backed insights']}]],
     ['My Learning Experience',[R('This project taught me how a vague business worry such as &ldquo;do customers know us?&rdquo; becomes a set of measurable questions. I learned that the design of the questionnaire limits what the analysis can say, and that a result is only useful when it is explained in terms of a decision management can take.')]]
    ]}
  };
  function renderCase(id){
    var c=CASES[id];
    $('#c-eye').innerHTML=c.eye;$('#c-title').innerHTML=c.title;$('#c-lead').innerHTML=c.lead;
    $('#c-tools').innerHTML=c.tools.map(function(t){return '<span class="chip">'+t+'</span>'}).join('');
    document.title=c.title.replace(/&amp;/g,'&')+' | Hemavarshini K';
    $('#toc').innerHTML=c.secs.map(function(s,i){return '<a href="#'+id+'" data-sec="s'+i+'"><span>'+(i+1)+'</span>'+s[0]+'</a>'}).join('');
    var h='<div class="legend"><span class="it"><span class="k r">From my resume</span> what I did</span><span class="it"><span class="k c">Concept explainer</span> general background, not a result</span><span class="it"><span class="k p">Results not shown here</span> figures withheld</span></div>';
    h+=c.secs.map(function(s,i){
      return '<section class="cs" id="s'+i+'"><h2><span>'+(i+1)+'</span>'+s[0]+'</h2>'+s[1].map(function(b){
        if(b.k==='flow')return '<div class="flow">'+c.flow.map(function(f,j){return '<div class="st'+(j===c.flow.length-1?' hl':'')+'"><b>'+f[0]+'</b><span>'+f[1]+'</span></div>'}).join('')+'</div>';
        if(b.k==='skills')return '<div class="skl">'+b.v.map(function(x){return '<span class="tag">'+x+'</span>'}).join('')+'</div>';
        return '<div class="cb '+b.k+'"><span class="k '+b.k+'">'+K[b.k]+'</span><p>'+b.h+'</p></div>';
      }).join('')+'</section>';
    }).join('');
    h+='<div class="cnext"><a class="btn navy" href="#'+c.next+'" data-nav="'+c.next+'">'+c.nextT+' '+ic('arrow')+'</a><a class="btn ghost" href="#projects" data-nav="projects">All projects</a></div>';
    $('#c-body').innerHTML=h;
    $$('#toc a').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();var t=document.getElementById(a.getAttribute('data-sec'));if(t)t.scrollIntoView({behavior:'smooth',block:'start'})})});
  }

  /* ---------- routing ---------- */
  var homeTitle=document.title;
  function route(){
    var h=location.hash.replace('#','');
    var isCase=!!CASES[h];
    $('#home').hidden=isCase;$('#case').hidden=!isCase;
    if(isCase){renderCase(h);window.scrollTo(0,0);return}
    document.title=homeTitle;
    var t=h&&h!=='top'?document.getElementById(h):null;
    if(t){t.scrollIntoView({behavior:'smooth',block:'start'})}else{window.scrollTo(0,0)}
  }
  window.addEventListener('hashchange',route);
  document.addEventListener('click',function(e){
    var a=e.target.closest('[data-nav]');if(!a)return;
    e.preventDefault();
    var id=a.getAttribute('data-nav');
    $('#nav').classList.remove('open');$('#menuBtn').setAttribute('aria-expanded','false');
    if(location.hash==='#'+id){route()}else{location.hash=id}
  });
  $('#menuBtn').addEventListener('click',function(){var o=$('#nav').classList.toggle('open');this.setAttribute('aria-expanded',o)});

  /* active nav */
  var secs=['about','skills','experience','projects','education','certifications','contribute','journey','contact'].map(function(id){return document.getElementById(id)});
  function spy(){
    if($('#home').hidden)return;
    var y=window.scrollY+120,cur=null;
    secs.forEach(function(s){if(s&&s.offsetTop<=y)cur=s.id});
    $$('#nav a').forEach(function(a){a.classList.toggle('on',a.getAttribute('data-nav')===cur)});
  }
  window.addEventListener('scroll',spy,{passive:true});

  /* theme */
  var tb=$('#themeBtn');
  function isDark(){var t=document.documentElement.getAttribute('data-theme');if(t)return t==='dark';return window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches}
  function paintIcon(){tb.innerHTML=ic(isDark()?'sun':'moon')}
  tb.addEventListener('click',function(){document.documentElement.setAttribute('data-theme',isDark()?'light':'dark');paintIcon()});
  paintIcon();

  /* copy helper */
  function copy(text,btn){
    var done=function(){if(btn){var o=btn.innerHTML;btn.textContent='Copied';setTimeout(function(){btn.innerHTML=o},1400)}};
    var fb=function(){var ta=document.createElement('textarea');ta.value=text;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');done()}catch(e){}document.body.removeChild(ta)};
    try{navigator.clipboard.writeText(text).then(done,fb)}catch(e){fb()}
  }
  $$('[data-copy]').forEach(function(b){b.addEventListener('click',function(){copy(b.getAttribute('data-copy'),b)})});

  /* contact form (prepares a message; cannot send) */
  var form=$('#cform');
  form.addEventListener('submit',function(e){
    e.preventDefault();
    var n=$('#fn').value.trim(),m=$('#fe').value.trim(),t=$('#fm').value.trim(),er=$('#ferr');
    if(!n||!m||!t||m.indexOf('@')<1){er.hidden=false;er.textContent='Please add your name, a valid email address and a message.';return}
    er.hidden=true;
    var subject='Portfolio enquiry from '+n;
    var body=t+'\n\nRegards,\n'+n+'\n'+m;
    $('#fpre').textContent='To: hemavarshini247@gmail.com\nSubject: '+subject+'\n\n'+body;
    $('#fmail').href='mailto:hemavarshini247@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
    $('#fout').hidden=false;
  });
  $('#fcopy').addEventListener('click',function(){copy($('#fpre').textContent,this)});

  route();spy();
})();
