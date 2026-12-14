/** Keep the 1120px threshold aligned with the CSS container query. */
export function projectGalleryLayout(projectCount: number, width: number, supportsOrbit: boolean) {
  return width >= 1120 && projectCount >= 6 && projectCount <= 12 && supportsOrbit ? 'orbit' : 'carousel';
}
