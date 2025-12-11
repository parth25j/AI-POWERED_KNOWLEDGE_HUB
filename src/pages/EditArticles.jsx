import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const EditArticle = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");

  const [loading, setLoading] = useState(true);


  useEffect(() => {
    fetch(`http://localhost:3000/api/v1/articles/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setTitle(data.title);
        setContent(data.content);
        setTags(data.tags?.join(", ") || "");
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const updatedArticle = {
      title,
      content,
      tags: tags.split(",").map((t) => t.trim()),
    };

    try {
      const res = await fetch(`http://localhost:3000/api/v1/articles/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(updatedArticle),
      });

      if (res.ok) {
        navigate("/"); // back to dashboard
      } else {
        const err = await res.json();
        alert(err.message || "Failed to update");
      }
    } catch (error) {
      alert("Error updating article");
      console.error(error);
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold mb-4">Edit Article</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label className="font-medium">Title</label>
          <input
            type="text"
            className="w-full border p-2 rounded-md mt-1"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="font-medium">Content</label>
          <textarea
            className="w-full border p-2 rounded-md mt-1 h-40"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />
        </div>

        <div>
          <label className="font-medium">Tags (comma separated)</label>
          <input
            type="text"
            className="w-full border p-2 rounded-md mt-1"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 transition"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default EditArticle;
