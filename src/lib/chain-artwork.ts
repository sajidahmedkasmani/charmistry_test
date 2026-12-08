export function isChainArtworkSvgUrl(value: string | null | undefined): boolean {
  if (!value) return false;
  try {
    const url = new URL(value);
    if (
      url.protocol !== 'https:' ||
      url.hostname !== 'res.cloudinary.com' ||
      url.username ||
      url.password
    ) {
      return false;
    }

    const segments = url.pathname.split('/');
    const uploadIndex = segments.indexOf('upload');
    const transformations = segments.slice(uploadIndex + 1);
    return (
      uploadIndex >= 0 &&
      (url.pathname.endsWith('.svg') || transformations.includes('f_svg')) &&
      transformations.some(segment => segment === 'e_background_removal') &&
      transformations.some(segment => segment.startsWith('e_vectorize:')) &&
      transformations.includes('chain-artwork')
    );
  } catch {
    return false;
  }
}

export function isSavedChainArtworkUrl(value: string | null | undefined): boolean {
  return isChainArtworkSvgUrl(value) || /^\/media\/svg-[\w.-]+\.svg$/i.test(value ?? '');
}
