// List.jsx
import React from "react";
import "./List.css";

function List() {
  // 1. List Rendering Introduction (Explanation in Comment)
  // React renders lists using the map() method, which transforms each item in an array
  // into a JSX element. Each item should have a unique "key" for efficient updates.

  // 2. Basic List Rendering
  const numbers = [1, 2, 3, 4, 5];

  // 3. List with Keys
  const names = ["Alice", "Bob", "Charlie"];

  // 4. List of Objects
  const users = [
    { id: 1, name: "Hanvika", age: 20 },
    { id: 2, name: "Sara", age: 28 },
    { id: 3, name: "Padma", age: 27 },
  ];

  // 5. List with Inline Styling
  const fruits = [
    { id: 1, name: "Apple", color: "red" },
    { id: 2, name: "Banana", color: "gold" },
    { id: 3, name: "Grapes", color: "purple" },
  ];

  // 6. Conditional Rendering with &&
  const isLoggedIn = true;

  return (
    <div className="list-container">

      {/* Conditional Rendering */}
      {isLoggedIn && <h2>Hello, User!</h2>}

      <h3>Basic List Rendering (Numbers)</h3>
      <ul>
        {numbers.map((num, index) => (
          <li key={index}>{num}</li>
        ))}
      </ul>

      <h3>List with Keys (Names)</h3>
      <ul>
        {names.map((name, index) => (
          <li key={index}>{name}</li>
        ))}
      </ul>

      <h3>List of Objects (Users)</h3>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} - Age: {user.age}
          </li>
        ))}
      </ul>

      <h3>Inline Styling (Fruits with Colors)</h3>
      <ul>
        {fruits.map((fruit) => (
          <li
            key={fruit.id}
            style={{ color: fruit.color, fontWeight: "bold" }}
          >
            {fruit.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default List;
