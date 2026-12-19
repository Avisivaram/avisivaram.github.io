import './App.css';

const experience = [
  {
    period: 'NOV 2024 — NOW',
    role: 'Data Engineer',
    company: 'HDFC Bank',
    location: 'Chennai, India',
    summary:
      'Building dependable data products for credit analytics and regulatory reporting, where the numbers have to be right and the deadlines matter.',
    highlights: [
      'Design production ETL and ELT pipelines in Azure Databricks and PySpark, processing millions of records daily.',
      'Sustain 99.5%+ data accuracy and 99% SLA reliability across critical reporting workflows.',
      'Cut high-volume SQL Server reporting query runtime by up to 60% through indexing, query rewrites, and execution-plan analysis.',
      'Recognized with a Silver Star Award for delivery ownership and team contribution.',
    ],
  },
  {
    period: 'NOV 2021 — JUL 2023',
    role: 'Associate Engineer',
    company: 'SecureKloud Technologies',
    location: 'Chennai, India',
    summary:
      'Started close to the application layer, building cloud workflow services and learning how reliable data moves between systems.',
    highlights: [
      'Designed MySQL schemas and indexing strategies for data-intensive cloud workflow applications.',
      'Built Node.js REST APIs and SQL integration logic to connect services and downstream data stores.',
      'Supported deployment, testing, and production troubleshooting in an Agile team.',
    ],
  },
];

const projects = [
  {
    number: '01',
    category: 'BANKING · DATA ENGINEERING',
    title: 'Credit Bureau & Risk Analytics',
    description:
      'Credit and risk analysts needed reliable tables on a recurring schedule. I built a pipeline that cleans and validates raw credit bureau records, then cut its runtime by 35% without sacrificing accuracy.',
    tags: ['Azure Databricks', 'PySpark', 'SSIS', 'SQL Server'],
    detailTitle: 'How I improved pipeline performance',
    steps: [
      {
        title: 'Prepare the records',
        text: 'I used PySpark on Azure Databricks to clean and standardize incoming bureau records. That gave the downstream joins a consistent set of fields to work with.',
      },
      {
        title: 'Tune the joins',
        text: 'I restructured the PySpark transformations and adjusted how Spark partitioned the data for joins. This changed how Spark distributed the work across parallel tasks.',
      },
      {
        title: 'Check the output',
        text: 'I added checks at two levels: individual fields and complete records. With these controls in place, the pipeline maintained 99.5% accuracy across scheduled runs.',
      },
    ],
    outcomes: [
      { value: '35%', label: 'less processing time' },
      { value: '99.5%', label: 'data accuracy' },
    ],
  },
  {
    number: '02',
    category: 'PLATFORM · ORCHESTRATION',
    title: 'Table Load Orchestration',
    description:
      'I built a Django app for scheduling and monitoring Spark table loads. Users can wait for source data to be ready, track each Spark stage in real time, and cancel a running job.',
    tags: ['Django', 'PySpark', 'JDBC', 'MySQL', 'LDAP', 'SMTP'],
    detailTitle: 'How a scheduled load runs',
    steps: [
      {
        title: 'Wait for the source',
        text: 'Users sign in through LDAP and configure a one-time, daily, or weekly load. If a start condition is set, the scheduler checks the source every minute until the condition passes or the wait limit expires.',
      },
      {
        title: 'Move and merge data',
        text: 'Spark runs the source SQL over JDBC and repartitions the results for parallel writes. In merge mode, I stage the rows, check for duplicate keys, then update existing records and insert new ones in one transaction.',
      },
      {
        title: 'Monitor each run',
        text: 'I connected the progress display to Spark job and stage status. The dashboard shows daily run counts and durations, and email notifications include source row counts and any errors.',
      },
    ],
    outcomes: [
      { value: '3 modes', label: 'overwrite · append · merge' },
      { value: 'Live', label: 'run progress & alerts' },
    ],
  },
  {
    number: '03',
    category: 'ANALYTICS · PERSONAL PROJECT',
    title: 'UPI Fraud Alerts Dashboard',
    description:
      'I built a Streamlit dashboard to compare fraud alerts with confirmed fraud across 200M+ UPI transactions. Analysts can see which rules flag the same activity without inflating the overall alert count.',
    tags: ['Python', 'Streamlit', 'Pandas', 'Plotly', 'Excel'],
    detailTitle: 'How I handled overlapping alerts',
    steps: [
      {
        title: 'Compare segments',
        text: 'I used Pandas to group aggregate Excel data by device, transaction type, and time of day. Interactive Plotly charts show daily trends, recent seven-day results, and month-over-month changes.',
      },
      {
        title: 'Separate rule matches',
        text: 'If an alert matches rules A and B, it belongs in both rule views but only once in the overall total. I split the rule list for per-rule analysis and kept the original rows for totals.',
      },
      {
        title: 'Recalculate the rate',
        text: 'For each filtered view, I subtract confirmed fraud from total alerts and divide by total alerts. This gives the share of alerts that were false positives without giving a quiet day the same weight as a busy one.',
      },
    ],
    outcomes: [
      { value: '10M+', label: 'alerts analyzed' },
      { value: '50K+', label: 'confirmed fraud records' },
    ],
    link: 'https://github.com/Avisivaram/upi-fraud-alerts-dashboard',
  },
];

const skillGroups = [
  {
    number: '01',
    title: 'Build & orchestrate',
    skills: 'Azure Databricks · Apache Spark · PySpark · Airflow · Azure Data Factory · Delta Lake · ETL / ELT',
  },
  {
    number: '02',
    title: 'Model & query',
    skills: 'SQL Server · PostgreSQL · MySQL · Trino · T-SQL · Dimensional modeling · SCD Types 1 & 2',
  },
  {
    number: '03',
    title: 'Ship & support',
    skills: 'Python · FastAPI · Django · Node.js · React · Git · Jenkins · CI / CD · Linux',
  },
  {
    number: '04',
    title: 'Protect & explain',
    skills: 'Data quality · Reconciliation · RBAC · PII masking · Power BI · Regulatory reporting',
  },
];

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="arrow-icon">
      <path d="M3.5 12.5 12 4m0 0H5m7 0v7" />
    </svg>
  );
}

function Landscape() {
  // Sample the same relief at successive depths to draw a wireframe terrain.
  const rows = Array.from({ length: 86 }, (_, i) => {
    const z = i / 85;
    return Array.from({ length: 151 }, (_, j) => {
      const x = j / 150;
      const hill = (a, b, w, d) =>
        Math.exp(-(((x - a) / w) ** 2 + ((z - b) / d) ** 2));
      const height = 248 * hill(.61,.37,.157,.29) + 138 * hill(.31,.51,.14,.22)
        + 120 * hill(.88,.58,.16,.24) + 80 * hill(.51,.8,.24,.15)
        + 55 * hill(.13,.73,.17,.2);
      const ripple = Math.sin(31*x+7*z) + .45*Math.sin(55*x-14*z) + .22*Math.cos(110*x+22*z);
      return [Math.round(20+580*x), +(244+152*z-height*(1+.073*ripple)-14*Math.sin(9*x+6*z)).toFixed(1)];
    });
  });
  return (
    <figure>
      <svg viewBox="0 0 620 440" aria-hidden="true">
        <defs>
          <pattern id="hatch" width="4" height="4" patternUnits="userSpaceOnUse">
            <path d="M0 1H4" stroke="currentColor" strokeWidth="1.6"/>
          </pattern>
        </defs>
        <circle cx="206" cy="124" r="79" fill="url(#hatch)" />
        <g stroke="currentColor" fill="var(--paper)" strokeWidth="1">
          {rows.map((row,i) => <path key={i} d={'M'+row.join(' L')+' V425 H20 Z'} stroke="none"/>)}
          {rows.slice(1).map((row,i) => (
            <g key={i}>
              <path d={'M'+rows[i].join(' L')+' L'+row.slice().reverse().join(' L')+' Z'} />
              <path strokeWidth=".55" d={row.map((p,j)=>j%2?'':'M'+rows[i][j]+' L'+p).join(' ')}/>
            </g>
          ))}
          <path d="M14 35h12m-6-6v12 M594 35h12m-6-6v12 M14 425h12m-6-6v12 M594 425h12m-6-6v12"/>
        </g>
      </svg>
      <figcaption><span>FIG. 01 &nbsp; / &nbsp; DATA TERRAIN</span>13.0827° N &nbsp; 80.2707° E</figcaption>
    </figure>
  );
}

function Project({ project }) {
  const titleId = 'project-' + project.number;
  return (
    <article className="project" aria-labelledby={titleId}>
      <div>
        <small>{project.category}</small>
        <h3 id={titleId}>{project.title}</h3>
        {project.link && (
          <a href={project.link} aria-label={'View ' + project.title + ' on GitHub'}>
            View on GitHub <ArrowIcon />
          </a>
        )}
      </div>
      <div>
        <p>{project.description}</p>
        <div className="tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
      </div>
      <aside>
        {project.outcomes.map(item => <div key={item.label}><b>{item.value}</b>{item.label}</div>)}
      </aside>
      <details className="project-details">
        <summary>{project.detailTitle}</summary>
        <ol>
          {project.steps.map(step => (
            <li key={step.title}>
              <h4>{step.title}</h4>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </details>
    </article>
  );
}

function App() {
  return (
    <div id="top">
      <a className="skip" href="#main">Skip to content</a>
      <header>
        <a className="logo" href="#top" aria-label="Sivaram P, home">SP<span>.</span></a>
        <nav>
          <a href="#work">Projects</a>
          <a href="#journey">Experience</a>
          <a href="#about">About</a>
        </nav>
        <a className="outline" href="#contact">Get in touch <ArrowIcon /></a>
      </header>
      <main id="main">
        <section className="hero">
          <div>
            <small><i/> Chennai, India</small>
            <h1>Sivaram P<span>.</span><br/><em>Data Engineer</em></h1>
            <p>I build data pipelines and analytics platforms for credit risk and regulatory reporting at HDFC Bank.</p>
            <div className="actions">
              <a className="primary" href="#work">View projects ↓</a>
              <a className="resume" href="/Sivaram_P_Resume.docx" download>
                <svg className="arrow-icon" viewBox="0 0 18 18" aria-hidden="true">
                  <path d="M9 2v10m-4-4 4 4 4-4M2 12v4h14v-4" />
                </svg>
                Download resume <span>(DOCX)</span>
              </a>
              <a href="https://github.com/Avisivaram">GitHub <ArrowIcon /></a>
            </div>
          </div>
          <Landscape />
        </section>
        <section className="metrics" aria-label="Career impact">
          {['Faster pipeline runs','Data accuracy','Workflow SLA reliability','Query runtime reduction'].map((label,i) =>
            <div key={label}><strong>{[35,99.5,99,60][i]}<span>%</span></strong>{label}</div>
          )}
        </section>
        <section id="work">
          <small>01 / Projects</small>
          <h2>Selected work</h2>
          {projects.map(project => <Project key={project.number} project={project} />)}
        </section>
        <section id="journey">
          <small>02 / Experience</small>
          <h2>Career history</h2>
          {experience.map(job => (
            <article key={job.company}>
              <div><small>{job.period}</small><h3>{job.role}</h3>{job.company} · {job.location}</div>
              <div className="wide"><p>{job.summary}</p>
                <details><summary>Role highlights</summary>
                  <ul>{job.highlights.map(line => <li key={line}>{line}</li>)}</ul>
                </details>
              </div>
            </article>
          ))}
        </section>
        <section id="about">
          <small>03 / About</small>
          <h2>Skills & education</h2>
          {skillGroups.map(group => <article key={group.number}>
            <h4>{group.title}</h4><p className="wide">{group.skills}</p>
          </article>)}
          <article><h4>Velammal Engineering College</h4><p className="wide">B.E. Computer Science and Engineering · Chennai, India · 2022 · 86%</p></article>
        </section>
        <section id="contact" aria-labelledby="contact-title">
          <small>04 / Contact · Open to Bengaluru</small>
          <h2 id="contact-title">Let's make data <em>make sense.</em></h2>
          <div className="actions">
            <a href="mailto:avisivaram@gmail.com">avisivaram@gmail.com <ArrowIcon /></a>
            <a href="tel:+916382556039" aria-label="Call Sivaram">+91 63825 56039</a>
            <a href="https://www.linkedin.com/in/sivaram-p-59221a1a4">LinkedIn <ArrowIcon /></a>
            <a href="https://github.com/Avisivaram">GitHub <ArrowIcon /></a>
          </div>
        </section>
      </main>
      <footer>© {new Date().getFullYear()} Sivaram P <a href="#top">Back to top ↑</a></footer>
    </div>
  );
}

export default App;
