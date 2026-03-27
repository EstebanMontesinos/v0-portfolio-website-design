"use client"

interface VideoBackgroundProps {
  videoId: string
  opacity?: number
}

export function VideoBackground({ videoId, opacity = 0.75 }: VideoBackgroundProps) {
  return (
    <div className="fixed inset-0 w-full h-full -z-10 overflow-hidden">
      <div 
        className="absolute inset-0 bg-background z-10" 
        style={{ opacity }}
      />
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&enablejsapi=1&disablekb=1&iv_load_policy=3&fs=0`}
        title="Background Video"
        allow="autoplay; encrypted-media"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[180%] h-[180%] min-w-[100vw] min-h-[100vh] pointer-events-none"
        style={{ border: 'none' }}
      />
    </div>
  )
}
