import { useEffect, lazy, Suspense } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
const AppLayout = lazy(() => import("./pages/AppLayout"));
import { isLoggedIn as authenticated } from "./redux/auth/selectors";
import { useSelector } from "react-redux";

export default function App() {
  
  const navigate = useNavigate();
  const isLoggedIn = useSelector(authenticated);

  useEffect(() => {
    // navigate("/");
  }, [isLoggedIn]);

  if (!isLoggedIn) {
    return (
      <>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          {/* redirect to login page and automatic navigate on /login */}
          <Route path="*" element={<Login />} />
        </Routes>
      </>
    );
  } else {
    return <>
      <Suspense fallback={<h2>Loading Page...</h2>}>
        <AppLayout />
      </Suspense>
    </>
  }
}
