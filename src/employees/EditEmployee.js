import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function EditEmployee() {
  const urlBase = "http://localhost:8080/rh-app/employees";

  let navigation = useNavigate();

  const { id } = useParams();

  const [employee, setEmployee] = useState({
    name: "",
    surname: "",
    salary: "",
  });

  const { name, surname, salary } = employee;

  useEffect(() => {
    loadEmployee();
  }, [])

  const loadEmployee = async () => {
    const response = await axios.get(`${urlBase}/${id}`)
    setEmployee(response.data);
  }

  const onInputChange = (e) => {
    //spread operator
    setEmployee({ ...employee, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    await axios.put(`${urlBase}/${id}`, employee);
    //Redirect to Home
    navigation("/");
  };

  return (
    <div className="container">
      <div className="container text-center" style={{ margin: "3vh" }}>
        <h3>Edit employee</h3>
      </div>
      <form onSubmit={(e) => onSubmit(e)}>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">
            Name
          </label>
          <input
            type="text"
            className="form-control"
            id="name"
            name="name"
            required={true}
            value={name}
            onChange={(e) => onInputChange(e)}
          />
        </div>
        <div className="mb-3">
          <label htmlFor="surname" className="form-label">
            Surname
          </label>
          <input
            type="text"
            className="form-control"
            id="surname"
            name="surname"
            value={surname}
            onChange={(e) => onInputChange(e)}
          />
        </div>
        <div className="mb-3">
          <label htmlFor="salary" className="form-label">
            Salary
          </label>
          <input
            type="number"
            className="form-control"
            id="salary"
            name="salary"
            value={salary}
            onChange={(e) => onInputChange(e)}
          />
        </div>
        <div className="text-center">
          <button type="submit" className="btn btn-warning btn-sm me-3">
            Save
          </button>
          <a href="/" className="btn btn-danger btn-sm me-3">
            Return
          </a>
        </div>
      </form>
    </div>
  );
}
