import { Language, TranslationContent } from '../types';
import { CONTACT_EMAIL, CALENDAR_URL } from './contact';

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  en: {
    nav: {
      brand: 'Aurum BioStudio',
      subbrand: 'Clear biological data analysis',
      badge: 'NON-SENSITIVE DATA ONLY (R&D, AGRO & BENCH) · 3 FOUNDER SPOTS IN TOTAL',
      home: 'Home',
      whatIDo: 'What I do',
      services: 'Services',
      howIWork: 'How I work',
      about: 'About',
      faq: 'FAQ',
      contact: 'Contact',
      bookCall: 'Reserve a spot',
      docsBtn: 'Sample deliverables',
    },

    hero: {
      eyebrow: 'Non-sensitive data only (R&D, agro & bench)',
      title: 'Is your result real, or a false positive?',
      titleHighlight: '',
      subtitle: 'A QA second look at your data before your investors take one. No hiring needed. Verdict in 5 business days.',
      ctaButton: 'Is your dataset viable? Free check',
      ctaNote: 'Describe it, no files needed. I reply within 24 h.',
      secondaryCtaButton: 'Book a founder spot — US$ 240',
      viabilityMailSubject: 'Dataset viability check - Aurum BioStudio',
      viabilityMailBody: `Hello Micaela / Aurum BioStudio,

I would like to check whether my dataset is viable for a data review.

Please reply with:
- Type of data (e.g. qPCR, gene expression, assay, CSV/Excel)
- Question you want to answer
- Number of samples
- Deadline

Do not attach files or send sensitive, clinical, patient or identifiable data in this email.

Best regards,`,
    },

    whatIDo: {
      tag: 'WHAT YOU GET',
      title: 'Clear, defensible deliverables',
      intro:
        'A closed-scope audit designed to give you a clear answer and concrete next steps.',
      items: [
        {
          id: 'verdict',
          title: 'Defensible verdict',
          description:
            'Real signal, false positive/bias, or noise, with a concrete recommendation on what to do next.',
        },
        {
          id: 'figures',
          title: 'Figures ready to defend',
          description:
            '3 to 5 reproducible, high-resolution figures ready for a paper, technical report, or presentation.',
        },
        {
          id: 'code',
          title: 'Code without a black box',
          description:
            'Clean scripts (R/Python) and a plain-language summary so your team can repeat the analysis.',
        },
      ],
    },

    services: {
      tag: 'THE SERVICE',
      title: 'Data Verdict',
      intro:
        'Closed scope, closed price, closed deadline.',
      packages: [
        {
          id: 'data-verdict',
          title: 'Data Verdict',
          description: 'Is your result real signal or a false positive? Avoid submitting a paper, repeating experiments, or presenting to investors based on a false positive or a technical bias in your data.',
          price: 'US$ 240',
          timeline: 'Delivery in 5 business days from receiving the files',
          features: [
            '1 scoped dataset (1 experiment or main comparison, up to 50 samples)',
            'Clear verdict: real signal, false positive/bias, or noise',
            '3 to 5 reproducible figures ready for a paper or presentation',
            'Risk list: biases, batch effects, and limits of your data',
            '45-minute call to review findings (includes 1 round of adjustments)',
            '24-hour viability guarantee: 100% refund if, when reviewing the files, I confirm the dataset does not have the minimum structure to give you a solid verdict.',
          ],
          ctaText: 'Request a founder spot (3 total)',
        },
        {
          id: 'data-review',
          title: 'Data Review',
          description:
            'We review how your data are organized, what information is missing, and how to move your project forward.',
          price: 'From US$ 90',
          timeline: '2–3 business days',
          features: [
            'Review of your files and how they are organized',
            'Call to learn about your project and your needs',
            'Identification of missing information and points to clarify',
            'Summary with recommendations and next steps',
          ],
          ctaText: 'See how it works',
        },
        {
          id: 'analysis-report',
          title: 'Analysis + Report',
          badge: 'Most popular',
          description:
            'I analyze your data according to your project goals and deliver graphs, tables, and a brief report to help you understand the results.',
          price: 'From US$ 108',
          timeline: '5–10 business days',
          features: [
            'Initial data review and development of the agreed analysis',
            'Graphs and tables in the agreed formats',
            'A brief report with methods, results, and limitations',
            'Presentation and consultation meetings as agreed',
          ],
          ctaText: 'See deliverables and example',
        },
        {
          id: 'ongoing-support',
          title: 'Ongoing Support',
          description:
            'Monthly support to review data, develop or update analyses, and keep your results organized.',
          price: 'From US$ 300/month',
          timeline: 'Agreed monthly work plan',
          features: [
            'Support with data and analysis according to your project needs',
            'Creation or updating of graphs, tables, and reports',
            'Record of progress, changes, and next steps',
            'Consultation and review sessions as agreed',
          ],
          ctaText: 'Explore ongoing support',
        },
      ],
      note:
        'Scope: one dataset, up to [N] samples. Larger projects are quoted separately.',
    },

    caseStudy: {
      tag: 'SAMPLE AUDIT #01',
      title: 'Data Verdict: Real biological signal or a qPCR efficiency bias?',
      badge: 'DEMONSTRATION CASE · PUBLIC DATASET (CC BY 4.0)',
      nonSensitiveNote: 'Non-sensitive public dataset (CC BY 4.0) · Example qPCR.xlsx',
      caseRowLabels: ['Context / Raw signal', 'QA finding (bias / batch / assumption)', 'Decision'],
      reproducibleNote: 'Reproducible in R/Python',
      viabilityLink: 'Check viability (24 h)',
      neutralNote: 'Public benchmark dataset (CC BY 4.0) — Damgaard & Treebak, University of Copenhagen (Example qPCR.xlsx). Methodological sensitivity demonstration.',
      realDataLabel: 'Real public data',
      simulatedLabel: 'Simulated scenario',
      contextTitle: 'The problem audited',
      contextItems: [
        'Dataset: 10 experimental samples (Control n=5 vs. NR n=5), evaluating the gene of interest Nmrk2 normalized against the geometric mean of two reference genes (18s and Gapdh).',
        'Critical question: Does the Nmrk2 expression drop hold when correcting for real amplification efficiencies (Amp. F: 18s = 2.062, Gapdh = 1.942, Nmrk2 = 1.975) versus the classic method that assumes perfect efficiency (E = 2.0)?',
        'A second simulated scenario was also reviewed: "Scenario 7 - All qPCR imperfect" (Proof of concept.xlsx), with 2 reference genes, imperfect efficiencies AF = 1.7569, 1.8271 and 2.3051, n = 4 per group.',
      ],
      verdictTitle: 'Executive verdict',
      verdictBadge: 'ROBUST SIGNAL',
      verdictText: 'In Example qPCR.xlsx the Nmrk2 reduction in the NR group is a consistent signal and robust to method choice — not an efficiency bias (NR/Control = 0.28x in both methods). In Scenario 7 (simulated), assuming AF = 2.0 inflates variance and yields p = 0.0586, while the adjusted protocol recovers p = 0.0196.',
      comparisonTitle: 'Side-by-side comparison (Example qPCR.xlsx)',
      comparisonHeaders: ['Method', 'Control (mean ± SD)', 'NR (mean ± SD)', 'Fold-change', 'Statistics'],
      comparisonRows: [
        ['Classic (E = 2.0)', '0.00451 (±0.00132)', '0.00126 (±0.00060)', '0.28x (log2FC = -1.84)', 'Welch t-test p = 0.0030 · Mann-Whitney p = 0.0079'],
        ['Adjusted (real Amp. F)', '0.00597 (±0.00171)', '0.00170 (±0.00081)', '0.28x (log2FC = -1.81)', 'Welch t-test p = 0.0027 · Mann-Whitney p = 0.0079'],
      ],
      decisionLabel: 'Actionable decision',
      decisionText: 'You can move forward with confidence in the direction of the biological effect, avoiding both false alarms and discarding a valid finding due to methodological doubts.',
      figuresTitle: 'Analysis figures (5 reproducible plots)',
      accordionSummary: 'View audited setup, documented risks & next steps',
      expandFigure: 'Enlarge figure',
      closeLightbox: 'Close',
      previousFigure: 'Previous figure',
      nextFigure: 'Next figure',
      methodologyTitle: 'Methodological details',
      figures: [
        { src: '/cases/veredicto_fig1_curva_eficiencias.png', alt: 'Standard curve and amplification efficiencies for 18s, Gapdh and Nmrk2', caption: 'Fig 1 — Standard curve and amplification efficiencies (Amp. F): 18s = 2.0618, Gapdh = 1.9424, Nmrk2 = 1.9755 (6 dilutions 1:2, triplicates).', tabLabel: 'Fig 1 · Standard Curve', shortCaption: 'Standard curves and real amplification efficiencies for 18s, Gapdh and Nmrk2.' },
        { src: '/cases/veredicto_fig2_experimental_comparacion.png', alt: 'Experimental comparison classic vs adjusted method', caption: 'Fig 2 — Experimental comparison (Example qPCR.xlsx): normalized expression by method (Classic E=2.0 vs. Adjusted real Amp. F), Control vs. NR.', tabLabel: 'Fig 2 · Experimental Comparison', shortCaption: 'Classic vs. real-efficiency adjusted normalization, Control vs. NR.' },
        { src: '/cases/veredicto_fig3_delta_muestras.png', alt: 'Per-sample delta between methods', caption: 'Fig 3 — Per-sample difference (n=10): how much each sample shifts when correcting for real efficiencies.', tabLabel: 'Fig 3 · Sample Shift', shortCaption: 'Per-sample shift when correcting for real amplification efficiency.' },
        { src: '/cases/veredicto_fig4_scenario7_pvalor.png', alt: 'Scenario 7 p-value comparison classic vs adjusted', caption: 'Fig 4 — Scenario 7 (simulated, "All qPCR imperfect"): assuming AF = 2.0 inflates variance (p = 0.0586); the adjusted protocol recovers p = 0.0196.', tabLabel: 'Fig 4 · Scenario 7 Variance', shortCaption: 'Scenario 7: assuming AF = 2.0 inflates variance and changes the p-value.' },
        { src: '/cases/veredicto_fig5_scenario7_muestras.png', alt: 'Scenario 7 per-sample values classic vs adjusted', caption: 'Fig 5 — Scenario 7 per-sample values (n=4 per group), classic vs. adjusted, showing the variance inflation under AF = 2.0.', tabLabel: 'Fig 5 · Scenario 7 Samples', shortCaption: 'Scenario 7 per sample: the adjusted method reduces dispersion.' },
      ],
      tableToggle: 'View sample table (n=10)',
      tableHeaders: ['Sample', '18s (CT)', 'Gapdh (CT)', 'Nmrk2 (CT)', 'Classic', 'Adjusted'],
      tableRows: [
        ['Control 1', '15.89', '20.06', '26.55', '0.0026', '0.0035'],
        ['Control 2', '14.86', '18.24', '24.17', '0.0051', '0.0066'],
        ['Control 3', '18.52', '22.22', '27.91', '0.0054', '0.0073'],
        ['Control 4', '15.20', '18.33', '24.20', '0.0058', '0.0075'],
        ['Control 5', '18.29', '21.18', '27.83', '0.0037', '0.0050'],
        ['NR 1', '16.75', '20.53', '28.69', '0.0009', '0.0013'],
        ['NR 2', '16.14', '19.56', '27.99', '0.0009', '0.0012'],
        ['NR 3', '14.85', '18.51', '26.82', '0.0009', '0.0012'],
        ['NR 4', '16.22', '19.38', '27.40', '0.0013', '0.0017'],
        ['NR 5', '16.97', '20.07', '27.30', '0.0023', '0.0031'],
      ],
      risksTitle: 'Documented risks',
      risks: [
        'Mix of experimental and simulated data: Example qPCR.xlsx is real experimental data; Scenario 7 comes from a simulated proof-of-concept sheet.',
        'Mean CT already averaged per sample in Example qPCR.xlsx (no raw technical replicates in the summary table).',
        'Small sample size (n=5 per group), sensitive to dispersion (e.g., NR 5); basal variability in housekeeping CTs in Control (14.86 to 18.52 in 18s).',
        'Sensitivity near alpha = 0.05 in Scenario 7 (p = 0.0586 vs. 0.0196) — method choice flips the decision.',
        'Normalization to the control-group average (not to a single calibrator sample).',
      ],
      nextTitle: 'What to do next',
      nextSteps: [
        'Audit raw thermocycler triplicates (ΔCT < 0.5) and confirm outlier handling.',
        'Validate in a larger cohort or with an orthogonal assay (protein/Western blot).',
        'Report amplification efficiencies explicitly in the publication.',
      ],
      conditionsTitle: 'Data Verdict — service conditions',
      conditions: [
        '1 scoped dataset, delivery in 5 business days from receipt.',
        'US$ 300 standard / US$ 240 founding price for the first 3 projects (in exchange for a short testimonial).',
        '45-minute call to review findings + 1 round of adjustments.',
        '100% refund if, within the first 24 hours of reviewing your files, I confirm the dataset does not have the minimum quality or structure to give you a solid verdict.',
      ],
      ctaText: 'Have preliminary results and need to know if your signal is real before publishing or presenting to investors?',
      ctaButton: 'Data Verdict (US$ 240 — Founding price)',
      sourceLabel: 'Data source',
      sourceText: 'Damgaard, M. V., & Treebak, J. T. (2022). "Protocol for qPCR analysis that corrects for cDNA amplification efficiency" (Supplemental Data, CC BY 4.0, Mendeley Data, V1, DOI: 10.17632/ytbnp523n9.1). Associated protocol DOI: 10.1016/j.xpro.2022.101515.',
    },

    dataReview: {
      closeBtn: 'Close',
      title: 'Data Review',
      lead:
        'Understand where your data stand and what you need to move forward.',
      price: 'From US$90 · 2–3 business days',
      sampleTitle: 'A sample of what you receive',
      sample: {
        title: 'Example review summary',
        materialLabel: 'Files reviewed',
        materialText:
          'A measurement table and a file with sample information.',
        clarifyLabel: 'Information to complete',
        clarifyText:
          'Measurement units, sample identification, and the distinction between repeated measurements and independent samples.',
        nextLabel: 'Recommended next steps',
        nextText:
          'Complete the sample information and review the project goals to propose an analysis approach.',
        disclaimer:
          'Demonstration example. It does not correspond to a client project.',
      },
      howTitle: 'How I work',
      howSteps: [
        'You tell me about your project and share the files through the agreed channel.',
        'I review how the data are organized and identify missing information and points to clarify.',
        'You receive the review document with observations and next steps.',
      ],
      toolsTitle: 'Tools depending on the project',
      tools: [
        {
          name: 'R',
          text: 'Initial exploration of tables and review of their structure.',
        },
        {
          name: 'Python',
          text: 'Review of files and initial checks when appropriate.',
        },
      ],
      toolsNote:
        'Tools are chosen according to the files and the needs of the project.',
      scopeTitle: 'What this stage includes',
      scopeText:
        'This review includes observations and recommendations, as well as correcting and reorganizing your files. It does not include performing statistical analysis or creating graphs. If you need those services, they are agreed on and quoted separately.',
      ctaBtn: 'Ask about a review',
      ctaNote:
        'Tell me about your project and the data you have, even if you don’t know where to start yet.',
    },

    analysisReport: {
      closeBtn: 'Close',
      title: 'Analysis + Report',
      lead: 'From your data to clear, well-documented results.',
      price: 'From US$ 108 · 5–10 business days',
      sample: {
        label: 'Illustrative report view',
        title: 'Analysis of a biological assay',
        subtitle: 'Simulated data to show the structure of the deliverable.',
        questionLabel: 'Question',
        questionText:
          'How does the measured response change between conditions?',
        visualizationLabel: 'Visualization',
        figureSimulatedLabel: 'Simulated data',
        figureTitle: 'Individual observations by condition',
        axisLabel: 'Response — arbitrary units',
        conditionA: 'Condition A',
        conditionB: 'Condition B',
        figureAlt:
          'Dot plot with simulated observations from two conditions. Condition A is shown with circles and Condition B with squares. The response values fall in a similar, overlapping range.',
        figureDescription:
          'Condition A is shown with circles and Condition B with squares. Observations from both groups overlap across the displayed range.',
        interpretationLabel: 'Interpretation',
        interpretationText:
          'Measurements from both conditions overlap. The figure allows exploring their distribution, but on its own it does not allow concluding that a statistical difference exists.',
        methodsLabel: 'About this example',
        methodsText:
          'Individual observations from two conditions are shown using simulated data. No statistical test was performed. In a real project, methods and limitations are documented according to the experimental design and the available data.',
        disclaimer:
          'Demonstration example. It does not correspond to a client project.',
      },
      howTitle: 'How I work',
      howSteps: [
        {
          title: 'We talk about your project',
          text: 'We review your goals, the available data, and your analysis needs. We agree on the work and the deliverables.',
        },
        {
          title: 'I develop the analysis',
          text: 'I review the data and carry out the agreed work, documenting the methods and relevant decisions.',
        },
        {
          title: 'We review the results',
          text: 'You receive the report, graphs, and tables. We discuss their interpretation, any questions that come up, and next steps.',
        },
      ],
      toolsTitle: 'Tools depending on the project',
      tools: [
        {
          name: 'R',
          text: 'Statistical analysis and visualization.',
        },
        {
          name: 'Python',
          text: 'Data preparation and automation when the project requires it.',
        },
        {
          name: 'Quarto',
          text: 'Reports that integrate text, code, and results.',
        },
      ],
      toolsNote:
        'Tools are selected according to the data, the project goals, and the delivery format.',
      scopeTitle: 'What we agree on before we begin',
      scopeText:
        'We define the work, deliverables, budget, and timeline according to the available data and the needs of the project. If new analyses, data, or deliverables are later added that expand the agreed work, we review the budget before moving forward.',
      scopeNote:
        'The timeline is confirmed after reviewing the material and defining the work.',
      ctaBtn: 'Ask about my analysis',
      ctaNote:
        'Tell me about your project and what you need to analyze, even if you don’t have everything defined yet.',
    },

    ongoingSupport: {
      closeBtn: 'Close',
      title: 'Ongoing Support',
      lead:
        'Support to move forward with your data as your project grows.',
      price: 'From US$ 300/month · Agreed monthly work plan',
      sample: {
        label: 'Illustrative view of ongoing support',
        title: 'Example of a monthly plan',
        intro:
          'Tasks and deliverables are defined according to the needs of the project.',
        taskLabel: 'Task',
        outcomeLabel: 'Expected deliverable',
        rows: [
          {
            task: 'Review new files.',
            outcome:
              'Observations on the available information and what remains to be completed.',
          },
          {
            task: 'Update an analysis and its figures.',
            outcome: 'Updated results and graphs.',
          },
          {
            task: 'Review the report and record changes.',
            outcome:
              'A new version of the report and a summary of modifications.',
          },
        ],
        disclaimer:
          'Demonstration example. The tasks included are defined in each proposal.',
      },
      howTitle: 'How I work',
      howSteps: [
        {
          title: 'We organize the work',
          text: 'We discuss your needs and define the tasks, deliverables, and priorities for the month.',
        },
        {
          title: 'We move forward with the data',
          text: 'I carry out the agreed tasks and document relevant changes in the analyses and results.',
        },
        {
          title: 'We review progress',
          text: 'We discuss what was done, resolve questions, and adjust priorities for the next steps.',
        },
      ],
      toolsTitle: 'Tools depending on the project',
      tools: [
        {
          name: 'R',
          text: 'Analysis and creation or updating of graphs and tables.',
        },
        {
          name: 'Python',
          text: 'Data preparation and automation of repetitive tasks when appropriate.',
        },
        {
          name: 'Quarto',
          text: 'Reports that integrate methods, code, and results.',
        },
        {
          name: 'Git',
          text: 'History of changes in scripts and documentation.',
        },
      ],
      toolsNote:
        'Not every project requires every tool. Automation, code delivery, and additional development are agreed before they are carried out.',
      scopeTitle: 'What we agree on before we begin',
      scopeText:
        'We define which tasks and deliverables the monthly plan includes, how the deliverables will be organized, and how consultation and follow-up will work.',
      scopeNote:
        'If work comes up that is outside the plan, I propose the corresponding budget adjustment before moving forward.',
      ctaBtn: 'Ask about monthly support',
      ctaNote:
        'Tell me about your project and where you need support.',
    },

    process: {
      tag: 'HOW WE WORK',
      title: 'How we work',
      subtitle:
        'A short, clear process with a closed scope from day zero.',
      stepPrefix: 'Step',
      ndaNote:
        'Mutual NDA available. Non-sensitive data only.',
      ctaButton: 'Reserve a spot',
      steps: [
        {
          number: 1,
          time: 'Day 0',
          title: 'Filter & NDA (Day 0)',
          description:
            'You confirm the dataset contains no sensitive data, and we sign a confidentiality agreement if you need one.',
        },
        {
          number: 2,
          time: 'Day 0–1',
          title: 'Closed scope',
          description:
            'We define the main comparison, sample size, and delivery criteria before starting.',
        },
        {
          number: 3,
          time: 'Days 1–5',
          title: 'QA audit (Days 1–5)',
          description:
            'I detect batch effects, outliers, and broken assumptions, and build the report with reproducible code.',
        },
        {
          number: 4,
          time: '45 min',
          title: 'Executive close (45 min)',
          description:
            'We review the findings together, apply 1 round of adjustments, and you decide the next step.',
        },
      ],
    },

    howIWork: {
      title: 'How I work',
      intro:
        'A collaborative process designed to keep the project clear from the first conversation to the final result.',
      steps: [
        {
          step: 1,
          title: 'You share your question and goals',
          description:
            'We discuss the biological question, the available data, and how you plan to use the results.',
        },
        {
          step: 2,
          title: 'I review the data and define the work',
          description:
            'I check the dataset structure and explain the analysis, timeline, and deliverables before we begin.',
        },
        {
          step: 3,
          title: 'I create the analysis and outputs',
          description:
            'I prepare the agreed analysis, graphs, tables, and written explanation in a clear format.',
        },
        {
          step: 4,
          title: 'We discuss the results',
          description:
            'We review the outcome together so you can use it with confidence in your next step.',
        },
      ],
    },

    about: {
      title: "Hi, I'm Micaela.",
      text: "I have a background in chemistry and work as a software QA analyst, so my job is to find what doesn't add up before someone else does. I apply the same mindset to lab data: I look for where a result breaks, document it and explain it in plain language. My analyses are reproducible, and I work in English and Spanish.",
      bullets: ['Chemistry background, QA discipline', 'Reproducible, documented analysis', 'Fixed scope, price and deadline'],
    },

    faq: {
      title: 'Frequently asked questions',
      items: [
        {
          question: "What if my data isn't enough to reach a verdict?",
          answer:
            'If within the first 24 hours I confirm the dataset lacks the minimum structure, I refund 100%. No specific result is promised.',
        },
        {
          question: 'Do you work with clinical or patient data?',
          answer:
            'No. Non-sensitive, anonymized data only (bench, agro, environmental microbiome, QC). No clinical, patient, diagnostic, or identifiable data, and no regulatory sign-off.',
        },
        {
          question: 'What types of data do you work with?',
          answer:
            'I can work with biological and experimental datasets such as qPCR/PCR results, laboratory assays, enzyme kinetics, biomarker panels, gene expression tables, and standard CSV, Excel, or TSV files. We confirm the fit during the initial call.',
        },
        {
          question: 'Do I need to send all of my raw files?',
          answer:
            'Not necessarily. We decide what is needed based on the question and the type of analysis. You only share the relevant non-sensitive files and information required for the agreed work. Never send clinical, patient, diagnostic, or identifiable data.',
        },
        {
          question: 'Can you work with our existing tools?',
          answer:
            'Excel, CSV, R, Python, and standard research files. We confirm the format before starting.',
        },
        {
          question: 'Will I receive the code used for the analysis?',
          answer:
            'Yes. Every project includes R/Python scripts and a short run note so your team can repeat the analysis.',
        },
        {
          question: 'Can you guarantee a specific scientific result?',
          answer:
            'No. Scientific results depend on the data and the research question. I can promise careful work, clear communication, and an honest explanation of what the data can and cannot show.',
        },
        {
          question: 'How are project prices calculated?',
          answer:
            'Data Verdict: US$ 240 founding price (first 3 per month, in exchange for a short testimonial), then US$ 300. Larger projects are quoted individually.',
        },
        {
          question: 'How do I pay, and when?',
          answer:
            'Payment is by invoice, in US dollars, before I start work on the Data Verdict. I accept Wise, PayPal and international bank transfer. For clients in Argentina, local bank transfer and Mercado Pago are also available.',
        },
        {
          question: 'Where are you based, and can we work across time zones?',
          answer:
            "I'm based in Argentina (UTC−3) and work remotely with labs and teams in Argentina and abroad. Calls are scheduled in your time zone, and files are shared through an agreed channel. I work in English and Spanish.",
        },
      ],
    },

    contact: {
      title: 'Reserve your founding spot',
      text:
        'I only review non-sensitive, anonymized data (bench R&D, agro, environmental microbiome, process QC). No clinical, patient, diagnostic, or identifiable data, and no regulatory sign-off.',
      button: 'Reserve a spot',
      calendarUrl: CALENDAR_URL,
      calendarLinkLabel: 'Or pick a slot directly in my calendar',
      note:
        'No pressure. If I am not the right fit for your project, I will tell you clearly.',
      emailLabel: 'Prefer to start by email?',
      email: CONTACT_EMAIL,
    },

    contactModal: {
      closeBtn: 'Close',
      title: 'Reserve your spot',
      subtitle:
        'Send a short description and I’ll reply to your work email.',
      emailLabel: 'Email directly',
      copyEmail: 'Copy email',
      copiedEmail: 'Copied!',
      formTitle: 'Reserve a spot',
      formHint: '4 fields. No files or sensitive data in this form.',
      requiredNote: 'Fields marked * are required.',
      nameLabel: 'Name / Team or Laboratory',
      namePlaceholder: 'Your name or lab/team name',
      emailFieldLabel: 'Work email',
      emailPlaceholder: 'you@lab.com',
      serviceInterestLabel: 'Option',
      serviceOptions: [
        { value: 'data-verdict', label: 'Founding spot — Data Verdict (US$ 240)' },
        { value: 'custom', label: 'Larger / custom project' },
      ],
      messageLabel: 'What result do you want to validate, or what do you fear is failing in your dataset? (1–2 lines)',
      messagePlaceholder:
        'Briefly describe the result or concern. Do not include sensitive data.',
      consentLabel:
        'I confirm that the data to be reviewed are NON-SENSITIVE and contain no clinical, diagnostic, or personally identifiable information.',
      sendBtn: 'Send request',
      sendingBtn: 'Sending…',
      successMessage: 'Your request was sent. Thank you for reaching out.',
      errorMessage:
        'We couldn’t send your request. Please try again or email aurum.biostudio@gmail.com.',
      uncertainMessage:
        'We couldn’t confirm whether your request was sent. Please email aurum.biostudio@gmail.com to make sure.',
      emailValidationError: 'Enter a valid email address.',
      messageValidationError: 'Write a short message.',
      consentValidationError: 'You must confirm the data are non-sensitive.',
      privacyNote:
        'Bench R&D, agro, environmental microbiome, and process QC only. No patients, clinical, diagnostic, or identifiable data.',
      formspreeNote: 'Requests are processed through Formspree.',
    },

    deliverables: {
      tag: 'WHAT YOU RECEIVE',
      title: 'Useful results you can work with',
      subtitle:
        'The exact outputs depend on the package and project, but every project is defined clearly before work begins.',
      selectedBadge: 'Selected',
      viewDetail: 'View details',
      previewHeader: 'Deliverable preview',
      previewBadge: 'Example',
      items: [
        {
          id: 'results-report',
          iconName: 'FileCheck',
          title: 'Results Report',
          description:
            'A concise explanation of the analysis, main findings, visualizations, and possible next steps.',
          format: 'PDF • Clear summary',
        },
        {
          id: 'figures-tables',
          iconName: 'BarChart3',
          title: 'Graphs and Tables',
          description:
            'Visual outputs prepared for reports, presentations, papers, or internal discussions.',
          format: 'PNG / SVG / CSV or agreed format',
        },
        {
          id: 'analysis-notes',
          iconName: 'FileText',
          title: 'Analysis Notes',
          description:
            'A record of what was done, which data was used, and how the results should be understood.',
          format: 'Notes • Documentation',
        },
        {
          id: 'next-steps',
          iconName: 'ListOrdered',
          title: 'Suggested Next Steps',
          description:
            'A practical list of possible follow-up analyses or actions based on the project results.',
          format: 'Prioritized list',
        },
      ],
      previews: {
        'results-report': {
          title: 'Results Report Example',
          subtitle:
            'A concise summary of the analysis and main findings.',
          p1: '1. Question: Compare the selected biological measurements between two conditions.',
          p2: '2. Work completed: Data review, exploratory analysis, statistical comparison, and visualization.',
          p3: '3. Main finding: Key patterns and relevant differences are presented with context.',
          highlight:
            'The results are organized so the team can discuss them and decide on possible next steps.',
        },
        'figures-tables': {
          title: 'Graphs and Tables Example',
          subtitle:
            'Visual outputs prepared for a report or presentation.',
          p1: 'Graph 1: Distribution of measurements by condition.',
          p2: 'Graph 2: Comparison of the main variables.',
          p3: 'Table 1: Summary of relevant results.',
          highlight:
            'The figures are designed to make the main information easier to see and explain.',
        },
        'analysis-notes': {
          title: 'Analysis Notes Example',
          subtitle: 'A simple record of the work completed.',
          p1: 'Data used: agreed project dataset.',
          p2: 'Steps completed: review, cleaning, analysis, and visualization.',
          p3: 'Notes: assumptions, limitations, and relevant context.',
          highlight:
            'The documentation helps the team understand how the results were produced.',
        },
        'next-steps': {
          title: 'Suggested Next Steps Example',
          subtitle:
            'Possible actions after reviewing the results.',
          p1: 'Immediate: discuss the main findings with the research team.',
          p2: 'Next: confirm whether additional data or validation is needed.',
          p3: 'Later: consider a follow-up analysis based on the research goal.',
          highlight:
            'The next steps depend on the data, the research question, and the decisions ahead.',
        },
      },
    },

    footer: {
      copyright: '© 2026 Aurum BioStudio. All rights reserved.',
      tagline:
        'Clear biological data analysis for labs, researchers, and biotech teams.',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      backToTop: 'Back to top',
    },

    docsModal: {
      badge: 'Resources',
      title: 'Sample deliverables',
      subtitle:
        'Examples of reports, graphs, tables, and project documents.',
      closeBtn: 'Close',
      allCategory: 'All files',
      downloadPdf: 'Download PDF',
      viewInBrowser: 'Open in browser',
      noDocs: 'No documents found.',
    },

    attachments: [],
  },

  es: {
    nav: {
      brand: 'Aurum BioStudio',
      subbrand: 'Análisis claro de datos biológicos',
      badge: 'SOLO DATOS NO SENSIBLES (I+D, AGRO Y BENCH) · 3 CUPOS FUNDADOR EN TOTAL',
      home: 'Inicio',
      whatIDo: 'Qué hago',
      services: 'Servicios',
      howIWork: 'Cómo trabajo',
      about: 'Sobre mí',
      faq: 'Preguntas frecuentes',
      contact: 'Contacto',
      bookCall: 'Reservar cupo',
      docsBtn: 'Entregables de ejemplo',
    },

    hero: {
      eyebrow: 'Solo datos no sensibles (I+D, agro y bench)',
      title: '¿Tu resultado es señal real o un falso positivo?',
      titleHighlight: '',
      subtitle: 'Una segunda mirada de QA a tus datos antes de que la haga tu inversor, sin contratar a nadie. Veredicto en 5 días hábiles.',
      ctaButton: '¿Es viable tu dataset? Consultalo gratis',
      ctaNote: 'Describilo sin adjuntar archivos. Respondo en 24 h.',
      secondaryCtaButton: 'Reservar cupo fundador — US$ 240',
      viabilityMailSubject: 'Consulta de viabilidad de dataset - Aurum BioStudio',
      viabilityMailBody: `Hola Micaela / Aurum BioStudio,

Quiero consultar si mi dataset es viable para una revisión de datos.

Por favor, respondé con:
- Tipo de dato (por ejemplo, qPCR, expresión génica, assay, CSV/Excel)
- Pregunta que querés resolver
- Cantidad de muestras
- Fecha límite

No adjuntes archivos ni envíes datos sensibles, clínicos, de pacientes ni identificables en este correo.

Saludos,`,
    },

    whatIDo: {
      tag: 'LO QUE RECIBÍS',
      title: 'Entregables claros y defendibles',
      intro:
        'Una auditoría de alcance cerrado para darte una respuesta clara y próximos pasos concretos.',
      items: [
        {
          id: 'verdict',
          title: 'Veredicto defendible',
          description:
            'Señal real, falso positivo/sesgo o ruido, con recomendación concreta sobre qué hacer después.',
        },
        {
          id: 'figures',
          title: 'Figuras listas para defender',
          description:
            '3 a 5 gráficos reproducibles en alta resolución listos para paper, reporte técnico o presentación.',
        },
        {
          id: 'code',
          title: 'Código sin caja negra',
          description:
            'Scripts limpios (R/Python) y resumen en lenguaje práctico para que tu equipo pueda repetir el análisis.',
        },
      ],
    },

    services: {
      tag: 'EL SERVICIO',
      title: 'Veredicto de datos',
      intro:
        'Alcance cerrado, precio cerrado, plazo cerrado.',
      packages: [
        {
          id: 'data-verdict',
          title: 'Veredicto de datos',
          description: '¿Tu resultado es señal real o un falso positivo? Evitá enviar un paper, repetir experimentos o presentar ante inversores basándote en un falso positivo o un sesgo técnico de tus datos.',
          price: 'US$ 240',
          timeline: 'Entrega en 5 días hábiles desde la recepción de los archivos',
          features: [
            '1 dataset acotado (1 experimento o comparación principal, hasta 50 muestras)',
            'Veredicto claro: señal real, falso positivo/sesgo o ruido',
            '3 a 5 figuras reproducibles listas para paper o presentación',
            'Lista de riesgos: sesgos, batch effects y límites de tus datos',
            'Llamada de 45 minutos para revisar hallazgos (incluye 1 ronda de ajuste)',
            'Garantía de viabilidad en 24 h: devolución del 100% si al revisar los archivos confirmo que el dataset no tiene la estructura mínima para darte un veredicto sólido.',
          ],
          ctaText: 'Pedir cupo fundador (3 en total)',
        },
        {
          id: 'data-review',
          title: 'Revisión de datos',
          description:
            'Revisamos cómo están organizados tus datos, qué información falta y cómo avanzar con tu proyecto.',
          price: 'Desde US$ 90',
          timeline: '2–3 días hábiles',
          features: [
            'Revisión de tus archivos y de cómo están organizados.',
            'Llamada para conocer tu proyecto y tus necesidades.',
            'Identificación de información faltante y puntos por aclarar.',
            'Resumen con recomendaciones y próximos pasos.',
          ],
          ctaText: 'Ver cómo funciona',
        },
        {
          id: 'analysis-report',
          title: 'Análisis + Reporte',
          badge: 'Más elegido',
          description:
            'Analizo tus datos según los objetivos de tu proyecto y te entrego gráficos, tablas y un reporte breve para entender los resultados.',
          price: 'Desde US$ 108',
          timeline: '5–10 días hábiles',
          features: [
            'Revisión inicial de los datos y desarrollo del análisis acordado.',
            'Gráficos y tablas en los formatos acordados.',
            'Un reporte breve con métodos, resultados y limitaciones.',
            'Reuniones de presentación y consulta según lo acordado.',
          ],
          ctaText: 'Ver entregables y ejemplo',
        },
        {
          id: 'ongoing-support',
          title: 'Apoyo continuo',
          description:
            'Acompañamiento mensual para revisar datos, desarrollar o actualizar análisis y mantener tus resultados organizados.',
          price: 'Desde US$ 300/mes',
          timeline: 'Plan de trabajo mensual acordado',
          features: [
            'Apoyo con datos y análisis según las necesidades del proyecto.',
            'Elaboración o actualización de gráficos, tablas y reportes.',
            'Registro de avances, cambios y próximos pasos.',
            'Espacios de consulta y revisión según lo acordado.',
          ],
          ctaText: 'Ver el acompañamiento',
        },
      ],
      note:
        'Alcance: un dataset, hasta [N] muestras. Los proyectos más grandes se cotizan aparte.',
    },

    caseStudy: {
      tag: 'AUDITORÍA DE EJEMPLO #01',
      title: 'Veredicto de Datos: ¿Señal biológica real o sesgo de eficiencia en qPCR?',
      badge: 'CASO DEMOSTRATIVO · DATASET PÚBLICO (CC BY 4.0)',
      nonSensitiveNote: 'Dataset público no sensible (CC BY 4.0) · Example qPCR.xlsx',
      caseRowLabels: ['Contexto / Señal cruda', 'Hallazgo QA (sesgo / batch / supuesto)', 'Decisión'],
      reproducibleNote: 'Reproducible en R/Python',
      viabilityLink: 'Revisar viabilidad (24 h)',
      neutralNote: 'Dataset de referencia pública (CC BY 4.0) — Damgaard & Treebak, Universidad de Copenhague (Example qPCR.xlsx). Demostración de sensibilidad metodológica.',
      realDataLabel: 'Dato público real',
      simulatedLabel: 'Escenario simulado',
      contextTitle: 'El problema auditado',
      contextItems: [
        'Dataset: 10 muestras experimentales (Control n=5 vs. NR n=5), evaluando el gen de interés Nmrk2 normalizado contra la media geométrica de dos genes de referencia (18s y Gapdh).',
        'Pregunta crítica: ¿Se sostiene la caída de expresión de Nmrk2 al corregir por las eficiencias reales de amplificación (Amp. F: 18s = 2.062, Gapdh = 1.942, Nmrk2 = 1.975) frente al método clásico que asume eficiencia perfecta (E = 2.0)?',
        'También se revisó un escenario simulado: "Scenario 7 - All qPCR imperfect" (Proof of concept.xlsx), con 2 genes de referencia y eficiencias imperfectas AF = 1.7569, 1.8271 y 2.3051, n = 4 por grupo.',
      ],
      verdictTitle: 'Veredicto ejecutivo',
      verdictBadge: 'SEÑAL ROBUSTA',
      verdictText: 'En Example qPCR.xlsx la reducción de Nmrk2 en el grupo NR es una señal consistente y robusta a la elección del método, no un sesgo de eficiencia (NR/Control = 0.28x en ambos métodos). En Scenario 7 (simulado), asumir AF = 2.0 infla la varianza y da p = 0.0586, mientras que el protocolo ajustado recupera p = 0.0196.',
      comparisonTitle: 'Comparación lado a lado (Example qPCR.xlsx)',
      comparisonHeaders: ['Método', 'Control (media ± DE)', 'NR (media ± DE)', 'Fold-change', 'Estadística'],
      comparisonRows: [
        ['Clásico (E = 2.0)', '0.00451 (±0.00132)', '0.00126 (±0.00060)', '0.28x (log2FC = -1.84)', 'Welch t-test p = 0.0030 · Mann-Whitney p = 0.0079'],
        ['Ajustado (Amp. F real)', '0.00597 (±0.00171)', '0.00170 (±0.00081)', '0.28x (log2FC = -1.81)', 'Welch t-test p = 0.0027 · Mann-Whitney p = 0.0079'],
      ],
      decisionLabel: 'Decisión accionable',
      decisionText: 'Se puede avanzar con confianza en la dirección del efecto biológico, evitando tanto falsas alarmas como descartar un hallazgo válido por dudas metodológicas.',
      figuresTitle: 'Visualización del análisis (5 gráficos reproducibles)',
      accordionSummary: 'Ver setup auditado, riesgos documentados y próximos pasos',
      expandFigure: 'Ampliar figura',
      closeLightbox: 'Cerrar',
      previousFigure: 'Figura anterior',
      nextFigure: 'Figura siguiente',
      methodologyTitle: 'Detalles metodológicos',
      figures: [
        { src: '/cases/veredicto_fig1_curva_eficiencias.png', alt: 'Curva estándar y eficiencias de amplificación de 18s, Gapdh y Nmrk2', caption: 'Fig 1 — Curva estándar y eficiencias de amplificación (Amp. F): 18s = 2.0618, Gapdh = 1.9424, Nmrk2 = 1.9755 (6 diluciones 1:2, triplicados).', tabLabel: 'Fig 1 · Curva estándar', shortCaption: 'Curvas estándar y eficiencias reales de 18s, Gapdh y Nmrk2.' },
        { src: '/cases/veredicto_fig2_experimental_comparacion.png', alt: 'Comparación experimental método clásico vs ajustado', caption: 'Fig 2 — Comparación experimental (Example qPCR.xlsx): expresión normalizada por método (Clásico E=2.0 vs. Ajustado Amp. F real), Control vs. NR.', tabLabel: 'Fig 2 · Comparación experimental', shortCaption: 'Normalización clásica vs. ajustada por eficiencia real, Control vs. NR.' },
        { src: '/cases/veredicto_fig3_delta_muestras.png', alt: 'Delta por muestra entre métodos', caption: 'Fig 3 — Diferencia por muestra (n=10): cuánto se desplaza cada muestra al corregir por eficiencias reales.', tabLabel: 'Fig 3 · Desplazamiento por muestra', shortCaption: 'Desplazamiento por muestra al corregir por eficiencia real.' },
        { src: '/cases/veredicto_fig4_scenario7_pvalor.png', alt: 'Scenario 7 comparación de p-valor clásico vs ajustado', caption: 'Fig 4 — Scenario 7 (simulado, "All qPCR imperfect"): asumir AF = 2.0 infla la varianza (p = 0.0586); el protocolo ajustado recupera p = 0.0196.', tabLabel: 'Fig 4 · Varianza Scenario 7', shortCaption: 'Scenario 7: asumir AF = 2.0 infla la varianza y cambia el p-valor.' },
        { src: '/cases/veredicto_fig5_scenario7_muestras.png', alt: 'Scenario 7 valores por muestra clásico vs ajustado', caption: 'Fig 5 — Valores por muestra en Scenario 7 (n=4 por grupo), clásico vs. ajustado, mostrando la inflación de varianza bajo AF = 2.0.', tabLabel: 'Fig 5 · Muestras Scenario 7', shortCaption: 'Scenario 7 por muestra: el método ajustado reduce la dispersión.' },
      ],
      tableToggle: 'Ver tabla de muestras (n=10)',
      tableHeaders: ['Muestra', '18s (CT)', 'Gapdh (CT)', 'Nmrk2 (CT)', 'Clásica', 'Ajustada'],
      tableRows: [
        ['Control 1', '15.89', '20.06', '26.55', '0.0026', '0.0035'],
        ['Control 2', '14.86', '18.24', '24.17', '0.0051', '0.0066'],
        ['Control 3', '18.52', '22.22', '27.91', '0.0054', '0.0073'],
        ['Control 4', '15.20', '18.33', '24.20', '0.0058', '0.0075'],
        ['Control 5', '18.29', '21.18', '27.83', '0.0037', '0.0050'],
        ['NR 1', '16.75', '20.53', '28.69', '0.0009', '0.0013'],
        ['NR 2', '16.14', '19.56', '27.99', '0.0009', '0.0012'],
        ['NR 3', '14.85', '18.51', '26.82', '0.0009', '0.0012'],
        ['NR 4', '16.22', '19.38', '27.40', '0.0013', '0.0017'],
        ['NR 5', '16.97', '20.07', '27.30', '0.0023', '0.0031'],
      ],
      risksTitle: 'Riesgos documentados',
      risks: [
        'Mezcla de datos experimentales y simulados: Example qPCR.xlsx es dato experimental real; Scenario 7 proviene de una hoja de prueba de concepto simulada.',
        'Mean CT ya promediado por muestra en Example qPCR.xlsx (sin réplicas técnicas individuales en la tabla resumen).',
        'Tamaño muestral acotado (n=5 por grupo), sensible a dispersión (ej. NR 5); variabilidad basal en CT de genes housekeeping en Control (14.86 a 18.52 en 18s).',
        'Sensibilidad cerca de alfa = 0.05 en Scenario 7 (p = 0.0586 vs. 0.0196): la elección del método cambia la decisión.',
        'Normalización al promedio del grupo control (no a una única muestra calibradora).',
      ],
      nextTitle: 'Qué hacer después',
      nextSteps: [
        'Auditar triplicados crudos del termociclador (ΔCT < 0.5) y confirmar manejo de outliers.',
        'Validar en una cohorte ampliada o con un ensayo ortogonal (proteína/Western blot).',
        'Reportar explícitamente las eficiencias de amplificación en la publicación.',
      ],
      conditionsTitle: 'Veredicto de datos — condiciones del servicio',
      conditions: [
        '1 dataset acotado, entrega en 5 días hábiles desde la recepción.',
        'US$ 300 estándar / US$ 240 precio fundador para los primeros 3 proyectos (a cambio de un testimonio breve).',
        'Llamada de 45 minutos para revisar los hallazgos + 1 ronda de ajuste.',
        'Garantía de devolución del 100% si dentro de las primeras 24 horas de revisar los archivos se confirma que no tienen la calidad o estructura mínima para un veredicto sólido.',
      ],
      ctaText: '¿Tenés resultados preliminares y necesitás saber si tu señal es real antes de publicar o presentar a inversores?',
      ctaButton: 'Veredicto de datos (US$ 240 — Precio Fundador)',
      sourceLabel: 'Fuente de datos',
      sourceText: 'Damgaard, M. V., & Treebak, J. T. (2022). «Protocol for qPCR analysis that corrects for cDNA amplification efficiency» (datos suplementarios, CC BY 4.0, Mendeley Data, V1, DOI: 10.17632/ytbnp523n9.1). Protocolo asociado: DOI 10.1016/j.xpro.2022.101515.',
    },

    dataReview: {
      closeBtn: 'Cerrar',
      title: 'Revisión de datos',
      lead: 'Entendé cómo están tus datos y qué necesitás para avanzar.',
      price: 'Desde US$90 · 2–3 días hábiles',
      sampleTitle: 'Una muestra de lo que recibís',
      sample: {
        title: 'Ejemplo de resumen de revisión',
        materialLabel: 'Archivos revisados',
        materialText:
          'Una tabla de mediciones y un archivo con información de las muestras.',
        clarifyLabel: 'Información por completar',
        clarifyText:
          'Unidades de medición, identificación de las muestras y distinción entre mediciones repetidas y muestras independientes.',
        nextLabel: 'Próximos pasos recomendados',
        nextText:
          'Completar la información de las muestras y revisar los objetivos del proyecto para proponer un enfoque de análisis.',
        disclaimer:
          'Ejemplo demostrativo. No corresponde a un proyecto de cliente.',
      },
      howTitle: 'Cómo trabajo',
      howSteps: [
        'Me contás sobre tu proyecto y compartís los archivos por el canal acordado.',
        'Reviso cómo están organizados los datos e identifico información faltante y puntos por aclarar.',
        'Recibís el documento de revisión con observaciones y próximos pasos.',
      ],
      toolsTitle: 'Herramientas según el proyecto',
      tools: [
        {
          name: 'R',
          text: 'Exploración inicial de tablas y revisión de su estructura.',
        },
        {
          name: 'Python',
          text: 'Revisión de archivos y comprobaciones iniciales cuando corresponde.',
        },
      ],
      toolsNote:
        'Las herramientas se eligen según los archivos y las necesidades del proyecto.',
      scopeTitle: 'Qué incluye esta etapa',
      scopeText:
        'Esta revisión incluye observaciones y recomendaciones, y también corregir y reorganizar los archivos. No incluye realizar el análisis estadístico ni elaborar gráficos. Si necesitás esos trabajos, se acuerdan y presupuestan por separado.',
      ctaBtn: 'Consultar por una revisión',
      ctaNote:
        'Contame sobre tu proyecto y los datos que tenés, aunque todavía no sepas por dónde empezar.',
    },

    analysisReport: {
      closeBtn: 'Cerrar',
      title: 'Análisis + Reporte',
      lead: 'De tus datos a resultados claros y bien documentados.',
      price: 'Desde US$ 108 · 5–10 días hábiles',
      sample: {
        label: 'Vista ilustrativa de un reporte',
        title: 'Análisis de un ensayo biológico',
        subtitle: 'Datos simulados para mostrar la estructura del entregable.',
        questionLabel: 'Pregunta',
        questionText:
          '¿Cómo cambia la respuesta medida entre las condiciones?',
        visualizationLabel: 'Visualización',
        figureSimulatedLabel: 'Datos simulados',
        figureTitle: 'Observaciones individuales por condición',
        axisLabel: 'Respuesta — unidades arbitrarias',
        conditionA: 'Condición A',
        conditionB: 'Condición B',
        figureAlt:
          'Gráfico de puntos con observaciones simuladas de dos condiciones. La condición A se muestra con círculos y la condición B con cuadrados. Los valores de respuesta se distribuyen en un rango similar y se superponen.',
        figureDescription:
          'La condición A se representa con círculos y la condición B con cuadrados. Las observaciones de ambos grupos se superponen en el rango mostrado.',
        interpretationLabel: 'Interpretación',
        interpretationText:
          'Las mediciones de ambas condiciones se superponen. La figura permite explorar su distribución, pero por sí sola no permite concluir que exista una diferencia estadística.',
        methodsLabel: 'Sobre este ejemplo',
        methodsText:
          'Se muestran observaciones individuales de dos condiciones con datos simulados. No se realizó una prueba estadística. En un proyecto real, los métodos y las limitaciones se documentan según el diseño experimental y los datos disponibles.',
        disclaimer:
          'Ejemplo demostrativo. No corresponde a un proyecto de cliente.',
      },
      howTitle: 'Cómo trabajo',
      howSteps: [
        {
          title: 'Conversamos sobre tu proyecto',
          text: 'Revisamos tus objetivos, los datos disponibles y las necesidades de análisis. Acordamos el trabajo y los entregables.',
        },
        {
          title: 'Desarrollo el análisis',
          text: 'Reviso los datos y realizo el trabajo acordado, documentando los métodos y las decisiones relevantes.',
        },
        {
          title: 'Revisamos los resultados',
          text: 'Recibís el reporte, los gráficos y las tablas. Conversamos sobre su interpretación, las dudas que surjan y los próximos pasos.',
        },
      ],
      toolsTitle: 'Herramientas según el proyecto',
      tools: [
        {
          name: 'R',
          text: 'Análisis estadístico y visualización.',
        },
        {
          name: 'Python',
          text: 'Preparación de datos y automatización cuando el proyecto lo requiere.',
        },
        {
          name: 'Quarto',
          text: 'Elaboración de reportes que integran texto, código y resultados.',
        },
      ],
      toolsNote:
        'Las herramientas se seleccionan según los datos, los objetivos del proyecto y el formato de entrega.',
      scopeTitle: 'Qué se acuerda antes de comenzar',
      scopeText:
        'Definimos el trabajo, los entregables, el presupuesto y el plazo según los datos disponibles y las necesidades del proyecto. Si después se incorporan nuevos análisis, datos o entregables que amplíen el trabajo acordado, revisamos el presupuesto antes de avanzar.',
      scopeNote:
        'El plazo se confirma al revisar el material y definir el trabajo.',
      ctaBtn: 'Consultar por mi análisis',
      ctaNote:
        'Contame sobre tu proyecto y lo que necesitás analizar, aunque todavía no tengas todo definido.',
    },

    ongoingSupport: {
      closeBtn: 'Cerrar',
      title: 'Apoyo continuo',
      lead:
        'Acompañamiento para avanzar con tus datos a medida que crece tu proyecto.',
      price: 'Desde US$ 300/mes · Plan de trabajo mensual acordado',
      sample: {
        label: 'Vista ilustrativa del acompañamiento',
        title: 'Ejemplo de un plan mensual',
        intro:
          'Las tareas y los entregables se definen según las necesidades del proyecto.',
        taskLabel: 'Tarea',
        outcomeLabel: 'Entregable previsto',
        rows: [
          {
            task: 'Revisar nuevos archivos.',
            outcome:
              'Observaciones sobre la información disponible y lo que falta completar.',
          },
          {
            task: 'Actualizar un análisis y sus figuras.',
            outcome: 'Resultados y gráficos actualizados.',
          },
          {
            task: 'Revisar el reporte y registrar cambios.',
            outcome:
              'Nueva versión del reporte y resumen de modificaciones.',
          },
        ],
        disclaimer:
          'Ejemplo demostrativo. Las tareas incluidas se definen en cada propuesta.',
      },
      howTitle: 'Cómo trabajo',
      howSteps: [
        {
          title: 'Organizamos el trabajo',
          text: 'Conversamos sobre tus necesidades y definimos las tareas, los entregables y las prioridades del mes.',
        },
        {
          title: 'Avanzamos con los datos',
          text: 'Realizo las tareas acordadas y documento los cambios relevantes en los análisis y resultados.',
        },
        {
          title: 'Revisamos los avances',
          text: 'Conversamos sobre lo realizado, resolvemos dudas y ajustamos las prioridades para los próximos pasos.',
        },
      ],
      toolsTitle: 'Herramientas según el proyecto',
      tools: [
        {
          name: 'R',
          text: 'Análisis y elaboración o actualización de gráficos y tablas.',
        },
        {
          name: 'Python',
          text: 'Preparación de datos y automatización de tareas repetitivas cuando corresponde.',
        },
        {
          name: 'Quarto',
          text: 'Reportes que integran métodos, código y resultados.',
        },
        {
          name: 'Git',
          text: 'Historial de cambios en scripts y documentación.',
        },
      ],
      toolsNote:
        'No todos los proyectos requieren todas las herramientas. La automatización, la entrega de código y los desarrollos adicionales se acuerdan antes de realizarlos.',
      scopeTitle: 'Qué se acuerda antes de comenzar',
      scopeText:
        'Definimos qué tareas y entregables incluye el plan mensual, cómo se organizarán las entregas y cuál será la modalidad de consulta y seguimiento.',
      scopeNote:
        'Si surge trabajo que queda fuera del plan, te propongo el ajuste de presupuesto correspondiente antes de avanzar.',
      ctaBtn: 'Consultar por apoyo mensual',
      ctaNote:
        'Contame sobre tu proyecto y en qué necesitás acompañamiento.',
    },

    process: {
      tag: 'CÓMO TRABAJAMOS',
      title: 'Cómo trabajamos',
      subtitle:
        'Un proceso corto y claro, con alcance cerrado desde el día cero.',
      stepPrefix: 'Paso',
      ndaNote:
        'NDA mutuo disponible. Solo datos no sensibles.',
      ctaButton: 'Reservar cupo',
      steps: [
        {
          number: 1,
          time: 'Día 0',
          title: 'Filtro y NDA (Día 0)',
          description:
            'Confirmás que el dataset no contiene datos sensibles y firmamos acuerdo de confidencialidad si lo necesitás.',
        },
        {
          number: 2,
          time: 'Día 0–1',
          title: 'Alcance cerrado',
          description:
            'Definimos la comparación principal, el tamaño de muestra y el criterio de entrega antes de iniciar.',
        },
        {
          number: 3,
          time: 'Días 1–5',
          title: 'Auditoría QA (Días 1–5)',
          description:
            'Detecto batch effects, outliers, supuestos rotos y armo el reporte con código reproducible.',
        },
        {
          number: 4,
          time: '45 min',
          title: 'Cierre ejecutivo (45 min)',
          description:
            'Revisamos juntos los hallazgos, aplicamos 1 ronda de ajuste y decidís el siguiente paso.',
        },
      ],
    },

    howIWork: {
      title: 'Cómo trabajo',
      intro:
        'Un proceso colaborativo para mantener claro el proyecto desde la primera conversación hasta el resultado final.',
      steps: [
        {
          step: 1,
          title: 'Compartís tu pregunta y tus objetivos',
          description:
            'Hablamos sobre la pregunta biológica, los datos disponibles y el uso que querés darle a los resultados.',
        },
        {
          step: 2,
          title: 'Reviso los datos y defino el trabajo',
          description:
            'Reviso la estructura del dataset y explico el análisis, los tiempos y los entregables antes de comenzar.',
        },
        {
          step: 3,
          title: 'Creo el análisis y los resultados',
          description:
            'Preparo el análisis acordado, los gráficos, las tablas y la explicación escrita en un formato claro.',
        },
        {
          step: 4,
          title: 'Conversamos sobre los resultados',
          description:
            'Revisamos juntos el resultado para que puedas usarlo con confianza en tu próximo paso.',
        },
      ],
    },

    about: {
      title: 'Hola, soy Micaela.',
      text: 'Tengo formación en química y trabajo como analista de QA de software, así que mi oficio es encontrar lo que no cierra antes de que lo vea otro. Aplico esa misma mirada a datos de laboratorio: busco dónde se rompe un resultado, lo documento y te lo explico en lenguaje claro. Mis análisis son reproducibles y trabajo en inglés y español.',
      bullets: ['Formación en química, disciplina de QA', 'Análisis reproducible y documentado', 'Alcance, precio y plazo cerrados'],
    },

    faq: {
      title: 'Preguntas frecuentes',
      items: [
        {
          question: '¿Qué pasa si mis datos no alcanzan para dar un veredicto?',
          answer:
            'Si en las primeras 24 horas confirmo que el dataset no tiene la estructura mínima, te devuelvo el 100%. No prometo un resultado específico.',
        },
        {
          question: '¿Trabajás con datos clínicos o de pacientes?',
          answer:
            'No. Solo datos no sensibles y anonimizados (bench, agro, microbioma ambiental, control de calidad). Nada de datos clínicos, pacientes, diagnósticos ni identificables, y sin firma regulatoria.',
        },
        {
          question: '¿Con qué tipo de datos trabajás?',
          answer:
            'Puedo trabajar con datos biológicos y experimentales como resultados de qPCR/PCR, ensayos de laboratorio, cinética enzimática, paneles de biomarcadores, tablas de expresión génica y archivos CSV, Excel o TSV. Confirmamos si el proyecto encaja durante la llamada inicial.',
        },
        {
          question: '¿Necesito enviarte todos mis archivos crudos?',
          answer:
            'No necesariamente. Definimos qué hace falta según la pregunta y el tipo de análisis. Solo compartís los archivos no sensibles y la información relevantes para el trabajo acordado. Nunca envíes datos clínicos, de pacientes, diagnósticos ni identificables.',
        },
        {
          question: '¿Podés trabajar con las herramientas que ya usamos?',
          answer:
            'Excel, CSV, R, Python y archivos habituales de investigación. Confirmamos el formato antes de empezar.',
        },
        {
          question: '¿Voy a recibir el código usado para el análisis?',
          answer:
            'Sí. Cada proyecto incluye scripts en R/Python y una nota breve para ejecutarlos, así tu equipo puede repetir el análisis.',
        },
        {
          question: '¿Podés garantizar un resultado científico específico?',
          answer:
            'No. Los resultados científicos dependen de los datos y de la pregunta de investigación. Sí puedo ofrecer un trabajo cuidadoso, una comunicación clara y una explicación honesta de lo que los datos pueden y no pueden mostrar.',
        },
        {
          question: '¿Cómo se calcula el precio del proyecto?',
          answer:
            'Veredicto de datos: US$ 240 precio fundador (primeros 3 por mes, a cambio de un testimonio breve) y luego US$ 300. Proyectos más grandes se cotizan aparte.',
        },
        {
          question: '¿Cómo y cuándo se paga?',
          answer:
            'El pago es por factura, en dólares, antes de que empiece a trabajar en el Veredicto de datos. Acepto Wise, PayPal y transferencia bancaria internacional. Para clientes en Argentina también hay transferencia bancaria local y Mercado Pago.',
        },
        {
          question: '¿Dónde estás y podemos trabajar en distintas zonas horarias?',
          answer:
            'Estoy en Argentina (UTC−3) y trabajo de forma remota con laboratorios y equipos de Argentina y del exterior. Las llamadas se agendan en tu zona horaria y los archivos se comparten por un canal acordado. Trabajo en español e inglés.',
        },
      ],
    },

    contact: {
      title: 'Reservá tu cupo fundador',
      text:
        'Solo reviso datos no sensibles y anonimizados (I+D de bench, agro, microbioma ambiental y control de calidad de procesos). No acepto datos clínicos, de pacientes, diagnósticos ni información identificable, ni ofrezco firma regulatoria.',
      button: 'Reservar cupo',
      calendarUrl: CALENDAR_URL,
      calendarLinkLabel: 'O elegí un horario directo en mi calendario',
      note:
        'Sin presión. Si no soy la persona indicada para tu proyecto, te lo voy a decir con claridad.',
      emailLabel: '¿Preferís empezar por email?',
      email: CONTACT_EMAIL,
    },

    contactModal: {
      closeBtn: 'Cerrar',
      title: 'Reservá tu cupo',
      subtitle:
        'Enviá una descripción breve y te respondo a tu email laboral.',
      emailLabel: 'Escribir directamente',
      copyEmail: 'Copiar email',
      copiedEmail: '¡Copiado!',
      formTitle: 'Reservar cupo',
      formHint: '4 campos. No subas archivos ni datos sensibles en este formulario.',
      requiredNote: 'Los campos con * son obligatorios.',
      nameLabel: 'Nombre / Equipo o Laboratorio',
      namePlaceholder: 'Tu nombre o el de tu equipo/laboratorio',
      emailFieldLabel: 'Email laboral',
      emailPlaceholder: 'tu@laboratorio.com',
      serviceInterestLabel: 'Opción',
      serviceOptions: [
        { value: 'data-verdict', label: 'Cupo Fundador — Veredicto de datos (US$ 240)' },
        { value: 'custom', label: 'Proyecto ampliado / A medida' },
      ],
      messageLabel: '¿Qué resultado querés validar o qué te preocupa que esté fallando en tu dataset? (1–2 líneas)',
      messagePlaceholder:
        'Describí brevemente el resultado o la preocupación. No incluyas datos sensibles.',
      consentLabel:
        'Confirmo que los datos a revisar son NO sensibles y NO contienen información clínica, diagnóstica ni datos personales identificables',
      sendBtn: 'Enviar solicitud',
      sendingBtn: 'Enviando…',
      successMessage:
        'Tu solicitud fue enviada. Gracias por contactarme.',
      errorMessage:
        'No pudimos enviar tu solicitud. Intentá nuevamente o escribime a aurum.biostudio@gmail.com.',
      uncertainMessage:
        'No pudimos confirmar si tu solicitud se envió. Escribime a aurum.biostudio@gmail.com para asegurarte.',
      emailValidationError: 'Ingresá un email válido.',
      messageValidationError: 'Escribí un mensaje breve.',
      consentValidationError: 'Tenés que confirmar que los datos son no sensibles.',
      privacyNote:
        'Solo I+D de bench, agro, microbioma ambiental y control de calidad de procesos. Sin pacientes, datos clínicos, diagnósticos ni identificables.',
      formspreeNote: 'Las solicitudes se procesan mediante Formspree.',
    },

    deliverables: {
      tag: 'LO QUE RECIBÍS',
      title: 'Resultados útiles para seguir trabajando',
      subtitle:
        'Los resultados exactos dependen del paquete y del proyecto, pero definimos todo con claridad antes de comenzar.',
      selectedBadge: 'Seleccionado',
      viewDetail: 'Ver detalle',
      previewHeader: 'Vista previa del entregable',
      previewBadge: 'Ejemplo',
      items: [
        {
          id: 'results-report',
          iconName: 'FileCheck',
          title: 'Reporte de resultados',
          description:
            'Una explicación breve del análisis, los hallazgos principales, las visualizaciones y los posibles próximos pasos.',
          format: 'PDF • Resumen claro',
        },
        {
          id: 'figures-tables',
          iconName: 'BarChart3',
          title: 'Gráficos y tablas',
          description:
            'Resultados visuales preparados para reportes, presentaciones, papers o reuniones internas.',
          format: 'PNG / SVG / CSV u otro formato acordado',
        },
        {
          id: 'analysis-notes',
          iconName: 'FileText',
          title: 'Notas del análisis',
          description:
            'Un registro de lo que se hizo, qué datos se usaron y cómo interpretar los resultados.',
          format: 'Notas • Documentación',
        },
        {
          id: 'next-steps',
          iconName: 'ListOrdered',
          title: 'Próximos pasos sugeridos',
          description:
            'Una lista práctica de posibles análisis o acciones a partir de los resultados del proyecto.',
          format: 'Lista priorizada',
        },
      ],
      previews: {
        'results-report': {
          title: 'Ejemplo de reporte de resultados',
          subtitle:
            'Un resumen breve del análisis y de los hallazgos principales.',
          p1: '1. Pregunta: Comparar las mediciones biológicas seleccionadas entre dos condiciones.',
          p2: '2. Trabajo realizado: Revisión de datos, análisis exploratorio, comparación estadística y visualización.',
          p3: '3. Hallazgo principal: Los patrones y diferencias relevantes se presentan con su contexto.',
          highlight:
            'Los resultados quedan organizados para que el equipo pueda conversarlos y decidir posibles próximos pasos.',
        },
        'figures-tables': {
          title: 'Ejemplo de gráficos y tablas',
          subtitle:
            'Resultados visuales preparados para un reporte o presentación.',
          p1: 'Gráfico 1: Distribución de las mediciones por condición.',
          p2: 'Gráfico 2: Comparación de las variables principales.',
          p3: 'Tabla 1: Resumen de los resultados relevantes.',
          highlight:
            'Las figuras están pensadas para que la información principal sea más fácil de ver y explicar.',
        },
        'analysis-notes': {
          title: 'Ejemplo de notas del análisis',
          subtitle: 'Un registro simple del trabajo realizado.',
          p1: 'Datos utilizados: dataset acordado para el proyecto.',
          p2: 'Pasos realizados: revisión, limpieza, análisis y visualización.',
          p3: 'Notas: supuestos, limitaciones y contexto relevante.',
          highlight:
            'La documentación ayuda al equipo a entender cómo se obtuvieron los resultados.',
        },
        'next-steps': {
          title: 'Ejemplo de próximos pasos',
          subtitle:
            'Posibles acciones después de revisar los resultados.',
          p1: 'Inmediato: conversar los hallazgos principales con el equipo.',
          p2: 'Siguiente: confirmar si hace falta información o validación adicional.',
          p3: 'Más adelante: considerar un análisis complementario según el objetivo.',
          highlight:
            'Los próximos pasos dependen de los datos, la pregunta de investigación y las decisiones que sigan.',
        },
      },
    },

    footer: {
      copyright: '© 2026 Aurum BioStudio. Todos los derechos reservados.',
      tagline:
        'Análisis claro de datos biológicos para laboratorios, investigadores y pequeños equipos biotech.',
      privacy: 'Política de privacidad',
      terms: 'Términos del servicio',
      backToTop: 'Volver arriba',
    },

    docsModal: {
      badge: 'Recursos',
      title: 'Entregables de ejemplo',
      subtitle:
        'Ejemplos de reportes, gráficos, tablas y documentos de proyectos.',
      closeBtn: 'Cerrar',
      allCategory: 'Todos los archivos',
      downloadPdf: 'Descargar PDF',
      viewInBrowser: 'Abrir en el navegador',
      noDocs: 'No se encontraron documentos.',
    },

    attachments: [],
  },
};