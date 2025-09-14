import React, { useState } from 'react';
 
export default function ManagerDashboard() {
  const [books, setBooks] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    category: '',
    price: '',
    quantity: ''
  });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setBooks([...books, { ...formData }]);
    setFormData({ title: '', author: '', category: '', price: '', quantity: '' });
  };

  const handleDelete = (index) => {
    const updated = [...books];
    updated.splice(index, 1);
    setBooks(updated);
  };

  const handleEditToggle = (index) => {
    const row = document.getElementById(`row-${index}`);
    const isEditing = row.getAttribute("data-editing") === "true";

    row.querySelectorAll('td[contenteditable]').forEach((td) => {
      td.setAttribute("contenteditable", isEditing ? "false" : "true");
    });

    const btn = row.querySelector('.edit-btn');
    btn.textContent = isEditing ? "Edit" : "Save";
    row.setAttribute("data-editing", isEditing ? "false" : "true");
  };

  return (
    <div style={{ margin: '40px' }}>
      <h1 style={{ textAlign: 'center', color: '#333' }}>Bookstore Inventory</h1>

      <form id="productForm" onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          id="title"
          placeholder="Book Title"
          required
          value={formData.title}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          type="text"
          id="author"
          placeholder="Author"
          value={formData.author}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          type="text"
          id="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          type="number"
          id="price"
          placeholder="Price"
          required
          value={formData.price}
          onChange={handleChange}
          style={styles.input}
        />
        <input
          type="number"
          id="quantity"
          placeholder="Quantity"
          required
          value={formData.quantity}
          onChange={handleChange}
          style={styles.input}
        />
        <button type="submit" style={styles.addBtn}>Add Product</button>
      </form>

      <table id="productTable" style={styles.table}>
        <thead>
          <tr style={styles.thead}>
            <th>Title</th>
            <th>Author</th>
            <th>Category</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {books.map((book, index) => (
            <tr key={index} id={`row-${index}`} data-editing="false">
              <td contentEditable={false}>{book.title}</td>
              <td contentEditable={false}>{book.author}</td>
              <td contentEditable={false}>{book.category}</td>
              <td contentEditable={false}>{book.price}</td>
              <td contentEditable={false}>{book.quantity}</td>
              <td>
                <button
                  className="action-btn edit-btn"
                  onClick={() => handleEditToggle(index)}
                  style={{ ...styles.btn, backgroundColor: '#4CAF50' }}
                >
                  Edit
                </button>
                <button
                  className="action-btn"
                  onClick={() => handleDelete(index)}
                  style={{ ...styles.btn, backgroundColor: '#ff4d4d', marginLeft: '5px' }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  form: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px',
    justifyContent: 'center',
    marginBottom: '30px'
  },
  input: {
    padding: '10px',
    width: '180px',
    border: '1px solid #ccc',
    borderRadius: '4px'
  },
  addBtn: {
    padding: '10px 20px',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    backgroundColor: 'white'
  },
  thead: {
    backgroundColor: '#4CAF50',
    color: 'white'
  },
  btn: {
    color: 'white',
    padding: '6px 12px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
  }
};
