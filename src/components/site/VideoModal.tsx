import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect } from "react";

function embedUrl(url: string): string | null {
  const yt = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{6,})/);
  if (yt) return `https://www.youtube.com/embed/${yt[1]}?rel=0`;
  const vm = url.match(/vimeo\.com\/(\d+)/);
  if (vm) return `https://player.vimeo.com/video/${vm[1]}`;
  const ig = url.match(/instagram\.com\/(reel|p|tv)\/([\w-]+)/);
  if (ig) return `https://www.instagram.com/${ig[1]}/${ig[2]}/embed/`;
  const drive = url.match(/drive\.google\.com\/file\/d\/([^/]+)/);
  if (drive) return `https://drive.google.com/file/d/${drive[1]}/preview`;
  return null;
}

export function VideoModal({ open, url, title, onClose }: { open: boolean; url: string; title: string; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", k);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);
  const embed = url ? embedUrl(url) : null;
  const vertical = !!embed && (embed.includes("instagram.com") || embed.includes("drive.google.com"));
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/95 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <button onClick={onClose} aria-label="Close video" className="absolute right-6 top-6 rounded-full border border-navy-foreground/30 p-2 text-navy-foreground transition hover:bg-navy-foreground/10">
            <X className="h-5 w-5" />
          </button>
          <motion.div
            className={vertical ? "w-full max-w-sm" : "w-full max-w-5xl"}
            initial={{ scale: 0.94, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`${vertical ? "h-[78vh] bg-card" : "aspect-video bg-navy"} w-full overflow-hidden shadow-2xl ring-1 ring-navy-foreground/10`}>
              {embed ? (
                <iframe src={embed} title={title} className="h-full w-full" allow="encrypted-media; fullscreen; picture-in-picture" allowFullScreen />
              ) : url ? (
                <video src={url} controls playsInline className="h-full w-full" />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-3 text-center text-navy-foreground">
                  <p className="font-serif text-4xl italic">Video coming soon</p>
                  <p className="text-sm opacity-60">Add a YouTube, Vimeo or .mp4 link for “{title}”.</p>
                </div>
              )}
            </div>
            <p className="mt-4 font-serif text-xl text-navy-foreground">{title}</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
