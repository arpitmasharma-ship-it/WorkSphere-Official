
import { useNavigate } from "react-router-dom";


function ProjectCard({ projectId, name, description, status, progress, onDelete, onEdit, onViewTasks }) {
    const navigate = useNavigate();
    return (
        <div className="rounded-lg border border-border bg-white p-5">
            {/* Project name */}
            <h4 className="font-heading font-semibold">
                {name}
            </h4>

            {/* Project description */}
            <p className="mt-2 text-sm text-[#747686]">
                {description}
            </p>

            {/* Status */}
            <div className="mt-4">
                <span className="rounded bg-[#E8EDFF] px-2 py-1 text-xs font-medium text-primary">
                    {status}
                </span>
            </div>

            {/* Progress */}
            <div className="mt-5">
                <div className="flex justify-between text-sm">
                    <span className="text-[#747686]">Progress</span>
                    <span className="font-mono font-medium">{progress}%</span>
                </div>


                {/* this part is nice  */}
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#E8EDFF]">
                    <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${progress}%` }}
                    />
                </div>

                {/* Delete Project  */}
                <div className="flex justify-between"  >
                    <button
                        onClick={onDelete}
                        className="mt-4 rounded-md border border-red-500 px-3 py-2 text-sm text-red-500 hover:bg-red-50"
                    >
                        Delete Project
                    </button>


                    <button className="mt-4 rounded-md border border-green-500 px-3 py-2 text-sm text-green-500 hover:bg-red-50" onClick={onEdit} >
                        Edit Project
                    </button>

                    <button className="mt-4 rounded-md border border-blue-500 px-3 py-2 text-sm text-blue-500 hover:bg-red-50" onClick={onViewTasks}>
                        View Tasks
                    </button>

                    <button
                        className="mt-4 rounded-md border border-blue-500 px-3 py-2 text-sm text-blue-500"
                        onClick={() => navigate(`/dashboard/projects/${projectId}`)}
                    >
                        View Details
                    </button>
                </div>


            </div>
        </div>
    );
}

export default ProjectCard;