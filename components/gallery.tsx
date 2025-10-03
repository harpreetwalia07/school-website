type GalleryImage = { src: string; alt: string }

export function Gallery({ images }: { images: GalleryImage[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {images.map((img, idx) => (
        <figure key={idx} className="overflow-hidden rounded-lg border border-border bg-card">
          <img
            src={img.src || "/placeholder.svg"}
            alt={img.alt}
            className="h-52 w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
          />
          <figcaption className="sr-only">{img.alt}</figcaption>
        </figure>
      ))}
    </div>
  )
}
