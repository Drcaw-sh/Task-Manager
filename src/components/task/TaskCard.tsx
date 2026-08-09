import type { Task } from "../../types/task"
import { getDataFormat, getTaskAssignee, getTaskLabels } from "../../utils/taskUtils"
import Avatar from "../ui/Avatar"
import Badge from "../ui/Badge"

type TaskCardProps = {
    task: Task
}

const TaskCard = ({task}: TaskCardProps) => {

    const assignee = getTaskAssignee(task);

    const dateFormat = getDataFormat(task.dueDate);

    const taskLabels = getTaskLabels(task)


  return (
    <div className="rounded-xl boreder border-gray-400
    bg-white p-4 shadow-sm w-full">
        <div className="flex items-start justify-between gap-3">
            <h3 className="font-semibold text-gray-900">
                {task.title}
            </h3>

            <Badge variant={task.priority}>
                {task.priority}
            </Badge>
        </div>

        <div className="mt-4 flex items-center justify-between">
            {assignee && 
            <Avatar>
                <div className="w-8 h-8 rounded-[50%] bg-fuchsia-400
                    flex justify-center items-center">
                        {assignee.name.charAt(0).toLocaleUpperCase()}
                    </div>
            </Avatar>
            }           

            <h4 className="text-sm text-gray-500">
                {dateFormat}
            </h4>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
            {taskLabels.map((label) => (
                <Badge key={label.id}>
                    {label.name}
                </Badge>
            ))}
        </div>
    </div>
  )
}

export default TaskCard