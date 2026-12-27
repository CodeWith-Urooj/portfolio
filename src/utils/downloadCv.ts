import { CV_PDF_BASE64 } from '../data/cvPdfBase64';

/**
 * Helper to convert the embedded base64 backup PDF into raw bytes.
 * This backup is only used if fetching `public/cv/Urooj_Fatima_CV.pdf`
 * fails or returns a non-PDF response (e.g., in restricted preview sandboxes).
 */
function base64ToUint8Array(base64: string): Uint8Array {
  const binaryString = window.atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

/** Verify the first 5 bytes are "%PDF-" so we never save a broken/HTML file. */
function isRealPdfBytes(bytes: Uint8Array): boolean {
  return (
    bytes.length > 5 &&
    bytes[0] === 0x25 && // %
    bytes[1] === 0x50 && // P
    bytes[2] === 0x44 && // D
    bytes[3] === 0x46 && // F
    bytes[4] === 0x2d    // -
  );
}

function triggerBlobDownload(blob: Blob, filename: string): void {
  const blobUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = filename;
  link.rel = 'noopener noreferrer';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(blobUrl), 15000);
}

/**
 * Downloads the latest CV PDF:
 * 1. Tries to load the real file from `url` (default: `public/cv/Urooj_Fatima_CV.pdf`)
 *    and verifies it starts with `%PDF-`. So replacing the file in `public/cv/`
 *    automatically updates the downloaded CV on deployed sites!
 * 2. Falls back to the embedded verified PDF bytes if the fetch fails or is blocked.
 */
export async function downloadCvPdf(
  url = '/cv/Urooj_Fatima_CV.pdf',
  filename = 'Urooj_Fatima_CV.pdf'
): Promise<boolean> {
  try {
    const response = await fetch(url, { cache: 'no-cache' });
    if (response.ok) {
      const arrayBuffer = await response.arrayBuffer();
      const bytes = new Uint8Array(arrayBuffer);
      if (isRealPdfBytes(bytes)) {
        triggerBlobDownload(new Blob([arrayBuffer], { type: 'application/pdf' }), filename);
        return true;
      }
    }
  } catch {
    // Fall through to embedded backup PDF below.
  }

  try {
    const backupBytes = base64ToUint8Array(CV_PDF_BASE64);
    triggerBlobDownload(new Blob([backupBytes.buffer as ArrayBuffer], { type: 'application/pdf' }), filename);
    return true;
  } catch {
    return false;
  }
}
