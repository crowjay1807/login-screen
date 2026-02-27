import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { memo } from "react";
import { LoginPage } from "../modules";
import { paths } from "./menuConfig";

function AppRouter() {
  return (
    <Router>
      <Routes>
        <Route path={paths.dangNhap} element={<LoginPage />} />
        <Route path="*" element={<Navigate to={paths.dangNhap} replace />} />
      </Routes>
    </Router>
  );
}

export default memo(AppRouter);