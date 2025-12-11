import React,{ useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function ViewArticle() {
  const { id } = useParams();
  const token = localStorage.getItem("token");

  const [article, setArticle] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3000/api/v1/articles/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => res.json())
    .then(setArticle);
  }, []);

  const summarize = () => {
    fetch(`http://localhost:3000/api/v1/articles/${id}/summarize`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => res.json())
    .then(d => setArticle(prev => ({ ...prev, summary: d.summary })));
  };

  if (!article) return "Loading...";

  return (
    // <div>
    //   <h1>{article.title}</h1>
    //   <p>{article.content}</p>

    //   <button onClick={summarize}>Summarize</button>

    //   {article.summary && (
    //     <div>
    //       <h3>Summary:</h3>
    //       <p>{article.summary}</p>
    //     </div>
    //   )}
    // </div>

    <div className="max-w-2xl mx-auto p-6 bg-white text-black rounded-lg shadow-md flex flex-col gap-6">

  <h1 className="text-3xl font-bold border-b pb-2">{article.title}</h1>


  <p className="text-gray-800 leading-relaxed">{article.content}</p>

  <button
    onClick={summarize}
    className="self-start bg-black text-white px-6 py-2 rounded-md font-semibold hover:bg-gray-800 transition-colors"
  >
    Summarize
  </button>


  {article.summary && (
    <div className="mt-4 p-4 bg-gray-100 rounded-md border border-gray-300">
      <h3 className="text-xl font-semibold mb-2">Summary:</h3>
      <p className="text-gray-700 leading-relaxed">{article.summary}</p>
    </div>
  )}
</div>

  );
}
