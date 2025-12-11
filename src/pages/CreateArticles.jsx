// import React,{ useState } from "react";

// export default function CreateArticle() {
//   const [title, setTitle] = useState("");
//   const [content, setContent] = useState("");

//   const token = localStorage.getItem("token");

//   const submit = () => {
//     fetch("http://localhost:3000//api/v1/articles", {
//       method: "POST",
//       headers: { 
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${token}`
//       },
//       body: JSON.stringify({ title, content })
//     })
//     .then(() => window.location.href = "/");
//   };

//   return (
// <div className="w-full max-w-lg mx-auto p-6 bg-white text-black rounded-lg shadow-md flex flex-col gap-4">
//   <h1 className="text-3xl font-bold text-center mb-4">Add Article</h1>

//   <input
//     value={title}
//     onChange={(e) => setTitle(e.target.value)}
//     placeholder="Title"
//     className="w-full border border-gray-400 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-black transition"
//   />

//   <textarea
//     value={content}
//     onChange={(e) => setContent(e.target.value)}
//     placeholder="Content"
//     rows={6}
//     className="w-full border border-gray-400 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-black resize-none transition"
//   />

//   <button
//     onClick={submit}
//     className="w-full bg-black text-white rounded-md py-3 font-semibold hover:bg-gray-800 transition-colors"
//   >
//     Save
//   </button>
// </div>

//   );
// }


import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CreateArticle = () => {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:3000/api/v1/articles", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ title, content, tags: tags.split(",").map((t) => t.trim()) }),
    });

    navigate("/");
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold mb-4">Create Article</h2>
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <input type="text" placeholder="Title" className="border p-2 rounded-md" value={title} onChange={(e) => setTitle(e.target.value)} required />
        <textarea placeholder="Content" className="border p-2 rounded-md h-40" value={content} onChange={(e) => setContent(e.target.value)} required />
        <input type="text" placeholder="Tags (comma separated)" className="border p-2 rounded-md" value={tags} onChange={(e) => setTags(e.target.value)} />
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">Save Article</button>
      </form>
    </div>
  );
};

export default CreateArticle;
