import { useState } from "react"
import ProjectCard from "../components/project/ProjectCard" 
import Button from "../components/ui/Button"
import { Plus } from "lucide-react"
import Modal from "../components/ui/Modal"
import ProjectForm from "../components/forms/ProjectForm"
import { useAppSelector } from "../store/hooks"
import { tasks } from "../data/taskMock"
import { calcProjectProgress } from "../utils/calcProjectProgress"
import { columns } from "../data/columnMock"

const Projects = () => {

  const [isOpen, setIsOpen] = useState(false);

  const projects = useAppSelector(
    (state) => state.project.projects
  )

  return (
    <div>
      <div className="flex flex-row justify-between items-center
      mx-auto w-[90%] my-8">
        <h1 className="text-xl md:text-2xl font-medium">
          Projects
        </h1>

        <div className="text-sm">
          <Button onClick={() => setIsOpen(true)}
          icon={Plus}>
            Add Project
          </Button>

          <Modal
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}>
            <ProjectForm 
            onClose={() => setIsOpen(false)}/>
          </Modal>
        </div>
      </div>

        <div className="flex flex-col justify-center gap-2
        mx-auto w-[90%] text-sm">
            {projects
            .filter((project) => !project.isArchived)
            .map((project) => {
              const projectTasks = tasks.filter((task) => task.projectId === project.id);

              const progress = calcProjectProgress(projectTasks, columns);

                return(
                  <ProjectCard 
                  key={project.id}

                  id={project.id}
                  title={project.name}
                  startDate={project.startDate}
                  isFavorite={project.isFavorite}
                  progress={progress}
                  isArchived={project.isArchived}/>
                )
})}
        </div>
    </div>
  )
}

export default Projects