import './App.css'
import { useState } from 'react'
import { ModalButton } from './components/ModalButton/ModalButton'
import { Task } from './components/Task/Task'
import { Teams } from './components/Teams/Teams'

function App() {
  const [taskRefreshKey, setTaskRefreshKey] = useState(0)

  const handleTaskCreated = () => {
    setTaskRefreshKey((currentKey) => currentKey + 1)
  }

  return (
    <div className='Content-Container'>
        <Teams/>
      <div className='Content'>
        <Task refreshKey={taskRefreshKey}/>
        <ModalButton onTaskCreated={handleTaskCreated}/>
      </div>
    </div>
  )
}

export default App
