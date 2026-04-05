//import { useState } from "react";
import Nave from "./Nave";
import Home from "./Home";
import CustomerD from "./CustomerD";
import TransitionD from "./TransitionD";
import Deposit_Amount from "./Deposit_Amount";
import SpecificCheck from "./SpecificCheck";
import { Navigate } from "react-router-dom";
import { BrowserRouter, Routes, Route, Router, Link } from "react-router-dom";

export default function App() {
  return (
    <>
      <BrowserRouter>
        <Nave />
        <Routes>
          <Route path="/" element={<Navigate to="/Home" />} />
          <Route path="/Home" element={<Home />} />
          <Route path="/CustomerD" element={<CustomerD />} />
          <Route path="/TransitionD" element={<TransitionD />} />
          <Route path="/Deposit_Amount" element={<Deposit_Amount />} />
          <Route path="/SpecificCheck" element={<SpecificCheck />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}
