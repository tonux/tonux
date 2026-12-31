/**
 * Partner logo on a constant white tile: the official artworks are drawn for
 * light backgrounds, so the tile keeps them readable in dark mode too.
 */
export function OrgLogo({ src, name }: { src?: string; name: string }) {
  if (!src) return null;

  return (
    <div className="mb-5 flex h-24 items-center justify-center rounded-[12px] border border-surface-border bg-white px-6 py-4">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={`Logo ${name}`}
        loading="lazy"
        className="max-h-full w-auto max-w-full object-contain"
      />
    </div>
  );
}
