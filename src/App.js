import { BrowserRouter, Route, Routes } from "react-router-dom";
import EmployeeList from "./employees/EmployeeList";
import Navigation from "./template/Navigation";
import AddEmployee from "./employees/AddEmployee";
import EditEmployee from "./employees/EditEmployee";

function App() {
  return (
    <div className="container">
      <BrowserRouter>
        <Navigation />
        <Routes>
          <Route path="/" element={<EmployeeList />}/>
          <Route path="/add-employee" element={<AddEmployee />}/>
          <Route path="/edit-employee/:id" element={<EditEmployee />}/>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
