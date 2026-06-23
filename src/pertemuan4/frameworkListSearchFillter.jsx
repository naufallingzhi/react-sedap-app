import frameworkData from "./framework.json";
import { useState } from "react";

export default function FrameworkListSearchFillter() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTag, setSelectedTag] = useState("");

  const _searchTerm = searchTerm.toLowerCase();

  const filteredFrameworks = frameworkData.filter((framework) => {
    const matchesSearch =
      framework.name.toLowerCase().includes(_searchTerm) ||
      framework.description.toLowerCase().includes(_searchTerm);

    const matchesTag = selectedTag
      ? framework.tags.includes(selectedTag)
      : true;

    return matchesSearch && matchesTag;
  });

  const allTags = [
    ...new Set(frameworkData.flatMap((framework) => framework.tags)),
  ];

  return (
    <div className="min-h-screen from-white via-gray-100 to-gray-200 p-8 text-gray-800">
      
      {/* HEADER */}
      <h1 className="text-4xl font-semibold text-center mb-10 tracking-wide">
        🌸 Framework Explorer
      </h1>

      {/* SEARCH + FILTER */}
      <div className="max-w-2xl mx-auto bg-white/80 backdrop-blur-md p-6 rounded-2xl shadow-md border border-gray-200 mb-10">
        
        <input
          onChange={(e) => setSearchTerm(e.target.value)}
          type="text"
          placeholder="🔍 Search framework..."
          className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-300 mb-4"
        />

        <select
          onChange={(e) => setSelectedTag(e.target.value)}
          className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-300"
        >
          <option value="">🌿 All Tags</option>
          {allTags.map((tag, index) => (
            <option key={index} value={tag}>
              {tag}
            </option>
          ))}
        </select>
      </div>

      {/* CARD LIST */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFrameworks.map((item) => (
          <div
            key={item.id}
            className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-lg transition duration-300 hover:-translate-y-1"
          >
            <h2 className="text-xl font-semibold text-red-500 mb-2">
              {item.name}
            </h2>

            <p className="text-gray-600 mb-3">
              {item.description}
            </p>

            <p className="text-sm text-gray-500 mb-2">
              Developer:{" "}
              <span className="font-medium text-gray-800">
                {item.details.developer}
              </span>{" "}
              ({item.details.releaseYear})
            </p>

            <a
              href={item.details.officialWebsite}
              target="_blank"
              className="text-red-400 hover:text-red-600 underline text-sm"
            >
              Visit Website →
            </a>

            {/* TAGS */}
            <div className="mt-3">
              {item.tags.map((tag, index) => (
                <span
                  key={index}
                  className="inline-block bg-red-50 text-red-500 px-2 py-1 text-xs rounded-full mr-2 mb-2"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* EMPTY */}
      {filteredFrameworks.length === 0 && (
        <p className="text-center mt-10 text-gray-400">
          🌫 Tidak ada hasil...
        </p>
      )}
    </div>
  );
}