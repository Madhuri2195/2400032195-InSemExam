import React, { useState } from "react";
import "./EmployeeTable.css";

const EmployeeTable = () => {
  // Predefined employee data
  const employees = [
    { name: "Alice", department: "HR", salary: 25000 },
    { name: "Bob", department: "Finance", salary: 30000 },
    { name: "Charlie", department: "IT", salary: 28000 },
    { name: "David", department: "Marketing", salary: 35000 },
    { name: "Eva", department: "Design", salary: 27000 },
  ];

  // State to store table data and sorting info
  const [tableData, setTableData] = useState(employees);
  const [sortConfig, setSortConfig] = useState({ column: null, direction: "asc" });

  // Function to sort table by column
  const sortByColumn = (column) => {
    let direction = "asc";
    if (sortConfig.column === column && sortConfig.direction === "asc") {
      direction = "desc";
    }

    const sorted = [...tableData].sort((a, b) => {
      if (a[column] < b[column]) return direction === "asc" ? -1 : 1;
      if (a[column] > b[column]) return direction === "asc" ? 1 : -1;
      return 0;
    });

    setTableData(sorted);
    setSortConfig({ column, direction });
  };

  // Function to show arrow icon in header
  const getSortArrow = (column) => {
    if (sortConfig.column === column) {
      return sortConfig.direction === "asc" ? " ↑" : " ↓";
    }
    return "";
  };

  return (
    <div className="table-wrapper">
      <h2>Employee Records</h2>
      <table>
        <thead>
          <tr>
            <th onClick={() => sortByColumn("name")}>
              Name{getSortArrow("name")}
            </th>
            <th onClick={() => sortByColumn("department")}>
              Department{getSortArrow("department")}
            </th>
            <th onClick={() => sortByColumn("salary")}>
              Salary{getSortArrow("salary")}
            </th>
          </tr>
        </thead>
        <tbody>
          {tableData.map((emp, index) => (
            <tr key={index}>
              <td>{emp.name}</td>
              <td>{emp.department}</td>
              <td>{emp.salary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeeTable;
