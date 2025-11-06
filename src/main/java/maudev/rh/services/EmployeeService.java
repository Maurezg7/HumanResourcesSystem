package maudev.rh.services;

import maudev.rh.models.Employee;
import maudev.rh.repository.EmployeeRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EmployeeService implements IEmployeeService{
    @Autowired
    private EmployeeRepository employeeRepository;

    @Override
    public List<Employee> loadEmployee() {
        return employeeRepository.findAll();
    }

    @Override
    public Employee searchEmployeeById(Long id) {
        Employee employee = employeeRepository.findById(id).orElse(null);
        return employee;
    }

    @Override
    public Employee addEmploye(Employee employee) {
        return employeeRepository.save(employee);
    }

    @Override
    public void deleteEmploye(Employee employee) {
        employeeRepository.delete(employee);
    }
}
