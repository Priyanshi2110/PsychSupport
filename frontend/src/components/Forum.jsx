// src/components/Forum.jsx
import React, { useEffect, useState } from "react";
import API from "../services/api";

export default function Forum() {
  const [posts, setPosts] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);
  const [posting, setPosting] = useState(false);
  const [error, setError] = useState(null);

  // Load forum posts
  const loadPosts = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await API.get("/forum");
      setPosts(res.data || []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load forum posts.");
    } finally {
      setLoading(false);
    }
  };

  // Load posts on page load
  useEffect(() => {
    loadPosts();
  }, []);

  // Create a new post
  const submitPost = async () => {
    if (!text.trim()) return alert("Please write something before posting.");

    try {
      setPosting(true);
      await API.post("/forum", { text });
      setText("");
      loadPosts(); // refresh list
    } catch (err) {
      alert(err.response?.data?.message || "Failed to post message.");
    } finally {
      setPosting(false);
    }
  };

  // Report a post
  const reportPost = async (id) => {
    if (!window.confirm("Are you sure you want to report this post?")) return;

    try {
      await API.post(`/forum/${id}/report`);
      alert("Post reported successfully.");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to report post.");
    }
  };

  return (
    <div className="container mt-4">
      <h3>Community Support Forum</h3>

      {/* Post input */}
      <div className="card p-3 shadow-sm mb-4 w-75">
        <textarea
          className="form-control"
          rows="3"
          placeholder="Share your thoughts... (anonymous allowed)"
          value={text}
          onChange={(e) => setText(e.target.value)}
        ></textarea>

        <button
          className="btn btn-primary mt-2"
          onClick={submitPost}
          disabled={posting}
        >
          {posting ? "Posting..." : "Post"}
        </button>
      </div>

      {/* Post listing */}
      <h5>Recent Posts</h5>

      {loading && <div>Loading posts...</div>}
      {error && <div className="alert alert-danger w-75">{error}</div>}

      {!loading && posts.length === 0 && (
        <div className="alert alert-info w-75">No posts yet. Be the first!</div>
      )}

      {posts.map((post) => (
        <div key={post.id} className="card p-3 mb-3 w-75 shadow-sm">
          <div className="d-flex justify-content-between">
            <b>{post.author || "Anonymous"}</b>
            <small className="text-muted">
              {new Date(post.createdAt).toLocaleString()}
            </small>
          </div>

          <p className="mt-2">{post.text}</p>

          {post.tags &&
            post.tags.map((tag, i) => (
              <span key={i} className="badge bg-secondary me-1">
                {tag}
              </span>
            ))}

          <div className="mt-2">
            <button
              className="btn btn-sm btn-outline-danger"
              onClick={() => reportPost(post.id)}
            >
              Report
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
