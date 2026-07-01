import { useState } from "react";

function App() {
  const [form, setForm] = useState({
    username: "",
    gmail: "",
    contact: "",
  });

  const [users, setUsers] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editIndex !== null) {
      const updatedUsers = [...users];
      updatedUsers[editIndex] = form;
      setUsers(updatedUsers);
      setEditIndex(null);
    } else {
      setUsers([...users, form]);
    }

    setForm({
      username: "",
      gmail: "",
      contact: "",
    });
  };

  const handleDelete = (index) => {
    const newUsers = users.filter((_, i) => i !== index);
    setUsers(newUsers);
  };

  const handleEdit = (index) => {
    setForm(users[index]);
    setEditIndex(index);
  };

  return (
    <div style={{ width: "700px", margin: "30px auto" }}>
      <h2>Login Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
        />
        <br />
        <br />

        <input
          type="email"
          name="gmail"
          placeholder="Gmail"
          value={form.gmail}
          onChange={handleChange}
        />
        <br />
        <br />

        <input
          type="text"
          name="contact"
          placeholder="Contact"
          value={form.contact}
          onChange={handleChange}
        />
        <br />
        <br />

        <button type="submit">
          {editIndex !== null ? "Update" : "Submit"}
        </button>
      </form>

      <hr />

      {users.map((user, index) => (
        <div
          key={index}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            border: "1px solid black",
            padding: "10px",
            marginTop: "10px",
          }}
        >
          <div>{user.username}</div>
          <div>{user.gmail}</div>
          <div>{user.contact}</div>

          <div>
            <button onClick={() => handleEdit(index)}>Edit</button>

            <button
              onClick={() => handleDelete(index)}
              style={{ marginLeft: "10px" }}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;