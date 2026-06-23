import EmployeeList from "./components/EmployeeList";

function App() {
  const employees = [
    { id: 1, name: "Arun" },
    { id: 2, name: "Priya" },
    { id: 3, name: "Rahul" },
  ];

  return (
    <div>
      <h1>Employee Directory</h1>

      <EmployeeList employees={employees} />
    </div>
  );
}

export default App;
