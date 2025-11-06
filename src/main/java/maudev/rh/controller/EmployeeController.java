package maudev.rh.controller;

import maudev.rh.exception.ResourceNotFoundException;
import maudev.rh.models.Employee;
import maudev.rh.services.IEmployeeService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
//http://localhost:8080/rh-app/employees
@RequestMapping("rh-app")
@CrossOrigin(value = "http://localhost:3000")
public class EmployeeController {
    private static final Logger logger = LoggerFactory.getLogger(EmployeeController.class);

    @Autowired
    private IEmployeeService employeeService;

    //http://localhost:8080/rh-app/employees
    @GetMapping("/employees")
    public List<Employee> getEmployees(){
        List<Employee> employees = this.employeeService.loadEmployee();
        employees.forEach(employee -> {
            logger.info(employee.toString());
        });
        return employees;
    }

    @PostMapping("/employees")
    public Employee addEmployee(@RequestBody Employee employee){
        logger.info("Employee to add: " + employee);
        return employeeService.addEmploye(employee);
    }

    @GetMapping("/employees/{id}")
    public ResponseEntity<Employee> getEmployeeById(
        @PathVariable Long id
    ){
        Employee employee = employeeService.searchEmployeeById(id);
        if(employee == null){
            throw new ResourceNotFoundException("The employee was not found by id: " + id);
        }else{
            return ResponseEntity.ok(employee);
        }
    }

    @PutMapping("/employees/{id}")
    public ResponseEntity<Employee> updateEmployee(
            @PathVariable Long id,
            @RequestBody Employee employee
    ){
        Employee employee1 = employeeService.searchEmployeeById(id);
        if (employee1 == null) {
            throw new ResourceNotFoundException("The employee was not found by id: " + id);
        }else{
            employee1.setName(employee.getName());
            employee1.setSurname(employee.getSurname());
            employee1.setSalary(employee.getSalary());
            employeeService.addEmploye(employee);
            return ResponseEntity.ok(employee1);
        }
    }

    @DeleteMapping("/employees/{id}")
    public ResponseEntity<Map<String, Boolean>> deleteEmployee(
            @PathVariable Long id
    ){
        Employee employee = employeeService.searchEmployeeById(id);
        if (employee == null) {
            throw new ResourceNotFoundException("The employee was not found by id: " + id);
        }else {
            employeeService.deleteEmploye(employee);
            Map<String, Boolean> response = new HashMap<>();
            response.put("Eliminated", Boolean.TRUE);
            return ResponseEntity.ok(response);
        }
    }
}
