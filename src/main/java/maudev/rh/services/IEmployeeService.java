package maudev.rh.services;

import maudev.rh.models.Employee;

import java.util.List;

public interface IEmployeeService {
    List<Employee> loadEmployee();
    Employee searchEmployeeById(Long id);
    Employee addEmploye(Employee employee);
    void deleteEmploye(Employee employee);
}
