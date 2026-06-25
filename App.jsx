import { useState } from "react";

const PARTNERS = {
  collibra: {
    name: "Collibra",
    color: "#0052CC",
    bg: "#EEF4FF",
    border: "#0052CC",
    tagline: "Enterprise Data & AI Governance",
    evidence: [
      "Gartner Magic Quadrant Leader for Data & AI Governance since 2021 — consistently ranked #1 or #2 in Ability to Execute.",
      "Only platform with a dedicated AI Governance module (AI Governance Center) for model lineage, bias tracking, and LLM policy enforcement.",
      "Native policy workflow engine with RACI assignment, stewardship workflows, and audit trails — required for enterprise-grade governance frameworks.",
      "Deep regulatory compliance templates (GDPR, BCBS 239, CCPA, HIPAA) pre-built and maintained.",
      "Recognised by Forrester Wave as a Leader in Data Governance solutions with the broadest enterprise reference base.",
      "Integrations with 100+ data sources, BI tools, and cloud platforms (Snowflake, Databricks, AWS, Azure, GCP).",
    ],
  },
  attaccama: {
    name: "Attaccama",
    color: "#E05A00",
    bg: "#FFF5EE",
    border: "#E05A00",
    tagline: "Enterprise Data Quality & MDM",
    evidence: [
      "Gartner Magic Quadrant Leader in Data Quality Solutions — positioned highest for Completeness of Vision.",
      "Unified DQ platform combining profiling, cleansing, matching, and monitoring in a single engine — reducing integration overhead vs point tools.",
      "AI/ML-powered anomaly detection and automated data quality rules generation — accelerates time-to-value vs manual rule authoring.",
      "Strong Master Data Management (MDM) capability, critical when DQ implementations touch customer or product data domains.",
      "Proven at scale: handles billions of records with in-memory processing — key differentiator for financial services and telco clients.",
      "Recognised by Forrester as a Leader in DQ solutions with strongest scores in data profiling and cleansing capabilities.",
    ],
  },
  atlan: {
    name: "Atlan",
    color: "#6941C6",
    bg: "#F5F0FF",
    border: "#6941C6",
    tagline: "Modern Data Catalogue + Knowledge Graph",
    evidence: [
      "Atlan's knowledge graph engine links assets, people, processes and policies — enabling complex lineage queries not possible in flat catalogues.",
      "Gartner Peer Insights 'Customers Choice' for Data and Analytics Governance 2024 — highest user satisfaction scores in the category.",
      "Native dbt, Airflow, Spark integrations make it the catalogue of choice for modern data stack (MDS) environments.",
      "Automated lineage capture across 50+ connectors including Snowflake, BigQuery, Redshift, and Databricks.",
      "Collaboration features (Slack-like data conversations, annotations, crowdsourced tagging) drive catalogue adoption in data-native teams.",
      "Strong in tech-forward clients with Python/SQL-first data teams — not the right fit for legacy enterprise environments.",
    ],
  },
  coalesce: {
    name: "Coalesce",
    color: "#027A48",
    bg: "#ECFDF3",
    border: "#027A48",
    tagline: "Lightweight Data Catalogue",
    evidence: [
      "Purpose-built for simplicity — fast time-to-value (weeks vs months) for organisations that need basic asset discovery and documentation.",
      "Significantly lower total cost of ownership vs enterprise catalogues like Collibra or Alation — critical for mid-market clients.",
      "Snowflake-native architecture makes it a natural fit when the client's primary data platform is Snowflake.",
      "Intuitive UI reduces training requirements and drives organic adoption without a formal change management programme.",
      "Suitable for catalogue-only use cases where governance workflows, DQ, or lineage depth are not primary requirements.",
      "Strong choice when the scope is well-defined and limited: e.g. cataloguing a single data warehouse or BI layer.",
    ],
  },
  dawiso: {
    name: "Dawiso",
    color: "#C01048",
    bg: "#FFF1F3",
    border: "#C01048",
    tagline: "CEE Market — Price-Competitive Catalogue",
    evidence: [
      "Czech-origin vendor with strong brand recognition and local sales/support presence across CEE markets (CZ, SK, PL, HU, RO).",
      "Pricing typically 40–60% lower than Collibra or Atlan — directly addresses budget constraints in CEE public sector and mid-market.",
      "Local language support and GDPR-aware product design resonate with European regulatory requirements.",
      "Active CEE customer base with referenceable clients — reduces procurement risk for risk-averse public and financial sector buyers.",
      "Suitable for catalogue and basic governance use cases; not recommended for complex AI governance or enterprise-scale DQ.",
      "Our CEE delivery capability pairs well with Dawiso's vendor model — allowing for joint go-to-market with their local team.",
    ],
  },
};

const TREE = {
  id: "root",
  question: "What is the primary RFP focus?",
  options: [
    {
      label: "Data Governance",
      icon: "🏛️",
      next: {
        id: "gov_scale",
        question: "What is the scale and complexity of the governance need?",
        options: [
          {
            label: "Enterprise / Major Implementation",
            sublabel: "Framework design, stewardship, policy workflows, 500+ users",
            icon: "🏢",
            next: {
              id: "gov_ai",
              question: "Does the scope include AI Governance?",
              options: [
                {
                  label: "Yes — AI model governance, LLM policies, bias tracking",
                  icon: "🤖",
                  result: "collibra",
                  rationale: "Collibra is the only platform with a dedicated AI Governance Center — required for AI model lineage, policy enforcement, and regulatory compliance around AI systems.",
                },
                {
                  label: "No — traditional data governance only",
                  icon: "📋",
                  result: "collibra",
                  rationale: "At enterprise scale, Collibra's workflow engine, RACI templates, and regulatory compliance modules are unmatched for governance framework implementations.",
                },
              ],
            },
          },
          {
            label: "Mid-market / Departmental",
            sublabel: "Governance overlay, policy docs, <200 users",
            icon: "🏬",
            next: {
              id: "gov_mid_cat",
              question: "Is a catalogue component in scope?",
              options: [
                {
                  label: "Yes — governance + catalogue together",
                  icon: "📚",
                  result: "collibra",
                  rationale: "Even at mid-market scale, if governance frameworks are the primary deliverable, Collibra's governance-first architecture is the right fit. Consider scoping down the Collibra deployment.",
                },
                {
                  label: "No — catalogue with basic governance only",
                  icon: "🗂️",
                  next: "catalogue_branch",
                },
              ],
            },
          },
        ],
      },
    },
    {
      label: "Data Quality",
      icon: "✅",
      next: {
        id: "dq_scale",
        question: "What is the scope of the Data Quality implementation?",
        options: [
          {
            label: "Major / Enterprise DQ",
            sublabel: "Profiling, cleansing, monitoring, MDM, large data volumes",
            icon: "🏭",
            result: "attaccama",
            rationale: "Attaccama is the leading enterprise DQ platform with ML-powered profiling, cleansing, and MDM in a single engine. Gartner MQ Leader, proven at billion-record scale.",
          },
          {
            label: "DQ as part of a Catalogue / Governance play",
            sublabel: "Quality scores, basic profiling, embedded in catalogue",
            icon: "📊",
            next: {
              id: "dq_catalogue",
              question: "How central is DQ to the overall scope?",
              options: [
                {
                  label: "DQ is the primary workstream",
                  icon: "🎯",
                  result: "attaccama",
                  rationale: "If DQ is the primary deliverable, Attaccama's depth in profiling, rule authoring, and anomaly detection cannot be matched by catalogue-native DQ features.",
                },
                {
                  label: "DQ is secondary — mainly scorecard / visibility",
                  icon: "👁️",
                  next: "catalogue_branch",
                },
              ],
            },
          },
        ],
      },
    },
    {
      label: "Data Catalogue",
      icon: "📖",
      next: "catalogue_branch",
    },
  ],
};

const CATALOGUE_BRANCH = {
  id: "catalogue_branch",
  question: "Where is the client located / what is their market?",
  options: [
    {
      label: "CEE Market",
      sublabel: "Central & Eastern Europe — price-sensitive, local support required",
      icon: "🌍",
      result: "dawiso",
      rationale: "Dawiso offers a 40–60% cost advantage over Western catalogue vendors, has local CEE presence, and referenceable clients in the region. Ideal for budget-constrained CEE opportunities.",
    },
    {
      label: "Western Europe / Global",
      icon: "🌐",
      next: {
        id: "cat_knowledge_graph",
        question: "Is a Knowledge Graph or complex lineage capability required?",
        options: [
          {
            label: "Yes — knowledge graph, complex cross-system lineage, data mesh",
            icon: "🕸️",
            result: "atlan",
            rationale: "Atlan's knowledge graph engine and deep MDS integrations (dbt, Airflow, Spark) make it the right choice when complex lineage and asset relationship mapping are core requirements.",
          },
          {
            label: "No — standard asset discovery and documentation",
            icon: "🗂️",
            result: "coalesce",
            rationale: "Coalesce delivers fast time-to-value at significantly lower cost than enterprise platforms. Ideal when the scope is focused, the client is mid-market, and adoption simplicity matters.",
          },
        ],
      },
    },
  ],
};

function resolveNode(node) {
  if (node === "catalogue_branch") return CATALOGUE_BRANCH;
  return node;
}

function PartnerCard({ partnerId }) {
  const p = PARTNERS[partnerId];
  return (
    <div style={{
      border: `2px solid ${p.border}`,
      borderRadius: 16,
      background: p.bg,
      padding: "28px 32px",
      maxWidth: 640,
      margin: "0 auto",
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
        <div style={{
          background: p.color,
          color: "#fff",
          borderRadius: 10,
          padding: "6px 16px",
          fontWeight: 700,
          fontSize: 18,
          letterSpacing: "-0.3px",
        }}>{p.name}</div>
        <div style={{ color: p.color, fontWeight: 600, fontSize: 14 }}>{p.tagline}</div>
      </div>
      <div style={{ marginTop: 20 }}>
        <div style={{ fontWeight: 700, fontSize: 13, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 12 }}>
          Evidence Supporting This Recommendation
        </div>
        <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
          {p.evidence.map((e, i) => (
            <li key={i} style={{ display: "flex", gap: 10, fontSize: 14, color: "#374151", lineHeight: 1.55 }}>
              <span style={{ color: p.color, fontWeight: 700, marginTop: 1, flexShrink: 0 }}>✓</span>
              <span>{e}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function QuestionNode({ node, onSelect }) {
  const resolved = resolveNode(node);
  return (
    <div style={{ maxWidth: 640, margin: "0 auto" }}>
      <div style={{
        background: "#F9FAFB",
        border: "1.5px solid #E5E7EB",
        borderRadius: 14,
        padding: "20px 24px",
        marginBottom: 20,
        textAlign: "center",
      }}>
        <div style={{ fontSize: 18, fontWeight: 700, color: "#111827", lineHeight: 1.4 }}>
          {resolved.question}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {resolved.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => onSelect(opt)}
            style={{
              background: "#fff",
              border: "1.5px solid #D1D5DB",
              borderRadius: 12,
              padding: "16px 20px",
              cursor: "pointer",
              textAlign: "left",
              display: "flex",
              alignItems: "flex-start",
              gap: 14,
              transition: "all 0.15s ease",
              boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = "#6366F1";
              e.currentTarget.style.boxShadow = "0 0 0 3px rgba(99,102,241,0.1)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = "#D1D5DB";
              e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,0.04)";
            }}
          >
            <span style={{ fontSize: 22, lineHeight: 1.3 }}>{opt.icon}</span>
            <div>
              <div style={{ fontWeight: 600, color: "#111827", fontSize: 15 }}>{opt.label}</div>
              {opt.sublabel && (
                <div style={{ color: "#6B7280", fontSize: 13, marginTop: 3 }}>{opt.sublabel}</div>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function Breadcrumb({ path, onJump }) {
  if (path.length === 0) return null;
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 4, alignItems: "center", marginBottom: 24, fontSize: 13 }}>
      <button onClick={() => onJump(-1)} style={crumbStyle}>Start</button>
      {path.map((step, i) => (
        <span key={i} style={{ display: "flex", alignItems: "center", gap: 4 }}>
          <span style={{ color: "#9CA3AF" }}>›</span>
          <button onClick={() => onJump(i)} style={crumbStyle}>{step.icon} {step.label}</button>
        </span>
      ))}
    </div>
  );
}

const crumbStyle = {
  background: "none",
  border: "none",
  color: "#6366F1",
  cursor: "pointer",
  padding: "2px 4px",
  borderRadius: 4,
  fontSize: 13,
  textDecoration: "underline",
  textDecorationColor: "transparent",
};

export default function App() {
  const [stack, setStack] = useState([TREE]);
  const [path, setPath] = useState([]);
  const [result, setResult] = useState(null);
  const [rationale, setRationale] = useState(null);

  function handleSelect(opt) {
    const newPath = [...path, { label: opt.label, icon: opt.icon }];
    if (opt.result) {
      setPath(newPath);
      setResult(opt.result);
      setRationale(opt.rationale);
    } else if (opt.next) {
      const next = resolveNode(opt.next);
      setStack([...stack, next]);
      setPath(newPath);
    }
  }

  function handleJump(idx) {
    if (idx === -1) {
      setStack([TREE]);
      setPath([]);
      setResult(null);
      setRationale(null);
    } else {
      setStack(stack.slice(0, idx + 2));
      setPath(path.slice(0, idx + 1));
      setResult(null);
      setRationale(null);
    }
  }

  const current = stack[stack.length - 1];

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #F0F4FF 0%, #FAF5FF 50%, #F0FDF4 100%)",
      padding: "40px 20px",
      fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
    }}>
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "rgba(99,102,241,0.08)",
            border: "1px solid rgba(99,102,241,0.2)",
            borderRadius: 99,
            padding: "5px 14px",
            fontSize: 12,
            fontWeight: 600,
            color: "#6366F1",
            textTransform: "uppercase",
            letterSpacing: "0.08em",
            marginBottom: 14,
          }}>
            RFP Partner Selection Tool
          </div>
          <h1 style={{ fontSize: 28, fontWeight: 800, color: "#111827", margin: "0 0 8px", letterSpacing: "-0.5px" }}>
            Data Platform Partner Decision Tree
          </h1>
          <p style={{ color: "#6B7280", fontSize: 15, margin: 0 }}>
            Answer the questions below to identify the right go-to-market partner for your opportunity.
          </p>
        </div>

        {/* Partner chips */}
        <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 8, marginBottom: 36 }}>
          {Object.values(PARTNERS).map(p => (
            <div key={p.name} style={{
              background: p.bg,
              border: `1px solid ${p.border}`,
              borderRadius: 99,
              padding: "4px 12px",
              fontSize: 12,
              fontWeight: 600,
              color: p.color,
            }}>{p.name}</div>
          ))}
        </div>

        {/* Breadcrumb */}
        <Breadcrumb path={path} onJump={handleJump} />

        {/* Content */}
        {!result ? (
          <QuestionNode node={current} onSelect={handleSelect} />
        ) : (
          <div>
            <div style={{
              textAlign: "center",
              marginBottom: 24,
            }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 8 }}>
                Recommended Partner
              </div>
              <div style={{ fontSize: 22, fontWeight: 800, color: "#111827", marginBottom: 4 }}>
                {PARTNERS[result].name}
              </div>
              {rationale && (
                <div style={{
                  background: "#fff",
                  border: "1.5px solid #E5E7EB",
                  borderRadius: 10,
                  padding: "12px 20px",
                  fontSize: 14,
                  color: "#374151",
                  lineHeight: 1.6,
                  maxWidth: 540,
                  margin: "12px auto 0",
                  textAlign: "left",
                }}>
                  <span style={{ fontWeight: 700 }}>Why: </span>{rationale}
                </div>
              )}
            </div>
            <PartnerCard partnerId={result} />
            <div style={{ textAlign: "center", marginTop: 28 }}>
              <button
                onClick={() => handleJump(-1)}
                style={{
                  background: "#111827",
                  color: "#fff",
                  border: "none",
                  borderRadius: 10,
                  padding: "12px 28px",
                  fontWeight: 600,
                  fontSize: 14,
                  cursor: "pointer",
                }}
              >
                ← Start Over
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
