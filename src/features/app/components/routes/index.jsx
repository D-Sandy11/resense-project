import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "features/login/components";
import ForgotPassword from "features/forgot-password/components";
import Layout from "features/app/components/layout";
import UnMatchhRoute from "features/app/components/unmatch";
import Dashboard from "features/dashboard/components";
import ListContainer from "features/college/containers/list";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/app" element={<Layout />}>
          <Route index path="" element={<Dashboard />} />
          <Route path="colleges" element={<ListContainer />} />
          <Route path="*" element={<UnMatchhRoute />} />
        </Route>
        <Route path="*" element={<UnMatchhRoute />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
