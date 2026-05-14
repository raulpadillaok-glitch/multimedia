import ColorHarmonizer from "./components/ColorHarmonizer"
import ContrastChecker from "./components/ContrastCheker"
import DynamicShapes from "./components/DynamicShapes"

function App() {
  
  return (
    <div className="App">
      <h1>Color Tools</h1>
      <ColorHarmonizer />
      <hr />
      <ContrastChecker />
      <hr />
      <DynamicShapes />
    </div>
  )
}

export default App
