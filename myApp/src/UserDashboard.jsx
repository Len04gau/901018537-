import React, { useState } from 'react';


export default function UserDashboard() {
  const [books, setBooks] = useState([
    { title: "The Alchemist", author: "Paulo Coelho", category: "Fiction", price: "150", quantity: "10" },
    { title: "Atomic Habits", author: "James Clear", category: "Self-Help", price: "200", quantity: "5" },
  ]);

  return (
    <div style={{ margin: '40px' }}>
      <h1 style={{ textAlign: 'center', color: '#333' }}>Available Books</h1>

      <table id="productTable" style={styles.table}>
        <thead>
          <tr style={styles.thead}>
            <th>Title</th>
            <th>Author</th>
            <th>Category</th>
            <th>Price</th>
            <th>Quantity</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book, index) => (
            <tr key={index}>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td>{book.category}</td>
              <td>{book.price}</td>
              <td>{book.quantity}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    backgroundColor: 'white'
  },
  thead: {
    backgroundColor: '#4CAF50',
    color: 'white'
  }
};
