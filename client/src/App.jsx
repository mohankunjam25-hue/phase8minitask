import { useEffect, useState } from "react";
import { generateReadme, getAllReadmes, deleteReadme } from "./services/api";
import ReactMarkdown from "react-markdown";

function App() {
  const [formData, setFormData] = useState({
    projectName: "",
    description: "",
    technologies: "",
    features: "",
    installation: "",
  });

  const [savedReadmes, setSavedReadmes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [generatedReadme, setGeneratedReadme] = useState("");
  const [error, setError] = useState("");

  const inputClass =
    "w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  const labelClass = "mb-2 block text-sm font-semibold text-gray-700";

  useEffect(() => {
    const fetchReadmes = async () => {
      try {
        const response = await getAllReadmes();
        setSavedReadmes(response.data.readmes);
      } catch (error) {
        console.error("Failed to fetch saved READMEs:", error);
      }
    };

    fetchReadmes();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    const projectData = {
      ...formData,
      technologies: formData.technologies
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      features: formData.features
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
    };

    try {
      const response = await generateReadme(projectData);

      setGeneratedReadme(response.data.readme.generatedReadme);

      try {
        const historyResponse = await getAllReadmes();
        setSavedReadmes(historyResponse.data.readmes);
      } catch (historyError) {
        console.error("Failed to refresh history:", historyError);
      }
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to generate README. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([generatedReadme], {
      type: "text/markdown",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "README.md";
    link.click();

    URL.revokeObjectURL(url);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedReadme);
      alert("README copied successfully!");
    } catch {
      alert("Failed to copy README.");
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this README?",
    );

    if (!confirmDelete) return;

    try {
      await deleteReadme(id);

      setSavedReadmes((prev) => prev.filter((readme) => readme._id !== id));

      alert("README deleted successfully!");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete README.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <header className="mb-10">
          <div className="text-center">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              README Generator
            </h1>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-500 sm:text-base">
              Create professional and well-structured README files for your
              projects using Gemini AI.
            </p>
          </div>
        </header>

        {/* Main Layout */}
        <main className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-8">
          {/* Left Column */}
          <section className="min-w-0 space-y-6">
            {/* Form Card */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-7">
                <h2 className="text-xl font-bold text-gray-900">
                  Project Details
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Enter your project information to generate a README.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Project Name */}
                <div>
                  <label htmlFor="projectName" className={labelClass}>
                    Project Name <span className="text-red-500">*</span>
                  </label>

                  <input
                    id="projectName"
                    type="text"
                    name="projectName"
                    value={formData.projectName}
                    onChange={handleChange}
                    placeholder="e.g. Task Management App"
                    required
                    className={inputClass}
                  />

                  <p className="mt-1.5 text-xs text-gray-400">
                    Enter the name of your project.
                  </p>
                </div>

                {/* Description */}
                <div>
                  <label htmlFor="description" className={labelClass}>
                    Project Description <span className="text-red-500">*</span>
                  </label>

                  <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Explain what your project does and which problem it solves..."
                    required
                    rows={4}
                    className={`${inputClass} resize-y`}
                  />

                  <p className="mt-1.5 text-xs text-gray-400">
                    Briefly explain your project's purpose.
                  </p>
                </div>

                {/* Technologies */}
                <div>
                  <label htmlFor="technologies" className={labelClass}>
                    Technologies Used
                  </label>

                  <input
                    id="technologies"
                    type="text"
                    name="technologies"
                    value={formData.technologies}
                    onChange={handleChange}
                    placeholder="React, Node.js, MongoDB"
                    className={inputClass}
                  />

                  <p className="mt-1.5 text-xs text-gray-400">
                    Separate technologies using commas.
                  </p>
                </div>

                {/* Features */}
                <div>
                  <label htmlFor="features" className={labelClass}>
                    Key Features
                  </label>

                  <textarea
                    id="features"
                    name="features"
                    value={formData.features}
                    onChange={handleChange}
                    placeholder="User authentication, Dashboard, CRUD operations..."
                    rows={4}
                    className={`${inputClass} resize-y`}
                  />

                  <p className="mt-1.5 text-xs text-gray-400">
                    List the main features separated by commas.
                  </p>
                </div>

                {/* Installation */}
                <div>
                  <label htmlFor="installation" className={labelClass}>
                    Installation Instructions
                  </label>

                  <textarea
                    id="installation"
                    name="installation"
                    value={formData.installation}
                    onChange={handleChange}
                    placeholder={"npm install\nnpm run dev"}
                    rows={4}
                    className={`${inputClass} resize-y font-mono`}
                  />

                  <p className="mt-1.5 text-xs text-gray-400">
                    Add commands or steps required to run your project.
                  </p>
                </div>

                {/* Error Message */}
                {error && (
                  <div
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
                  >
                    {error}
                  </div>
                )}

                {/* Generate Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                      Generating README...
                    </>
                  ) : (
                    "Generate README"
                  )}
                </button>
              </form>
            </div>

            {/* Saved README History */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    Saved README History
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Your previously generated READMEs.
                  </p>
                </div>

                <span className="rounded-full bg-blue-50 px-3 py-1 text-sm font-semibold text-blue-700">
                  {savedReadmes.length}
                </span>
              </div>

              {savedReadmes.length === 0 ? (
                <div className="rounded-lg border border-dashed border-gray-300 px-4 py-8 text-center">
                  <p className="text-sm font-medium text-gray-600">
                    No saved READMEs yet.
                  </p>

                  <p className="mt-1 text-xs text-gray-400">
                    Your generated READMEs will appear here.
                  </p>
                </div>
              ) : (
                <div className="max-h-80 space-y-3 overflow-y-auto pr-1">
                  {savedReadmes.map((readme) => (
                    <div
                      key={readme._id}
                      className="flex items-center gap-3 rounded-xl border border-gray-200 p-3 transition hover:border-blue-300 hover:bg-blue-50/30"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setGeneratedReadme(readme.generatedReadme)
                        }
                        className="min-w-0 flex-1 text-left"
                      >
                        <p className="truncate text-sm font-semibold text-gray-800">
                          {readme.projectName}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          {new Date(readme.createdAt).toLocaleDateString()}
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(readme._id)}
                        aria-label={`Delete ${readme.projectName}`}
                        className="shrink-0 rounded-lg px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50"
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Right Column: Preview */}
          <section className="min-w-0">
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm lg:sticky lg:top-6">
              {/* Preview Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 px-5 py-4 sm:px-6">
                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    README Preview
                  </h2>

                  <p className="mt-1 text-xs text-gray-500">
                    Generated Markdown document
                  </p>
                </div>

                {generatedReadme && (
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="rounded-lg border border-gray-300 px-3 py-2 text-xs font-semibold text-gray-700 transition hover:bg-gray-100"
                    >
                      Copy
                    </button>

                    <button
                      type="button"
                      onClick={handleDownload}
                      className="rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
                    >
                      Download .md
                    </button>
                  </div>
                )}
              </div>

              {/* Preview Content */}
              {generatedReadme ? (
                <div className="max-h-[75vh] overflow-y-auto p-5 sm:p-7">
                  <article className="min-w-0 break-words text-sm leading-7 text-gray-700">
                    <ReactMarkdown
                      components={{
                        h1: ({ children }) => (
                          <h1 className="mb-5 border-b border-gray-200 pb-3 text-3xl font-bold leading-tight text-gray-900">
                            {children}
                          </h1>
                        ),

                        h2: ({ children }) => (
                          <h2 className="mb-3 mt-8 border-b border-gray-100 pb-2 text-xl font-bold text-gray-900">
                            {children}
                          </h2>
                        ),

                        h3: ({ children }) => (
                          <h3 className="mb-2 mt-5 text-lg font-semibold text-gray-900">
                            {children}
                          </h3>
                        ),

                        p: ({ children }) => (
                          <p className="mb-4 leading-7">{children}</p>
                        ),

                        ul: ({ children }) => (
                          <ul className="mb-5 list-disc space-y-2 pl-6">
                            {children}
                          </ul>
                        ),

                        ol: ({ children }) => (
                          <ol className="mb-5 list-decimal space-y-2 pl-6">
                            {children}
                          </ol>
                        ),

                        li: ({ children }) => (
                          <li className="pl-1">{children}</li>
                        ),

                        pre: ({ children }) => (
                          <pre className="mb-5 overflow-x-auto rounded-lg bg-gray-900 p-4 text-sm leading-6 text-gray-100">
                            {children}
                          </pre>
                        ),

                        code: ({ children, className }) => (
                          <code
                            className={
                              className
                                ? `${className} font-mono`
                                : "rounded bg-gray-100 px-1.5 py-0.5 font-mono text-sm text-blue-700"
                            }
                          >
                            {children}
                          </code>
                        ),

                        blockquote: ({ children }) => (
                          <blockquote className="mb-5 border-l-4 border-blue-400 bg-blue-50 px-4 py-3 text-gray-700">
                            {children}
                          </blockquote>
                        ),

                        a: ({ children, href }) => (
                          <a
                            href={href}
                            target="_blank"
                            rel="noreferrer"
                            className="text-blue-600 underline hover:text-blue-800"
                          >
                            {children}
                          </a>
                        ),

                        table: ({ children }) => (
                          <div className="mb-5 overflow-x-auto">
                            <table className="w-full border-collapse text-left text-sm">
                              {children}
                            </table>
                          </div>
                        ),

                        th: ({ children }) => (
                          <th className="border border-gray-300 bg-gray-100 px-3 py-2 font-semibold">
                            {children}
                          </th>
                        ),

                        td: ({ children }) => (
                          <td className="border border-gray-300 px-3 py-2">
                            {children}
                          </td>
                        ),
                      }}
                    >
                      {generatedReadme}
                    </ReactMarkdown>
                  </article>
                </div>
              ) : (
                <div className="flex min-h-[420px] flex-col items-center justify-center px-6 py-12 text-center">
                  <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-2xl font-bold text-blue-600">
                    MD
                  </div>

                  <h3 className="text-lg font-semibold text-gray-800">
                    Your README will appear here
                  </h3>

                  <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
                    Fill in your project details and click Generate README to
                    create your documentation.
                  </p>
                </div>
              )}
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="mt-10 border-t border-gray-200 py-5 text-center">
          <p className="text-xs text-gray-500">
            README Generator · Powered by Gemini AI
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
