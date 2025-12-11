


import React from "react";
import { useNavigate } from "react-router-dom";

const ArticleCardsm = ({ article, token, refresh }) => {
  const navigate = useNavigate();

  const handleDelete = async () => {
    if (!window.confirm("Delete this article?")) return;
    await fetch(`http://localhost:3000/api/v1/articles/${article._id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    refresh();
  };

  const handleSummarize = async () => {
    const res = await fetch(`http://localhost:3000/api/v1/articles/${article._id}/summarize`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    alert("Summary: " + data.summary);
    refresh();
  };

  return (
    <div className="w-full bg-white rounded-md shadow-md p-4 flex flex-col gap-2">
      <h3 className="text-xl font-semibold">{article.title}</h3>
      <p>{article.content.slice(0, 100)}...</p>
      {article.tags?.length > 0 && <p className="text-sm text-gray-500">Tags: {article.tags.join(", ")}</p>}
      {article.summary && <p className="text-sm text-green-600">Summary: {article.summary}</p>}

      <div className="flex gap-2 mt-2">
        <button onClick={() => navigate(`/article/${article._id}`)} className="bg-blue-500 text-white px-2 py-1 rounded-md hover:bg-blue-600">
          View
        </button>
        <button onClick={() => navigate(`/article/${article._id}/edit`)} className="bg-yellow-400 text-white px-2 py-1 rounded-md hover:bg-yellow-500">
          Edit
        </button>
        <button onClick={handleSummarize} className="bg-green-500 text-white px-2 py-1 rounded-md hover:bg-green-600">
          Summarize
        </button>
        {article.canDelete && (
          <button onClick={handleDelete} className="bg-red-500 text-white px-2 py-1 rounded-md hover:bg-red-600">
            Delete
          </button>
        )}
      </div>
    </div>
  );
};

export default ArticleCardsm;
