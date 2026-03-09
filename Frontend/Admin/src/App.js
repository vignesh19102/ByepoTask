import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import Login from "./Components/screens/Login/Login";
import Dashboard from "./Components/screens/Dashboard/Dashboard";
import Navbar from "./Components/outLayout/Navbar";
import SideBar from "./Components/outLayout/SideBar";
import User from "./Components/screens/User/User";
import UserForm from "./Components/screens/User/UserForm";
import { useEffect, useState } from "react";
import { ToastContainer } from "react-toastify";
import SignUp from "./Components/screens/Login/SignUp";
import Feature from "./Components/screens/Feature/Feature";
import FeatureForm from "./Components/screens/Feature/FeatureForm";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("login"));

  useEffect(() => {
    const onLogin = () => setIsLoggedIn(!!localStorage.getItem("login"));
    window.addEventListener("login", onLogin);
    return () => window.removeEventListener("login", onLogin);
  }, []);

  useEffect(() => {
    console.log("isLoggedIn", isLoggedIn);
  }, [isLoggedIn]);

  return (
    <>
      <ToastContainer />
      {isLoggedIn ? (
        <div className="container-fluid p-0 bg-light min-vh-100">
          <Router>
            <div>
              <Navbar />
            </div>
            <div className="row g-0">
              <div className="col-md-2 bg-dark  text-white">
                <SideBar />
              </div>
              <div className="col-md-10 p-4">
                <Routes>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/user" element={<User />} />
                  <Route path="/userForm" element={<UserForm />} />
                  <Route path="/feature" element={<Feature />} />
                  <Route path="/featureForm" element={<FeatureForm />} />
                </Routes>
              </div>
            </div>
          </Router>
        </div>
      ) : (
        <Router>
          <div className="app-container">
            <Routes>
              <Route path="/" element={<Login />} />
              <Route path="/signup" element={<SignUp />} />
            </Routes>
          </div>
        </Router>
      )}
    </>
  );
}
export default App;
