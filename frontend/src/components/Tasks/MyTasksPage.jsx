// import { useOutletContext } from "react-router-dom";
// import TaskSection from "../TaskSection";

// function MyTasksPage() {
//    const {
//     tasks,
//     setTasks,
//     projects,
//     selectedWorkspace,
//   } = useOutletContext();

//   return (
//     <main className="mx-auto w-full max-w-[1440px] p-6">
//       <TaskSection
//         tasks={tasks}
//         setTasks={setTasks}
//         projects={projects}
//         selectedWorkspace={selectedWorkspace}
//       />
//     </main>
//   );
// }

// export default MyTasksPage;

import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import TaskSection from "../TaskSection";
import KanbanBoard from "../KanbanBoard";

function MyTasksPage() {
  const {
    tasks,
    setTasks,
    projects,
    selectedWorkspace,
  } = useOutletContext();

  const [view, setView] = useState("list");

  return (
    <main className="mx-auto w-full max-w-[1440px] p-6">

      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-xl font-semibold">My Tasks</h1>

        <div className="flex gap-2">
          <button
            onClick={() => setView("list")}
            className={`rounded-md px-4 py-2 text-sm ${
              view === "list"
                ? "bg-primary text-white"
                : "border border-border"
            }`}
          >
            List View
          </button>

          <button
            onClick={() => setView("kanban")}
            className={`rounded-md px-4 py-2 text-sm ${
              view === "kanban"
                ? "bg-primary text-white"
                : "border border-border"
            }`}
          >
            Kanban View
          </button>
        </div>
      </div>

      {view === "list" ? (
        <TaskSection
          tasks={tasks}
          setTasks={setTasks}
          projects={projects}
          selectedWorkspace={selectedWorkspace}
        />
      ) : (
        <KanbanBoard
          tasks={tasks}
          setTasks={setTasks}
        />
      )}

    </main>
  );
}

export default MyTasksPage;