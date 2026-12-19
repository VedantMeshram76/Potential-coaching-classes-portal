import { Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Analytics } from "@vercel/analytics/react";

import Home from "./pages/Home";
import Signup from "./pages/signup";
import Signin from "./pages/signin";
import AdminSignin from "./pages/Admin_signin";
import VerifyEmail from "./pages/verifyEmail";
import ForgotPassword from "./pages/forgotPassword";
import Notes from "./pages/Notes";
import Pyqs from "./pages/Pyqs";
import UploadNotes from "./pages/uploadNotes";
import UploadPyqs from "./pages/uploadPyqs";
import Notifications from './pages/Notifications';
import SendNotification from './pages/sendNotification';

function App() {
  return (
    <>
      <ToastContainer
        position="top-center"
        autoClose={2500}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover={false}
        draggable
        limit={2}
        theme="light"
      />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/admin" element={<AdminSignin />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/notes" element={<Notes />} />
        <Route path="/pyqs" element={<Pyqs />} />
        <Route path="/admin/upload-notes" element={<UploadNotes />} />
        <Route path="/admin/upload-pyqs" element={<UploadPyqs />} />
        <Route path="*" element={<Navigate to="/" replace />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/admin/send-notification" element={<SendNotification />} />

      </Routes>
      <Analytics />
    </>
  );
}

export default App;