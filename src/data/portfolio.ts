import { ProductReference, CaseStudy, Industry } from "@/lib/types";

export const AI_ML_PRODUCTS: ProductReference[] = [
  {
    name: "Vertex AI",
    category: "ai-ml",
    description:
      "Unified MLOps platform to build, deploy, and scale ML models and AI applications, including foundation models.",
  },
  {
    name: "Gemini Models",
    category: "ai-ml",
    description:
      "Google's most capable multimodal AI models — Gemini 2.5 Pro, Flash, and Ultra — available via API and Vertex AI for enterprise use.",
  },
  {
    name: "Vertex AI Agent Builder",
    category: "ai-ml",
    description:
      "Build and deploy production-grade AI agents with grounding, RAG, tool use, and enterprise orchestration capabilities.",
  },
  {
    name: "Vertex AI Search",
    category: "ai-ml",
    description:
      "Enterprise-grade search and recommendations powered by foundation models with built-in grounding and citations.",
  },
  {
    name: "Cloud TPU v5p / v6e",
    category: "ai-ml",
    description:
      "Purpose-built AI accelerators for training and serving large-scale models, offering industry-leading price-performance.",
  },
  {
    name: "NVIDIA GPUs (A3 Ultra / H200)",
    category: "ai-ml",
    description:
      "Latest-generation NVIDIA GPU instances for demanding AI/ML training and inference workloads on Google Cloud.",
  },
  {
    name: "Gemini Code Assist",
    category: "ai-ml",
    description:
      "AI-powered code completion, generation, and transformation for developers — integrated into IDEs and Cloud Workstations.",
  },
  {
    name: "Vertex AI Model Garden",
    category: "ai-ml",
    description:
      "Access 200+ foundation models including Google, open-source (Llama 3, Mistral, Gemma), and partner models — all enterprise-managed.",
  },
  {
    name: "Vertex AI Notebooks & Workbench",
    category: "ai-ml",
    description:
      "Managed Jupyter notebook environments with built-in Gemini assistance, BigQuery integration, and MLOps tooling.",
  },
  {
    name: "Document AI",
    category: "ai-ml",
    description:
      "Extract structured data from unstructured documents using pre-trained and custom ML models with human-in-the-loop validation.",
  },
];

export const DATA_ANALYTICS_PRODUCTS: ProductReference[] = [
  {
    name: "BigQuery",
    category: "data-analytics",
    description:
      "Serverless, multi-cloud data warehouse with built-in ML, real-time analytics, and Gemini-powered natural language queries.",
  },
  {
    name: "BigQuery Studio",
    category: "data-analytics",
    description:
      "Unified workspace for data engineering, analytics, and AI — with notebooks, SQL, Python, and Gemini assistance in one interface.",
  },
  {
    name: "Looker",
    category: "data-analytics",
    description:
      "Enterprise BI platform with semantic modeling, governed metrics, embedded analytics, and Gemini-powered conversational insights.",
  },
  {
    name: "Dataflow",
    category: "data-analytics",
    description:
      "Fully managed stream and batch data processing service based on Apache Beam, with auto-scaling and exactly-once processing.",
  },
  {
    name: "Dataproc",
    category: "data-analytics",
    description:
      "Managed Spark and Hadoop clusters for large-scale data processing, with serverless options and Vertex AI integration.",
  },
  {
    name: "Pub/Sub",
    category: "data-analytics",
    description:
      "Global real-time messaging and event streaming service for building event-driven architectures at any scale.",
  },
  {
    name: "Cloud Composer",
    category: "data-analytics",
    description:
      "Managed Apache Airflow for workflow orchestration across data pipelines, ML workflows, and business processes.",
  },
  {
    name: "Dataplex",
    category: "data-analytics",
    description:
      "Intelligent data fabric for unified discovery, governance, and quality management across data lakes and warehouses.",
  },
  {
    name: "Dataform",
    category: "data-analytics",
    description:
      "SQL-based data transformation framework for managing ELT pipelines in BigQuery with version control and testing.",
  },
  {
    name: "AlloyDB for PostgreSQL",
    category: "data-analytics",
    description:
      "Fully managed PostgreSQL-compatible database with 4x faster transactional and 100x faster analytical queries, plus built-in AI extensions.",
  },
  {
    name: "Cloud Spanner",
    category: "data-analytics",
    description:
      "Globally distributed, strongly consistent relational database with 99.999% availability and seamless scaling.",
  },
  {
    name: "Bigtable",
    category: "data-analytics",
    description:
      "High-performance NoSQL database for large analytical and operational workloads, powering Google Search, Maps, and Gmail.",
  },
];

export const INDUSTRY_CASE_STUDIES: Record<Industry, CaseStudy[]> = {
  "financial-services": [
    {
      company: "HSBC",
      industry: "Financial Services",
      challenge:
        "Needed to detect financial crime across billions of transactions while reducing false positives that burdened compliance teams.",
      solution:
        "Deployed AI-powered anti-money laundering system on Google Cloud using BigQuery for real-time transaction analysis and Vertex AI for ML-based anomaly detection.",
      results: [
        "2-4x improvement in suspicious activity detection",
        "60% reduction in false positives",
        "Processing billions of transactions in real-time",
      ],
      productsUsed: ["BigQuery", "Vertex AI", "Cloud Spanner", "Looker"],
    },
    {
      company: "Commonwealth Bank of Australia",
      industry: "Financial Services",
      challenge:
        "Modernize data infrastructure to deliver real-time, AI-driven personalized experiences for 16 million customers.",
      solution:
        "Built a unified data and AI platform on Google Cloud, leveraging BigQuery for analytics and Vertex AI for personalised financial insights.",
      results: [
        "Real-time insights for 16M+ customers",
        "50% faster time-to-market for new data products",
        "Significant reduction in infrastructure costs",
      ],
      productsUsed: ["BigQuery", "Vertex AI", "Dataflow", "Pub/Sub"],
    },
  ],
  telco: [
    {
      company: "Telkomsel",
      industry: "Telecommunications",
      challenge:
        "Indonesia's largest mobile operator needed to transform customer experience and optimize network operations with AI.",
      solution:
        "Implemented AI-driven customer analytics platform and network optimization using Google Cloud's data and AI stack.",
      results: [
        "30% improvement in customer churn prediction",
        "Enhanced network quality through predictive maintenance",
        "Personalized offers driving 20% uplift in engagement",
      ],
      productsUsed: ["BigQuery", "Vertex AI", "Looker", "Dataflow"],
    },
    {
      company: "KDDI",
      industry: "Telecommunications",
      challenge:
        "Major Japanese telecom needed to build next-generation AI services and modernize its data analytics capabilities.",
      solution:
        "Partnered with Google Cloud to leverage Gemini models for customer-facing AI services and BigQuery for unified analytics.",
      results: [
        "Launched AI-powered customer service agents",
        "Unified data analytics across business units",
        "Accelerated innovation cycle for new digital services",
      ],
      productsUsed: ["Vertex AI", "Gemini Models", "BigQuery", "AlloyDB for PostgreSQL"],
    },
  ],
  retail: [
    {
      company: "Woolworths Group",
      industry: "Retail",
      challenge:
        "Australia's largest retailer needed to unify data from 3,000+ stores and digital channels for real-time decision-making.",
      solution:
        "Built an enterprise data platform on BigQuery with real-time inventory management and AI-powered demand forecasting.",
      results: [
        "Real-time visibility across 3,000+ stores",
        "15% improvement in demand forecasting accuracy",
        "Millions saved through optimized supply chain",
      ],
      productsUsed: ["BigQuery", "Vertex AI", "Looker", "Dataflow", "Pub/Sub"],
    },
    {
      company: "Tokopedia",
      industry: "Retail",
      challenge:
        "Indonesia's leading marketplace needed to scale AI-powered recommendations and search for hundreds of millions of products.",
      solution:
        "Leveraged Vertex AI for recommendation models and BigQuery for real-time product analytics and personalization.",
      results: [
        "3x improvement in recommendation relevance",
        "Sub-second search results across 800M+ listings",
        "Significant increase in conversion rates",
      ],
      productsUsed: ["Vertex AI", "BigQuery", "Cloud Spanner", "Bigtable"],
    },
  ],
  manufacturing: [
    {
      company: "Toyota",
      industry: "Manufacturing",
      challenge:
        "Needed to implement predictive maintenance and quality inspection at scale across global manufacturing facilities.",
      solution:
        "Deployed computer vision and IoT analytics on Google Cloud for real-time quality detection and predictive equipment maintenance.",
      results: [
        "90% accuracy in automated defect detection",
        "30% reduction in unplanned downtime",
        "Scalable across global manufacturing plants",
      ],
      productsUsed: ["Vertex AI", "BigQuery", "Dataflow", "Pub/Sub", "Bigtable"],
    },
    {
      company: "Komatsu",
      industry: "Manufacturing",
      challenge:
        "Needed to transform construction and mining operations with AI-driven autonomous equipment and smart analytics.",
      solution:
        "Built intelligent construction platform leveraging Google Cloud AI for autonomous haulage, drone surveying analytics, and predictive maintenance.",
      results: [
        "Real-time analytics for autonomous operations",
        "Significant improvement in operational efficiency",
        "Data-driven safety enhancements across sites",
      ],
      productsUsed: ["Vertex AI", "BigQuery", "Cloud TPU v5p / v6e", "Dataflow"],
    },
  ],
  healthcare: [
    {
      company: "Apollo Hospitals",
      industry: "Healthcare",
      challenge:
        "India's largest hospital network needed AI-powered clinical decision support and unified patient analytics at scale.",
      solution:
        "Implemented AI-assisted radiology, predictive patient outcomes, and unified health data platform on Google Cloud.",
      results: [
        "AI-assisted diagnosis for millions of patients",
        "30% faster radiology report turnaround",
        "Unified patient records across 70+ hospitals",
      ],
      productsUsed: ["Vertex AI", "BigQuery", "Cloud Healthcare API", "Looker"],
    },
    {
      company: "Medibank",
      industry: "Healthcare",
      challenge:
        "Australia's largest health insurer needed to leverage data and AI to shift from reactive care to proactive, preventive health management.",
      solution:
        "Built a data-driven health insights platform on Google Cloud for predictive health analytics and personalized member engagement.",
      results: [
        "Proactive health interventions for at-risk members",
        "Enhanced claims analytics and fraud detection",
        "Personalized wellness programs at scale",
      ],
      productsUsed: ["BigQuery", "Vertex AI", "Looker", "Dataplex"],
    },
  ],
  "public-sector": [
    {
      company: "Digital India Programme",
      industry: "Public Sector",
      challenge:
        "Government of India needed scalable AI and data infrastructure to support digital transformation across public services.",
      solution:
        "Partnered with Google Cloud for AI-powered language translation, document processing, and data analytics for citizen services.",
      results: [
        "AI translation supporting 22 official languages",
        "Automated processing of millions of government documents",
        "Data-driven policy insights at national scale",
      ],
      productsUsed: ["Vertex AI", "Document AI", "BigQuery", "Cloud Translation"],
    },
    {
      company: "Land Information New Zealand",
      industry: "Public Sector",
      challenge:
        "Needed to modernize geospatial data infrastructure and make national datasets accessible for AI-driven insights.",
      solution:
        "Migrated to Google Cloud for scalable geospatial analytics using BigQuery GIS and AI-powered data quality management.",
      results: [
        "10x faster geospatial queries",
        "Real-time access to national land datasets",
        "Improved data quality through AI automation",
      ],
      productsUsed: ["BigQuery", "Vertex AI", "Dataplex", "Looker"],
    },
  ],
  gaming: [
    {
      company: "Bandai Namco",
      industry: "Gaming",
      challenge:
        "Needed real-time player analytics and AI-powered game personalization for millions of concurrent players globally.",
      solution:
        "Built real-time player analytics and AI personalization platform on Google Cloud for dynamic in-game experiences.",
      results: [
        "Real-time analytics for millions of concurrent players",
        "AI-driven personalization improving engagement 25%",
        "Reduced infrastructure costs with serverless scaling",
      ],
      productsUsed: ["BigQuery", "Vertex AI", "Bigtable", "Dataflow", "Pub/Sub"],
    },
    {
      company: "Sea Group (Garena)",
      industry: "Gaming",
      challenge:
        "Southeast Asia's largest gaming platform needed to scale real-time ML inference for fraud detection and matchmaking.",
      solution:
        "Deployed low-latency ML serving on Vertex AI with BigQuery-backed analytics for player behavior and fraud detection.",
      results: [
        "Sub-10ms ML inference for real-time matchmaking",
        "80% reduction in fraudulent transactions",
        "Scalable to 100M+ monthly active users",
      ],
      productsUsed: ["Vertex AI", "BigQuery", "Cloud Spanner", "Bigtable"],
    },
  ],
};

export const INDUSTRY_NARRATIVES: Record<
  Industry,
  { headline: string; themes: string[]; keyProducts: string[] }
> = {
  "financial-services": {
    headline: "Accelerate Financial Innovation with Trusted AI & Data",
    themes: [
      "AI-powered risk management and fraud detection",
      "Real-time transaction analytics at scale",
      "Regulatory compliance and data sovereignty",
      "Hyper-personalized financial experiences with Gemini",
    ],
    keyProducts: ["BigQuery", "Vertex AI", "Cloud Spanner", "Gemini Models", "Looker"],
  },
  telco: {
    headline: "Transform Network Intelligence and Customer Experience",
    themes: [
      "AI-driven network optimization and 5G monetization",
      "Customer lifecycle analytics and churn prediction",
      "Real-time event processing for billions of events",
      "Generative AI for customer service and operations",
    ],
    keyProducts: ["BigQuery", "Vertex AI", "Dataflow", "Pub/Sub", "Gemini Models"],
  },
  retail: {
    headline: "Reimagine Commerce with AI-Powered Insights",
    themes: [
      "AI-driven demand forecasting and inventory optimization",
      "Personalized customer experiences at scale",
      "Unified omnichannel analytics",
      "Generative AI for product discovery and content",
    ],
    keyProducts: ["BigQuery", "Vertex AI", "Vertex AI Search", "Looker", "AlloyDB for PostgreSQL"],
  },
  manufacturing: {
    headline: "Intelligent Manufacturing — From Data to Autonomous Operations",
    themes: [
      "Predictive maintenance and quality inspection with AI",
      "IoT analytics and digital twin platforms",
      "Supply chain optimization and demand sensing",
      "Computer vision for automated quality control",
    ],
    keyProducts: ["Vertex AI", "BigQuery", "Dataflow", "Pub/Sub", "Cloud TPU v5p / v6e"],
  },
  healthcare: {
    headline: "Advance Healthcare with Responsible AI and Unified Data",
    themes: [
      "AI-assisted clinical decision support",
      "Unified patient data and interoperability",
      "Drug discovery and genomics at scale",
      "Predictive health analytics and population health",
    ],
    keyProducts: ["Vertex AI", "BigQuery", "Dataplex", "Looker", "Gemini Models"],
  },
  "public-sector": {
    headline: "Empower Citizens with Data-Driven Government",
    themes: [
      "AI for citizen services and multilingual access",
      "Open data platforms and transparency",
      "Document processing and workflow automation",
      "Data sovereignty and compliance frameworks",
    ],
    keyProducts: ["Vertex AI", "BigQuery", "Document AI", "Dataplex", "Looker"],
  },
  gaming: {
    headline: "Power Next-Gen Gaming Experiences with AI & Real-Time Data",
    themes: [
      "Real-time player analytics at massive scale",
      "AI-powered matchmaking and personalization",
      "Fraud detection and trust & safety",
      "Generative AI for content creation and NPC intelligence",
    ],
    keyProducts: ["Vertex AI", "BigQuery", "Bigtable", "Dataflow", "Cloud TPU v5p / v6e"],
  },
};

export const GCP_DIFFERENTIATORS = [
  {
    title: "AI Leadership",
    description:
      "Google invented the Transformer architecture. Gemini 2.5 leads benchmarks across reasoning, coding, and multimodal tasks. Access to the world's most advanced AI, built on decades of Google research.",
    icon: "brain",
  },
  {
    title: "Unified Data Cloud",
    description:
      "BigQuery processes exabytes with built-in ML, real-time streaming, and multi-cloud analytics — no data movement required. The only data warehouse with native Gemini integration.",
    icon: "database",
  },
  {
    title: "Open & Multi-Cloud",
    description:
      "GKE, Anthos, BigQuery Omni, and open-source commitments (Kubernetes, TensorFlow, JAX) mean no vendor lock-in. Run workloads across clouds with consistent management.",
    icon: "cloud",
  },
  {
    title: "Purpose-Built AI Infrastructure",
    description:
      "Cloud TPUs and the latest NVIDIA GPUs offer industry-leading price-performance for AI training and inference. Google's global network provides the lowest latency.",
    icon: "cpu",
  },
  {
    title: "Sustainability",
    description:
      "The cleanest cloud in the industry. Carbon-free energy matching across all regions by 2030. Every Google Cloud region already matches 100% renewable energy.",
    icon: "leaf",
  },
  {
    title: "Enterprise Trust & Security",
    description:
      "Built on the same infrastructure that protects billions of users. Confidential Computing, sovereign controls, and industry-leading compliance certifications.",
    icon: "shield",
  },
];
