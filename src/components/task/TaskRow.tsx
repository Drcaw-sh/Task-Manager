import type { Task } from "../../types/task"
import { getDataFormat, getTaskAssignee, getTaskColumn, getTaskLabels } from "../../utils/taskUtils"
import Avatar from "../ui/Avatar"
import Badge from "../ui/Badge"

type TaskRowProps = {
    task: Task
}

const TaskRow = ({task}: TaskRowProps) => {

    const assignee = getTaskAssignee(task);

    const column = getTaskColumn(task);

    const dateFormat = getDataFormat(task.dueDate);

    const taskLabels = getTaskLabels(task)

  return (
    <tr className="border-b border-gray-300
    [&>td]:px-3 [&>td]:py-2 [&>td]:text-sm
    [&>td:first-child]:border-r 
    [&>td:first-child]:border-gray-300">
        <td>{task.title}</td>

        <td>
            {assignee && (
                <Avatar>
                    <div className="w-8 h-8 rounded-[50%] bg-fuchsia-400
                    flex justify-center items-center">
                        {assignee.name.charAt(0).toLocaleUpperCase()}
                    </div>
                </Avatar>
            )}
        </td>
    
        <td>{column && (
            <Badge key={column.id}>
                {column.title}
            </Badge>
        )}</td>

        <td>
            <Badge
            variant={task.priority}>
                {task.priority}
            </Badge>
        </td>

        <td>
            {dateFormat}
        </td>

        <td>
           {taskLabels.map((label) => (
            <Badge key={label.id}>
                {label.name}
            </Badge>
           ))}
        </td>
    </tr>
  )
}

export default TaskRow