import {
  Lightbulb,
  ThumbsUp,
  CheckCircle2,
} from "lucide-react";

const SummaryCards = ({ ideas = [] }) => {
  const totalIdeas = ideas.length;

  const totalVotes = ideas.reduce(
    (total, idea) => total + idea.votes,
    0
  );

  const completedIdeas = ideas.filter(
    (idea) => idea.status === "Completed"
  ).length;

  const cards = [
    {
      title: "Total Ideas",
      value: totalIdeas,
      description: "Ideas shared by the community",
      icon: Lightbulb,
      iconStyle: "bg-teal-50 text-primary-teal",
    },
    {
      title: "Total Votes",
      value: totalVotes,
      description: "Community votes received",
      icon: ThumbsUp,
      iconStyle: "bg-blue-50 text-blue-600",
    },
    {
      title: "Completed",
      value: completedIdeas,
      description: "Ideas successfully delivered",
      icon: CheckCircle2,
      iconStyle: "bg-emerald-50 text-emerald-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className="rounded-2xl border border-teal-900/5 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  {card.title}
                </p>

                <h3 className="mt-2 text-3xl font-bold text-deep-teal">
                  {card.value.toLocaleString()}
                </h3>
              </div>

              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl ${card.iconStyle}`}
              >
                <Icon size={21} />
              </div>
            </div>

            <p className="mt-3 text-xs text-slate-400">
              {card.description}
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default SummaryCards;
