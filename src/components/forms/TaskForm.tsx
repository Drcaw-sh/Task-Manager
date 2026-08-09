import { useForm } from "react-hook-form";
import type { TaskFormData } from "../../types/taskFormData";
import Input from "../ui/Input"
import Textarea from "../ui/Textarea";
import Select from "../ui/Select";
import { tasks } from "../../data/taskMock";
import { columns } from "../../data/columnMock";
import { users } from "../../data/userMock";
import { labels } from "../../data/labelMock";
import type { Task } from "../../types/task";
import { useEffect } from "react";
import { useAppDispatch } from "../../store/hooks";
import { addTask, updateTask } from "../../store/taskSlice";
import MultiSelect from "../ui/MultiSelect";
import { taskFormDefaults } from "../../utils/taskFormDefaults";
import Button from "../ui/Button";

interface TaskFormProps {
    task?: Task;
    projectId?: string;
    onClose: () => void;
}

const TaskForm = ({task, projectId, onClose}: TaskFormProps) => {

    const dispatch = useAppDispatch();

    const {
        register,
        handleSubmit,
        reset,
        watch,
        setValue,
        formState: { errors }
      } = useForm<TaskFormData>({
        defaultValues: taskFormDefaults
      });

      useEffect(() => {
        if(task && users.length && columns.length) {
            reset({
                title: task.title ?? "",
                description: task.description ?? "",
                columnId: task.columnId ?? "",
                priority: task.priority ?? "",
                assigneeId: task.assigneeId ?? "",
                startDate: task.startDate ?? "",
                dueDate: task.dueDate ?? "",
                labelIds: task.labelIds ?? "",
                dependencies: task.dependencies ?? ""
            })
        }
      }, [task, users, columns])

      const onSubmit = (data: TaskFormData) => {
        if(task) {
            dispatch(
                updateTask({
                 id: task.id,
                 data
                })
            );
        } else {
            dispatch(addTask({
                projectId: projectId!,
                data
            }));
        }

        onClose();
      }

      const dependenciesOptions = tasks.filter((t) => t.id !== task?.id)
      .map((t) => ({
        id: t.id,
        title: t.title
      }))

      const selectedLabels = watch("labelIds")

      const selectedDependencies = watch("dependencies")

  return (
    <div>
        <form className="space-y-4"
        onSubmit={handleSubmit(onSubmit)}>
            <Input label="Task Title"
            error={errors.title?.message}
            {...register("title", {
                required: "Title is required."
            })}/>

            <Textarea label="Task Description"
            error={errors.description?.message}
            {...register("description", {
                required: "Description is required."
            })}/>

            <div className="grid grid-cols-2 gap-4">
                <Select label="Statu"
                error={errors.columnId?.message}
                {...register("columnId", {
                    required: "This field is required."
                })}>
                    {columns.map((column) => (
                        <option key={column.id}

                        value={column.id}>
                            {column.title}
                        </option>
                    ))}
                </Select>

                <Select label="Task Priority"
                error={errors.priority?.message}
                {...register("priority", {
                    required: "This field is required."
                })}>
                        <option value="high">High</option>
                        <option value="medium">Medium</option>
                        <option value="low">Low</option>
                </Select>

                <Select label="Assignee"
                error={errors.assigneeId?.message}
                {...register("assigneeId", {
                    required: "This field is required."
                })}>
                        {users.map((user) => (
                        <option key={user.id}
                    
                        value={user.id}>
                            {user.name}
                        </option>
                    ))}
                </Select>
            
                <Input label="Task Startdate"
                type="date"
                error=""
                {...register("startDate", {
                    required: "This field is required."
                })}/>

                <Input label="Task Duedate"
                type="date"
                error=""
                {...register("dueDate", {
                    required: "This field is required."
                })}/>
    </div>

           <MultiSelect
           options={labels.map((label) => ({
            id: label.id,
            title: label.name
           }))}
           
           value={selectedLabels}
           onChange={(ids) => setValue("labelIds", ids)}
           placeholder="Select labels..."/>

           <MultiSelect
           options={dependenciesOptions}
           value={selectedDependencies ?? []}
           onChange={(ids) => setValue("dependencies", ids)}
           placeholder="Search dependency..."/>

           <Button type="submit">
            Submit
           </Button>
        </form>
    </div>
  )
}

export default TaskForm