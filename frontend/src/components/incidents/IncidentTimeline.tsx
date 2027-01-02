import { Bot, CheckCircle2, Shield, User, Wrench } from 'lucide-react'
import { formatDateTime } from '@/utils/cn'
import type { IncidentHistory } from '@/types'

export function IncidentTimeline({ items }: { items: IncidentHistory[] }) {
  if (!items.length) {
    return (
      <div className="text-xs text-[#6b7280] py-4">
        No status transitions recorded yet.
      </div>
    )
  }

  return (
    <div className="relative space-y-4 pl-6 before:absolute before:left-[9px] before:top-2 before:bottom-2 before:w-px before:bg-white/10">
      {items.map((item) => {
        const icon =
          item.actorRole === 'admin' ? (
            <Shield className="h-3 w-3 text-sky-400" />
          ) : item.actorRole === 'worker' ? (
            <Wrench className="h-3 w-3 text-amber-400" />
          ) : item.actorRole === 'system' ? (
            <Bot className="h-3 w-3 text-violet-400" />
          ) : item.toStatus === 'resolved' ? (
            <CheckCircle2 className="h-3 w-3 text-emerald-400" />
          ) : (
            <User className="h-3 w-3 text-emerald-400" />
          )

        return (
          <div key={item.id} className="relative">
            <div className="absolute -left-6 top-0.5 flex h-5 w-5 items-center justify-center rounded-full border border-white/12 bg-[#181a1f]">
              {icon}
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="text-xs font-medium text-[#f3f4f6]">{item.action}</div>
              <span className="text-[10px] text-[#6b7280] tabular-nums">
                {formatDateTime(item.timestamp)}
              </span>
            </div>
            <div className="mt-0.5 text-[11px] text-[#9ca3af]">
              {item.actorName}{' '}
              <span className="capitalize text-[#6b7280]">({item.actorRole})</span>
            </div>
            {item.note && (
              <p className="mt-1.5 rounded-lg border border-white/8 bg-[#121419] px-3 py-2 text-[11px] text-[#d1d5db]">
                {item.note}
              </p>
            )}
          </div>
        )
      })}
    </div>
  )
}
