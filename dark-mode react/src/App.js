import "./App.css";
import About from "./components/About";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Alert from "./components/Alert";
import Form from "./components/Form";
import TextForm from "./components/TextForm";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App(props) {
  const [mode, setMode] = useState("light");
  const [text, setText] = useState("dark");
  const [btn, setBtn] = useState("Enable Dark Mode");
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({ 
      msg: message,
      type: type,
    });
    setTimeout(() => {
      setAlert(null);
    }, 1500);
  };

  const toggleStyle = () => {
    if (mode == "light" && text == "dark") {
      setMode("dark");
      setText("light");
      setBtn("Enable light Mode");
      document.body.style.backgroundColor = "#042743";
      showAlert("Success: ", "Light mode is disabled");
      document.title = "TextUtils - Dark Mode";
    } else {
      setMode("light");
      setText("dark");
      setBtn("Enable Dark Mode");
      document.body.style.backgroundColor = "white";
      showAlert("Success: ", "Dark mode is disabled");
      document.title = "TextUtils - Light Mode";
    }
  };
  return (
    <Router>
      <div>
        <Navbar mode={mode} text={text} toggleStyle={toggleStyle} btn={btn} />
        <Alert alert={alert} mode={mode} />

        <Routes>
          <Route
            path="/"
            element={
              <About mode={mode} text={text} toggleStyle={toggleStyle} />
            }
          ></Route>
          <Route
            path="/form"
            element={<Form mode={mode} text={text} toggleStyle={toggleStyle} />}
          >
            {" "}
          </Route>
          <Route
            path="/text"
            element={
              <TextForm mode={mode} text={text} toggleStyle={toggleStyle} />
            }
          >
            {" "}
          </Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;
