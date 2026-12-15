import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Camera, ZoomIn, Play } from "lucide-react";
import { Reveal, PageHero } from "../components/ui";
import { THEMES, type Variant } from "../themes";
import { useSiteMedia } from "../context/SiteMediaContext";

const BASE_FILTERS = ["All", "Education", "Health", "Environment", "Livelihood", "Community", "Legal Aid"];

export default function GalleryPage({ variant }: { variant: Variant }) {
  const t = THEMES[variant];
  const isA = variant === "A";
  const { slots, gallery } = useSiteMedia();
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const hasVideos = gallery.some((g) => g.mediaType === "video");
  const filters = hasVideos ? ["All", "Videos", ...BASE_FILTERS.slice(1)] : BASE_FILTERS;

  const filtered =
    filter === "All"
      ? gallery
      : filter === "Videos"
        ? gallery.filter((g) => g.mediaType === "video")
        : gallery.filter((g) => g.tag === filter);

  const step = (dir: 1 | -1) => {
    if (lightbox === null) return;
    setLightbox((lightbox + dir + filtered.length) % filtered.length);
  };

  return (
    <div className={`${t.pageBg} transition-colors duration-500`}>
      <PageHero
        variant={variant}
        eyebrow="GALLERY · MOMENTS OF SEVA"
        title={isA ? <>Smiles, soil & <em className="text-[#93C5FD]">sunshine</em></> : <>Smiles, soil & sunshine 📸</>}
        subtitle="Real camps, real classrooms, real changemakers. Filter by program and click any photo or video to view it large."
        image={slots.galleryHero}
      />

      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-8">
        {/* filters */}
        <Reveal>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {filters.map((f) => {
              const active = filter === f;
              const count =
                f === "All"
                  ? gallery.length
                  : f === "Videos"
                    ? gallery.filter((g) => g.mediaType === "video").length
                    : gallery.filter((g) => g.tag === f).length;
              return (
                <button
                  key={f}
                  onClick={() => { setFilter(f); setLightbox(null); }}
                  className={`flex items-center gap-1.5 px-4 py-2 text-[12.5px] font-black tracking-wide transition-all ${
                    isA ? "rounded-full" : "rounded-full"
                  } ${
                    active
                      ? isA
                        ? "bg-[#041A3B] text-white shadow-lg"
                        : "bg-[#FF7A29] text-white shadow-lg"
                      : "border bg-white text-slate-600 hover:-translate-y-0.5 hover:shadow-md " + t.cardBorder
                  }`}
                >
                  {f}
                  <span className={`rounded-full px-1.5 text-[10px] ${active ? "bg-white/25" : isA ? "bg-[#041A3B]/10" : "bg-[#065F46]/10"}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* grid */}
        <motion.div layout className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((g, i) => (
              <motion.button
                layout
                key={g.src + g.title}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35, delay: (i % 6) * 0.04 }}
                onClick={() => setLightbox(i)}
                className={`group relative block w-full overflow-hidden text-left shadow-md transition-shadow hover:shadow-2xl ${t.cardBorder} border ${isA ? "rounded-xl" : "rounded-[1.75rem]"}`}
              >
                {g.mediaType === "video" ? (
                  <video
                    src={g.src}
                    muted
                    playsInline
                    preload="metadata"
                    className="w-full bg-slate-900 object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ height: `${[260, 320, 240, 300][i % 4]}px` }}
                  />
                ) : (
                  <img
                    src={g.src}
                    alt={g.title}
                    loading="lazy"
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ height: `${[260, 320, 240, 300][i % 4]}px` }}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-80 transition group-hover:opacity-100" />
                <span className={`absolute left-3 top-3 px-3 py-1 text-[10px] font-black tracking-[0.2em] ${isA ? "rounded bg-white/95 text-[#041A3B] shadow" : "rounded-full bg-[#FF7A29] text-white"}`}>
                  {g.mediaType === "video" ? `VIDEO · ${g.tag.toUpperCase()}` : g.tag.toUpperCase()}
                </span>
                {g.mediaType === "video" ? (
                  <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#041A3B] shadow-xl transition group-hover:scale-110">
                    <Play className="ml-0.5 h-6 w-6 fill-current" />
                  </span>
                ) : (
                  <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur transition group-hover:opacity-100">
                    <ZoomIn className="h-4 w-4" />
                  </span>
                )}
                <span className="absolute inset-x-0 bottom-0 p-4">
                  <span className="block text-[14px] font-bold leading-snug text-white">{g.title}</span>
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="py-16 text-center text-slate-500">
            <Camera className="mx-auto h-10 w-10 opacity-40" />
            <p className="mt-3 font-bold">No photos in this category yet — check back soon!</p>
          </div>
        )}
      </section>

      {/* lightbox */}
      <AnimatePresence>
        {lightbox !== null && filtered[lightbox] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[95] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
            onClick={() => setLightbox(null)}
          >
            <button
              onClick={() => setLightbox(null)}
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); step(-1); }}
              className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30 sm:left-6"
              aria-label="Previous photo"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); step(1); }}
              className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30 sm:right-6"
              aria-label="Next photo"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
            <motion.div
              key={lightbox}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[86vh] w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            >
              {filtered[lightbox].mediaType === "video" ? (
                <video
                  key={filtered[lightbox].src}
                  src={filtered[lightbox].src}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[64vh] w-full bg-black"
                />
              ) : (
                <img src={filtered[lightbox].src} alt={filtered[lightbox].title} className="max-h-[64vh] w-full object-cover" />
              )}
              <div className="flex items-center justify-between gap-4 p-5">
                <div>
                  <span className={`inline-block px-3 py-1 text-[10px] font-black tracking-[0.25em] ${isA ? "rounded bg-[#041A3B] text-[#93C5FD]" : "rounded-full bg-[#065F46] text-white"}`}>
                    {filtered[lightbox].tag.toUpperCase()}
                  </span>
                  <p className="mt-2 text-base font-black text-slate-900">{filtered[lightbox].title}</p>
                </div>
                <p className="shrink-0 text-sm font-bold text-slate-400">
                  {lightbox + 1} / {filtered.length}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
