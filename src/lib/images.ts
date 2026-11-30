export function displaySource(image: { src: string; displaySrc?: string }) {
  return image.displaySrc ?? image.src;
}
