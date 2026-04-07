import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import { Dashboard } from "./Dashboard";
import { Detail } from "./components/Detail";

function App() {
  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/:id" element={<Detail />} />
      </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
