
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Projects from './pages/Projects'
import ProjectDetail from './pages/ProjectDetail'
import TaskList from './pages/TaskList' 
import { useAppSelector } from './store/hooks'
import { useEffect } from 'react'
import { saveProjects, saveTasks } from './utils/storage'

function App() {

  const projects = useAppSelector(
    (state) => state.project.projects
  );

  const tasks = useAppSelector(
    ((state) => state.task.tasks)
  );

  useEffect(() => {
    saveProjects(projects);
  }, [projects]);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks])

  return (
    <div>
    <Routes>
        <Route path='/projects' element={<Projects />}/>

        <Route path='/projects/:projectId' element={<ProjectDetail />}>
           <Route path='list' element={<TaskList />}/>
        </Route>  
    </Routes>
    </div>
  )
}

export default App
