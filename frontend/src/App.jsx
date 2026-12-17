import { Routes, Route } from "react-router-dom";
import DashboardLayout from "./components/DashboardLayout";
import ProjectsPage from "./components/Projects/ProjectsPage";
import MyTasksPage from "./components/Tasks/MyTasksPage";
import MembersPage from "./components/Members/MembersPage";
import DashboardContent from "./components/DashboardContent";
import LoginPage from "./components/Auth/LoginPage.jsx";
import RegisterPage from "./components/Auth/RegisterPage.jsx";
import ProtectedRoute from "./components/Auth/ProtectedRoute.jsx";
import ProjectDetailsPage from "./components/Projects/ProjectDetailsPage";
import ActivityHistoryPage from "./components/Activity/ActivityHistoryPage";

function App() {
  return (
    <Routes>

      {/* Step 1: ProtectedRoute */}
      <Route element={<ProtectedRoute />}>

        {/* Step 2 : DashboardLayout  */}
        {/* Dashboard Routes */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          {/* Samjho Hamena Dashboard Layout ma Dashboard Content ki jagha Hamena Outlet use kiya hai => to "/" => DashboardLayout Chalega => fir uske agge ke relative hai .  */}
          {/* Dhayan do kishi bhi route ke agge "/" ye nhi laga insted of Dashboard Layout bec vo parent hai baki sb 
child ,,,,,  index => default ye wala show hoga  */}
          <Route index element={<DashboardContent />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="projects/:projectId" element={<ProjectDetailsPage />} />
          <Route path="tasks" element={<MyTasksPage />} />
          <Route path="members" element={<MembersPage />} />
          <Route path="activity" element={<ActivityHistoryPage />} />
        </Route>
      </Route>


      {/* Authentication Routes */}
      {/* Authentication Routes */}
      <Route path="/" element={<RegisterPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

    </Routes>

  );
}

export default App;