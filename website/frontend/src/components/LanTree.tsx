import type { CSSProperties } from "react"
import { useEffect, useMemo, useRef, useState } from "react"

const API_BASE = `${import.meta.env.VITE_API_URL}/api/v1`
const UPLOAD_CHUNK_SIZE = 25 * 1024 * 1024

const theme = {
  bg: "#f7f6f2",
  bgCard: "#ffffff",
  bgInput: "#fbfeff",
  border: "rgba(30, 30, 20, 0.12)",
  borderHover: "rgba(30, 30, 20, 0.35)",
  green: "#776c4d",
  greenDim: "#5f5437",
  greenGlow: "rgba(119,108,77,0.12)",
  text: "#1a1a18",
  textMuted: "#888780",
  textDim: "#4a4a47",
  textWhite: "#fbfeff",
  red: "#b33a3a",
  redDim: "#8c1f1f",
  amber: "#9a6500",
}

const styles: Record<string, CSSProperties> = {
  page: {
    minHeight: "100vh",
    backgroundColor: theme.bg,
    color: theme.text,
    display: "flex",
    flexDirection: "column",
    fontFamily: "Lato, system-ui, sans-serif",
    whiteSpace: "normal",
  },
  header: {
    backgroundColor: "#293120",
    backgroundImage:
      "linear-gradient(rgba(31, 15, 9, 0.509), rgba(0, 0, 0, 0.3)), url('/images/header.png')",
    backgroundPosition: "center, center 8%",
    backgroundRepeat: "no-repeat",
    backgroundSize: "100% 100%, 120% auto",
    borderBottom: `1px solid ${theme.textWhite}`,
    color: theme.textWhite,
    padding: "0.5rem 1rem",
    display: "flex",
    alignItems: "center",
    alignContent: "center",
    flexDirection: "row",
    gap: "0.5rem",
    width: "100%",
    height: "3rem",
    minHeight: "3rem",
    boxSizing: "border-box",
    lineHeight: 1,
    overflow: "hidden",
  },
  headerNav: {
    display: "flex",
    alignItems: "center",
    flex: "1 1 auto",
    flexWrap: "nowrap",
    minWidth: 0,
    gap: "0.5ch",
    margin: 0,
    padding: "0 0.5ch",
    overflowX: "auto",
    whiteSpace: "nowrap",
  },
  headerLink: {
    borderBottom: "1px solid transparent",
    color: theme.textWhite,
    display: "inline-block",
    fontSize: "16px",
    fontWeight: 600,
    lineHeight: 1.2,
    margin: "0.1rem 0.25rem",
    textDecoration: "none",
  },
  headerLinkActive: {
    borderBottom: "1px solid transparent",
    color: theme.textWhite,
    display: "inline-block",
    fontSize: "16px",
    fontWeight: 600,
    lineHeight: 1.2,
    margin: "0.1rem 0.25rem",
    textDecoration: "none",
  },
  logo: {
    alignItems: "center",
    color: theme.textWhite,
    display: "flex",
    fontSize: "20px",
    fontWeight: 600,
    gap: "8px",
    margin: 0,
    lineHeight: 1,
    textDecoration: "none",
    whiteSpace: "nowrap",
  },
  logoBadge: {
    background: theme.green,
    borderRadius: "4px",
    color: "#fff",
    fontSize: "16px",
    fontWeight: 500,
    letterSpacing: "0.06em",
    lineHeight: 1.2,
    padding: "2px 6px",
  },
  main: {
    background: theme.bg,
    boxSizing: "border-box",
    flex: 1,
    margin: 0,
    minHeight: 0,
    padding: "1rem clamp(1rem, 2vw, 2rem)",
    width: "100%",
  },
  h1: {
    fontSize: "clamp(1.25rem, 3vw, 2.5rem)",
    fontWeight: 700,
    color: theme.text,
    margin: "0 0 4px",
    lineHeight: 1.05,
  },
  lead: {
    fontSize: "15px",
    color: theme.textDim,
    lineHeight: 1.4,
    margin: "0 0 12px",
    maxWidth: "none",
    whiteSpace: "normal",
    overflowWrap: "anywhere",
  },
  card: {
    background: theme.bgCard,
    border: `1px solid ${theme.border}`,
    borderRadius: "6px",
    padding: "18px",
    marginBottom: "12px",
  },
  cardTitle: {
    fontSize: "12px",
    fontWeight: 700,
    letterSpacing: "0.08em",
    color: theme.green,
    textTransform: "uppercase",
    marginBottom: "12px",
    whiteSpace: "nowrap",
  },
  label: {
    display: "block",
    fontSize: "12px",
    color: theme.textDim,
    marginBottom: "8px",
    fontWeight: 700,
    whiteSpace: "normal",
    overflowWrap: "anywhere",
  },
  input: {
    width: "100%",
    background: theme.bgInput,
    border: `1px solid ${theme.border}`,
    borderRadius: "4px",
    color: theme.text,
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
    fontSize: "13px",
    padding: "10px 14px",
    marginBottom: "12px",
    boxSizing: "border-box",
    outline: "none",
  },
  textarea: {
    width: "100%",
    background: theme.bgInput,
    border: `1px solid ${theme.border}`,
    borderRadius: "4px",
    color: theme.text,
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
    fontSize: "12px",
    padding: "12px 14px",
    marginBottom: "8px",
    boxSizing: "border-box",
    resize: "vertical",
    minHeight: "160px",
    outline: "none",
    lineHeight: 1.6,
  },
  divider: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    margin: "16px 0",
    color: theme.textMuted,
    fontSize: "11px",
  },
  dividerLine: {
    flex: 1,
    height: "1px",
    background: theme.border,
  },
  checkbox: {
    display: "flex",
    alignItems: "flex-start",
    gap: "10px",
    marginBottom: "12px",
    cursor: "pointer",
    minWidth: 0,
  },
  checkboxLabel: {
    fontSize: "13px",
    color: theme.textDim,
    lineHeight: 1.5,
    whiteSpace: "normal",
    overflowWrap: "anywhere",
  },
  btn: {
    background: theme.green,
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    padding: "12px 28px",
    fontSize: "13px",
    fontWeight: 700,
    fontFamily: "inherit",
    letterSpacing: "0.05em",
    cursor: "pointer",
    whiteSpace: "nowrap",
  },
  btnSecondary: {
    background: "transparent",
    color: theme.textDim,
    border: `1px solid ${theme.border}`,
    borderRadius: "4px",
    padding: "10px 20px",
    fontSize: "12px",
    fontFamily: "inherit",
    cursor: "pointer",
    whiteSpace: "nowrap",
  },
  cite: {
    background: "rgba(119,108,77,0.08)",
    border: `1px solid rgba(119,108,77,0.28)`,
    borderRadius: "6px",
    padding: "9px 14px",
    fontSize: "15px",
    color: theme.textMuted,
    marginBottom: "12px",
    lineHeight: 1.4,
    whiteSpace: "normal",
    overflowWrap: "anywhere",
  },
  row: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: "16px",
    alignItems: "start",
    width: "100%",
  },
  sidebar: {
    background: theme.bgCard,
    border: `1px solid ${theme.border}`,
    borderRadius: "6px",
    padding: "16px",
  },
  sidebarTitle: {
    fontSize: "11px",
    fontWeight: 700,
    letterSpacing: "0.15em",
    color: theme.textMuted,
    textTransform: "uppercase",
    marginBottom: "10px",
    whiteSpace: "nowrap",
  },
  sidebarText: {
    fontSize: "12px",
    color: theme.textDim,
    lineHeight: 1.4,
    margin: "0 0 8px",
    whiteSpace: "normal",
    overflowWrap: "anywhere",
  },
  statusBox: {
    textAlign: "center",
    padding: "60px 20px",
  },
  spinner: {
    width: "40px",
    height: "40px",
    border: `2px solid ${theme.border}`,
    borderTop: `2px solid ${theme.green}`,
    borderRadius: "50%",
    margin: "0 auto 24px",
    animation: "spin 1s linear infinite",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse" as const,
    fontSize: "12px",
  },
  th: {
    textAlign: "left" as const,
    padding: "10px 14px",
    borderBottom: `1px solid ${theme.border}`,
    color: theme.textMuted,
    fontWeight: 700,
    letterSpacing: "0.08em",
    fontSize: "11px",
    textTransform: "uppercase" as const,
    whiteSpace: "nowrap",
  },
  td: {
    padding: "10px 14px",
    borderBottom: `1px solid ${theme.border}`,
    color: theme.textDim,
    fontFamily: "'IBM Plex Mono', monospace",
    whiteSpace: "nowrap",
  },
}

function alertStyle(type: "info" | "warn" | "error"): CSSProperties {
  return {
    background:
      type === "info"
        ? "rgba(119,108,77,0.08)"
        : type === "warn"
          ? "rgba(154,101,0,0.08)"
          : "rgba(179,58,58,0.08)",
    border: `1px solid ${type === "info" ? theme.greenDim : type === "warn" ? theme.amber : theme.red}`,
    borderRadius: "6px",
    padding: "10px 14px",
    fontSize: "13px",
    color:
      type === "info"
        ? theme.textDim
        : type === "warn"
          ? theme.amber
          : theme.red,
    marginBottom: "12px",
    lineHeight: 1.4,
    whiteSpace: "normal",
    overflowWrap: "anywhere",
  }
}

// function badgeStyle(type: "success" | "error"): CSSProperties {
//   return {
//     display: "inline-block",
//     padding: "2px 8px",
//     borderRadius: "3px",
//     fontSize: "11px",
//     fontWeight: 700,
//     background:
//       type === "success" ? "rgba(119,108,77,0.16)" : "rgba(179,58,58,0.14)",
//     color: type === "success" ? theme.greenDim : theme.red,
//   }
// }

// --- Types ---
interface JobData {
  jobId: string
  email: string
  useProdigal: boolean
}

interface UploadPageProps {
  onSubmit: (data: JobData) => void
}

interface WaitingPageProps {
  jobId: string
  onSuccess: (resultFilename: string) => void
  onNoResults: () => void
  onFailure: () => void
}

interface ResultsPageProps {
  jobId: string
  resultFilename: string
  onReset: () => void
}

interface NoResultsPageProps {
  jobId: string
  onReset: () => void
}

interface FailurePageProps {
  jobId: string
  onReset: () => void
}

interface JobStatusResponse {
  id: string
  filename: string
  file_size_bytes: number | null
  status:
    | "created"
    | "uploading"
    | "transferring"
    | "ready"
    | "processing"
    | "complete"
    | "failed"
  result_filename?: string | null
  error_message?: string | null
}

interface ResultsData {
  headers: string[]
  rows: string[][]
}

interface OperonGene {
  gene_id?: string | null
  gene_name?: string | null
  start?: number | string | null
  end?: number | string | null
  direction?: number | string | null
  product?: string | null
}

interface OperonMetadata {
  organism?: string | null
  genome?: string | null
  group?: string | null
  operon?: {
    region_start?: number | string | null
    region_end?: number | string | null
    genes?: OperonGene[]
  } | null
}

interface BlastMatch {
  query: string
  subject: string
  percentIdentity: string
  eValue: string
  bitScore: number
  alignmentLength: number
  organism: string
  metalDependence: string
}

type ReferenceMetadata = Record<
  string,
  { organism?: string; metal_dependence?: string }
>

function normalizeTreeIdentifier(value: string) {
  const fullValue = value.trim().replace(/^'+|'+$/g, "")
  const parts = fullValue.split("|").map((part) => part.trim()).filter(Boolean)
  const raw = (parts.length > 1 ? parts[parts.length - 1] : fullValue).replace(
    /_A$/i,
    "",
  )
  if (/^AFDB:/i.test(raw)) return raw.toUpperCase()
  return raw.replace(/:(\d+)$/, "_$1").toUpperCase()
}

function parseBestBlastMatches(text: string, metadata: ReferenceMetadata) {
  const rows = text
    .split(/\r?\n/)
    .map((line) => line.trim().split("\t"))
    .filter((row) => row.length >= 12 && row[0] && row[1])
  const bestByQuery = new Map<string, string[]>()

  for (const row of rows) {
    const previous = bestByQuery.get(row[0])
    const isBetter =
      !previous ||
      Number(row[10]) < Number(previous[10]) ||
      (Number(row[10]) === Number(previous[10]) &&
        (Number(row[11]) > Number(previous[11]) ||
          (Number(row[11]) === Number(previous[11]) &&
            (Number(row[2]) > Number(previous[2]) ||
              (Number(row[2]) === Number(previous[2]) &&
                Number(row[3]) > Number(previous[3]))))))
    if (isBetter) bestByQuery.set(row[0], row)
  }

  return Array.from(bestByQuery.values()).map((row): BlastMatch => {
    const normalizedSubject = normalizeTreeIdentifier(row[1])
    const reference =
      metadata[normalizedSubject] ?? metadata[`AFDB:${normalizedSubject}`]
    return {
      query: row[0],
      subject: row[1],
      percentIdentity: row[2],
      alignmentLength: Number(row[3]),
      eValue: row[10],
      bitScore: Number(row[11]),
      organism: reference?.organism || normalizedSubject,
      metalDependence: reference?.metal_dependence || "Not available",
    }
  })
}

function ReferenceTree({ matches }: { matches: BlastMatch[] }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [svg, setSvg] = useState<string | null>(null)
  const [treeError, setTreeError] = useState(false)
  const matchIds = useMemo(
    () => new Set(matches.map((match) => normalizeTreeIdentifier(match.subject))),
    [matches],
  )

  useEffect(() => {
    fetch("/images/LanTree-tree20.svg")
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        return response.text()
      })
      .then(setSvg)
      .catch(() => setTreeError(true))
  }, [])

  useEffect(() => {
    if (!svg || !containerRef.current) return
    containerRef.current.querySelectorAll("svg text").forEach((label) => {
      if (!matchIds.has(normalizeTreeIdentifier(label.textContent || ""))) return
      label.setAttribute("font-weight", "bold")
      label.setAttribute("stroke", "#ffd84d")
      label.setAttribute("stroke-width", "3")
      label.setAttribute("stroke-linejoin", "round")
      label.setAttribute("paint-order", "stroke fill")
      label.setAttribute("vector-effect", "non-scaling-stroke")
      label.classList.add("reference-tree-match")
    })
  }, [matchIds, svg])

  if (treeError) {
    return <div style={alertStyle("warn")}>The reference tree could not be loaded.</div>
  }
  if (!svg) return <div style={alertStyle("info")}>Loading reference tree...</div>

  return (
    <>
      <style>{`.reference-tree-match { filter: drop-shadow(0 0 2px #fff4a8) drop-shadow(0 0 4px #ffd84d) drop-shadow(0 0 7px #ffc400); }`}</style>
      <div
        ref={containerRef}
        aria-label="PQQ reference tree with best BLAST matches highlighted in yellow"
        style={{ width: "100%", overflowX: "auto" }}
        dangerouslySetInnerHTML={{ __html: svg }}
      />
    </>
  )
}

const RESULT_COLUMNS = [
  { label: "File", headers: ["GenomeID", "Genome ID", "genome_id"] },
  { label: "Contig", headers: ["contig", "Contig"] },
  { label: "Location", headers: ["Location"] },
  {
    label: "Sequence Length",
    headers: ["Sequence Length", "SequenceLength", "sequence_length"],
  },
  { label: "Orientation", headers: ["Orientation", "direction"] },
  { label: "Metal Dependence", headers: ["LDE"] },
  { label: "Group", headers: ["Group"] },
] as const

function normalizeResultHeader(value: string) {
  return value.trim().toLowerCase().replace(/[^a-z0-9]/g, "")
}

function metalDependenceLabel(value: string | undefined) {
  const normalizedValue = value?.trim()
  if (!normalizedValue) return ""

  const numericValue = Number(normalizedValue)
  if (numericValue === 1) return "Ln"
  if (numericValue === 0) return "Ca"
  return ""
}

function metalDependenceStyle(value: "Ln" | "Ca"): CSSProperties {
  return {
    display: "inline-flex",
    alignItems: "center",
    minHeight: "20px",
    padding: "0 8px",
    borderRadius: "4px",
    fontSize: "12px",
    lineHeight: 1.2,
    fontWeight: 600,
    whiteSpace: "nowrap",
    color: value === "Ln" ? "#52236f" : "#174f55",
    background: value === "Ln" ? "#eadcf4" : "#d8eef0",
  }
}

const GENE_COLORS: Record<string, string> = {
  nifA: "#c084fc",
  nifB: "#f472b6",
  nifH: "#60a5fa",
  nifD: "#f59e0b",
  nifK: "#10b981",
  nifE: "#f97316",
  nifN: "#14b8a6",
  nifV: "#a3e635",
  anfG: "#818cf8",
  anfO: "#fb7185",
  vnfG: "#22d3ee",
}

function resultDownloadUrl(jobId: string, resultFilename: string) {
  return `${API_BASE}/classify/${jobId}/results/${encodeURIComponent(resultFilename)}`
}

function parseCsv(text: string): ResultsData {
  const rows: string[][] = []
  let row: string[] = []
  let field = ""
  let quoted = false

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i]
    const next = text[i + 1]

    if (quoted) {
      if (char === '"' && next === '"') {
        field += '"'
        i += 1
      } else if (char === '"') {
        quoted = false
      } else {
        field += char
      }
    } else if (char === '"') {
      quoted = true
    } else if (char === ",") {
      row.push(field)
      field = ""
    } else if (char === "\n") {
      row.push(field)
      rows.push(row)
      row = []
      field = ""
    } else if (char !== "\r") {
      field += char
    }
  }

  if (field || row.length) {
    row.push(field)
    rows.push(row)
  }

  const [headers = [], ...bodyRows] = rows.filter((items) =>
    items.some((item) => item.trim()),
  )
  return { headers, rows: bodyRows }
}

function jobIdFromUrl() {
  return new URLSearchParams(window.location.search).get("job")
}

function setJobUrl(jobId: string | null) {
  const url = new URL(window.location.href)
  if (jobId) {
    url.searchParams.set("job", jobId)
  } else {
    url.searchParams.delete("job")
  }
  window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`)
}

function formatBp(bp: number) {
  if (bp >= 1000000) return `${(bp / 1000000).toFixed(1)} Mb`
  if (bp >= 1000) return `${(bp / 1000).toFixed(1)} kb`
  return `${Math.round(bp)} bp`
}

function normalizeDirection(direction: OperonGene["direction"]) {
  if (Number(direction) < 0) return "reverse"
  const value = String(direction || "").toLowerCase()
  return ["reverse", "-", "-1", "left"].includes(value) ? "reverse" : "forward"
}

function geneColor(geneName: string) {
  return GENE_COLORS[geneName] || "#9ca3af"
}

function OperonDiagram({ item }: { item: OperonMetadata }) {
  const genes = [...(item.operon?.genes ?? [])]
    .filter((gene) => !Number.isNaN(Number(gene.start)) && !Number.isNaN(Number(gene.end)))
    .sort((a, b) => Number(a.start) - Number(b.start))

  if (genes.length === 0) {
    return <div style={alertStyle("warn")}>No operon data available.</div>
  }

  const starts = genes.map((gene) => Number(gene.start))
  const ends = genes.map((gene) => Number(gene.end))
  const regionStart = Number(item.operon?.region_start)
  const regionEnd = Number(item.operon?.region_end)
  const start = Number.isNaN(regionStart) ? Math.min(...starts) : regionStart
  const end = Number.isNaN(regionEnd) ? Math.max(...ends) : regionEnd
  const span = Math.max(1, end - start)
  const leftPad = 8
  const usableWidth = 84
  const ticks = [0, 0.25, 0.5, 0.75, 1]

  return (
    <div>
      <div
        style={{
          position: "relative",
          height: "78px",
          borderRadius: "6px",
          background: theme.bgInput,
          border: `1px solid ${theme.border}`,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: "8%",
            right: "8%",
            top: "46px",
            borderTop: `1px solid ${theme.borderHover}`,
          }}
        />
        {genes.map((gene) => {
          const geneStart = Number(gene.start)
          const geneEnd = Number(gene.end)
          const direction = normalizeDirection(gene.direction)
          const geneName = String(gene.gene_name || "").trim()
          const hideGeneName = !geneName || /^WP/i.test(geneName)
          const displayLabel = hideGeneName ? "" : geneName
          const color = geneColor(geneName)
          const left = leftPad + ((geneStart - start) / span) * usableWidth
          const width = Math.max(1.5, ((geneEnd - geneStart) / span) * usableWidth)
          const title = [
            ...(displayLabel ? [displayLabel] : []),
            direction,
            `${geneStart}-${geneEnd}`,
            ...(gene.product ? [String(gene.product)] : []),
          ].join(" | ")

          return (
            <div
              key={`${gene.gene_id ?? geneName}-${geneStart}-${geneEnd}`}
              title={title}
              style={{
                position: "absolute",
                left: `${left}%`,
                top: "28px",
                width: `${width}%`,
                height: "28px",
                display: "flex",
                alignItems: "center",
                minWidth: "12px",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: "-18px",
                  left: "50%",
                  transform: "translateX(-50%)",
                  maxWidth: "110px",
                  color: theme.textDim,
                  fontSize: "11px",
                  fontWeight: 700,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {displayLabel}
              </div>
              {direction === "reverse" && (
                <div
                  style={{
                    width: 0,
                    height: 0,
                    borderTop: "8px solid transparent",
                    borderBottom: "8px solid transparent",
                    borderRight: `12px solid ${color}`,
                  }}
                />
              )}
              <div style={{ flex: "1 1 auto", height: "16px", background: color }} />
              {direction === "forward" && (
                <div
                  style={{
                    width: 0,
                    height: 0,
                    borderTop: "8px solid transparent",
                    borderBottom: "8px solid transparent",
                    borderLeft: `12px solid ${color}`,
                  }}
                />
              )}
            </div>
          )
        })}
      </div>
      <div style={{ position: "relative", height: "24px", margin: "4px 8% 0" }}>
        <div style={{ position: "absolute", top: "5px", right: 0, left: 0, borderTop: `1px solid ${theme.border}` }} />
        {ticks.map((fraction) => (
          <div
            key={fraction}
            style={{
              position: "absolute",
              left: `${fraction * 100}%`,
              top: 0,
              transform:
                fraction === 0 ? "translateX(0)" : fraction === 1 ? "translateX(-100%)" : "translateX(-50%)",
            }}
          >
            <div style={{ width: "1px", height: "7px", margin: "2px auto 0", background: theme.borderHover }} />
            <span style={{ display: "block", color: theme.textMuted, fontSize: "10px", whiteSpace: "nowrap" }}>
              {formatBp(start + fraction * (end - start))}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

// --- Citing banner ---
function CitingBanner() {
  return (
    <div style={styles.cite}>
      <strong style={{ color: theme.green }}>Please cite:</strong> LanTree: Interactive Lanthanide Dependent Enzyme Database, Shivji (2026)· MIT License · Check out our <a href="https://github.com/zshivji/LanTree" target="_blank" rel="noopener">GitHub!</a>{" "}
      {/* <span style={{ color: theme.textDim }}>
        Predicting and classifying nitrogenase sequences from metagenomes using
        LanTree.
      </span> */}
    </div>
  )
}

// --- Upload page ---
function UploadPage({ onSubmit }: UploadPageProps) {
  const [email, setEmail] = useState("")
  const [includeInDatabase, setIncludeInDatabase] = useState(false)
  const [orcid, setOrcid] = useState("")
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [fileName, setFileName] = useState<string | null>(null)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [useProdigal, setUseProdigal] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [loading, setLoading] = useState(false)
  const [sampleLoading, setSampleLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  const handleFile = (file: File | undefined) => {
    if (!file) return
    setSelectedFile(file)
    setFileName(file.name)
    setUploadProgress(0)
    setError(null)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragging(false)
    handleFile(e.dataTransfer.files[0])
  }

  const loadSampleFile = async () => {
    setError(null)
    setSampleLoading(true)
    try {
      const response = await fetch("/examples/sample.fasta")
      if (!response.ok) {
        throw new Error(`sample.fasta is unavailable (HTTP ${response.status})`)
      }
      const sampleText = await response.text()
      if (!sampleText.trimStart().startsWith(">")) {
        throw new Error("sample.fasta is missing or is not valid FASTA text")
      }
      const sample = new File([sampleText], "sample.fasta", {
        type: "text/plain",
      })
      handleFile(sample)
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error"
      setError(`Could not load sample data: ${message}`)
    } finally {
      setSampleLoading(false)
    }
  }

  const handleSubmit = async () => {
    if (!selectedFile)
      return setError("Please provide sequences or upload a FASTA file.")
    if (selectedFile.size === 0)
      return setError("The selected FASTA file is empty.")
    setError(null)
    setLoading(true)
    setUploadProgress(0)
    try {
      const res = await fetch(`${API_BASE}/classify/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_email: email.trim() || null,
          filename: selectedFile.name,
          file_size_bytes: selectedFile.size,
          include_in_database: includeInDatabase,
          orcid: orcid.trim() || null,
          use_prodigal: useProdigal,
        }),
      })
      if (!res.ok) {
        const contentType = res.headers.get("content-type") || ""
        let detail = ""
        if (contentType.includes("application/json")) {
          const body = await res.json()
          if (body?.detail) {
            detail = typeof body.detail === "string" ? body.detail : JSON.stringify(body.detail)
          } else {
            detail = JSON.stringify(body)
          }
        } else {
          detail = await res.text()
        }
        const suffix = detail ? ` - ${detail}` : ""
        throw new Error(`HTTP ${res.status} ${res.statusText}${suffix}`)
      }
      const data = await res.json()

      let offset = 0
      while (offset < selectedFile.size) {
        const end = Math.min(offset + UPLOAD_CHUNK_SIZE, selectedFile.size)
        const uploadRes = await fetch(
          `${API_BASE}/classify/${data.id}/upload`,
          {
            method: "PATCH",
            headers: {
              "Content-Range": `bytes ${offset}-${end - 1}/${selectedFile.size}`,
            },
            body: selectedFile.slice(offset, end),
          },
        )

        if (!uploadRes.ok) {
          const detail = await uploadRes.text()
          const suffix = detail ? ` - ${detail}` : ""
          throw new Error(
            `Upload failed: HTTP ${uploadRes.status} ${uploadRes.statusText}${suffix}`,
          )
        }

        offset = end
        setUploadProgress(Math.round((offset / selectedFile.size) * 100))
      }

      onSubmit({ jobId: data.id, email: email.trim(), useProdigal })
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error"
      setError(`Could not submit job: ${message}`)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={styles.main}>
      <h1 style={styles.h1}>Annotate Lanthanide Dependent Enzymes</h1>
      <p style={styles.lead}>
        LanTree provides accurate prediction and classification of PQQ-dependent dehydrogenase proteins from sequence data.
      </p>
      <CitingBanner />

      <div style={styles.row}>
        <div>
          <div style={styles.card}>
            <div style={styles.cardTitle}>Submit sequences</div>
            {error && <div style={alertStyle("error")}>{error}</div>}
            <div style={alertStyle("info")}>
              LanTree annotates PQQ-dependent dehydrogenase and classifies their metal dependence based on active site residues.
            </div>

            <label style={styles.label}>
              Optional: Email address (for results notification)
            </label>
            <input
              style={styles.input}
              type="email"
              placeholder="you@institution.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <label style={styles.checkbox}>
              <input
                type="checkbox"
                checked={includeInDatabase}
                onChange={(e) => setIncludeInDatabase(e.target.checked)}
                style={{ marginTop: "2px", accentColor: theme.green }}
              />
              <div>
                <div style={{ ...styles.checkboxLabel, color: theme.text, fontWeight: 600 }}>
                  Include my results in LanTree
                </div>
                <div style={styles.checkboxLabel}>
                  Allow my submitted results to be incorporated into the database.
                </div>
              </div>
            </label>

            <label style={styles.label}>
              ORCID iD (optional, if you make your results public your ORCID will appear on the contributor page)
            </label>
            <input
              style={styles.input}
              type="text"
              name="orcid"
              autoComplete="off"
              inputMode="numeric"
              placeholder="0000-0000-0000-0000"
              value={orcid}
              onChange={(e) => setOrcid(e.target.value)}
            />

            {/* <label style={styles.label}>Paste FASTA sequences</label>
            <textarea
              style={styles.textarea}
              placeholder={
                ">seq1\nMRQCIAIGYKGGIGKSTTANTLAAMLAQHGAKVGLTGD...\n\n>seq2\n..."
              }
              value={sequences}
              onChange={(e) => {
                setSequences(e.target.value)
                setFileName(null)
              }}
            /> */}

            <label style={styles.label}>Upload FASTA file (.fasta, .fa, .faa, .fna)</label>

            <div
              style={{
                border: `1px dashed ${dragging ? theme.green : theme.borderHover}`,
                borderRadius: "6px",
                padding: "16px",
                textAlign: "center",
                cursor: "pointer",
                marginBottom: "12px",
                background: dragging ? theme.greenGlow : theme.bgInput,
              }}
              onClick={() => fileRef.current?.click()}
              onDragOver={(e) => {
                e.preventDefault()
                setDragging(true)
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
            >
              <input
                ref={fileRef}
                type="file"
                accept=".fasta,.fa,.fna,.faa,.txt"
                style={{ display: "none" }}
                onChange={(e) => handleFile(e.target.files?.[0])}
              />
              {fileName ? (
                <span
                  style={{
                    color: theme.green,
                    display: "inline-block",
                    fontSize: "13px",
                    maxWidth: "100%",
                    overflowWrap: "anywhere",
                    whiteSpace: "normal",
                  }}
                >
                  ✓ {fileName}
                </span>
              ) : (
                <span style={{ color: theme.textMuted, fontSize: "12px" }}>
                  Drop a FASTA file here, or click to browse
                </span>
              )}
            </div>

            {loading && uploadProgress > 0 && uploadProgress < 100 && (
              <div style={{ marginBottom: "20px" }}>
                <progress
                  value={uploadProgress}
                  max={100}
                  style={{ width: "100%" }}
                />
                <div style={{ ...styles.sidebarText, marginTop: "6px" }}>
                  Uploading {uploadProgress}%
                </div>
              </div>
            )}

            <div style={styles.divider}>
              <div style={styles.dividerLine} />
              options
              <div style={styles.dividerLine} />
            </div>

            <label style={styles.checkbox}>
              <input
                type="checkbox"
                checked={useProdigal}
                onChange={() => setUseProdigal(!useProdigal)}
                style={{ marginTop: "2px", accentColor: theme.green }}
              />
              <div>
                <div
                  style={{
                    ...styles.checkboxLabel,
                    color: theme.text,
                    fontWeight: 600,
                  }}
                >
                  Predict CDS with Prodigal (prokaryotic sequences only)
                </div>
                <div style={styles.checkboxLabel}>
                  If your input is prokaryotic nucleotide (DNA) sequences, LanTree can run
                  Prodigal to predict coding sequences before classification. Do
                  not check this for protein sequences.
                </div>
              </div>
            </label>

            <button
              style={{ ...styles.btn, opacity: loading ? 0.6 : 1 }}
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? "Submitting..." : "Submit →"}
            </button>
          </div>
        </div>

        <div>
          <div style={styles.sidebar}>
            <div style={styles.sidebarTitle}>Instructions</div>
            <p style={styles.sidebarText}>
              Upload a <code>.fasta</code>{" "} with CDS regions predicted with Prodigal.
            </p>
            <p style={styles.sidebarText}>
              For nucleotide input from metagenomes, enable{" "}
              <strong style={{ color: theme.textDim }}>
                Prodigal CDS prediction
              </strong>{" "}
              to automatically predict protein-coding sequences before
              classification.
            </p>
            <p style={styles.sidebarText}>
              Provide your email to receive a link when the job completes or
              fails.
            </p>
            <p style={styles.sidebarText}>
              ORCID iDs are saved for the future LanTree contributor page.
            </p>
          </div>

          <div style={{ ...styles.sidebar, marginTop: "12px" }}>
            <div style={styles.sidebarTitle}>Limits</div>
            <p style={styles.sidebarText}>Max runtime: 72 hours</p>
            <p style={styles.sidebarText}>Max file size: 10GB</p>
            <p style={styles.sidebarText}>Results stored for: 2 weeks</p>
            <p
              style={{
                ...styles.sidebarText,
                color: theme.textMuted,
                fontSize: "15px",
              }}
            >
              Download results promptly — they will be delted after two weeks or in the event of a
              server crash.
            </p>
          </div>

          <div style={{ ...styles.sidebar, marginTop: "12px" }}>
            <div style={styles.sidebarTitle}>Sample data</div>
            <p style={styles.sidebarText}>
              Load an example FASTA into the form, or download it to inspect
              the expected sequence formatting.
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                flexWrap: "wrap",
              }}
            >
              <button
                type="button"
                style={{ ...styles.btnSecondary, padding: "7px 12px" }}
                onClick={loadSampleFile}
                disabled={sampleLoading || loading}
              >
                {sampleLoading ? "Loading sample..." : "Load sample data"}
              </button>
              <a
                href="/examples/sample.fasta"
                download="sample.fasta"
                style={{
                  ...styles.btnSecondary,
                  display: "inline-block",
                  padding: "7px 12px",
                  textDecoration: "none",
                }}
              >
                Download sample
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// --- Waiting page ---
function WaitingPage({ jobId, onSuccess, onNoResults, onFailure }: WaitingPageProps) {
  const [lastUpdated, setLastUpdated] = useState<string | null>(null)
  const [elapsed, setElapsed] = useState(0)
  const [jobStatus, setJobStatus] = useState("checking")

  useEffect(() => {
    const start = Date.now()
    const timer = setInterval(
      () => setElapsed(Math.floor((Date.now() - start) / 1000)),
      1000,
    )
    const checkStatus = async () => {
      try {
        const res = await fetch(`${API_BASE}/classify/${jobId}`)
        if (res.ok) {
          setLastUpdated(new Date().toLocaleTimeString())
          const data = (await res.json()) as JobStatusResponse
          setJobStatus(data.status)
          if (data.status === "complete") {
            if (data.result_filename) {
              onSuccess(data.result_filename)
            } else {
              onNoResults()
            }
          }
          if (data.status === "failed") {
            const failureMessage = data.error_message?.trim() ?? null
            const isNoResults =
              failureMessage !== null &&
              /no\s+(?:matching\s+)?(?:hits?|results?)\b/i.test(failureMessage)

            if (isNoResults) {
              onNoResults()
            } else {
              onFailure()
            }
          }
        } else if (res.status === 404) {
          setJobStatus("not found")
        }
      } catch {}
    }
    void checkStatus()
    const poll = setInterval(checkStatus, 3000)
    return () => {
      clearInterval(timer)
      clearInterval(poll)
    }
  }, [jobId])

  const mins = Math.floor(elapsed / 60)
  const secs = elapsed % 60

  return (
    <div style={styles.main}>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <CitingBanner />
      <div style={{ ...styles.card, ...styles.statusBox }}>
        <div style={styles.spinner} />
        <div style={styles.cardTitle}>Processing</div>
        <div
          style={{
            fontSize: "11px",
            color: theme.textMuted,
            letterSpacing: "0.1em",
            marginBottom: "8px",
          }}
        >
          Job ID
        </div>
        <div
          style={{
            fontSize: "13px",
            color: theme.green,
            fontFamily: "monospace",
            marginBottom: "24px",
            letterSpacing: "0.05em",
          }}
        >
          {jobId}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "16px",
            maxWidth: "480px",
            margin: "0 auto 32px",
          }}
        >
          {(
            [
              ["Elapsed", `${mins}m ${secs < 10 ? "0" : ""}${secs}s`],
              ["Last checked", lastUpdated ?? "—"],
              ["Status", jobStatus],
            ] as [string, string][]
          ).map(([k, v]) => (
            <div
              key={k}
              style={{
                background: theme.bgInput,
                border: `1px solid ${theme.border}`,
                borderRadius: "6px",
                padding: "14px 10px",
              }}
            >
              <div
                style={{
                  fontSize: "10px",
                  color: theme.textMuted,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  marginBottom: "6px",
                }}
              >
                {k}
              </div>
              <div style={{ fontSize: "13px", color: theme.textDim }}>{v}</div>
            </div>
          ))}
        </div>

        <p
          style={{
            fontSize: "12px",
            color: theme.textMuted,
            marginBottom: "20px",
          }}
        >
          This page refreshes automatically. You can bookmark this URL and
          return any time.
        </p>
      </div>

    </div>
  )
}

// --- Results page ---
function ResultsPage({ jobId, resultFilename, onReset }: ResultsPageProps) {
  const [results, setResults] = useState<ResultsData | null>(null)
  const [blastMatches, setBlastMatches] = useState<BlastMatch[]>([])
  const [blastAvailable, setBlastAvailable] = useState(true)
  const [operonMetadata, setOperonMetadata] = useState<Record<
    string,
    OperonMetadata
  > | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [fastaMenuOpen, setFastaMenuOpen] = useState(false)

  useEffect(() => {
    const loadResults = async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch(resultDownloadUrl(jobId, resultFilename))
        if (!res.ok) {
          throw new Error(`HTTP ${res.status} ${res.statusText}`)
        }
        const text = await res.text()
        setResults(parseCsv(text))

        try {
          const metadataRes = await fetch(
            resultDownloadUrl(jobId, "operon_metadata.json"),
          )
          if (metadataRes.ok) {
            const metadataText = await metadataRes.text()
            setOperonMetadata(
              JSON.parse(metadataText.replace(/\bNaN\b/g, "null")),
            )
          } else {
            setOperonMetadata(null)
          }
        } catch {
          setOperonMetadata(null)
        }

        try {
          const [blastRes, referenceRes] = await Promise.all([
            fetch(resultDownloadUrl(jobId, "pqq_best_blast.tsv")),
            fetch("/results/metadata.json"),
          ])
          if (!blastRes.ok || !referenceRes.ok) {
            throw new Error("Reference-match data is unavailable")
          }
          const [blastText, referenceMetadata] = await Promise.all([
            blastRes.text(),
            referenceRes.json() as Promise<ReferenceMetadata>,
          ])
          setBlastMatches(parseBestBlastMatches(blastText, referenceMetadata))
          setBlastAvailable(true)
        } catch {
          setBlastMatches([])
          setBlastAvailable(false)
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : "Unknown error"
        setError(`Could not load results: ${message}`)
      } finally {
        setLoading(false)
      }
    }

    void loadResults()
  }, [jobId, resultFilename])

  const visibleHeaders = results?.headers ?? []
  const visibleColumns = RESULT_COLUMNS.map((column) => ({
    ...column,
    index: visibleHeaders.findIndex((header) =>
      column.headers.some(
        (candidate) =>
          normalizeResultHeader(candidate) === normalizeResultHeader(header),
      ),
    ),
  }))
  const geneColumnIndex = visibleHeaders.findIndex(
    (header) => header.trim().toLowerCase() === "gene",
  )
  const fastaGenes =
    geneColumnIndex >= 0 && results
      ? Array.from(
          new Set(
            results.rows
              .map((row) => row[geneColumnIndex]?.trim())
              .filter(
                (gene): gene is string =>
                  Boolean(gene) && /^(nif|vnf|anf)[A-Za-z0-9_]+$/.test(gene),
              ),
          ),
        ).sort((left, right) => left.localeCompare(right))
      : []
  const operonItems = operonMetadata
    ? Object.entries(operonMetadata).sort(([left], [right]) =>
        left.localeCompare(right),
      )
    : []

  return (
    <div style={styles.main}>
      <CitingBanner />
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: "14px",
          marginBottom: "14px",
        }}
      >
        <h1 style={{ ...styles.h1, marginBottom: 0 }}>Results</h1>
        <span
          style={{
            fontSize: "12px",
            color: theme.textMuted,
            fontFamily: "monospace",
          }}
        >
          {jobId}
        </span>
      </div>

      <div style={styles.card}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
          }}
        >
          <div style={styles.cardTitle}>Annotation Results</div>
          <div style={{ display: "flex", gap: "8px", flexWrap: "nowrap" }}>
            {/* <button
              style={styles.btn}
              onClick={() =>
                window.open(resultDownloadUrl(jobId, "operons.csv"), "_blank")}
            >
              Download CSV (pqq_clusters.csv) ↓
            </button> */}
            <button
              style={styles.btn}
              onClick={() =>
                window.open(resultDownloadUrl(jobId, "final.csv"), "_blank")}
            >
              Download CSV (final.csv) ↓
            </button>
            <div style={{ position: "relative" }}>
              <button
                style={styles.btn}
                type="button"
                aria-haspopup="menu"
                aria-expanded={fastaMenuOpen}
                onClick={() => setFastaMenuOpen((open) => !open)}
              >
                Download FASTA ↓
              </button>
              {fastaMenuOpen && (
                <div
                  role="menu"
                  aria-label="Download FASTA files"
                  style={{
                    position: "absolute",
                    right: 0,
                    top: "calc(100% + 4px)",
                    zIndex: 10,
                    minWidth: "150px",
                    maxHeight: "320px",
                    overflowY: "auto",
                    padding: "6px 0",
                    background: theme.bgCard,
                    border: `1px solid ${theme.border}`,
                    borderRadius: "4px",
                    boxShadow: "0 6px 16px rgba(0, 0, 0, 0.12)",
                  }}
                >
                  {fastaGenes.length > 0 ? (
                    fastaGenes.map((gene) => (
                      <a
                        key={gene}
                        href={resultDownloadUrl(jobId, `${gene}.fasta`)}
                        download
                        role="menuitem"
                        onClick={() => setFastaMenuOpen(false)}
                        style={{
                          display: "block",
                          padding: "7px 12px",
                          color: theme.text,
                          fontSize: "12px",
                          textDecoration: "none",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {gene}.fasta
                      </a>
                    ))
                  ) : (
                    <div
                      style={{
                        padding: "7px 12px",
                        color: theme.textMuted,
                        fontSize: "12px",
                        whiteSpace: "nowrap",
                      }}
                    >
                      No FASTA files
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {loading && <div style={alertStyle("info")}>Loading results...</div>}
        {error && <div style={alertStyle("error")}>{error}</div>}
        {!loading && !error && results && results.rows.length === 0 && (
          <div style={alertStyle("warn")}>
            The job completed, but the result file did not contain any rows.
          </div>
        )}
        {!loading && !error && results && results.rows.length > 0 && (
          <>
            <div style={{ overflowX: "auto" }}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    {visibleColumns.map(({ label }) => (
                      <th key={label} style={styles.th}>
                        {label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {results.rows.map((row, rowIndex) => (
                    <tr key={`${row[0] ?? "row"}-${rowIndex}`}>
                      {visibleColumns.map(({ label, index }) => {
                        const value = index >= 0 ? row[index] : ""
                        const metal =
                          label === "Metal Dependence"
                            ? metalDependenceLabel(value)
                            : ""

                        return (
                          <td key={label} style={styles.td}>
                            {metal ? (
                              <span
                                style={metalDependenceStyle(
                                  metal as "Ln" | "Ca",
                                )}
                                translate="no"
                              >
                                {metal}
                              </span>
                            ) : (
                              value ?? ""
                            )}
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>

      {!loading && !error && (
        <div style={styles.card}>
          <div style={styles.cardTitle}>Best Reference Tree Match</div>
          {!blastAvailable && (
            <div style={alertStyle("warn")}>
              Reference-match data is not available for this job.
            </div>
          )}
          {blastAvailable && blastMatches.length === 0 && (
            <div style={alertStyle("warn")}>No reference BLAST match was found.</div>
          )}
          {blastMatches.length > 0 && (
            <>
              <ReferenceTree matches={blastMatches} />
              <div style={{ overflowX: "auto", marginTop: "14px" }}>
                <table style={styles.table}>
                  <thead>
                    <tr>
                      <th style={styles.th}>Query</th>
                      <th style={styles.th}>Organism</th>
                      <th style={styles.th}>Percent identity</th>
                      <th style={styles.th}>E-value</th>
                      <th style={styles.th}>Ln dependence</th>
                    </tr>
                  </thead>
                  <tbody>
                    {blastMatches.map((match) => (
                      <tr key={match.query}>
                        <td style={styles.td}>{match.query}</td>
                        <td style={styles.td}>{match.organism}</td>
                        <td style={styles.td}>{match.percentIdentity}%</td>
                        <td style={styles.td}>{match.eValue}</td>
                        <td style={styles.td}>{match.metalDependence}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      )}

      {!loading && !error && (
        <div style={styles.card}>
          <div style={styles.cardTitle}>Operon Diagrams</div>
          {operonItems.length === 0 && (
            <div style={alertStyle("warn")}>
              No operon diagrams are available for this job.
            </div>
          )}
          {operonItems.map(([id, item]) => (
            <div
              key={id}
              style={{
                marginTop: "18px",
                paddingTop: "18px",
                borderTop: `1px solid ${theme.border}`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "12px",
                  marginBottom: "12px",
                  flexWrap: "nowrap",
                }}
              >
                <div style={{ color: theme.text, fontSize: "13px", fontWeight: 700 }}>
                  {item.organism || item.genome || id}
                </div>
                <div
                  style={{
                    color: theme.textMuted,
                    fontFamily: "monospace",
                    fontSize: "11px",
                  }}
                >
                  {id}
                </div>
              </div>
              <OperonDiagram item={item} />
            </div>
          ))}
        </div>
      )}

      <button style={styles.btnSecondary} onClick={onReset}>
        ← Submit another job
      </button>
    </div>
  )
}

function NoResultsPage({ jobId, onReset }: NoResultsPageProps) {
  return (
    <div style={styles.main}>
      <CitingBanner />
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: "14px",
          marginBottom: "14px",
        }}
      >
        <h1 style={{ ...styles.h1, marginBottom: 0 }}>Job completed</h1>
        <span
          style={{
            fontSize: "12px",
            color: theme.textMuted,
            fontFamily: "monospace",
          }}
        >
          {jobId}
        </span>
      </div>

      <div style={styles.card}>
        <div style={alertStyle("info")}>
          No PQQ dehydrogenase matches.
        </div>
        <p style={{ color: theme.textDim, fontSize: "13px", whiteSpace: "normal" }}>
          You can submit another FASTA file if you expected this input to
          contain PQQ-dependent dehydrogenase sequences.
        </p>
      </div>

      <button style={styles.btn} onClick={onReset}>
        ← Submit another job
      </button>
    </div>
  )
}

// --- Failure page ---
function FailurePage({ jobId, onReset }: FailurePageProps) {
  return (
    <div style={styles.main}>
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: "14px",
          marginBottom: "14px",
        }}
      >
        <h1 style={{ ...styles.h1, marginBottom: 0, color: theme.red }}>
          Job failed
        </h1>
        <span
          style={{
            fontSize: "12px",
            color: theme.textMuted,
            fontFamily: "monospace",
          }}
        >
          {jobId}
        </span>
      </div>

      <div style={alertStyle("error")}>
        <div style={{ marginBottom: "8px" }}>Job failed.</div>
        Please check that your input is valid FASTA format. If the error
        persists, contact{" "}
        <a
          href={`mailto:lantree@caltech.edu?subject=LanTree Error: ${jobId}`}
          style={{ color: theme.red }}
        >
          the administrator
        </a>{" "}
        with your job ID.
      </div>

      <div style={styles.card}>
        <div style={styles.cardTitle}>Common causes</div>
        {[
          [
            "Invalid FASTA format",
            "Each sequence must start with > followed by a sequence ID on a new line.",
          ],
          [
            "CDS regions not predicted with Prodigal",
            "Protein/CDS FASTA files must be generated with Prodigal.",
          ],
          [
            "Empty or corrupt file",
            "Try re-exporting your FASTA file and resubmitting.",
          ],
        ].map(([title, description]) => (
          <div
            key={title}
            style={{
              marginBottom: "18px",
              paddingBottom: "18px",
              borderBottom: `1px solid ${theme.border}`,
            }}
          >
            <div
              style={{
                fontSize: "13px",
                color: theme.text,
                marginBottom: "4px",
              }}
            >
              {title}
            </div>
            <div
              style={{
                fontSize: "12px",
                color: theme.textMuted,
                whiteSpace: "normal",
              }}
            >
              {description}
            </div>
          </div>
        ))}
      </div>

      <button style={styles.btn} onClick={onReset}>
        ← Try again
      </button>
    </div>
  )
}

// --- App shell ---
type View = "upload" | "waiting" | "results" | "no-results" | "failure"


export default function LanTree() {
  useEffect(() => {
    document.title = "LanTree - Upload"

    const measurementId = "G-29RF7N32WC"
    const scriptId = "google-gtag"
    const dataLayerWindow = window as Window & {
      dataLayer?: unknown[][]
    }

    dataLayerWindow.dataLayer = dataLayerWindow.dataLayer || []
    const gtag = (...args: unknown[]) => {
      dataLayerWindow.dataLayer?.push(args)
    }
    gtag("js", new Date())
    gtag("config", measurementId)

    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script")
      script.id = scriptId
      script.async = true
      script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`
      document.head.appendChild(script)
    }
  }, [])

  const [initialJobId] = useState(() => jobIdFromUrl())
  const [view, setView] = useState<View>(() =>
    initialJobId ? "waiting" : "upload",
  )
  const [jobData, setJobData] = useState<JobData | null>(() =>
    initialJobId
      ? { jobId: initialJobId, email: "", useProdigal: false }
      : null,
  )
  const [resultFilename, setResultFilename] = useState("operons.csv")

  const handleSubmit = (data: JobData) => {
    setJobData(data)
    setResultFilename("operons.csv")
    setJobUrl(data.jobId)
    setView("waiting")
  }

  const handleReset = () => {
    setJobData(null)
    setResultFilename("operons.csv")
    setJobUrl(null)
    setView("upload")
  }

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <a href="/" style={styles.logo}>
          LanTree <span style={styles.logoBadge}>Upload</span>
        </a>
        <nav style={styles.headerNav} aria-label="Primary navigation">
          <a href="/" style={styles.headerLink}>
            Phylogeny
          </a>
          <a href="/database" style={styles.headerLink}>
            Database
          </a>
          <a href="/help" style={styles.headerLink}>
            Help
          </a>
          {/* <a href="/classify" style={styles.headerLinkActive}>
            Upload
          </a> */}
          <a href="/about" style={styles.headerLink}>
            About
          </a>
          {/* <a href="/wiki" style={styles.headerLink}>Nitrogenase Wiki</a> */}
        </nav>
      </header>

      {view === "upload" && <UploadPage onSubmit={handleSubmit} />}
      {view === "waiting" && (
        <WaitingPage
          jobId={jobData?.jobId ?? ""}
          onSuccess={(filename) => {
            setResultFilename(filename)
            setView("results")
          }}
          onNoResults={() => setView("no-results")}
          onFailure={() => {
            setView("failure")
          }}
        />
      )}
      {view === "no-results" && (
        <NoResultsPage jobId={jobData?.jobId ?? ""} onReset={handleReset} />
      )}
      {view === "results" && (
        <ResultsPage
          jobId={jobData?.jobId ?? ""}
          resultFilename={resultFilename}
          onReset={handleReset}
        />
      )}
      {view === "failure" && (
        <FailurePage
          jobId={jobData?.jobId ?? ""}
          onReset={handleReset}
        />
      )}
    </div>
  )
}
