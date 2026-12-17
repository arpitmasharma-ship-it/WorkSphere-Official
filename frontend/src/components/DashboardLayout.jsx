import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { useState, useEffect } from "react";
import { getProjects } from "../../api/projectApi.js";
import { Outlet } from "react-router-dom";
import { getTasks } from "../../api/taskApi.js";
import { useNavigate } from "react-router-dom";
import { getCurrentUser } from "../../api/authApi.js";
import { getWorkspaces } from "../../api/workspaceApi.js";
import { getActivities } from "../../api/activityApi.js";


function DashboardLayout() {
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);
    const [workspaces, setWorkspaces] = useState([]);
    const [selectedWorkspace, setSelectedWorkspace] = useState(null); // selectedWorkspace — currently selected workspace store karega.
    const [currentUser, setCurrentUser] = useState(null);

const [activities, setActivities] = useState([]);


    function closeMenu() {
        setMenuOpen(false);
    }

    function toggleMenu() {
        setMenuOpen(!menuOpen);
    }



    const [projects, setProjects] = useState([]);
    const [tasks, setTasks] = useState([]);

    // useEffect(() => {
    //     const fetchProjects = async () => {
    //         try {
    //             const response = await getProjects();
    //             setProjects(response.data);
    //         } catch (error) {
    //             console.log("Error fetching projects:", error.message);
    //         }
    //     };

    //     fetchProjects();
    // }, []);

    useEffect(() => {
        if (!selectedWorkspace) return;

        const fetchProjects = async () => {
            try {
                const response = await getProjects(selectedWorkspace._id);
                setProjects(response.data);
            } catch (error) {
                console.log("Error fetching projects:", error.message);
            }
        };

        fetchProjects();
    }, [selectedWorkspace]);

    // useEffect(() => {
    //     const fetchTasks = async () => {
    //         try {
    //             const response = await getTasks();
    //             setTasks(response.data);
    //         } catch (error) {
    //             console.log("Error fetching tasks:", error.message);
    //         }
    //     };

    //     fetchTasks();
    // }, []);



    useEffect(() => {
        if (!selectedWorkspace) return;

        const fetchTasks = async () => {
            try {
                const response = await getTasks(selectedWorkspace._id);
                setTasks(response.data);
            } catch (error) {
                console.log("Error fetching tasks:", error.message);
            }
        };

        fetchTasks();
    }, [selectedWorkspace]);



    // verifying the session Here . 
    useEffect(() => {
        const verifySession = async () => {
            const token = localStorage.getItem("token");
            // token hi nhi hai 
            if (!token) {
                navigate("/login", { replace: true });
                return;
            }


            // Token present hai, lekin valid hai ya nahi pata nahi
            try {
                const response = await getCurrentUser(token);

                setCurrentUser(response.data.user || response.data);
            } catch (error) {
                localStorage.removeItem("token");
                localStorage.removeItem("user");

                navigate("/login", { replace: true });
            }
        };

        verifySession();
    }, [navigate]);


    // fetching the workspace here 
    useEffect(() => {
        const fetchWorkspaces = async () => {
            try {
                const response = await getWorkspaces();
                setWorkspaces(response.data);
            } catch (error) {
                console.log("Error fetching workspaces:", error.message);
            }
        };

        fetchWorkspaces();
    }, []);


    /* Ye useEffect user ka previously selected workspace restore karta hai.
     Agar woh available nahi hai, toh first workspace ko default select karta hai. */

    useEffect(() => {
        if (workspaces.length === 0) return;

        const savedWorkspaceId = localStorage.getItem("selectedWorkspaceId");

        const savedWorkspace = workspaces.find(
            (workspace) => workspace._id === savedWorkspaceId
        );

        if (savedWorkspace) {
            setSelectedWorkspace(savedWorkspace);
        } else {
            setSelectedWorkspace(workspaces[0]);
            localStorage.setItem("selectedWorkspaceId", workspaces[0]._id);
        }
    }, [workspaces]);
    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                // Existing projects/tasks API calls yahan rahengi

                const activityResponse = await getActivities(selectedWorkspace._id);
                setActivities(activityResponse.data);

            } catch (error) {
                console.log(error);
            }
        };

        if (selectedWorkspace?._id) {
            fetchDashboardData();
        }
    }, [selectedWorkspace?._id]);

    return (
        <div className="flex min-h-screen bg-background">
            {/* Sidebar */}
            <Sidebar
                menuOpen={menuOpen}
                onClose={closeMenu}
                workspaces={workspaces}
                setWorkspaces={setWorkspaces}
                selectedWorkspace={selectedWorkspace}
                setSelectedWorkspace={setSelectedWorkspace}
            // Sidebar ko workspaces prop se workspace list milegi.
            />

            {/* Main area */}
            <div className="min-w-0 flex-1">
                <Topbar onMenuClick={toggleMenu} />

                {/* <DashboardContent /> */}

                {/* Child pages ko useOutletContext() se workspaces aur setWorkspaces mil sakenge. */}
                <Outlet context={{
                    projects,
                    setProjects,
                    tasks,
                    setTasks,
                    workspaces,
                    setWorkspaces,
                    selectedWorkspace,
                    setSelectedWorkspace,
                    currentUser,
                    activities
                }} />  {/* Outlet kya karta hai =>  Ye current URL ke according child page render karta hai, jabki Sidebar aur Topbar same rehte hain. */}
            </div>
        </div>
    );
}

export default DashboardLayout;