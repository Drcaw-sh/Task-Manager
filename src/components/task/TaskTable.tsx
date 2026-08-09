import type { Task } from "../../types/task"
import TaskRow from "./TaskRow"

type TaskTableProps = {
  tasks: Task[]
}

const TaskTable= ({tasks}: TaskTableProps) => {
  return (
    <div className="w-full">
      <table className="w-full text-left border border-gray-300
      border-collapse">
        <thead>
          <tr className="border-b border-gray-300 bg-gray-100
          [&>th]:px-3 [&>th]:py-2 [&>th]:text-sm
          [&>th:first-child]:border-r 
        [&>th:first-child]:border-gray-300">
            <th>Title</th>
            <th>Assignee</th>
            <th>Status</th>
            <th>Priority</th>
            <th>Due Date</th>
            <th>Labels</th>
          </tr>
        </thead>

        <tbody>
          {tasks.map((task) => (
            <TaskRow
            key={task.id}
            task={task} />
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default TaskTable