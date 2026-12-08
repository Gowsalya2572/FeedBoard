import { useState } from "react";
import { MessageSquare, Search } from "lucide-react";
import IdeaCard from "./IdeaCard";

const CommunityIdeas = ({ ideas = [], onUpvote }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    ...new Set(ideas.map((idea) => idea.category)),
  ];

  const filteredIdeas = ideas
    .filter((idea) => {
      const search = searchTerm.toLowerCase();

      return (
        idea.title.toLowerCase().includes(search) ||
        idea.description.toLowerCase().includes(search)
      );
    })
    .filter((idea) => {
      return (
        selectedCategory === "All" ||
        idea.category === selectedCategory
      );
    })
    .sort((a, b) => b.votes - a.votes);

  return (
    <section className="space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <MessageSquare size={20} className="text-primary-teal" />

            <h2 className="font-heading text-lg font-bold text-deep-teal">
              Community Ideas
            </h2>
          </div>

          <p className="mt-1 text-sm text-slate-500">
            Explore suggestions and vote for your favourites.
          </p>
        </div>

        <span className="w-fit rounded-full bg-pale-mint px-3 py-1.5 text-xs font-semibold text-deep-teal">
          {filteredIdeas.length} ideas
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_180px]">
        <div className="relative">
          <Search
            size={17}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search ideas..."
            aria-label="Search community ideas"
            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-primary-teal focus:ring-2 focus:ring-primary-teal/10"
          />
        </div>

        <select
          value={selectedCategory}
          onChange={(event) => setSelectedCategory(event.target.value)}
          aria-label="Filter ideas by category"
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-primary-teal"
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category === "All" ? "All Categories" : category}
            </option>
          ))}
        </select>
      </div>

      {filteredIdeas.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          {filteredIdeas.map((idea) => (
            <IdeaCard
              key={idea.id}
              idea={idea}
              onUpvote={onUpvote}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-slate-200 bg-white px-5 py-12 text-center">
          <MessageSquare
            size={30}
            className="mx-auto text-slate-300"
          />

          <h3 className="mt-3 font-semibold text-deep-teal">
            No ideas found
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            Try another search or submit a new idea.
          </p>
        </div>
      )}
    </section>
  );
};

export default CommunityIdeas;