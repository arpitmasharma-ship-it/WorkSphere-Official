import { useState, useEffect } from "react";
import SectionHeading from "./SectionHeading";
import ProjectList from "./ProjectList";
import { createProject, deleteProject, updateProject } from "../../api/projectApi.js";
import { getTasksByProject } from "../../api/taskApi.js";


function ProjectSection({ projects, setProjects, selectedWorkspace, }) {


  const [modalOpen, setModalOpen] = useState(false);
  const [projectName, setProjectName] = useState("");
  const [projectDescription, setProjectDescription] = useState("");
  const [search, setSearch] = useState("");
  // Projects 
  // const [projects, setProjects] = useState([]);

  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [editName, setEditName] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [selectedProject, setSelectedProject] = useState(null); //Jab user kisi project par View Tasks click karega, toh us project ka complete data is state mein store hoga. 
  const [projectTasks, setProjectTasks] = useState([]);
  // create project handle 
  async function handleCreateProject(e) {
    e.preventDefault();

    if (!projectName.trim()) {
      return;
    }

    if (!selectedWorkspace) {
      console.log("Please select a workspace first.");
      return;
    } // Why? Project ko workspace ke bina create nahi kar sakte, kyunki backend mein workspace required hai.

    try {
      const response = await createProject({
        name: projectName.trim(),
        description: projectDescription.trim(),
        status: "Planning",
        progress: 0,
        workspace: selectedWorkspace._id,
      });
      // prevProjects  => ye modify hone se phele wala data hai ..
      setProjects((prevProjects) => [
        ...prevProjects, // purna wala projects ko mena save kiya .
        response.data,
      ]);

      setProjectName("");
      setProjectDescription("");
      setModalOpen(false);

      console.log("Create Project button clicked");
      console.log("Selected Workspace:", selectedWorkspace);
    } catch (error) {
      console.log(
        "Error creating project:",
        error.response?.data || error.message
      );
    }
  }



  // YEha Projects ko fetch nhi krna bec ham projects ko Dashboard Content se le rah ahai isliya . => bec Statics ko Update krna ka liya hama refresh na krna padea .

  // // Fetching the Projects from the backend 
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

  // .filter() — creates a new array containing only matching projects.
  // search filtered Projects 
  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(search.toLowerCase())
  );

  // Handel Delete Project 
  async function handleDeleteProject(id) {
    // this confrim logic is good to understand . 
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await deleteProject(id);

      setProjects((prevProjects) =>
        prevProjects.filter((project) => project._id !== id)
      );


      /* 
        - selectedProject?._id check karta hai ki koi project selected hai ya nahi.
        - === id check karta hai ki delete hone wala project wahi selected project hai ya nahi.
         Agar same hai, toh selected project aur uske tasks screen se clear ho jayenge. */
      // esse ye problem solve hogi ki mano mena kishi project ka viewTask khola and then mena usse project ko delete kr diya fir bhi us deleted project ke task waha show hota ahi ye issue solve krna ka liya .
      if (selectedProject?._id === id) {
        setSelectedProject(null);
        setProjectTasks([]);
      }
    } catch (error) {
      console.log(
        "Error deleting project:",
        error.response?.data || error.message
      );
    }
  }

  // Handle Edit 
  function handleEditProject(project) {
    setEditingProject(project);

    setEditName(project.name || "");
    setEditDescription(project.description || "");

    setEditModalOpen(true);
  }

  // Handle Update 
  async function handleUpdateProject(e) {
    e.preventDefault();

    if (!editName.trim()) {
      return;
    }

    try {
      const response = await updateProject(editingProject._id, {
        name: editName.trim(),
        description: editDescription.trim(),
      });

      setProjects((prevProjects) =>
        prevProjects.map((project) =>
          project._id === editingProject._id
            ? response.data
            : project
        )
      );

      if (selectedProject?._id === editingProject._id) {
        setSelectedProject(response.data);
      }

      setEditModalOpen(false);
      setEditingProject(null);
    } catch (error) {
      console.log(
        "Error updating project:",
        error.response?.data || error.message
      );
    }
  }

  // Handle View Task 
  async function handleViewTasks(project) {
    setSelectedProject(project); // yeha se selected Project aa Gaya . 

    try {
      const response = await getTasksByProject(project._id); // yeha se us project ke Tasks AA gaya .

      setProjectTasks(response.data);
    } catch (error) {
      console.log(
        "Error fetching project tasks:",
        error.response?.data || error.message
      );
    }
  }

  return (
    <section className="mt-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <SectionHeading
          title="My projects"
          description="Overview of the projects you're working on."
        />

        <button
          type="button"
          onClick={() => setModalOpen(!modalOpen)}
          className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-[#0129A3]"
        >
          + Create project
        </button>
      </div>


      {/* Search Project by name  */}
      <div>

        {/* Search projects */}
        <div className="mt-5 mb-5">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects..."
            className="w-full max-w-sm rounded-md border border-border bg-white px-3 py-2 text-sm outline-none focus:border-primary"
          />
        </div>

        <ProjectList projects={filteredProjects} setProjects={setProjects} onDelete={handleDeleteProject} onEdit={handleEditProject} onViewTasks={handleViewTasks}
        />

        {/* This is Important Here . */}
        {/* selectedProject null hai → heading show nahi hogi. */}
        {selectedProject && (
          <div className="mt-8">
            <h2 className="mb-5 text-xl font-semibold">
              Tasks of {selectedProject.name}
            </h2>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {projectTasks.map((task) => (
                <div
                  key={task._id}
                  className="rounded-lg border border-border bg-white p-4"
                >
                  <h3 className="font-semibold">{task.title}</h3>

                  <p className="mt-2 text-sm">
                    Priority: {task.priority}
                  </p>

                  <p className="mt-1 text-sm">
                    Due Date: {task.dueDate}
                  </p>

                  <p className="mt-1 text-sm">
                    Status: {task.completed ? "Completed" : "Pending"}
                  </p>
                </div>
              ))}
            </div>

            {projectTasks.length === 0 && (
              <p className="text-sm text-gray-500">
                No tasks found for this project.
              </p>
            )}
          </div>
        )}



      </div>

      {/* Create project modal */}
      {/* modalOpen => yeha iska mtlb ye hai ki jasa hi mere modelopen true ho vasa hi ye div show kra do . */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-lg bg-white p-6">
            <h2 className="font-heading text-xl font-semibold">
              Create project
            </h2>

            <p className="mt-2 text-sm text-[#747686]">
              Create a new project in your workspace.
            </p>

            <form onSubmit={handleCreateProject} className="mt-6 space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  Project name
                </label>
                <input
                  type="text"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  placeholder="Enter project name"
                  className="w-full rounded-md border border-border px-3 py-2 outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  Description
                </label>
                <textarea
                  value={projectDescription}
                  onChange={(e) => setProjectDescription(e.target.value)}
                  placeholder="Enter project description"
                  rows="3"
                  className="w-full resize-none rounded-md border border-border px-3 py-2 outline-none focus:border-primary"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-md border border-border px-4 py-2 text-sm"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-white"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}


      {editModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <form
            onSubmit={handleUpdateProject}
            className="w-full max-w-md rounded-lg bg-white p-6"
          >
            <h2 className="mb-4 text-xl font-semibold">
              Edit Project
            </h2>

            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              placeholder="Project Name"
              className="mb-3 w-full rounded border p-2"
            />

            <textarea
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              placeholder="Project Description"
              className="mb-4 w-full rounded border p-2"
            />

            <div className="flex flex-col gap-5"  >
              <button type="submit">
                Update Project
              </button>

              <button
                type="button"
                onClick={() => setEditModalOpen(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}

export default ProjectSection;