import { useState } from "react";

import SummaryCards from "../components/dashboard/SummaryCards";
import SubmitIdea from "../components/dashboard/SubmitIdea";
import CommunityIdeas from "../components/dashboard/CommunityIdeas";
import ProductRoadmap from "../components/dashboard/ProductRoadmap";

import demoIdeas from "../data/demoIdeas";
import { getCurrentUser } from "../utils/auth";

const DashboardPage = () => {
  const [ideas, setIdeas] = useState(demoIdeas);

  const currentUser = getCurrentUser();

  // Add a new idea to the community list.
  const handleAddIdea = (newIdea) => {
    const idea = {
      id: Date.now(),
      ...newIdea,
      author: currentUser?.name || "You",
      votes: 0,
      status: "Planned",
      createdAt: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    };

    setIdeas((previousIdeas) => [idea, ...previousIdeas]);
  };

  // Increase the vote count of an idea.
  const handleUpvote = (ideaId) => {
    setIdeas((previousIdeas) =>
      previousIdeas.map((idea) =>
        idea.id === ideaId
          ? { ...idea, votes: idea.votes + 1 }
          : idea
      )
    );
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-8">
      {/* Dashboard welcome */}
      <div>
        <p className="text-sm font-medium text-primary-teal">
          OVERVIEW
        </p>

        <h1 className="mt-1 font-heading text-2xl font-bold text-deep-teal sm:text-3xl">
          Welcome back, {currentUser?.name || "User"}!
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Here's what's happening with your community feedback.
        </p>
      </div>

      {/* Summary cards */}
      <SummaryCards ideas={ideas} />

      {/* Submit idea form */}
      <SubmitIdea onSubmit={handleAddIdea} />

      {/* Community feedback */}
      <CommunityIdeas
        ideas={ideas}
        onUpvote={handleUpvote}
      />

      {/* Product roadmap */}
      <ProductRoadmap
        ideas={ideas}
        onUpvote={handleUpvote}
      />
    </div>
  );
};

export default DashboardPage;
