import { imageProps } from "../data/imageMetadata";
type EventPhotoProps = {
  src: string;
  alt: string;
  aspect?: "portrait" | "landscape" | "square" | "hero";
  sizes?: string;
};

export function EventPhoto({ src, alt, aspect = "landscape", sizes }: EventPhotoProps) {
  // Le foto "hero" occupano tutta la larghezza: con 50vw il browser scaricava la versione da 720px e la ingrandiva.
  const resolvedSizes = sizes ?? (aspect === "hero" ? "100vw" : "(max-width: 779px) 100vw, 50vw");
  return (
    <figure className={`event-photo event-photo--${aspect}`}>
      <img src={src} {...imageProps(src)} sizes={resolvedSizes} alt={alt} loading="lazy" decoding="async" />
    </figure>
  );
}
