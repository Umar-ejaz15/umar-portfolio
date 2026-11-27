import Image from "next/image";

/**
 * A project shown on a laptop and a phone, cropped to the devices so they fill
 * the card. Image: public/tex/projects/<slug>/card.webp (npm run textures).
 */
export default function DeviceCard({ slug, name, sizes, priority = false }: { slug: string; name: string; sizes: string; priority?: boolean }) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-line bg-wash">
      {/* a soft light behind the devices */}
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_70%_at_50%_45%,#ffffff_0%,transparent_70%)] opacity-90" />
      <Image
        src={`/tex/projects/${slug}/card.webp`}
        alt={`${name} on a laptop and a phone`}
        width={1600}
        height={928}
        sizes={sizes}
        priority={priority}
        className="relative aspect-[1600/928] w-full object-contain p-[3%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1 group-hover:scale-[1.035]"
      />
    </div>
  );
}
