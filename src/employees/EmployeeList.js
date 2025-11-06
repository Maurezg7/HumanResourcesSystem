import React, { useEffect, useState } from "react";
import { NumericFormat } from "react-number-format";
import axios from "axios";
import { Link } from "react-router-dom";

export default function EmployeeList() {
  const urlBase = "http://localhost:8080/rh-app/employees";

  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    const response = await axios.get(urlBase);
    console.log("Result load employees.");
    console.log(response.data);
    setEmployees(response.data);
  };

  const deleteEmployee = async (id) => {
    await axios.delete(`${urlBase}/${id}`);
    loadEmployees();
  }

  return (
    <div className="container">
      <div className="container text-center" style={{ margin: "3vh" }}>
        <h3>Human Resources System</h3>
      </div>
      <table className="table table-striped table-hover align-middle">
        <thead className="table-dark">
          <tr>
            <th scope="col">ID</th>
            <th scope="col">Name</th>
            <th scope="col">Surname</th>
            <th scope="col">Salary</th>
            <th scope="col">Settings</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee, i) => (
            <tr key={i}>
              <th scope="row">{employee.idEmployee}</th>
              <td>{employee.name}</td>
              <td>{employee.surname}</td>
              <td>
                <NumericFormat value={employee.salary}
                displayType={'text'}
                thousandSeparator=',' prefix={'$'}
                decimalScale={2} fixedDecimalScale/>
              </td>
              <td>
                <div className="text-center">
                  <Link to={`/edit-employee/${employee.idEmployee}`} className="btn btn-warning btn-sm me-3">Edit</Link>
                  <button onClick={() => deleteEmployee(employee.idEmployee)} className="btn btn-danger btn-sm">Delete</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
