import './App.css'
import { useState } from 'react'
import { ModalButton } from './components/ModalButton/ModalButton'
import { Task } from './components/Task/Task'
import { Teams } from './components/Teams/Teams'
import { UserRegisterButton } from './components/UserRegister/UserRegisterButton'

function App() {
  const [taskRefreshKey, setTaskRefreshKey] = useState(0)
  const [selectedTeamId, setSelectedTeamId] = useState<number>()

  const handleTaskCreated = () => {
    setTaskRefreshKey((currentKey) => currentKey + 1)
  }

  return (
    <div className='Content-Container'>
      <div className='AppActions'>
        <UserRegisterButton/>
      </div>
      <div className='WorkspaceLayout'>
        <Teams selectedTeamId={selectedTeamId} onTeamChange={setSelectedTeamId}/>
        <div className='Content'>
          <Task refreshKey={taskRefreshKey} selectedTeamId={selectedTeamId}/>
          <ModalButton selectedTeamId={selectedTeamId} onTaskCreated={handleTaskCreated}/>
        </div>
      </div>
    </div>
  )
}

export default App
