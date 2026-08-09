import { useParams } from "react-router-dom"
import TaskTable from "../components/task/TaskTable";
import Input from "../components/ui/Input";
import Select from "../components/ui/Select";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { setPriority, setSearch, setSortBy, type PriorityFilter, type SortOptions } from "../store/taskFilterSlice";
import TaskCard from "../components/task/TaskCard";

const TaskList = () => {

  const dispatch = useAppDispatch()

  const tasks = useAppSelector(
    (state) => state.task.tasks
  )

  const { search, priority, sortBy } = useAppSelector(
  (state) => state.taskFilter
  );

  const { projectId } = useParams();

   const projectTasks = tasks.filter((task) => (
    task.projectId === projectId
  ))

  const searchedTasks = projectTasks.filter((task) => (
    task.title.toLowerCase().includes(search.toLowerCase())
  ))

  const filteredTasks = searchedTasks.filter((task) => {
    if(priority === "all") {
      return true;
    }

    return task.priority === priority;
  })

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    switch (sortBy) {
      case "dueDateAsc":
        return (
          new Date(a.dueDate).getTime() -
          new Date(b.dueDate).getTime()
        );

        case "dueDateDesc":
          return (
            new Date(b.dueDate).getTime() -
            new Date(a.dueDate).getTime()
          );

          case "none":
          default:
            return 0;
    }
  })

  return (
    <div className="w-full">
      <div className="flex flex-row justify-between items-center 
      w-[90%] mx-auto my-6">
        <h2 className="text-lg font-bold">Tasks</h2>
        <div className="flex flex-row justify-center items-center
        w-32 sm:w-48 md:w-64">
          <div>
            <Input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => dispatch(setSearch(e.target.value))} />
          </div>

          <div>
            <Select 
            value={priority}
            onChange={(e) => dispatch((setPriority(e.target.value as PriorityFilter)))} >
              <option value="all">All</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
          </Select>
          </div>

          <div>
            <Select
            value={sortBy}
            onChange={(e) => dispatch(setSortBy(e.target.value as SortOptions))}>
              <option value="none">None</option>
              <option value="dueDateAsc">Soonest</option>
              <option value="dueDateDesc">Latest</option>
          </Select>
          </div>
        </div>
      </div>

      <div className="w-[90%] mx-auto hidden md:block">
        <TaskTable tasks={sortedTasks}/>
      </div>

      <div className="md:hidden w-[90%] mx-auto
      flex flex-col gap-4 mb-10">
        {sortedTasks.map((task) => (
          <TaskCard key={task.id}
          task={task} />
        ))}
      </div>
    </div>
  )
}

export default TaskList