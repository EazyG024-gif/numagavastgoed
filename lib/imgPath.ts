/**
 * Prefixet afbeeldingspaden automatisch met de basePath voor GitHub Pages.
 * NEXT_PUBLIC_BASE_PATH wordt bij de build ingevuld (bijv. '/numagavastgoed').
 */
export const imgPath = (src: string): string => {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? ''
  return `${base}${src}`
}
