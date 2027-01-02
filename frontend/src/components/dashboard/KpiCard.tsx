import type { ReactNode } from 'react'
import { MoreHorizontal, TrendingDown, TrendingUp } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '@/utils/cn'

interface KpiCardProps {
  label: string
  value: string | number
  unit?: string
  deltaText?: string
  deltaPositive?: boolean
  deltaSubtext?: string
  icon: ReactNode
  accentColor: string
  delay?: number
  onClick?: () => void
}

export function KpiCard({
  label,
  value,
  unit,
  deltaText,
  deltaPositive = true,
  deltaSubtext,
  icon,
  accentColor,
  delay = 0,
  onClick,
}: KpiCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, delay }}
      onClick={onClick}
      className={cn(
        'gt-card relative overflow-hidden p-4 flex flex-col justify-between min-h-[116px]',
        onClick && 'cursor-pointer hover:border-white/18 transition-colors',
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div
          className="flex h-7 w-7 items-center justify-center rounded-lg border"
          style={{
            backgroundColor: `${accentColor}18`,
            borderColor: `${accentColor}40`,
            color: accentColor,
          }}
        >
          {icon}
        </div>
        <MoreHorizontal className="h-4 w-4 text-[#4b5563]" />
      </div>

      <div className="mt-4">
        <div className="text-[11px] font-medium text-[#9ca3af]">{label}</div>
        <div className="mt-1 flex items-end justify-between gap-2">
          <div className="flex items-baseline gap-1.5 min-w-0">
            <span className="text-2xl font-semibold tracking-tight text-[#f3f4f6] tabular-nums">
              {value}
            </span>
            {unit && (
              <span className="text-xs font-medium text-[#6b7280] truncate">{unit}</span>
            )}
          </div>
          {deltaText && (
            <div className="flex flex-col items-end shrink-0 leading-tight">
              <span
                className={cn(
                  'inline-flex items-center gap-0.5 text-[11px] font-semibold tabular-nums',
                  deltaPositive ? 'text-emerald-400' : 'text-rose-400',
                )}
              >
                {deltaPositive ? (
                  <TrendingUp className="h-3 w-3" />
                ) : (
                  <TrendingDown className="h-3 w-3" />
                )}
                {deltaText}
              </span>
              {deltaSubtext && (
                <span className="text-[10px] text-[#6b7280] mt-0.5">{deltaSubtext}</span>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
