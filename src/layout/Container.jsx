import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import Login from "../pages/Login";
import Dashboard from "../pages/Dashboard";
import { Outlet } from "react-router";

const Container = () => {
  return (
    <div className="flex flex-col min-h-screen border border-gray-500 shadow-md">
     
      <header>
        <Header />
      </header>

 
      <main className="flex-1  bg-gray-400 w-full h-full">
       
           
             <Outlet/>
   
      </main>


      <footer>
        <Footer />
      </footer>
    </div>
  );
};

export default Container;
