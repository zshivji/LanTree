import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"

const { readFile, writeFile } = fs.promises

const scriptDir = path.dirname(fileURLToPath(import.meta.url))
const websiteDir = path.resolve(scriptDir, "..")
const csvPath = path.join(websiteDir, "frontend/public/results/PQQ.csv")
const svgPath = path.join(websiteDir, "frontend/public/images/LanTree-tree20.svg")
const outputPath = path.join(websiteDir, "frontend/public/results/metadata.json")

function parseCsvLine(line) {
  const fields = []
  let field = ""
  let quoted = false
  for (let index = 0; index < line.length; index += 1) {
    const character = line[index]
    if (character === '"') {
      if (quoted && line[index + 1] === '"') {
        field += '"'
        index += 1
      } else {
        quoted = !quoted
      }
    } else if (character === "," && !quoted) {
      fields.push(field)
      field = ""
    } else {
      field += character
    }
  }
  fields.push(field)
  return fields
}

function normalizeIdentifier(value) {
  const fullValue = value.trim().replace(/^'+|'+$/g, "")
  const parts = fullValue.split("|").map((part) => part.trim()).filter(Boolean)
  const raw = (parts.length > 1 ? parts[parts.length - 1] : fullValue)
    .replace(/_A$/i, "")
  if (/^AFDB:/i.test(raw)) return raw.toUpperCase()
  return raw.replace(/:(\d+)$/, "_$1").toUpperCase()
}

function taxonomyName(taxonomy, fallback) {
  const species = taxonomy.split(";").find((part) => part.startsWith("s__"))
  return (species && species.slice(3).trim()) || fallback
}

async function main() {
  const files = await Promise.all([
    readFile(csvPath, "utf8"),
    readFile(svgPath, "utf8"),
  ])
  const csv = files[0]
  const svg = files[1]
  const labels = new Set()
  const labelPattern = /<text[^>]*>([^<]*)<\/text>/g
  let labelMatch = labelPattern.exec(svg)
  while (labelMatch) {
    labels.add(normalizeIdentifier(labelMatch[1]))
    labelMatch = labelPattern.exec(svg)
  }
  const lines = csv.trim().split(/\r?\n/)
  const headers = parseCsvLine(lines.shift())
  const column = {}
  headers.forEach((header, index) => { column[header] = index })
  const metadata = {}

  for (const line of lines) {
    const row = parseCsvLine(line)
    const hit = row[column.hit] || ""
    const normalizedHit = normalizeIdentifier(hit)
    const afdbHit = normalizedHit.startsWith("AFDB:")
      ? normalizedHit
      : `AFDB:${normalizedHit}`
    const key = labels.has(normalizedHit)
      ? normalizedHit
      : labels.has(afdbHit)
        ? afdbHit
        : null
    if (!key || metadata[key]) continue

    const location = row[column.Location] || ""
    const coordinates = location.split("-")
    const start = Number(coordinates[0])
    const end = Number(coordinates[1])
    const lde = row[column.LDE]
    const taxonomy = row[column["GTDB Taxonomy"]] || ""
    const genome = row[column.GenomeID] || ""
    const contig = row[column.contig] || ""
    const geneName = row[column.Group] || row[column.gene] || "pqq"
    const hasCoordinates = Number.isFinite(start) && Number.isFinite(end)

    metadata[key] = {
      organism: row[column.Organism] || taxonomyName(taxonomy, genome || hit),
      genome,
      contig,
      hit,
      taxonomy,
      location,
      metal_dependence: lde === "1.0" || lde === "1" ? "Lanthanide-dependent" : lde === "0.0" || lde === "0" ? "Calcium-dependent" : "Not available",
      operon: hasCoordinates
        ? {
            region_start: start,
            region_end: end,
            genes: [{ gene_id: hit, gene_name: geneName, start, end, direction: 1 }],
          }
        : null,
    }
  }

  // AFDB tips and records absent from local result tables still receive an
  // interactive metadata card. They intentionally have no operon because
  // AlphaFold proteins are not tied to an assembled genomic neighborhood.
  for (const label of labels) {
    const isSequence = /^AFDB:/i.test(label) || /^[A-Z][A-Z0-9_.-]+_\d+$/i.test(label)
    if (!isSequence || metadata[label]) continue
    metadata[label] = {
      organism: label,
      genome: label.startsWith("AFDB:") ? "AlphaFold DB" : "Not available",
      contig: "Not available",
      hit: label,
      taxonomy: "",
      location: "Not available",
      metal_dependence: "Not available",
      operon: null,
    }
  }

  await writeFile(outputPath, `${JSON.stringify(metadata, null, 2)}\n`)
  console.log(`Wrote ${Object.keys(metadata).length} tree records to ${outputPath}`)
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
