export function getPublicAssetPath(fileName) {
  const base = import.meta.env.BASE_URL || "/";
  const normalizedBase = base.endsWith("/") ? base : `${base}/`;
  return `${normalizedBase}${fileName.replace(/^\//, "")}`;
}

export function getCvPath() {
  return getPublicAssetPath("Tanish_CV.pdf");
}
