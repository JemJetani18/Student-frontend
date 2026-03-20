import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./Component/Layout";
import Dashboard from "./Page/Dashbord";
import Profile from "./Page/Profile";
import Settings from "./Page/Settings";
import AddStudent from "./Page/AddStudent";
import GetStudent from "./Page/GetStudent";
import ViewByID from "./Page/ViewById";
import EditStudent from "./Page/EditStudent";

function App() {
  return (
    <Router>
      <Routes>
        {/* Layout wraps all pages */}
        <Route path="/" element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/AddStudent" element={<AddStudent />} />
          <Route path="/GetStudent" element={<GetStudent />} />
          {/* <Route path="/GetStudentById" element={<ViewById />} />
           */}

      <Route path="/student/:id" element={<ViewByID />} />
      <Route path="/student/edit/:id" element={<EditStudent />} />

        </Route>
      </Routes>
    </Router>
  );
}

export default App;