import "./App.css";
import Alert from "./components/Alert";
import errorIcon from "./assets/icons/frown.svg";
import warningIcon from "./assets/icons/alert-triangle.svg";
import infoIcon from "./assets/icons/alert-circle.svg";
import successIcon from "./assets/icons/check-circle.svg";

function App() {
  return (
    <div className="App">
      <div className="button-components-section">
        {/* Render ตัว Button 2 แบบ */}
      </div>
    
      <div className="alert-components-section">
      <Alert
          bgColor="#F9C8C8"
          icon={errorIcon}
          text="This is error alert box"
        />
        <Alert
          bgColor="#F9D9C8"
          icon={warningIcon}
          text="This is a warning alert box"
        />
        <Alert
          bgColor="#F9EBC8"
          icon={infoIcon}
          text="This is an info alert box"
        />
        <Alert
          bgColor="#CEF7CD"
          icon={successIcon}
          text="This is a success alert box"
        />
      </div>
    </div>
  );
}

export default App;
