import Collapsible from './Collapsible'
import { SYLLABUS_TOPICS } from '../data/topics'

const BADGE = { done: 'badge-done', current: 'badge-current', upcoming: 'badge-upcoming' }

function SubtopicRow({ item }) {
  return (
    <div className="flex items-start gap-2 py-2 border-b border-[rgba(91,84,232,0.08)] last:border-0">
      <span className="text-accent mt-0.5 text-xs">›</span>
      <span className="text-sm text-ink leading-snug">{item.name}</span>
    </div>
  )
}

export default function Roadmap() {
  return (
    <div className="pb-4">
      {/* Exam overview */}
      <div className="card">
        <div className="card-title">CGPSC Prelims Plan</div>
        <div className="space-y-2">
          <div className="px-3.5 py-3 rounded-lg border border-accent bg-accent-pale">
            <div className="text-[11px] font-semibold text-accent font-mono mb-1">Month 1 — active</div>
            <div className="text-sm font-medium text-ink">History + Polity + CG GK</div>
            <div className="text-xs text-ink-3 mt-1 leading-relaxed">Ancient India · Freedom struggle · Constitution · CG formation · Tribes</div>
          </div>
          <div className="px-3.5 py-3 rounded-lg border border-[rgba(91,84,232,0.10)]">
            <div className="text-[11px] font-semibold text-ink-3 font-mono mb-1">Month 2</div>
            <div className="text-sm font-medium text-ink">Geography + Economy + Science</div>
            <div className="text-xs text-ink-3 mt-1 leading-relaxed">Physical features · Climate · Five Year Plans · Budget · Environment</div>
          </div>
          <div className="px-3.5 py-3 rounded-lg border border-[rgba(91,84,232,0.10)]">
            <div className="text-[11px] font-semibold text-ink-3 font-mono mb-1">Month 3</div>
            <div className="text-sm font-medium text-ink">Current Affairs + Mock Tests</div>
            <div className="text-xs text-ink-3 mt-1 leading-relaxed">Daily current affairs · Full mock tests · Previous year papers · Revision</div>
          </div>
        </div>
      </div>

      {SYLLABUS_TOPICS.map(topic => (
        <Collapsible
          key={topic.id}
          title={topic.title}
          badge={topic.badge}
          badgeClass={BADGE[topic.badge]}
          defaultOpen={topic.defaultOpen}
        >
          {topic.subtopics.map((s, i) => <SubtopicRow key={i} item={s} />)}
        </Collapsible>
      ))}
    </div>
  )
}
