import { photos } from "../_lib/content";

type PhotoSlotProps = {
  photoKey: string;
  label: string;
  reveal?: boolean;
};

export function PhotoSlot({ photoKey, label, reveal = false }: PhotoSlotProps) {
  const src = photos[photoKey];

  return (
    <figure data-p={photoKey} {...(reveal ? { "data-reveal": "clip" } : {})}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={label} loading="lazy" />
      ) : (
        <figcaption>{label}</figcaption>
      )}
    </figure>
  );
}
