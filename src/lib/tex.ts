/**
 * Light WebP copy of a project or event image (public/tex, made by
 * scripts/build-textures.py). Used by the 3D scenes and their placeholders,
 * which never need the full-size screenshots the galleries show.
 */
export const tex = (src: string) =>
  /^\/(projects|events)\/.+\.(jpe?g|png)$/i.test(src) && !/\/mockup\./.test(src) ? `/tex${src.replace(/\.(jpe?g|png)$/i, ".webp")}` : src;
