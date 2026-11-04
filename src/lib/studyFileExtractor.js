import JSZip from 'jszip'
import { XMLParser } from 'fast-xml-parser'
import mammoth from 'mammoth'
import * as pdfjsLib from 'pdfjs-dist'
import pdfWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker
const MAX_BYTES = 20 * 1024 * 1024
const MAX_CHARS = 70000
export async function extractStudyText(file) {
  if (!file || file.size > MAX_BYTES) throw new Error('Choose a file smaller than 20 MB.')
  const name = file.name.toLowerCase()
  let text = ''
  if (name.endsWith('.txt') || name.endsWith('.md') || name.endsWith('.csv')) text = await file.text()
  else if (name.endsWith('.pdf')) {
    const pdf = await pdfjsLib.getDocument({ data: await file.arrayBuffer() }).promise
    const pages = []
    for (let i = 1; i <= pdf.numPages; i++) { const page = await pdf.getPage(i); const content = await page.getTextContent(); pages.push(content.items.map(x => x.str).join(' ')) }
    text = pages.join('\n\n')
  } else if (name.endsWith('.docx')) {
    const result = await mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() }); text = result.value
  } else if (name.endsWith('.pptx')) {
    const zip = await JSZip.loadAsync(file); const parser = new XMLParser(); const slides = Object.keys(zip.files).filter(k => /^ppt\/slides\/slide\d+\.xml$/.test(k)).sort((a,b) => Number(a.match(/slide(\d+)/)[1])-Number(b.match(/slide(\d+)/)[1]))
    const chunks = []
    for (const path of slides) { const xml = parser.parse(await zip.file(path).async('text')); const collect = (v) => { if (!v) return []; if (Array.isArray(v)) return v.flatMap(collect); if (typeof v === 'object') return Object.entries(v).flatMap(([k,x]) => k === 'a:t' ? [String(x)] : collect(x)); return [] }; chunks.push(collect(xml).join(' ')) }
    text = chunks.join('\n\n')
  } else throw new Error('Supported formats: PDF, PPTX, DOCX, TXT, MD and CSV. Legacy DOC/PPT and scanned PDFs are not supported.')
  text = text.replace(/\s+/g, ' ').trim()
  if (!text) throw new Error('No selectable text was found. Scanned/image-only documents need OCR, which is not included.')
  return text.slice(0, MAX_CHARS)
}
