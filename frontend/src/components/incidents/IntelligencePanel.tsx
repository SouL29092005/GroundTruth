import { Brain, Cpu, GitMerge, MapPin, ScanSearch, Sparkles } from 'lucide-react'
import { formatDistance } from '@/utils/cn'
import { CategoryBadge, SimulatedTag, StatusBadge } from '@/components/common/Badges'
import { ProgressBar, SkeletonBlock } from '@/components/common/Primitives'
import { CATEGORY_META } from '@/utils/constants'
import type { IntelligenceResult } from '@/types'

export function IntelligencePanel({
  data,
  loading,
  onSelectSimilar,
}: {
  data?: IntelligenceResult
  loading?: boolean
  onSelectSimilar?: (incidentId: string) => void
}) {
  if (loading) {
    return (
      <div className="gt-card p-5 space-y-4">
        <div className="flex items-center justify-between">
          <SkeletonBlock className="h-5 w-48" />
          <SkeletonBlock className="h-5 w-32" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <SkeletonBlock className="h-20" />
          <SkeletonBlock className="h-20" />
          <SkeletonBlock className="h-20" />
        </div>
        <SkeletonBlock className="h-32" />
      </div>
    )
  }

  if (!data) return null

  return (
    <div className="gt-card border-violet-500/25 bg-[linear-gradient(180deg,rgba(139,92,246,0.06)_0%,rgba(24,26,31,1)_42%)] p-5 space-y-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-violet-400/35 bg-violet-500/15 text-violet-300">
            <Brain className="h-4.5 w-4.5" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-[#f3f4f6]">
              Intelligence & Duplicate Detection Engine
            </h3>
            <p className="text-[11px] text-[#9ca3af]">{data.modelLabel}</p>
          </div>
        </div>
        <SimulatedTag label="Demo AI Output" />
      </div>

      {/* Key Detection Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="rounded-xl border border-white/8 bg-[#121419] p-3.5">
          <div className="flex items-center gap-1.5 text-[11px] text-[#9ca3af] mb-2">
            <ScanSearch className="h-3.5 w-3.5 text-violet-300" />
            Predicted Category
          </div>
          <CategoryBadge category={data.predictedCategory} short={false} />
          <div className="mt-2 text-[11px] text-[#6b7280]">{data.imageRecognitionLabel}</div>
        </div>

        <div className="rounded-xl border border-white/8 bg-[#121419] p-3.5">
          <div className="flex items-center justify-between text-[11px] text-[#9ca3af] mb-2">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
              Detection Confidence
            </span>
            <span className="font-semibold text-emerald-300 tabular-nums">
              {data.detectionConfidence}%
            </span>
          </div>
          <ProgressBar value={data.detectionConfidence} color="#34d399" className="h-2" />
          <div className="mt-2 text-[11px] text-[#6b7280]">
            Simulated CV classification score
          </div>
        </div>

        <div className="rounded-xl border border-white/8 bg-[#121419] p-3.5">
          <div className="flex items-center justify-between text-[11px] text-[#9ca3af] mb-2">
            <span className="inline-flex items-center gap-1.5">
              <Cpu className="h-3.5 w-3.5 text-amber-400" />
              Estimated Severity
            </span>
            <span className="font-semibold text-amber-300 tabular-nums">
              {data.estimatedSeverityScore}/100
            </span>
          </div>
          <ProgressBar value={data.estimatedSeverityScore} color="#f59e0b" className="h-2" />
          <div className="mt-2 text-[11px] text-[#6b7280]">
            Suggested priority: <span className="capitalize text-[#d1d5db]">{data.suggestedPriority}</span>
          </div>
        </div>
      </div>

      {/* Pipeline Weights Preview (FastAPI + PostGIS Contract) */}
      <div className="rounded-xl border border-white/8 bg-[#121419] p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9ca3af]">
            Simulated Weighted Scoring Pipeline
          </span>
          <span className="font-mono text-[10px] text-[#6b7280]">
            PostGIS r={data.pipelineSummary.postgisSearchRadiusM}m • Δt≤{data.pipelineSummary.timeWindowHours}h
          </span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center">
          {[
            { label: 'Proximity', val: `${Math.round(data.pipelineSummary.weights.geo * 100)}%`, col: '#38bdf8' },
            { label: 'Text Embed', val: `${Math.round(data.pipelineSummary.weights.text * 100)}%`, col: '#a78bfa' },
            { label: 'Image Sim', val: `${Math.round(data.pipelineSummary.weights.image * 100)}%`, col: '#34d399' },
            { label: 'Category', val: `${Math.round(data.pipelineSummary.weights.category * 100)}%`, col: '#f59e0b' },
            { label: 'Recency', val: `${Math.round(data.pipelineSummary.weights.time * 100)}%`, col: '#fb923c' },
          ].map((item) => (
            <div key={item.label} className="rounded-lg border border-white/6 bg-white/[0.02] px-2 py-1.5">
              <div className="text-xs font-semibold tabular-nums" style={{ color: item.col }}>
                {item.val}
              </div>
              <div className="text-[10px] text-[#6b7280]">{item.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Potential Duplicate Matches */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h4 className="inline-flex items-center gap-2 text-xs font-semibold text-[#e5e7eb]">
            <GitMerge className="h-3.5 w-3.5 text-violet-300" />
            Ranked Potential Duplicate Incidents ({data.similarIncidents.length})
          </h4>
          <span className="text-[10px] text-[#6b7280]">No auto-merge enabled</span>
        </div>

        <div className="space-y-3">
          {data.similarIncidents.map((match) => {
            const scoreColor =
              match.overallScore >= 75 ? '#f43f5e' : match.overallScore >= 55 ? '#f59e0b' : '#38bdf8'
            return (
              <div
                key={match.incidentId}
                className="rounded-xl border border-white/10 bg-[#121419] p-3.5 hover:border-violet-400/35 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-xs font-semibold text-violet-300">
                      {match.incidentId}
                    </span>
                    <StatusBadge status={match.status} />
                    <span className="inline-flex items-center gap-1 text-[11px] text-[#9ca3af]">
                      <MapPin className="h-3 w-3" /> {formatDistance(match.distanceMeters)}
                    </span>
                    <span className="text-[11px] text-[#6b7280]">
                      • Category: {match.categoryMatch ? 'Exact match' : CATEGORY_META[match.category].shortLabel}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] text-[#9ca3af]">Match Score</span>
                    <span
                      className="rounded-md px-2 py-0.5 text-xs font-bold tabular-nums"
                      style={{ backgroundColor: `${scoreColor}22`, color: scoreColor }}
                    >
                      {match.overallScore}%
                    </span>
                  </div>
                </div>

                <div className="mt-1.5 text-xs font-medium text-[#f3f4f6]">{match.title}</div>
                <p className="mt-1 text-[11px] text-[#9ca3af] leading-relaxed">{match.explanation}</p>

                <div className="mt-3 grid grid-cols-3 gap-3 text-[10px]">
                  <div>
                    <div className="flex justify-between text-[#9ca3af] mb-1">
                      <span>Text Sim</span>
                      <span className="tabular-nums text-[#e5e7eb]">{match.textSimilarity}%</span>
                    </div>
                    <ProgressBar value={match.textSimilarity} color="#a78bfa" />
                  </div>
                  <div>
                    <div className="flex justify-between text-[#9ca3af] mb-1">
                      <span>Image Sim</span>
                      <span className="tabular-nums text-[#e5e7eb]">{match.imageSimilarity}%</span>
                    </div>
                    <ProgressBar value={match.imageSimilarity} color="#34d399" />
                  </div>
                  <div>
                    <div className="flex justify-between text-[#9ca3af] mb-1">
                      <span>Recency</span>
                      <span className="tabular-nums text-[#e5e7eb]">{match.temporalScore}%</span>
                    </div>
                    <ProgressBar value={match.temporalScore} color="#38bdf8" />
                  </div>
                </div>

                {onSelectSimilar && (
                  <div className="mt-3 flex justify-end">
                    <button
                      type="button"
                      onClick={() => onSelectSimilar(match.incidentId)}
                      className="text-[11px] font-medium text-violet-300 hover:text-violet-200 transition-colors"
                    >
                      Inspect {match.incidentId} →
                    </button>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      <p className="text-[10px] text-[#6b7280] border-t border-white/8 pt-3">
        Note: Simulated output matching the planned FastAPI + PostgreSQL/PostGIS intelligence response schema.
        No live ML model is running in this frontend-only demo.
      </p>
    </div>
  )
}
