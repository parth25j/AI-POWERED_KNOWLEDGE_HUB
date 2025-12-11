// import React from "react";
// import Login from "./pages/Login";
// import Container from "./layout/Container";
// import { Routes, Route } from "react-router-dom";
// import ProtectedRoutes from "./components/ProtectedRoutes";
// import Dashboard from "./pages/Dashboard";

// const App = () => {
//   return (
//     <div className="font-extrabold w-full min-h-full">
//       <Routes>

//         {/* Public Login */}
//         <Route path="/login" element={<Login />} />

//         {/* Protected Parent Route */}
//         <Route
//           path="/"
//           element={
//             <ProtectedRoutes>
//               <Container />
//             </ProtectedRoutes>
//           }
//         >
//           {/* CHILD GOES INSIDE OUTLET */}
//           <Route index element={<Dashboard />} />
//         </Route>

//       </Routes>
//     </div>
//   );
// };

// export default App;



import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Container from "./layout/Container";
import ProtectedRoutes from "./components/ProtectedRoutes";

import Dashboard from "./pages/Dashboard";
import CreateArticle from "./pages/CreateArticles";
import ViewArticle from "./pages/ViewArticles";
import EditArticle from "./pages/EditArticles";
import Profile from "./pages/ProfilePage";

const App = () => {
  return (
    <div className="font-extrabold w-full min-h-full">
      <Routes>
        {/* Public Login */}
        <Route path="/login" element={<Login />} />

        {/* Protected Parent Route */}
        <Route
          path="/"
          element={
            <ProtectedRoutes>
              <Container />
            </ProtectedRoutes>
          }
        >
          {/* CHILD ROUTES */}
          <Route index element={<Dashboard />} />
          <Route path="create-article" element={<CreateArticle />} />
          <Route path="article/:id" element={<ViewArticle />} />
          <Route path="article/:id/edit" element={<EditArticle />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Routes>
    </div>
  );
};

export default App;
