function EmployeeList({ employees }) {
  return (
    <ul>
      {employees.map((employee) => (
        <li key={employee.id}>
          {employee.id} - {employee.name}
        </li>
      ))}
    </ul>
  );
}

export default EmployeeList;
