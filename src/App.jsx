import "./index.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import PrivateRoute from "./components/PrivateRoute";
import Login from "./components/login";
import Dashboard from "./components/dashboard";
import Users from "./components/users";
import Employees from "./components/employees";
import Attendence from "./components/attendence";
import Leaves from "./components/leaves";
import UserDetails from "./components/userDetails";

function App() {
  return (
    <>
      <div id="mainPage" className="bg-[#a684ff]">
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Login />} />
            <Route element={<PrivateRoute />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/users" element={<Users />} />
              <Route path="/user-details" element={<UserDetails />} />
              <Route path="/employees" element={<Employees />} />
              <Route path="/attendence" element={<Attendence />} />
              <Route path="/leaves" element={<Leaves />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </div>
    </>
  );
}

export default App;
