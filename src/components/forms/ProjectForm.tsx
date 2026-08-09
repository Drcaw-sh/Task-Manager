import { useForm } from "react-hook-form"
import type { ProjectFormData } from "../../types/projectFormData"
import Input from "../ui/Input";
import Textarea from "../ui/Textarea";
import Button from "../ui/Button";
import { useAppDispatch } from "../../store/hooks";
import type { Project } from "../../types/project";
import { addProject, updateProject } from "../../store/projectSlice";
import { useEffect } from "react";

interface ProjectFormProps {
  project?: Project;
  onClose: () => void;
}

const ProjectForm = ({project, onClose}: ProjectFormProps) => {

  const dispatch = useAppDispatch();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<ProjectFormData>();

  useEffect(() => {
    reset({
      name: project?.name ?? "",
      description: project?.description ?? "",
      startDate: project?.startDate ?? "",
      dueDate: project?.dueDate ?? ""
    })
  }, [project, reset])

  const onSubmit = (data: ProjectFormData) => {
    if(project) {
      dispatch(
        updateProject({
          ...project,
          ...data
        })
      );
    } else {
      dispatch(addProject(data));
    }

    onClose();
  }

  return (
    <div>
      <form className="space-y-4"
      onSubmit={handleSubmit(onSubmit)}>
        <Input label="Project name"
        error={errors.name?.message}
          {...register("name", {
            required: "Project name is required."
          })}
        />

        <Textarea label="Project description"
        error={errors.description?.message}
          {...register("description", {
            required: "Description is required."
          })}
        />

        <Input label="Project startdate"
        type="date"
        error={errors.startDate?.message}
          {...register("startDate", {
            required:"This field is required."
          })}
        />
    
        <Input label="Project dueDate"
        type="date"
        error={errors.dueDate?.message}
          {...register("dueDate", {
            required: "This field is required."
          })}
        />

        <Button type="submit">
          Submit
        </Button>
      </form>
    </div>
  )
}

export default ProjectForm