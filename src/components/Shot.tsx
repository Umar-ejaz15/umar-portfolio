import Image from "next/image";

export default function Shot({
  src,
  alt,
  url,
  priority = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: {
  src: string;
  alt: string;
  url: string;
  priority?: boolean;
  sizes?: string;
}) {
  const host = url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return (
    <div className="win min-w-0">
      <div className="win-bar">
        <i />
        <i />
        <i />
        <span className="ml-2 truncate">{host}</span>
      </div>
      <Image quality={90}
        src={src}
        alt={alt}
        width={2400}
        height={1500}
        sizes={sizes}
        priority={priority}
        className="block h-auto w-full"
      />
    </div>
  );
}
