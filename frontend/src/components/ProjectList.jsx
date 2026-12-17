
import ProjectCard from "./ProjectCard";

function ProjectList({ projects, onDelete, onEdit, onViewTasks , setProjects }) {





  // projects as a props 
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {projects.map((project) => (
        <ProjectCard
          key={project._id}
          projectId={project._id}
          name={project.name}
          description={project.description}
          status={project.status}
          progress={project.progress}
          onDelete={() => onDelete(project._id)}
          // onDelete(project._id) => handleDeleteProject("123"); // this is important to understand .
          onEdit={() => onEdit(project)} // edit ma pura project hi kyu bec edithandele ma hama ._id , name , description seb chaiya ma isliya project hi pass kr diya hai . 
          onViewTasks={() => onViewTasks(project)}
        />
      ))}
    </div>
  );
}

export default ProjectList;