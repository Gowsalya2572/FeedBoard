import { ThumbsUp, CalendarDays } from "lucide-react";
import StatusBadge from "../StatusBadge";

const IdeaCard = ({ idea, onUpvote }) => {
  return (
    <article className="rounded-2xl border border-teal-900/5 bg-white p-5 shadow-sm transition duration-300 hover:border-teal-200 hover:shadow-md">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-pale-mint px-2.5 py-1 text-[11px] font-semibold text-deep-teal">
              {idea.category}
            </span>

            <StatusBadge status={idea.status} />
          </div>

          <h3 className="break-words font-heading text-base font-bold text-deep-teal">
            {idea.title}
          </h3>
        </div>

        <button
          type="button"
          onClick={() => onUpvote(idea.id)}
          aria-label={`Upvote ${idea.title}`}
          className="flex shrink-0 items-center gap-2 rounded-xl border border-teal-100 px-3 py-2 text-sm font-semibold text-primary-teal transition hover:border-primary-teal hover:bg-pale-mint active:scale-95"
        >
          <ThumbsUp size={16} />
          {idea.votes}
        </button>
      </div>

      <p className="mt-3 text-sm leading-6 text-slate-600">
        {idea.description}
      </p>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
        <p className="text-xs font-medium text-slate-500">
          Suggested by {idea.author}
        </p>

        <div className="flex items-center gap-1.5 text-xs text-slate-400">
          <CalendarDays size={14} />
          {idea.createdAt}
        </div>
      </div>
    </article>
  );
};

export default IdeaCard;