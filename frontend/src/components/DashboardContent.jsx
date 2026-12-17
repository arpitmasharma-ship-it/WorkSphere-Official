import StatCard from "./StatCard";
import ProjectSection from "./ProjectSection";
import TaskSection from "./TaskSection";
import ActivitySection from "./ActivitySection";


import { useOutletContext } from "react-router-dom";



function DashboardContent() {

  const {
    projects,
    setProjects,
    tasks,
    setTasks,
    selectedWorkspace,
  } = useOutletContext();


  // const [projects, setProjects] = useState([]);

  // const [tasks, setTasks] = useState([]);

  // Fetching the real Task And Project for Real States ,

  // useEffect(() => {
  //   const fetchDashboardData = async () => {
  //     try {
  //       const projectResponse = await getProjects();
  //       setProjects(projectResponse.data);

  //       const taskResponse = await getTasks();
  //       setTasks(taskResponse.data);

  //     } catch (error) {
  //       console.log("Error fetching dashboard data:", error.message);
  //     }
  //   };

  //   fetchDashboardData();
  // }, []);


  const totalProjects = projects.length;
  // yeha active task ma vo sb projects hai jo abhi complete nhi hua hai . 
  const activeTasks = tasks.filter(
    (task) => !task.completed
  ).length;
  //  all the completed Task Will be Here .
  const completedTasks = tasks.filter(
    (task) => task.completed
  ).length;

  const overdueTasks = tasks.filter(
    (task) =>
      task.dueDate !== "No deadline" &&
      new Date(task.dueDate) < new Date(new Date().setHours(0, 0, 0, 0)) &&
      !task.completed
  ).length;

  return (
    <main className="mx-auto w-full max-w-[1440px] p-6">
      {/* Page heading */}
      <div>
        <h2 className="font-heading text-2xl font-semibold">
          Welcome to WorkSphere
        </h2>
        <p className="mt-2 text-sm text-[#444655]">
          Your workspace for managing projects and tasks.
        </p>
      </div>

      {/* Statistics */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total projects"
          value={totalProjects}
          description="Projects in your workspace"
        />

        <StatCard
          title="Active tasks"
          value={activeTasks}
          description="Tasks currently in progress"
        />

        <StatCard
          title="Completed tasks"
          value={completedTasks}
          description="Tasks completed this month"
        />

        <StatCard
          title="Overdue tasks"
          value={overdueTasks}
          description="Tasks past their deadline"
        />
      </div>

      {/* My projects */}
      <ProjectSection projects={projects} setProjects={setProjects} selectedWorkspace={selectedWorkspace} />

      {/* My tasks */}
      <TaskSection
        tasks={tasks}
        setTasks={setTasks}
        projects={projects}
        selectedWorkspace={selectedWorkspace}
      />

      {/* Recent activity */}
      <ActivitySection />
    </main>
  );
}

export default DashboardContent;