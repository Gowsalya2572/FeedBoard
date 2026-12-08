import IdeaCard from "./IdeaCard";

const RoadmapColumn = ({
  title,
  ideas = [],
  color,
  onUpvote,
}) => {
  return (
    <div className="min-w-0 rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
      <div className="mb-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className={`h-2.5 w-2.5 rounded-full ${color}`} />

          <h3 className="font-heading text-sm font-bold text-deep-teal">
            {title}
          </h3>
        </div>

        <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-slate-500">
          {ideas.length}
        </span>
      </div>

      <div className="space-y-3">
        {ideas.length > 0 ? (
          ideas.map((idea) => (
            <IdeaCard
              key={idea.id}
              idea={idea}
              onUpvote={onUpvote}
            />
          ))
        ) : (
          <div className="rounded-xl border border-dashed border-slate-200 bg-white px-3 py-8 text-center">
            <p className="text-xs text-slate-400">
              No ideas in this stage yet.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RoadmapColumn;