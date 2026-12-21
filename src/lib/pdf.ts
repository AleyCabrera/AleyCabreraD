const PDF_DIR = "documents/certifications";

/** Ruta pública del PDF: public/documents/certifications/<credentialId>.pdf */
export function getPdfUrl(credentialId: string): string {
    return `${import.meta.env.BASE_URL}${PDF_DIR}/${encodeURIComponent(credentialId)}.pdf`;
}