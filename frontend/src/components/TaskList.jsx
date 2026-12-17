
import { useState } from "react";
import TaskCard from "./TaskCard";

// import { getTasks } from "../../api/taskApi";
import { createTask } from "../../api/taskApi.js";
import { updateTask } from "../../api/taskApi.js";
import { deleteTask } from "../../api/taskApi.js";


// ham tasks and setTasks Dashboard se la raha hai . Nhi tho TaskList and DashboardConcent ma do alag alag tasks hota jike wajaha se  statics update refresh krna ka baad hota insatnat nhi hota . 
function TaskList({ tasks, setTasks, projects, selectedWorkspace }) {
  const [filter, setFilter] = useState("All");
  // const [tasks, setTasks] = useState([]);

  const [title, settitle] = useState("");
  const [project, setProject] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [assignedTo, setAssignedTo] = useState("");

  // const [projects, setProjects] = useState([]);


  // const filteredTasks = tasks.filter((task) => {
  const filteredTasks = tasks.filter((task) => {
    if (filter === "Completed") {
      return task.completed;
    }

    if (filter === "Pending") {
      return !task.completed;
    }

    return true;
  });


  const handleToggleTask = async (id) => {
    try {
      const task = tasks.find((task) => task._id === id);
      console.log("Received ID:", id);
      console.log("Found task:", task);
      console.log("All tasks:", tasks);

      const response = await updateTask(id, {
        ...task,
        completed: !task.completed,
      });
      // prevTasks mein wahi tasks honge jo state mein update hone se pehle the
      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          // yeha ager id mili tho response.data ma jo updated task hai vo return hoga and map
          //  new array create krta hai tho Map ki Help se ham setTask ke ander newUpadted Task Store Kra Denga .
          task._id === id ? response.data : task
        )
      );
    } catch (error) {
      alert("Failed to update task. Please try again.");
      console.log("Error updating task:", error.response?.data || error.message);
    }
  };

  // yeha tasks ko detch nhi krna ab bec ham abh taska ko ham Dashboard Content se la raha hai .

  // // BACKEND SE FETCHING TASKS
  // // axios calls ko mostly use effect ma hi likhata hai bec usse ham call sakha jasa hi page pr aaya ham . 
  // useEffect(() => {
  //   const fetchTasks = async () => {
  //     try {
  //       const response = await getTasks();
  //       setTasks(response.data);
  //     } catch (error) {
  //       console.log("Error fetching tasks:", error.message);
  //     }
  //   };

  //   fetchTasks();
  // }, []); //  jaa hi ye wala page open hoga ye use state run ho jayega .


  // Handle Add Task 
  /* 
  Frontend sends POST request
  Backend saves task in MongoDB
  Backend returns created task
  Frontend directly adds returned task to state */

  const handleAddTask = async (e) => {
    e.preventDefault();
    console.log("Title:", title);
    console.log("Project:", project);

    if (!title.trim()) {
      alert("Please enter task title");
      return;
    }

    if (!project) {
      alert("Please select a project");
      return;
    }
    try {
      const response = await createTask({
        title,
        project, // mera project ki id ja rhi hai yeha .
        priority,
        dueDate: dueDate || "No deadline",
        completed: false,
        assignedTo: assignedTo || null
      });

      setTasks((prevTasks) => [...prevTasks, response.data]);

      settitle("");
      setProject("");
      setPriority("Medium");
      setDueDate("");
      setAssignedTo("");
      console.log("Selected Project ID:", project);
    } catch (error) {
      console.log("Error creating task:", error.response?.data);
    }
  };


  const handleDeleteTask = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    try {
      await deleteTask(id);

      setTasks((prevTasks) =>
        prevTasks.filter((task) => task._id !== id)
      );
    } catch (error) {
      console.log(
        "Error deleting task:",
        error.response?.data || error.message
      );
    }
  };


  const handleSaveTask = async (id, newTitle) => {
    try {
      const task = tasks.find((task) => task._id === id);

      const response = await updateTask(id, {
        title: newTitle,
        project: task.project,
        priority: task.priority,
        dueDate: task.dueDate,
        completed: task.completed,
      });

      setTasks((prevTasks) =>
        prevTasks.map((task) =>
          task._id === id ? response.data : task
        )
      );
    } catch (error) {
      console.log(
        "Error updating task:",
        error.response?.data || error.message
      );
    }
  };


  // useEffect(() => {
  //   const fetchProjects = async () => {
  //     try {
  //       const response = await getProjects();
  //       setProjects(response.data);
  //     } catch (error) {
  //       console.log("Error fetching projects:", error.message);
  //     }
  //   };

  //   fetchProjects();
  // }, []);



  console.log("Selected Workspace:", selectedWorkspace);
  console.log("Workspace Members:", selectedWorkspace?.members);



  return (
    <div className="mt-5">
      {/* Create task form */}
      <form
        onSubmit={handleAddTask}   // Yeha Onsumbit Lagana Hota hai .
        className="mb-5 rounded-lg border border-border bg-white p-4"
      >
        <h4 className="font-heading font-semibold">
          Create a task
        </h4>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <input
            type="text"
            value={title}
            onChange={(e) => settitle(e.target.value)}
            placeholder="Task title"
            className="rounded-md border border-border px-3 py-2 text-sm outline-none focus:border-primary"
          />

          <select
            value={project}
            onChange={(e) => setProject(e.target.value)}
            className="rounded-md border border-border bg-white px-3 py-2 text-sm"
          >
            <option value="">Select Project</option>

            {projects.map((item) => (
              /* Yahan do alag cheezein hain:
- {item.name} → dropdown mein user ko project ka naam dikhega.
- value={item._id} → select karne par React state mein project ki ID save hogi. */
              /* Step 1: Browser selected option ki value read karta hai. */
              /* e.target.value = > // "101" => setProject("101"); => project = "101"; */
              <option key={item._id} value={item._id}>
                {item.name}
              </option>
            ))}
          </select>


          <select
            value={assignedTo}
            onChange={(e) => setAssignedTo(e.target.value)}
            className="rounded-md border border-border bg-white px-3 py-2 text-sm"
          >
            <option value="">Unassigned</option>

            {selectedWorkspace?.members?.map((member) => (
              <option key={member.user._id} value={member.user._id}>
                {member.user.name} ({member.role})
              </option>
            ))}
          </select>



          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="rounded-md border border-border bg-white px-3 py-2 text-sm outline-none focus:border-primary"
          >
            <option value="Low">Low priority</option>
            <option value="Medium">Medium priority</option>
            <option value="High">High priority</option>
          </select>

          <input
            type="date" // this is important 
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="rounded-md border border-border px-3 py-2 text-sm outline-none focus:border-primary"
          />
        </div>

        <button
          type="submit" // yeha type ko set krna hota hai . 
          className="mt-4 rounded-md bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-[#0129A3]"
        >
          + Add task
        </button>
      </form>


      {/* Task filters */}
      <div className="mb-4 flex gap-2">
        {["All", "Pending", "Completed"].map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setFilter(option)}
            className={`rounded-md px-3 py-2 text-sm ${filter === option
              ? "bg-primary text-white"
              : "border border-border bg-white text-[#444655]"
              }`}
          >
            {option}
          </button>
        ))}
      </div>

      {/* Task list */}
      <div className="flex flex-col gap-2">
        {filteredTasks.map((task) => (
          <TaskCard
            key={task._id}
            taskId={task._id}
            title={task.title}
            project={projects.find((item) => item._id === task.project)?.name || "Unknown Project"}
            priority={task.priority}
            dueDate={task.dueDate}
            completed={task.completed || false}
            onToggle={() => handleToggleTask(task._id)}
            onDelete={() => handleDeleteTask(task._id)}
            onSave={(newTitle) => handleSaveTask(task._id, newTitle)}
          />
        ))}
      </div>
    </div>
  );
}

export default TaskList;
