import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Layout from "./pages/Layout.jsx";
import Deshboard from "./pages/Dashboard.jsx";
// import GenerateImages from "./pages/GenerateImages.jsx";
import BlogTitles from "./pages/BlogTitles.jsx";
// import RemoveBackground from "./pages/RemoveBackground.jsx";
// import RemoveObject from "./pages/RemoveObject.jsx";
// import ReviewResume from "./pages/ReviewResume.jsx";
import WriteArticles from "./pages/WriteArticle.jsx";
// import Community from './pages/Community.jsx'
function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ai" element={<Layout />}>
          <Route index element={<Deshboard />} />
          <Route path="Blog-Titles" element={<BlogTitles />} />
          <Route path="write-article" element={<WriteArticles />} />
          {/* <Route path="Generate-Images" element={<GenerateImages/>} /> */}
          {/* <Route path="Remove-Background" element={<RemoveBackground/>} />
       <Route path="Remove-Object" element={<RemoveObject/>} />
       <Route path="Review-Resume" element={<ReviewResume/>} />
       <Route path="write-article" element={<WriteArticles/>} />
       <Route path="Community" element={<Community/>} /> */}
        </Route>
      </Routes>
    </div>
  );
}

export default App;
