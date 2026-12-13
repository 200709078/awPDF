import { aboutTool } from './about'
import { annotateTool, compressTool, protectTool, pdfToWordTool, ocrTool, captureRegionTool, closeTabTool, editPagesTool, imagesToPdfTool, saveImagesTool, wordToPdfTool, goToPageTool, nextTabTool, printTool, recentTool, saveAsTool, searchTool, shareTool } from './document'
import { openTool } from './open'
import { nextPageTool, previousPageTool, twoPagesTool } from './pages'
import { sidePanelTool } from './side-panel'
import type { Tool, ToolGroup } from './tool'
import { fullscreenTool, presentationTool, rotateTool, singlePageTool, themeTool } from './view'
import { fitHeightTool, fitPageTool, fitWidthTool, zoomInTool, zoomOutTool } from './zoom'

/**
 * Every tool, in toolbar order. The page buttons come early: a narrow screen keeps them as a pair.
 * The row's last items move into the menu when it is full, so the rarer ones come last. Tam Ekran
 * stands before Ara and Belgeyi Kapat ends the row (the user's wish, 2026-11-09); the tools of a
 * group (`TOOL_GROUPS`) sit where the group's button is.
 */
export const TOOLS: readonly Tool[] = [
  openTool,
  sidePanelTool,
  previousPageTool,
  nextPageTool,
  fullscreenTool,
  searchTool,
  annotateTool,
  recentTool,
  zoomOutTool,
  zoomInTool,
  fitWidthTool,
  fitHeightTool,
  fitPageTool,
  singlePageTool,
  twoPagesTool,
  rotateTool,
  presentationTool,
  themeTool,
  pdfToWordTool,
  wordToPdfTool,
  imagesToPdfTool,
  saveImagesTool,
  captureRegionTool,
  ocrTool,
  saveAsTool,
  printTool,
  shareTool,
  editPagesTool,
  compressTool,
  protectTool,
  closeTabTool,
  goToPageTool,
  nextTabTool,
  // Always the last item of the ☰ menu.
  aboutTool,
]

/**
 * One button and ▾ on the row per group, as in awCELL ("Ortak araç çubuğu stili", 2026-11-10;
 * the user's choice for awPDF, 2026-12-13). Its tools open under it; in the ☰ menu it opens in place.
 */
export const TOOL_GROUPS: readonly ToolGroup[] = [
  {
    id: 'zoom',
    label: 'Yakınlaştırma',
    icon: zoomInTool.icon,
    tools: ['zoomOut', 'zoomIn', 'fitWidth', 'fitHeight', 'fitPage'],
  },
  {
    id: 'view',
    label: 'Görünüm',
    icon: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    tools: ['singlePage', 'twoPages', 'rotate', 'presentation', 'theme'],
  },
  {
    id: 'convert',
    label: 'Dönüştür',
    icon: '<path d="M4 8h13l-3-3M20 16H7l3 3"/>',
    tools: ['pdfToWord', 'wordToPdf', 'imagesToPdf', 'saveImages', 'captureRegion', 'ocr'],
  },
  {
    id: 'document',
    label: 'Belge',
    icon: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
    tools: ['saveAs', 'print', 'share', 'editPages', 'compress', 'protect'],
  },
]
