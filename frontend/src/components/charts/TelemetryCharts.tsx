import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { TrendingDown, TrendingUp } from 'lucide-react'
import { cn } from '@/utils/cn'

function DarkTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean
  payload?: Array<{ name?: string; value?: number | string; color?: string }>
  label?: string
}) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg border border-white/12 bg-[#14161a]/95 px-3 py-2 text-xs shadow-xl backdrop-blur-md">
      {label && <div className="mb-1 font-medium text-[#d1d5db]">{label}</div>}
      <div className="space-y-1">
        {payload.map((entry, idx) => (
          <div key={idx} className="flex items-center justify-between gap-4">
            <span className="inline-flex items-center gap-1.5 text-[#9ca3af]">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: entry.color ?? '#34d399' }}
              />
              {entry.name}
            </span>
            <span className="font-semibold text-[#f3f4f6] tabular-nums">{entry.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function SparkAreaCard({
  title,
  value,
  unit,
  deltaText,
  deltaPositive = true,
  deltaSubtext = 'vs yesterday',
  data,
  dataKey,
  xKey,
  color = '#34d399',
}: {
  title: string
  value: string
  unit?: string
  deltaText: string
  deltaPositive?: boolean
  deltaSubtext?: string
  data: Array<Record<string, string | number>>
  dataKey: string
  xKey: string
  color?: string
}) {
  const gradId = `grad-${dataKey}-${color.replace('#', '')}`
  return (
    <div className="gt-card p-4 flex flex-col">
      <div className="text-xs font-medium text-[#d1d5db]">{title}</div>
      <div className="mt-2 flex items-baseline justify-between gap-2">
        <div className="flex items-baseline gap-1">
          <span className="text-xl font-semibold tracking-tight text-[#f3f4f6] tabular-nums">
            {value}
          </span>
          {unit && <span className="text-[11px] text-[#6b7280]">{unit}</span>}
        </div>
        <span
          className={cn(
            'inline-flex items-center gap-0.5 text-[11px] font-medium tabular-nums',
            deltaPositive ? 'text-emerald-400' : 'text-rose-400',
          )}
        >
          {deltaPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
          {deltaText} <span className="text-[#6b7280] font-normal ml-0.5">{deltaSubtext}</span>
        </span>
      </div>
      <div className="mt-3 h-[126px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 6, right: 4, left: -24, bottom: 0 }}>
            <defs>
              <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.34} />
                <stop offset="95%" stopColor={color} stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" />
            <XAxis
              dataKey={xKey}
              tick={{ fill: '#6b7280', fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: '#6b7280', fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<DarkTooltip />} />
            <Area
              type="monotone"
              dataKey={dataKey}
              name={title}
              stroke={color}
              strokeWidth={2}
              fill={`url(#${gradId})`}
              activeDot={{ r: 4, fill: color, stroke: '#0e0f12', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export function SparkBarCard({
  title,
  value,
  unit,
  deltaText,
  deltaPositive = false,
  deltaSubtext = 'vs yesterday',
  data,
  dataKey,
  xKey,
  color = '#f43f5e',
}: {
  title: string
  value: string
  unit?: string
  deltaText: string
  deltaPositive?: boolean
  deltaSubtext?: string
  data: Array<Record<string, string | number>>
  dataKey: string
  xKey: string
  color?: string
}) {
  const gradId = `bar-${dataKey}-${color.replace('#', '')}`
  return (
    <div className="gt-card p-4 flex flex-col">
      <div className="text-xs font-medium text-[#d1d5db]">{title}</div>
      <div className="mt-2 flex items-baseline justify-between gap-2">
        <div className="flex items-baseline gap-1">
          <span className="text-xl font-semibold tracking-tight text-[#f3f4f6] tabular-nums">
            {value}
          </span>
          {unit && <span className="text-[11px] text-[#6b7280]">{unit}</span>}
        </div>
        <span
          className={cn(
            'inline-flex items-center gap-0.5 text-[11px] font-medium tabular-nums',
            deltaPositive ? 'text-emerald-400' : 'text-rose-400',
          )}
        >
          {deltaPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
          {deltaText} <span className="text-[#6b7280] font-normal ml-0.5">{deltaSubtext}</span>
        </span>
      </div>
      <div className="mt-3 h-[126px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 6, right: 4, left: -24, bottom: 0 }}>
            <defs>
              <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={0.95} />
                <stop offset="100%" stopColor={color} stopOpacity={0.28} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" />
            <XAxis
              dataKey={xKey}
              tick={{ fill: '#6b7280', fontSize: 10 }}
              axisLine={false}
              tickLine={false}
              interval={1}
            />
            <YAxis
              tick={{ fill: '#6b7280', fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<DarkTooltip />} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
            <Bar dataKey={dataKey} name={title} fill={`url(#${gradId})`} radius={[4, 4, 0, 0]} maxBarSize={14} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export function IncidentTrendChart({
  data,
}: {
  data: Array<{ date: string; reported: number; resolved: number; critical: number }>
}) {
  return (
    <div className="h-[260px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 12, left: -16, bottom: 0 }}>
          <defs>
            <linearGradient id="gtRep" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.28} />
              <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gtRes" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#34d399" stopOpacity={0.28} />
              <stop offset="95%" stopColor="#34d399" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
          <XAxis dataKey="date" tick={{ fill: '#9ca3af', fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#9ca3af', fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip content={<DarkTooltip />} />
          <Legend wrapperStyle={{ fontSize: '12px', color: '#9ca3af' }} />
          <Area type="monotone" dataKey="reported" name="Reported" stroke="#38bdf8" strokeWidth={2} fill="url(#gtRep)" />
          <Area type="monotone" dataKey="resolved" name="Resolved" stroke="#34d399" strokeWidth={2} fill="url(#gtRes)" />
          <Area type="monotone" dataKey="critical" name="Critical" stroke="#f43f5e" strokeWidth={1.75} fill="none" strokeDasharray="4 4" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export function CategoryDonutChart({
  data,
}: {
  data: Array<{ label: string; count: number; color: string }>
}) {
  const total = data.reduce((sum, item) => sum + item.count, 0)
  return (
    <div className="h-[250px] w-full flex flex-col sm:flex-row items-center gap-4">
      <div className="relative h-[210px] w-[210px] shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="count"
              nameKey="label"
              innerRadius={62}
              outerRadius={90}
              paddingAngle={3}
              stroke="none"
            >
              {data.map((entry, idx) => (
                <Cell key={idx} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<DarkTooltip />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-semibold text-[#f3f4f6] tabular-nums">{total}</span>
          <span className="text-[11px] text-[#9ca3af]">Incidents</span>
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-1 gap-2 w-full min-w-0">
        {data.map((entry) => (
          <div key={entry.label} className="flex items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-2 text-[#d1d5db] truncate">
              <span
                className="h-2.5 w-2.5 rounded-sm shrink-0"
                style={{ backgroundColor: entry.color }}
              />
              {entry.label}
            </span>
            <span className="font-semibold text-[#f3f4f6] tabular-nums">{entry.count}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function LocalityBarChart({
  data,
}: {
  data: Array<{ locality: string; open: number; resolved: number }>
}) {
  return (
    <div className="h-[260px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 12, left: -16, bottom: 20 }}>
          <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
          <XAxis
            dataKey="locality"
            tick={{ fill: '#9ca3af', fontSize: 10 }}
            axisLine={false}
            tickLine={false}
            interval={0}
            angle={-16}
            textAnchor="end"
          />
          <YAxis tick={{ fill: '#9ca3af', fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip content={<DarkTooltip />} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
          <Legend wrapperStyle={{ fontSize: '12px' }} />
          <Bar dataKey="open" name="Open" stackId="a" fill="#f59e0b" radius={[0, 0, 0, 0]} maxBarSize={28} />
          <Bar dataKey="resolved" name="Resolved" stackId="a" fill="#34d399" radius={[4, 4, 0, 0]} maxBarSize={28} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export function WorkerPerformanceChart({
  data,
}: {
  data: Array<{ workerName: string; completed: number; avgHours: number; slaRate: number }>
}) {
  return (
    <div className="h-[260px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
          <XAxis dataKey="workerName" tick={{ fill: '#9ca3af', fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#9ca3af', fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip content={<DarkTooltip />} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
          <Legend wrapperStyle={{ fontSize: '12px' }} />
          <Bar dataKey="completed" name="Completed Jobs" fill="#a78bfa" radius={[4, 4, 0, 0]} maxBarSize={24} />
          <Bar dataKey="slaRate" name="SLA Rate (%)" fill="#38bdf8" radius={[4, 4, 0, 0]} maxBarSize={24} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
