import React, { useContext, useEffect, useState } from "react";
import Login from "./components/Auth/Login";
import EmployeeDash from "./components/Dashboard/EmployeeDash";
import AdminDash from "./components/Dashboard/AdminDash";
import { getLocalStorage, setLocalStorage } from "./utils/LocalStorage";
import { AuthContext } from "./Context/AuthProvider";
const App = () => {
  // useEffect(() => {
  //   setLocalStorage()
  //   getLocalStorage()
  // },)

  const [user, setUser] = useState(null);
  const authData = useContext(AuthContext);

  useEffect(() => {
    if(authData){
      const loggedInUser = localStorage.getItem("loggedInUser")
      if(loggedInUser){
        setUser(loggedInUser.role)
      }
    }
    
  }, [authData])

  console.log(user)
  
  
  const handleLogin = (email, password) => {
    if (email == "Irfan@gmail.com" && password == "786") {
      setUser("admin");
      localStorage.setItem('loggedInUser',JSON.stringify({role:'admin'}))
    } else if (
      authData &&
      authData.employee.find((e) => email == e.email && e.password == password)
    ) {
      setUser("employee");
      localStorage.setItem('loggedInUser',JSON.stringify({role:'employee'}))
    } else {
      alert("Invalid Credials");
    }
  };

  // const data = useContext(AuthContext)

  return (
    <>
      {!user ? <Login handleLogin={handleLogin} /> : " "}
      {user === "admin" && <AdminDash />}
      {user === "employee" && <EmployeeDash />}
    </>
  );
};

export default App;
