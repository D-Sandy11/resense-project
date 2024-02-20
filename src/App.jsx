import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "components/Login";
import ForgotPassword from "components/ForgotPassword";
import AppLayout from "components/AppLayout";
import NoRouteMatch from "components/NoRouteMatch";
import Dashboard from "components/Dashboard";
import CollegeListContainer from "features/College/List";

import { API_URL } from "utils/constants";

import "./App.scss";


console.log(API_URL);
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
        <Route path="/app" element={<AppLayout />}>
          <Route index path="" element={<Dashboard />} />
          <Route path="colleges" element={<CollegeListContainer />} />
          

        </Route>
        <Route path="*" element={<NoRouteMatch />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
