import logo from './logo.svg';
import './App.css';
import MainComponent from './component';
import "bootstrap/dist/css/bootstrap.min.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <div className="App">
      <MainComponent />
      <ToastContainer 
        position="top-right"
        autoClose={2000}
        pauseOnHover
        theme="colored"
      />
    </div>
  );
}

export default App;
