
import './App.css';
import Goal from './components/Goal';
import Greeting from './components/Greeting';
import AiSearch from './components/AiSearch';
import Footer from './components/Footer';


function App() {
  

  return (  
    <>
      <div className="main">
        <div className="top-bar"> 
          <div className="greeting-wrapper">
            <Greeting />
          </div>
          <div className="goal">
            <Goal /> 
          </div> 
        </div>
        <div className="middle-section">
          <div className="ai-search">
            <AiSearch />
          </div>
          
        </div>
          <Footer seed={42} animate/>
      </div>
    </>
  )
}

export default App
