import SectionHeading from "./SectionHeading";
import TaskList from "./TaskList";

function TaskSection({ tasks, setTasks, projects, selectedWorkspace }) {
  return (
    <section className="mt-10">
      <SectionHeading
        title="My tasks"
        description="Tasks that need your attention."
      />

      <TaskList
        tasks={tasks}
        setTasks={setTasks}
        projects={projects}
        selectedWorkspace={selectedWorkspace}
      />
    </section>
  );
}

export default TaskSection;