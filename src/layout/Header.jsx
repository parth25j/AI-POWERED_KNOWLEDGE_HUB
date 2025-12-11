// import React,{useEffect, useState, useContext} from 'react'
// import { AuthContext } from '../context/AuthContext'

// const Header = () => {
//     const {logout} = useContext(AuthContext)
//     const [date,setDate] = useState(new Date().toLocaleString())
//     useEffect(()=>{
//        const interval = setInterval(()=>{
//          setDate(()=>new Date().toLocaleString())
//        },1000)
//        return ()=>clearInterval(interval)
//     },[])

//     const handleLogout =()=>[
//       logout()
//     ]
    
//   return (
//     <div className='w-full h-[100px] bg-blue-100 border-b border-gray-600 shadow-md flex items-center justify-between px-4'>
//          <div className="text-2xl font-bold uppercase">
//             <h1>AI-Powered Knowledge Hub</h1>
//          </div>
// {/* 
//          <div className=" flex gap-5 text-xl font-bold  ">
//             <button className='cursor-pointer hover:text-gray-500'>Login</button>
//             <button className='cursor-pointer hover:text-gray-500'>SignUp</button>
//          </div> */}
          
//    <div className=" flex gap-6 items-center">
//            <div className="">
//             <button className='bg-red-500 hover:bg-red-400 text-lg text-white p-2 rounded-md cursor-pointer' onClick={handleLogout}>Logout</button>
//           </div>

//          <div className="font-semibold">
//             <span>{date}</span>
//          </div>

//    </div>
//     </div>
//   )
// }

// export default Header




import React, { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

const Header = () => {
  const { logout, user } = useContext(AuthContext);
  const [date, setDate] = useState(new Date().toLocaleString());
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setDate(new Date().toLocaleString());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="w-full h-[100px] bg-blue-100 border-b border-gray-600 shadow-md flex items-center justify-between px-6">
  
      <div className="text-2xl font-bold uppercase">
        AI-Powered Knowledge Hub
      </div>


      <div className="flex gap-6 items-center text-lg font-medium">
        <Link to="/" className="hover:text-gray-700">
          Dashboard
        </Link>
        <Link to="/create-article" className="hover:text-gray-700">
          Create Article
        </Link>
        <Link to="/profile" className="hover:text-gray-700">
          Profile
        </Link>


        {user?.role === "admin" && (
          <Link to="/users" className="hover:text-gray-700">
            Users
          </Link>
        )}
      </div>

   
      <div className="flex gap-6 items-center">
        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-400 text-white px-3 py-1 rounded-md"
        >
          Logout
        </button>
        <div className="font-semibold">{date}</div>
      </div>
    </div>
  );
};

export default Header;
