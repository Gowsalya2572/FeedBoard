import { useState } from "react";
import { Plus, Lightbulb } from "lucide-react";

const initialForm = {
  title: "",
  description: "",
  category: "Feature",
};

const SubmitIdea = ({ onSubmit }) => {
  const [formData, setFormData] = useState(initialForm);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const title = formData.title.trim();
    const description = formData.description.trim();

    if (!title || !description) {
      setError("Please enter both a title and description.");
      return;
    }

    if (title.length < 5) {
      setError("Title must contain at least 5 characters.");
      return;
    }

    if (description.length < 10) {
      setError("Description must contain at least 10 characters.");
      return;
    }

    onSubmit({
      title,
      description,
      category: formData.category,
    });

    setFormData(initialForm);
    setError("");
  };

  return (
    <section className="rounded-2xl border border-teal-900/5 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-pale-mint text-primary-teal">
          <Lightbulb size={21} />
        </div>

        <div>
          <h2 className="font-heading text-lg font-bold text-deep-teal">
            Share Your Idea
          </h2>
          <p className="text-xs text-slate-500">
            Help us improve by sharing your feedback.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="idea-title"
            className="mb-1.5 block text-sm font-semibold text-app-text"
          >
            Idea title
          </label>

          <input
            id="idea-title"
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g. Add dark mode support"
            maxLength={80}
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-primary-teal focus:ring-2 focus:ring-primary-teal/10"
          />
        </div>

        <div>
          <label
            htmlFor="idea-category"
            className="mb-1.5 block text-sm font-semibold text-app-text"
          >
            Category
          </label>

          <select
            id="idea-category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-primary-teal focus:ring-2 focus:ring-primary-teal/10"
          >
            <option value="Feature">Feature</option>
            <option value="UI / UX">UI / UX</option>
            <option value="Productivity">Productivity</option>
            <option value="Mobile">Mobile</option>
            <option value="Notifications">Notifications</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="idea-description"
            className="mb-1.5 block text-sm font-semibold text-app-text"
          >
            Description
          </label>

          <textarea
            id="idea-description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe your idea and how it would help..."
            rows={3}
            maxLength={500}
            className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-primary-teal focus:ring-2 focus:ring-primary-teal/10"
          />

          <p className="mt-1 text-right text-xs text-slate-400">
            {formData.description.length}/500
          </p>
        </div>

        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary-teal px-5 py-3 text-sm font-semibold text-white transition hover:bg-deep-teal focus:outline-none focus:ring-2 focus:ring-primary-teal focus:ring-offset-2"
        >
          <Plus size={18} />
          Submit Idea
        </button>
      </form>
    </section>
  );
};

export default SubmitIdea;