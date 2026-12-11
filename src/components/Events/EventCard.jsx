import { Calendar, MapPin } from 'lucide-react'

/**
 * Compact selector card for switching the active event in the EventsShowcase.
 */
export function EventCard({ event, coverPhoto, isActive, onSelect }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={isActive}
      className={`group relative flex w-full cursor-pointer items-center gap-4 overflow-hidden rounded-2xl border p-4 text-left transition-all duration-200 ${
        isActive
          ? 'border-[#0D1017] bg-white shadow-[0_14px_34px_rgba(13,16,23,0.10)] dark:border-white dark:bg-[#141A26] dark:shadow-[0_14px_34px_rgba(0,0,0,0.45)]'
          : 'border-slate-900/10 bg-white/70 hover:-translate-y-0.5 hover:border-slate-900/25 hover:bg-white hover:shadow-[0_10px_24px_rgba(15,23,42,0.06)] dark:border-white/10 dark:bg-[#111620]/80 dark:hover:border-white/25 dark:hover:bg-[#141A26]'
      }`}
    >
      {/* Cover thumbnail */}
      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-slate-900/10 bg-slate-200 dark:border-white/10 dark:bg-slate-800">
        {coverPhoto ? (
          <img
            src={coverPhoto.src}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
          />
        ) : null}
        <span className="absolute bottom-1 left-1 rounded-md bg-[#0D1017]/80 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white backdrop-blur-xs">
          {event.number}
        </span>
      </div>

      {/* Summary metadata */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
            {event.tag}
          </span>
          {event.date && (
            <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              <Calendar className="h-3 w-3" aria-hidden="true" />
              {event.date}
            </span>
          )}
        </div>

        <h4 className="font-sans mt-1 line-clamp-1 text-sm font-bold tracking-tight text-[#0D1017] dark:text-white sm:text-[15px]">
          {event.title}
        </h4>

        <div className="mt-2 flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
          <MapPin className="h-3 w-3 shrink-0 text-slate-400 dark:text-slate-500" aria-hidden="true" />
          <span className="truncate">{event.location}</span>
        </div>
      </div>
    </button>
  )
}
