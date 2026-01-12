import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./components/LoginPage/LoginPage";
import RegistrationPage from "./components/RegistrationPage/RegistrationPage";
import MainPage from "./components/MainPage/MainPage";
import MainPageSuggestion from "./components/MainPageSuggestions/MainPageSuggestions";
import DoctorPage from "./components/DoctorPage/DoctorPage";
import Survey from "./components/Survey/Survey";
import DeclarativePage from "./components/DeclarativePage/DeclarativePage";

import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import NotFoundPage from "./components/NotFoundPage/NotFoundPage";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./index.css";
import PublicRoute from "./components/PublicRoute/PublicRoute";
import DeclarationTest from "./components/DeclarationTest/DeclarationTest";

function App() {
  return (
    <Router>
      <Routes>
        <Route
          path="/login"
          element={
            <PublicRoute>
              <LoginPage />
            </PublicRoute>
          }
        />
        <Route
          path="/registration"
          element={
            <PublicRoute>
              <RegistrationPage />
            </PublicRoute>
          }
        />

        <Route
          path="/main"
          element={
            <ProtectedRoute>
              <MainPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/declarative/tests"
          element={
            <ProtectedRoute>
              <DeclarationTest />
            </ProtectedRoute>
          }
        />
        <Route
          path="/declarative/*"
          element={
            <ProtectedRoute>
              <DeclarativePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/survey"
          element={
            <ProtectedRoute>
              <Survey />
            </ProtectedRoute>
          }
        />
        <Route
          path="/doctor"
          element={
            <ProtectedRoute>
              <DoctorPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <MainPageSuggestion />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <ToastContainer
        position="top-right"
        autoClose={1500}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
      />
    </Router>
  );
}

export default App;
