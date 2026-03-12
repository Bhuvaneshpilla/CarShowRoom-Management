import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import CarForm from "./components/CarForm";
import "bootstrap/dist/css/bootstrap.min.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/add-car" element={<CarForm />} />
        <Route path="/edit-car/:id" element={<CarForm />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
