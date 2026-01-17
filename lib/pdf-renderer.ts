import * as pdfjsLib from "pdfjs-dist"

export interface PageThumbnail {
  pageNumber: number
  dataUrl: string
  width: number
  height: number
}

if (typeof window !== "undefined") {
  pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdn.jsdelivr.net/npm/pdfjs-dist@5.4.530/build/pdf.worker.min.mjs"
}

export async function renderPDFThumbnails(
  file: File,
  options: {
    scale?: number
    maxPages?: number
  } = {},
): Promise<PageThumbnail[]> {
  const { scale = 0.5, maxPages } = options

  try {
    const arrayBuffer = await file.arrayBuffer()

    const loadingTask = pdfjsLib.getDocument({
      data: arrayBuffer,
      useWorkerFetch: false,
      isEvalSupported: false,
      useSystemFonts: true,
    })

    const pdf = await loadingTask.promise

    const totalPages = maxPages ? Math.min(pdf.numPages, maxPages) : pdf.numPages
    const thumbnails: PageThumbnail[] = []

    for (let i = 1; i <= totalPages; i++) {
      const page = await pdf.getPage(i)
      const viewport = page.getViewport({ scale })

      const canvas = document.createElement("canvas")
      const context = canvas.getContext("2d")

      if (!context) continue

      canvas.width = viewport.width
      canvas.height = viewport.height

      await page.render({
        canvasContext: context,
        viewport: viewport,
      }).promise

      thumbnails.push({
        pageNumber: i,
        dataUrl: canvas.toDataURL("image/jpeg", 0.8),
        width: viewport.width,
        height: viewport.height,
      })
    }

    return thumbnails
  } catch (error) {
    console.error("Error in renderPDFThumbnails:", error)
    throw error
  }
}

export async function renderSinglePage(file: File, pageNumber: number, scale = 1): Promise<PageThumbnail | null> {
  try {
    const arrayBuffer = await file.arrayBuffer()
    const pdf = await pdfjsLib.getDocument({
      data: arrayBuffer,
      useWorkerFetch: false,
      isEvalSupported: false,
      useSystemFonts: true,
    }).promise

    if (pageNumber < 1 || pageNumber > pdf.numPages) return null

    const page = await pdf.getPage(pageNumber)
    const viewport = page.getViewport({ scale })

    const canvas = document.createElement("canvas")
    const context = canvas.getContext("2d")

    if (!context) return null

    canvas.width = viewport.width
    canvas.height = viewport.height

    await page.render({
      canvasContext: context,
      viewport: viewport,
    }).promise

    return {
      pageNumber,
      dataUrl: canvas.toDataURL("image/jpeg", 0.85),
      width: viewport.width,
      height: viewport.height,
    }
  } catch (error) {
    console.error("Error in renderSinglePage:", error)
    throw error
  }
}

export async function getPDFPageCount(file: File): Promise<number> {
  try {
    const arrayBuffer = await file.arrayBuffer()
    const pdf = await pdfjsLib.getDocument({
      data: arrayBuffer,
      useWorkerFetch: false,
      isEvalSupported: false,
      useSystemFonts: true,
    }).promise
    return pdf.numPages
  } catch (error) {
    console.error("Error in getPDFPageCount:", error)
    throw error
  }
}
