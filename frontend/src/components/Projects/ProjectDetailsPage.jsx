import { useEffect, useState } from "react";
import { useParams, useOutletContext } from "react-router-dom";
import { getTasksByProject } from "../../../api/taskApi.js";
import { useNavigate } from "react-router-dom";


function ProjectDetailsPage() {
    const navigate = useNavigate();
    const { projectId } = useParams();
    const { projects } = useOutletContext();

    const [projectTasks, setProjectTasks] = useState([]);
    const [loading, setLoading] = useState(true);

    const project = projects.find(
        (project) => project._id === projectId
    );

    useEffect(() => {
        const fetchTasks = async () => {
            try {
                const response = await getTasksByProject(projectId);
                setProjectTasks(response.data);
            } catch (error) {
                console.log("Error fetching project tasks:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchTasks();
    }, [projectId]);

    if (!project) {
        return <p className="p-6">Project not found.</p>;
    }


    const totalTasks = projectTasks.length;

    const completedTasks = projectTasks.filter(
        (task) => task.completed
    ).length;

    const pendingTasks = totalTasks - completedTasks;

    return (
        <main className="mx-auto w-full max-w-[1440px] p-6">

            <button
                onClick={() => navigate("/projects")}
                className="mb-5 rounded-md border border-border px-4 py-2 text-sm hover:bg-gray-100"
            >
                ← Back to Projects
            </button>

     
  {/* Details */}
             <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">

                <div className="rounded-lg border bg-white p-5">
                    <p className="text-sm text-gray-500">Total Tasks</p>
                    <h2 className="mt-2 text-2xl font-semibold">{totalTasks}</h2>
                </div>

                <div className="rounded-lg border bg-white p-5">
                    <p className="text-sm text-gray-500">Completed Tasks</p>
                    <h2 className="mt-2 text-2xl font-semibold text-green-600">
                        {completedTasks}
                    </h2>
                </div>

                <div className="rounded-lg border bg-white p-5">
                    <p className="text-sm text-gray-500">Pending Tasks</p>
                    <h2 className="mt-2 text-2xl font-semibold text-orange-500">
                        {pendingTasks}
                    </h2>
                </div>

            </div>
            <h1 className="text-2xl font-semibold">
                {project.name}
            </h1>

            <p className="mt-2 text-gray-500">
                {project.description}
            </p>

            <div className="mt-5 space-y-2">
                <p>Status: {project.status}</p>
                <p>Progress: {project.progress}%</p>
            </div>

            <h2 className="mt-8 mb-4 text-xl font-semibold">
                Project Tasks
            </h2>

            {loading ? (
                <p>Loading tasks...</p>
            ) : projectTasks.length === 0 ? (
                <p>No tasks found.</p>
            ) : (
                <div className="grid gap-4 md:grid-cols-2">
                    {projectTasks.map((task) => (
                        <div key={task._id} className="rounded-lg border p-4">
                            <h3 className="font-semibold">{task.title}</h3>
                            <p>Priority: {task.priority}</p>
                            <p>Status: {task.status}</p>
                            <p>Due Date: {task.dueDate}</p>
                        </div>
                    ))}
                </div>
            )}
        </main>
    );
}

export default ProjectDetailsPage;