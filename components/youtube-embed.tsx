"use client"

interface YouTubeEmbedProps {
  videoId?: string
  title?: string
}

export function YouTubeEmbed({ 
  videoId = "9HaU8NjH7bI", 
  title = "Featured Video" 
}: YouTubeEmbedProps) {
  return (
    <div className="w-full">
      <div className="relative aspect-video rounded-2xl overflow-hidden border border-border shadow-lg shadow-primary/5">
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
        />
      </div>
    </div>
  )
}
