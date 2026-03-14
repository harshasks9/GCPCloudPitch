import {
  CustomerContext,
  Slide,
  GeneratedPresentation,
  INDUSTRY_LABELS,
  AUDIENCE_LABELS,
  MATURITY_LABELS,
} from "./types";
import {
  INDUSTRY_NARRATIVES,
  INDUSTRY_CASE_STUDIES,
  GCP_DIFFERENTIATORS,
  AI_ML_PRODUCTS,
  DATA_ANALYTICS_PRODUCTS,
} from "@/data/portfolio";

function generateId(): string {
  return Math.random().toString(36).substring(2, 10);
}

function getAudienceFraming(context: CustomerContext) {
  switch (context.audienceProfile) {
    case "c-suite":
      return {
        tone: "strategic and business-outcome focused",
        focus: "ROI, competitive advantage, market leadership, and innovation velocity",
        depth: "high-level with clear business impact metrics",
      };
    case "vp-director":
      return {
        tone: "strategic with operational detail",
        focus: "team productivity, scalability, time-to-value, and cost efficiency",
        depth: "balanced between strategy and implementation",
      };
    case "technical-leadership":
      return {
        tone: "architecturally focused and technically credible",
        focus: "architecture patterns, integration, scalability, and developer experience",
        depth: "deep technical detail with architecture references",
      };
    case "practitioner":
      return {
        tone: "hands-on and technically deep",
        focus: "APIs, tooling, performance benchmarks, and implementation guides",
        depth: "maximum technical depth with code-level references",
      };
  }
}

function getCompetitivePositioning(competitor: string): string {
  const positioning: Record<string, string> = {
    AWS: "Unlike AWS's fragmented AI/ML service portfolio, Google Cloud offers a unified platform with Vertex AI — from data preparation through model deployment. BigQuery's serverless architecture and built-in ML capabilities eliminate the need for separate services like Redshift, SageMaker, and Glue.",
    "Microsoft Azure":
      "While Azure relies on OpenAI partnerships, Google Cloud offers proprietary Gemini models alongside 200+ open-source options in Model Garden — true choice without lock-in. BigQuery's performance and serverless model outperform Synapse/Fabric in independent benchmarks.",
    "Alibaba Cloud":
      "Google Cloud brings global-scale AI leadership with Gemini and Vertex AI, enterprise-grade compliance certifications, and the deepest open-source commitment — advantages that matter for enterprises expanding beyond regional cloud providers.",
    "Oracle Cloud":
      "Google Cloud offers a fundamentally modern, AI-native data platform versus Oracle's legacy-modernized approach. BigQuery eliminates licensing complexity while delivering superior analytics performance with built-in ML capabilities.",
    "On-premises / Private DC":
      "Google Cloud enables organizations to move beyond the constraints of on-premises infrastructure — eliminating capacity planning, accelerating innovation cycles from months to days, and accessing AI capabilities that are impossible to build in-house.",
    "Multi-cloud (mixed)":
      "Google Cloud excels in multi-cloud environments with BigQuery Omni (cross-cloud analytics), Anthos (cross-cloud workload management), and open standards. We complement existing investments rather than requiring wholesale migration.",
    "None / Greenfield":
      "Starting cloud-native with Google Cloud means building on the most modern, AI-ready platform from day one — no legacy migration debt, no architectural compromises, and immediate access to world-leading AI infrastructure.",
  };
  return positioning[competitor] || positioning["None / Greenfield"];
}

function getMaturityApproach(context: CustomerContext): string {
  switch (context.digitalMaturity) {
    case "early":
      return "We recommend a phased approach: start with BigQuery for unified analytics, then progressively adopt Vertex AI for your first AI use cases. Our Customer Reliability Engineering team provides hands-on guidance.";
    case "developing":
      return "With your existing cloud foundation, the focus should be on unifying data with BigQuery and Dataplex, then accelerating AI adoption with Vertex AI's pre-built models and AutoML to deliver quick wins.";
    case "advanced":
      return "For your mature environment, we recommend advanced capabilities: BigQuery ML for democratizing AI across analysts, Vertex AI Agent Builder for production AI agents, and Cloud TPUs for custom model training.";
    case "leading":
      return "As an AI-native organization, Google Cloud offers frontier capabilities: Gemini 2.5 for complex reasoning, custom TPU infrastructure for large-scale training, and Vertex AI's full MLOps platform for enterprise-grade AI operations.";
  }
}

export function generatePresentation(context: CustomerContext): GeneratedPresentation {
  const industryNarrative = INDUSTRY_NARRATIVES[context.industry];
  const casestudies = INDUSTRY_CASE_STUDIES[context.industry];
  const framing = getAudienceFraming(context);
  const competitive = getCompetitivePositioning(context.currentCloudProvider);
  const maturityApproach = getMaturityApproach(context);
  const industryLabel = INDUSTRY_LABELS[context.industry];
  const audienceLabel = AUDIENCE_LABELS[context.audienceProfile];

  const relevantPainPoints = context.painPoints.length > 0
    ? context.painPoints
    : ["AI/ML adoption & scaling", "Data unification & governance"];

  const slides: Slide[] = [
    // Slide 1: Cover
    {
      id: generateId(),
      title: `Google Cloud for ${context.customerName}`,
      subtitle: `AI & Data Solutions for ${industryLabel} in ${context.geography}`,
      type: "cover",
      content: {
        headline: industryNarrative.headline,
        body: `Tailored for ${audienceLabel}`,
        stats: [
          { value: "200+", label: "Foundation Models Available", icon: "brain" },
          { value: "40+", label: "Cloud Regions Globally", icon: "globe" },
          { value: "#1", label: "AI Research & Innovation", icon: "trophy" },
        ],
      },
      speakerNotes: `Welcome. This presentation has been tailored for ${context.customerName}, focusing on how Google Cloud's AI and Data portfolio addresses ${industryLabel} priorities in ${context.geography}. The audience is ${audienceLabel}, so the framing is ${framing.tone}. ${context.meetingContext ? `Meeting context: ${context.meetingContext}` : ""}`,
    },

    // Slide 2: Why Now — The AI Imperative
    {
      id: generateId(),
      title: "The AI Imperative in 2026",
      type: "narrative",
      content: {
        headline: "Every Enterprise Is Becoming an AI Enterprise",
        body: `The ${industryLabel} industry is at an inflection point. Generative AI is reshaping how organizations operate, compete, and serve customers. The question is no longer whether to adopt AI, but how fast you can move — and with which partner.`,
        bullets: [
          "92% of enterprises are increasing AI investment in 2026 (Gartner)",
          "AI-first companies are seeing 3-5x faster revenue growth",
          `${industryLabel} leaders are using AI to ${industryNarrative.themes[0].toLowerCase()}`,
          "The gap between AI leaders and laggards is widening exponentially",
        ],
        stats: [
          { value: "$500B+", label: "Global AI Market by 2027", icon: "trending-up" },
          { value: "92%", label: "Enterprises Increasing AI Spend", icon: "bar-chart" },
          { value: "3-5x", label: "Revenue Growth for AI Leaders", icon: "zap" },
        ],
      },
      speakerNotes: `Set the urgency. For ${context.customerName}, the competitive landscape in ${industryLabel} is being reshaped by AI. Highlight that Google Cloud is uniquely positioned as the AI leader — we invented the Transformer, we created TensorFlow, and Gemini leads the frontier. Mention the ${context.geography} market specifically.`,
    },

    // Slide 3: Google Cloud — Why Us
    {
      id: generateId(),
      title: "Why Google Cloud",
      type: "narrative",
      content: {
        headline: "Built for the AI Era — From Research to Production",
        body: "Google Cloud brings together world-leading AI research, the most advanced foundation models, purpose-built infrastructure, and a unified data platform — all enterprise-grade.",
        capabilities: GCP_DIFFERENTIATORS.map((d) => ({
          name: d.title,
          description: d.description,
          icon: d.icon,
        })),
      },
      speakerNotes: `Key differentiators to emphasize for ${context.customerName}: 1) We built the technology that powers all modern AI — Transformers, TPUs, TensorFlow. 2) Gemini is the most capable model family. 3) BigQuery + Vertex AI is the most integrated data-to-AI platform. 4) Open and multi-cloud — no lock-in. ${competitive}`,
    },

    // Slide 4: Industry-Specific Value Proposition
    {
      id: generateId(),
      title: `Transforming ${industryLabel}`,
      type: "narrative",
      content: {
        headline: industryNarrative.headline,
        body: `For ${context.customerName}, Google Cloud addresses the most critical ${industryLabel} challenges with an integrated AI and Data platform purpose-built for your industry.`,
        bullets: industryNarrative.themes.map(
          (theme) => theme
        ),
        stats: [
          { value: "4", label: "Industry Themes Addressed", icon: "target" },
          {
            value: String(industryNarrative.keyProducts.length),
            label: "Key Products Aligned",
            icon: "package",
          },
        ],
      },
      speakerNotes: `Connect Google Cloud capabilities directly to ${context.customerName}'s industry context. Each theme maps to specific products and customer evidence. Focus on: ${relevantPainPoints.join(", ")}. ${maturityApproach}`,
    },

    // Slide 5: AI/ML Platform Deep Dive
    {
      id: generateId(),
      title: "AI/ML Platform — Vertex AI & Gemini",
      type: "deep-dive",
      content: {
        headline: "From Foundation Models to Production AI Applications",
        body: `Vertex AI is Google Cloud's unified AI platform — offering the full lifecycle from experimentation to production deployment. With Gemini 2.5, Model Garden, and Agent Builder, ${context.customerName} can build AI applications that drive real business outcomes.`,
        capabilities: [
          {
            name: "Gemini 2.5 Pro & Flash",
            description:
              "Industry-leading multimodal models with 1M+ token context, advanced reasoning, and enterprise-grade reliability. Flash for cost-efficient high-volume tasks.",
            icon: "sparkles",
          },
          {
            name: "Model Garden",
            description:
              "200+ foundation models — Google, open-source (Llama 3, Mistral, Gemma 2), and partner models. One-click deployment with enterprise SLAs.",
            icon: "layout-grid",
          },
          {
            name: "Agent Builder",
            description:
              "Build production AI agents with RAG, grounding on enterprise data, tool use, and multi-step orchestration. Enterprise-ready with guardrails.",
            icon: "bot",
          },
          {
            name: "MLOps & Pipelines",
            description:
              "End-to-end ML lifecycle management — experiment tracking, model registry, automated pipelines, monitoring, and CI/CD for ML.",
            icon: "git-branch",
          },
        ],
      },
      speakerNotes: `Deep dive into Vertex AI. For ${framing.tone} audience, focus on ${framing.focus}. Key messages: 1) Gemini 2.5 Pro leads benchmarks in reasoning and multimodal tasks. 2) Model Garden gives choice — not locked into one model. 3) Agent Builder is the fastest path to production AI agents. 4) Full MLOps prevents 'AI pilot purgatory'. ${context.digitalMaturity === "early" || context.digitalMaturity === "developing" ? "Emphasize ease of getting started with AutoML and pre-built models." : "Emphasize advanced customization and fine-tuning capabilities."}`,
      products: AI_ML_PRODUCTS.slice(0, 6),
    },

    // Slide 6: Data & Analytics Platform Deep Dive
    {
      id: generateId(),
      title: "Data & Analytics — BigQuery & Beyond",
      type: "deep-dive",
      content: {
        headline: "The Most Intelligent Data Platform — AI Built In",
        body: `BigQuery is the foundation of Google Cloud's data platform — a serverless, multi-cloud data warehouse with built-in AI that enables ${context.customerName} to go from raw data to AI-powered insights without moving data.`,
        capabilities: [
          {
            name: "BigQuery + Gemini",
            description:
              "Natural language queries, AI-generated insights, automatic data preparation, and intelligent suggestions. SQL analysts become 10x more productive.",
            icon: "message-square",
          },
          {
            name: "BigQuery ML",
            description:
              "Train and deploy ML models using SQL — no Python required. Built-in algorithms plus custom model import. Democratize AI across every analyst.",
            icon: "brain",
          },
          {
            name: "Real-Time Streaming",
            description:
              "Sub-second ingestion and analytics with BigQuery streaming, Dataflow, and Pub/Sub. Process millions of events per second with exactly-once semantics.",
            icon: "activity",
          },
          {
            name: "Data Governance (Dataplex)",
            description:
              "Unified data discovery, quality, lineage, and access control across your entire data estate. AI-powered metadata management and automated classification.",
            icon: "shield",
          },
        ],
      },
      speakerNotes: `BigQuery is often the 'land' product — once customers see the performance and ease of use, it drives broader adoption. For ${context.customerName}: 1) Serverless = no capacity planning. 2) Built-in AI = no separate ML platform needed for most use cases. 3) Multi-cloud via Omni = analyze data wherever it lives. 4) Gemini integration makes every analyst an AI user. ${context.currentCloudProvider === "AWS" ? "Compare against Redshift's provisioned model and SageMaker's separate ecosystem." : ""} ${context.currentCloudProvider === "Microsoft Azure" ? "Compare against the complexity of Synapse/Fabric and the lack of true serverless scaling." : ""}`,
      products: DATA_ANALYTICS_PRODUCTS.slice(0, 6),
    },

    // Slide 7: Architecture Slide
    {
      id: generateId(),
      title: `Recommended Architecture for ${context.customerName}`,
      type: "architecture",
      content: {
        headline: "End-to-End AI & Data Platform Architecture",
        body: `Based on ${context.customerName}'s priorities — ${relevantPainPoints.slice(0, 3).join(", ")} — here is the recommended Google Cloud architecture.`,
        visualType: "flow",
        bullets: [
          "Data Ingestion: Pub/Sub + Dataflow for real-time, Cloud Storage + Transfer Service for batch",
          "Data Lake & Warehouse: BigQuery as the unified analytics engine with multi-format support",
          "AI/ML Platform: Vertex AI for model development, training (TPU/GPU), and serving",
          "AI Applications: Agent Builder for conversational AI, Search for enterprise knowledge",
          "Governance: Dataplex for unified data management, lineage, and quality",
          "Insights: Looker for governed BI, BigQuery Studio for ad-hoc analysis",
        ],
      },
      speakerNotes: `Walk through the reference architecture layer by layer. Tailor emphasis based on ${context.customerName}'s pain points: ${relevantPainPoints.join(", ")}. ${maturityApproach} Key message: This is not about individual products — it's an integrated platform where data flows seamlessly from ingestion to AI-powered insights. Every component is serverless and auto-scaling.`,
    },

    // Slide 8: Case Study 1
    {
      id: generateId(),
      title: `Customer Success: ${casestudies[0].company}`,
      type: "case-study",
      content: {
        headline: `How ${casestudies[0].company} Transformed with Google Cloud`,
        caseStudy: casestudies[0],
      },
      speakerNotes: `Share the ${casestudies[0].company} story as a peer example for ${context.customerName}. Both are in ${industryLabel} and faced similar challenges. Emphasize the quantified results and the specific products used. Draw parallels to ${context.customerName}'s situation.`,
    },

    // Slide 9: Case Study 2
    {
      id: generateId(),
      title: `Customer Success: ${casestudies[1].company}`,
      type: "case-study",
      content: {
        headline: `How ${casestudies[1].company} Transformed with Google Cloud`,
        caseStudy: casestudies[1],
      },
      speakerNotes: `Second proof point. ${casestudies[1].company} demonstrates that Google Cloud's AI and Data platform delivers at scale in ${industryLabel}. Emphasize that these are real, production deployments — not pilots or POCs.`,
    },

    // Slide 10: Competitive Positioning
    {
      id: generateId(),
      title: "Google Cloud vs. Alternatives",
      type: "narrative",
      content: {
        headline: "The Clear Choice for AI & Data",
        body: competitive,
        bullets: [
          "AI Leadership: Google invented Transformers, built TPUs, created TensorFlow — we don't just use AI, we build the AI that others use",
          "Integrated Platform: Vertex AI + BigQuery = unified data-to-AI, no stitching separate services together",
          "Model Freedom: 200+ models in Model Garden including open-source — choice without compromise",
          "Open Standards: Kubernetes, Apache Beam, TensorFlow, JAX — your investment is portable",
          "Price-Performance: BigQuery serverless pricing, TPU cost advantages, and sustained use discounts",
        ],
      },
      speakerNotes: `Handle the competitive conversation head-on. ${context.currentCloudProvider !== "None / Greenfield" ? `Acknowledge ${context.customerName}'s existing investment in ${context.currentCloudProvider} and position Google Cloud as complementary or superior.` : `Position Google Cloud as the ideal cloud-native starting point.`} Do NOT bash competitors — focus on Google Cloud's unique strengths. The Transformer origin story is very powerful.`,
    },

    // Slide 11: ${context.customerName} Specific Roadmap
    {
      id: generateId(),
      title: `Engagement Roadmap for ${context.customerName}`,
      type: "narrative",
      content: {
        headline: "Your Path to AI-Powered Transformation",
        body: `Based on ${context.customerName}'s ${MATURITY_LABELS[context.digitalMaturity].split("—")[0].trim()} digital maturity and focus on ${relevantPainPoints.slice(0, 2).join(" and ")}, here is the recommended engagement approach.`,
        bullets:
          context.digitalMaturity === "early" || context.digitalMaturity === "developing"
            ? [
                "Phase 1 (0-3 months): Discovery workshop + BigQuery proof of value on priority dataset",
                "Phase 2 (3-6 months): Production data platform deployment with Dataplex governance",
                "Phase 3 (6-12 months): Vertex AI adoption — start with pre-built models and AutoML",
                "Phase 4 (12+ months): AI-powered applications with Agent Builder and custom models",
                "Ongoing: Google Customer Reliability Engineering (CRE) for hands-on support",
              ]
            : [
                "Phase 1 (0-2 months): Technical deep-dive + architecture design for priority AI use case",
                "Phase 2 (2-4 months): Production deployment with full MLOps pipeline on Vertex AI",
                "Phase 3 (4-8 months): Scale to multi-use-case AI platform with Model Garden and Agent Builder",
                "Phase 4 (8+ months): Advanced capabilities — custom model training on TPUs, Gemini integration",
                "Ongoing: Joint innovation with Google AI research team and executive sponsorship",
              ],
        stats: [
          { value: "4", label: "Phase Approach", icon: "layers" },
          { value: "12+", label: "Months to Full Scale", icon: "calendar" },
        ],
      },
      speakerNotes: `This is the 'what happens next' slide — critical for ${context.dealStage === "discovery" ? "moving from discovery to evaluation" : context.dealStage === "evaluation" ? "converting evaluation into a POC" : context.dealStage === "proof-of-concept" ? "moving from POC to production commitment" : context.dealStage === "negotiation" ? "closing the deal" : "expanding the partnership"}. Emphasize that Google Cloud provides hands-on support throughout. Mention Google's local JAPAC team and partner ecosystem in ${context.geography}.`,
    },

    // Slide 12: Closing / CTA
    {
      id: generateId(),
      title: "Let's Build Together",
      type: "closing",
      content: {
        headline: `Partner with Google Cloud to Transform ${context.customerName}`,
        body: `Google Cloud is committed to ${context.customerName}'s AI and data transformation. With our industry-leading AI, unified data platform, and dedicated JAPAC team, we're ready to move at your pace.`,
        cta:
          context.dealStage === "discovery"
            ? "Next Step: Schedule a Technical Discovery Workshop"
            : context.dealStage === "evaluation"
            ? "Next Step: Design a Proof of Value Together"
            : context.dealStage === "proof-of-concept"
            ? "Next Step: Scale Your POC to Production"
            : context.dealStage === "negotiation"
            ? "Next Step: Finalize Your Google Cloud Partnership"
            : "Next Step: Expand Your Google Cloud Footprint",
        stats: [
          { value: "24/7", label: "Premium Support", icon: "headphones" },
          { value: "Local", label: `${context.geography} Team`, icon: "map-pin" },
          { value: "Dedicated", label: "Customer Engineer", icon: "user" },
        ],
      },
      speakerNotes: `Strong close. Reiterate the three key messages: 1) Google Cloud is the AI leader — built for what comes next. 2) Vertex AI + BigQuery is the most integrated data-to-AI platform. 3) We have the team and commitment in ${context.geography} to make this successful. End with a clear, specific next step for ${context.customerName}. Leave time for Q&A.`,
    },
  ];

  return {
    id: generateId(),
    customerContext: context,
    slides,
    createdAt: new Date().toISOString(),
    title: `Google Cloud for ${context.customerName} — AI & Data Solutions`,
  };
}
