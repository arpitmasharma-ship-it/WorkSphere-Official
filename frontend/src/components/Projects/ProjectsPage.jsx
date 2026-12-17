
  import ProjectSection from "../ProjectSection";
  import { useOutletContext } from "react-router-dom";

  function ProjectsPage() {
    const {
      projects,
      setProjects,
      selectedWorkspace,
    } = useOutletContext();

    return (
      <main className="mx-auto w-full max-w-[1440px] p-6">
        <ProjectSection
          projects={projects}
          setProjects={setProjects}
          selectedWorkspace={selectedWorkspace}
        />
      </main>
    );
  }

  export default ProjectsPage;
