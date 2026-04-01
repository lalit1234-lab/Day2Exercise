
import './App.css'
import PropButton from './components/PropButton'
import ToggleBUtton from './components/ToggleButton'
import TextMirror from './components/TextMirror'
import HoverBox from './components/HoverBox'
import TrafficLight from './components/TrafficLight'
import TodoList from './components/TodoList'


function App() {


  return (
    <>
    <div className='base'>
      <PropButton label="Green" color="green"/>
      <PropButton label="Blue" color="blue" />
      <PropButton label="Red" color="red"/>
    </div>
    <ToggleBUtton/>
    <TextMirror/>
    <HoverBox/>
    <TrafficLight color="red" />
    <TodoList />

    </>
  )
}

export default App
