import { updateTask } from "../../api/taskApi.js";

function KanbanBoard({ tasks, setTasks }) {
  const columns = ["To Do", "In Progress", "Done"];

  const handleDrop = async (e, newStatus) => {
    const taskId = e.dataTransfer.getData("taskId");

    const task = tasks.find((item) => item._id === taskId);

    if (!task || task.status === newStatus) return;

    try {
      const response = await updateTask(taskId, {
        ...task,
        status: newStatus,
      });

      setTasks((prevTasks) =>
        prevTasks.map((item) =>
          item._id === taskId ? response.data : item
        )
      );
    } catch (error) {
      console.log("Status update error:", error.response?.data || error.message);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {columns.map((column) => (
        <div
          key={column}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => handleDrop(e, column)}
          className="min-h-80 rounded-lg border border-border bg-slate-50 p-4"
        >
          <h3 className="mb-4 font-semibold">
            {column}
            <span className="ml-2 text-sm text-gray-500">
              {tasks.filter((task) => (task.status || "To Do") === column).length}
            </span>
          </h3>

          <div className="flex flex-col gap-3">
            {tasks
              .filter((task) => (task.status || "To Do") === column)
              .map((task) => (
                <div
                  key={task._id}
                  draggable
                  onDragStart={(e) =>
                    e.dataTransfer.setData("taskId", task._id)
                  }
                  className="cursor-grab rounded-lg border border-border bg-white p-3 shadow-sm"
                >
                  <h4 className="text-sm font-semibold">{task.title}</h4>

                  <p className="mt-2 text-xs text-gray-500">
                    Priority: {task.priority}
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    Due: {task.dueDate}
                  </p>
                </div>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default KanbanBoard;