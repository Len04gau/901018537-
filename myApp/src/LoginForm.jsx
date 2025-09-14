import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginForm() {
  const [formData, setFormData] = useState({ username: "", password: "", role: "" });
  const [error, setError] = useState(false);
  const navigate = useNavigate(); // 👈

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.id]: e.target.value,
    }));
    setError(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { username, password, role } = formData;

    if (username === "Albert" && password === "Albert123" && role === "manager") {
      alert("Welcome Bookstore Manager!");
      navigate("/manager-dashboard"); // ✅
    } else if (username === "Tsepo" && password === "Tsepo123" && role === "user") {
      alert("Welcome User!");
      navigate("/user-dashboard"); // ✅
    } else {
      setError(true);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        {/* your form fields */}
      </form>
      {error && <p>Invalid login</p>}
    </div>
  );
}

