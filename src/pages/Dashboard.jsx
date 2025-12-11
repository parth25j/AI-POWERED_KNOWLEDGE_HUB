// import React from "react";
// import ArticleCardsm from "../components/ArticleCardsm";

// const Dashboard = () => {
//   return (
//     <div className="w-full p-4 flex flex-col gap-4">

//       {/* Header + Search */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
//         <h1 className="text-2xl font-semibold">Your Articles</h1>

//         <div className="flex items-center gap-2">
//           <label
//             htmlFor="filterArticle"
//             className="font-medium text-gray-700"
//           >
//             Search:
//           </label>
//           <input
//             type="text"
//             id="filterArticle"
//             placeholder="Type to filter..."
//             className="bg-white border border-gray-300 outline-none p-2 rounded-md shadow-sm w-60 focus:ring-2 focus:ring-blue-300"
//           />
//         </div>
//       </div>

//       {/* Main Card */}
//       <div className="w-full bg-white rounded-lg shadow-md border border-gray-200">

//         {/* Top Section */}
//         <div className="flex items-center justify-between px-4 py-3 border-b">
//           <h2 className="font-medium text-lg text-gray-800">
//             Create Article
//           </h2>
//           <button
//             className="bg-blue-500 text-white px-3 py-1 rounded-md font-semibold text-lg hover:bg-blue-600 transition"
//           >
//             +
//           </button>
//         </div>

//         {/* Article List */}
//         <div className="w-full py-4 px-4 flex flex-col gap-3 items-center">
//           {/* Example Cards */}
//           <ArticleCardsm />
//         </div>
//       </div>

//     </div>
//   );
// };

// export default Dashboard;


import React, { useEffect, useState, useContext } from "react";
import ArticleCardsm from "../components/ArticleCardsm";
import { AuthContext } from "../context/AuthContext";

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const token = localStorage.getItem("token");

  const [articles, setArticles] = useState([]);
  const [search, setSearch] = useState("");

  const fetchArticles = async () => {
    const res = await fetch("http://localhost:3000/api/v1/articles", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    setArticles(
      data.map((a) => ({
        ...a,
        canDelete: user?.role === "admin",
      }))
    );
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  const filtered = articles.filter((a) => a.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="w-full p-4 flex flex-col gap-4">
      <div className="flex gap-3 items-center">
        <input
          type="text"
          placeholder="Search articles..."
          className="bg-white outline-none p-2 rounded-md border w-60"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((article) => (
          <ArticleCardsm key={article._id} article={article} token={token} refresh={fetchArticles} />
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
