import { BrowserRouter, Routes, Route } from "react-router";
import LoginPage from "../features/auth/LoginPage";
import SignupPage from "../features/auth/SignupPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
      </Routes>
    </BrowserRouter>
  );
}