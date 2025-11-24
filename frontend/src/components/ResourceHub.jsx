// src/components/ResourceHub.jsx
import React, { useEffect, useState } from "react";
import API from "../services/api";

export default function ResourceHub() {
  const [resources, setResources] = useState([]);
  const [category, setCategory] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load resources from backend or static fallback
  const loadResources = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await API.get("/resources").catch(() => null);

      if (res?.data?.length) {
        setResources(res.data);
      } else {
        // Fallback static resources (if backend not ready)
        setResources([
          {
            id: 1,
            title: "Understanding Stress & How to Manage It",
            type: "Article",
            category: "Stress",
            description: "Tips and techniques to reduce stress in daily life.",
            link: "https://www.helpguide.org/articles/stress/stress-management.htm",
          },
          {
            id: 2,
            title: "Signs of Depression You Should Not Ignore",
            type: "Article",
            category: "Depression",
            description: "Learn how to identify depression early.",
            link: "https://www.who.int/news-room/fact-sheets/detail/depression",
          },
          {
            id: 3,
            title: "Breathing Exercise for Anxiety Relief",
            type: "Video",
            category: "Anxiety",
            description: "A short guided breathing exercise.",
            link: "https://www.youtube.com/watch?v=aXItOY0sLRY",
          },
          {
            id: 4,
            title: "Building Self-Esteem",
            type: "Article",
            category: "Self-Esteem",
            description: "Simple steps for improving your confidence.",
            link: "https://www.verywellmind.com/how-to-improve-self-esteem-5205658",
          },
        ]);
      }
    } catch (err) {
      setError("Failed to load resources.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadResources();
  }, []);

  // Filter resources
  const filteredResources =
    category === "ALL"
      ? resources
      : resources.filter((res) => res.category === category);

  return (
    <div className="container mt-4">
      <h3>Resource Hub</h3>
      <p className="text-muted">
        Explore helpful articles, videos, and tools for your mental well-being.
      </p>

      {/* Category Filter */}
      <div className="mb-3">
        <label className="form-label"><b>Filter by Category:</b></label>
        <select
          className="form-select w-50"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="ALL">All</option>
          <option value="Stress">Stress</option>
          <option value="Anxiety">Anxiety</option>
          <option value="Depression">Depression</option>
          <option value="Self-Esteem">Self-Esteem</option>
        </select>
      </div>

      {/* List Resources */}
      {loading && <div>Loading resources...</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row">
        {filteredResources.map((resource) => (
          <div className="col-md-6 mb-4" key={resource.id}>
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <h5 className="card-title">{resource.title}</h5>
                <h6 className="card-subtitle mb-2 text-muted">
                  {resource.type} • {resource.category}
                </h6>
                <p className="card-text">{resource.description}</p>

                <a
                  href={resource.link}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline-primary"
                >
                  View Resource
                </a>
              </div>
            </div>
          </div>
        ))}

        {!loading && filteredResources.length === 0 && (
          <div className="alert alert-info w-50">
            No resources found in this category.
          </div>
        )}
      </div>
    </div>
  );
}
