export default function Marquee({ children, reverse = false }) {
  return (
    <div className="flex overflow-hidden group py-5 w-full">
      <div className={`flex shrink-0 min-w-full ${reverse ? 'animate-marquee2' : 'animate-marquee'} gap-4 pr-4 group-hover:[animation-play-state:paused]`}>
        {children}
      </div>
      <div className={`flex shrink-0 min-w-full ${reverse ? 'animate-marquee2' : 'animate-marquee'} gap-4 pr-4 group-hover:[animation-play-state:paused]`} aria-hidden="true">
        {children}
      </div>
    </div>
  )
}
