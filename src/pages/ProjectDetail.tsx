import { NavLink, Outlet, useNavigate, useParams } from "react-router-dom"
import Button from "../components/ui/Button";
import { ChevronLeft } from "lucide-react"
import { useState } from "react";
import Modal from "../components/ui/Modal";
import ProjectForm from "../components/forms/ProjectForm";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import TaskForm from "../components/forms/TaskForm";
import { SquarePen } from "lucide-react";
import { Plus } from "lucide-react";
import { Trash  } from "lucide-react"
import { removeProject } from "../store/projectSlice";


const ProjectDetail = () => {

  const dispatch = useAppDispatch()

  const [projectModalOpen, setProjectModalOpen] = useState(false);

  const [taskModalOpen, setTaskModalOpen] = useState(false);

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const { projectId } = useParams();

  const navigate = useNavigate();

  const projects = useAppSelector(
    (state) => state.project.projects
  )

  const project = projects.find((project) => (
    project.id === projectId
  ))

  if(!project) {
    return <div>Project not found</div>
  }

  const handleDelete = () => {
    dispatch(removeProject(project.id));

    setDeleteModalOpen(false);

    navigate("/projects")
  }

  return (
    <div>
      <div className="w-[90%] mx-auto my-6 
      flex flex-col justify-center items-start gap-2">

          <div className="w-full grid grid-cols-2 gap-4 content-center">
            
              <button className="p-0"
              onClick={() => navigate("/projects")}>
                <ChevronLeft />
              </button>
            
              
            

            <div className="grid grid-cols-2 justify-self-end content-center gap-1
            w-68">
              
              <div>
                <Button onClick={() => setProjectModalOpen(true)}
                icon={SquarePen}>
                  Edit Project
                </Button>
              </div>

              <div>
                <Button onClick={() => setDeleteModalOpen(true)}
                  icon={Trash}>
                  Delete Project
                </Button>
              </div>

            </div>

            <div>
              <Modal isOpen={deleteModalOpen}
              onClose={() => setDeleteModalOpen(false)}>
                <h2 className="font-semibold text-shadow-md mb-5">
                  Delete Project
                </h2>

                <p className="text-sm text-gray-600 mb-5">
                  Are you sure you want to delete this project?
                  All tasks in this project will also be deleted.
                </p>

                <div className="flex flex-col gap-3">
                  <div>
                    <Button onClick={() => setDeleteModalOpen(false)}>
                      Cancel
                    </Button>
                  </div>

                  <div>
                    <Button onClick={handleDelete}>
                      Delete
                    </Button>
                  </div>
                </div>
              </Modal>
            </div>

            <div>
              <Modal
              isOpen={projectModalOpen}
              onClose={() => setProjectModalOpen(false)}>
                <ProjectForm 
                project={project}
                onClose={() => setProjectModalOpen(false)}/>
              </Modal>
            </div>
          </div>

          <h1 className="text-xl">
            <b>{project.name}</b>
          </h1>

        <p className="text-md">
          {project.description}
        </p>

        <h4 className="text-xs text-gray-500">
          Due: {project.dueDate}
        </h4>
      </div>  
      
      <div className="w-[90%] mx-auto flex flex-row justify-between items-center">
        <nav>
          <NavLink to="list">List</NavLink>
        </nav>
        
        <div>
          <Button onClick={() => setTaskModalOpen(true)}
            icon={Plus}>
            Add Task
         </Button>

         <Modal
         isOpen={taskModalOpen}
         onClose={() => setTaskModalOpen(false)}>
          <TaskForm projectId={projectId!}
          onClose={() => setTaskModalOpen(false)}/>
         </Modal>
        </div>
      </div>

      <Outlet />
    </div>
  )
}

export default ProjectDetail