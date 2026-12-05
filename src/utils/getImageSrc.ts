const images = import.meta.glob<string>("../assets/images/*.jpg", {
  eager: true,
  query: "?url",
  import: "default",
});

export function getImageSrc(url: string): string {
  return images[url] ?? "";
}
