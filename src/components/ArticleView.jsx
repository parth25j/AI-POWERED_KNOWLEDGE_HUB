import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const ViewArticle = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [article, setArticle] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3000/api/v1/articles/${id}`, { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => res.json())
      .then(setArticle);
  }, [id]);

  if (!article) return <p>Loading...</p>;

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-md flex flex-col gap-4">
      <h2 className="text-2xl font-semibold">{article.title}</h2>
      <p>{article.content}</p>
      {article.tags?.length > 0 && <p className="text-sm text-gray-500">Tags: {article.tags.join(", ")}</p>}
      {article.summary && <p className="text-green-600">Summary: {article.summary}</p>}
      <button onClick={() => navigate(`/article/${id}/edit`)} className="bg-yellow-400 text-white px-3 py-1 rounded-md hover:bg-yellow-500">Edit</button>
    </div>
  );
};

export default ViewArticle;
