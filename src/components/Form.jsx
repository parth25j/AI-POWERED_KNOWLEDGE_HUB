import React, { useState } from "react";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext.jsx";
import { Navigate } from "react-router-dom";

const Form = () => {
  const {login,setIsLoggedIn} = useContext(AuthContext)
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    role: "",
  });


  const handleChange = (e) => {
    setForm({ ...form, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = isLogin
      ? {
          email: form.email,
          password: form.password,
        }
      : {
          username: form.username,
          email: form.email,
          password: form.password,
          role: form.role,
        };

     const url = isLogin ? "http://127.0.0.1:3000/api/v1/users/auth/login" :  "http://127.0.0.1:3000/api/v1/users/auth/register" 

     try {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      console.log(data); 
      if(!res.ok){
        alert(data.message || "Something went wrong")
        return
      }   
      if(isLogin){
        login(data)
      }else{
        alert("Registration Successful! Please login now.")
        setIsLogin(true)
      }
   
      
     } catch (error) {
      console.log(error)
     }
  };

  return (


    <div className="w-full h-full flex items-center justify-center ">
      <div className="p-6 border-2 border-white rounded-xl bg-blue-200 shadow-lg h-[450px] w-[400px] flex flex-col items-center justify-evenly">
        <h2 className="text-black text-xl font-bold">
          {isLogin ? "Login" : "Sign-Up"}
        </h2>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col items-center gap-8"
        >
          {!isLogin && (
            <div className="flex gap-3 items-center">
              <label htmlFor="username">Username:</label>
              <input
                id="username"
                type="text"
                onChange={handleChange}
                className="bg-white rounded-2xl outline-none p-2"
              />
            </div>
          )}

          <div className="flex gap-3 items-center">
            <label htmlFor="email">Email:</label>
            <input
              id="email"
              type="text"
              onChange={handleChange}
              className="bg-white rounded-2xl outline-none p-2"
            />
          </div>

          <div className="flex gap-3 items-center">
            <label htmlFor="password">Password:</label>
            <input
              id="password"
              type="password"
              onChange={handleChange}
              className="bg-white rounded-2xl outline-none p-2"
            />
          </div>

          {!isLogin && (
            <div className="flex gap-3 items-center">
              <label htmlFor="role">Role:</label>
              <input
                id="role"
                type="input"
                onChange={handleChange}
                className="bg-white rounded-2xl outline-none p-2"
              />
            </div>
          )}

          <input
            type="submit"
            value={isLogin ? "Login" : "Sign-Up"}
            className="p-2 bg-blue-500 text-white font-semibold rounded-md cursor-pointer"
          />
        </form>

        <button
          className="border-b-2 cursor-pointer"
          onClick={() => setIsLogin(!isLogin)}
        >
          {isLogin ? "Create an account?" : "Already have an account?"}
        </button>
      </div>
    </div>


   
  );
};

export default Form;
