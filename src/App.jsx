import { BrowserRouter, Route, Routes } from "react-router-dom";
import Main_Page from "./Main_Page";
import Login from "./Login";
import Password from "./Password";

// export const serverRoute = 'http://localhost:8080'
export const serverRoute = "https://bub-se3-production.up.railway.app";
export const token = localStorage.getItem("token");
function App() {
  return (
    <div className=" h-screen flex items-center justify-center w-screen">
      <BrowserRouter>
        <Routes>
          <Route element={<Main_Page />} path="/" />
          <Route element={<Login />} path="/login" />
          <Route element={<Password />} path="/password" />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
