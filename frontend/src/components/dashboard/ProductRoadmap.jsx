import { Map } from "lucide-react";
import RoadmapColumn from "./RoadmapColumn";

const roadmapStages = [
  {
    title: "Planned",
    status: "Planned",
    color: "bg-amber-400",
  },
  {
    title: "In Progress",
    status: "In Progress",
    color: "bg-blue-500",
  },
  {
    title: "Completed",
    status: "Completed",
    color: "bg-emerald-500",
  },
];

const ProductRoadmap = ({ ideas = [], onUpvote }) => {
  return (
    <section className="space-y-5">
      <div>
        <div className="flex items-center gap-2">
          <Map size={20} className="text-primary-teal" />

          <h2 className="font-heading text-lg font-bold text-deep-teal">
            Product Roadmap
          </h2>
        </div>

        <p className="mt-1 text-sm text-slate-500">
          Follow the progress of community-requested features.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        {roadmapStages.map((stage) => {
          const stageIdeas = ideas.filter(
            (idea) => idea.status === stage.status
          );

          return (
            <RoadmapColumn
              key={stage.status}
              title={stage.title}
              ideas={stageIdeas}
              color={stage.color}
              onUpvote={onUpvote}
            />
          );
        })}
      </div>
    </section>
  );
};

export default ProductRoadmap;