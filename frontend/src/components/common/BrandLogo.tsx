import { cn } from '@/utils/cn'

export function BrandLogo({
  compact = false,
  className,
}: {
  compact?: boolean
  className?: string
}) {
  return (
    <div className={cn('inline-flex items-center gap-2.5 select-none', className)}>
      <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-[#1d2026] border border-white/12 shadow-inner shrink-0">
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none">
          <path
            d="M12 2.5L20 7V17L12 21.5L4 17V7L12 2.5Z"
            stroke="#34d399"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="3" fill="#f3f4f6" />
          <path d="M12 6.5V9M12 15V17.5" stroke="#34d399" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="text-[15px] font-semibold tracking-tight text-[#f3f4f6]">
            Ground<span className="text-emerald-400">Truth</span>
          </span>
          <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#6b7280] mt-0.5">
            Civic Intelligence
          </span>
        </div>
      )}
    </div>
  )
}
