export const CHECKOUT_URL =
  process.env.NEXT_PUBLIC_CHECKOUT_URL ||
  "https://edu.5kamieni.pl/zamowienie/?add-to-cart=43537&price-id=1";

export const SAMPLE_VIDEO_URL =
  process.env.NEXT_PUBLIC_SAMPLE_VIDEO_URL ||
  "/video/rozgrzewka.mp4";

export const SAMPLE_VIDEO_POSTER =
  process.env.NEXT_PUBLIC_SAMPLE_VIDEO_POSTER ||
  "/images/opt/karty-tytulowe/01-Na-rozgrzewke-tytul.jpg";

/**
 * W /images leżą oryginały (karty mają 1080x1920), a w /images/opt ich warianty
 * przeskalowane do rozmiaru, w jakim faktycznie się wyświetlają. Oryginały
 * zostają jako materiał źródłowy — strona ich nie pobiera.
 */
export const optJpg = (src: string) => src.replace("/images/", "/images/opt/");
export const optWebp = (src: string) =>
  optJpg(src).replace(/\.jpe?g$/i, ".webp");

