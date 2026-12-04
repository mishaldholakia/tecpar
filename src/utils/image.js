// nasa.gov uploads accept a ?w= width parameter; the image library does not.
export function sized(url, width) {
  if (!url) return ''
  return url.includes('nasa.gov/wp-content/uploads/') ? `${url}?w=${width}` : url
}

export function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
}
