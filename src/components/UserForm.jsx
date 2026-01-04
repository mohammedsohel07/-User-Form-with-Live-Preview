import React, { useState } from "react";
import "./UserForm.css";
const UserForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState(0);
  const [subscribe, setSubscribe] = useState(false);

  return (
    <div className="page">
      <div className="form-card">
        <h2>USER FORM</h2>

        <form>
          <label>User Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label>User Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>User Age</label>
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />

          <label>Is Subscribed</label>
          <input
            type="checkbox"
            checked={subscribe}
            onChange={() => setSubscribe(!subscribe)}
          />
        </form>
      </div>

      <div className="output-card">
        <h3>Live Preview</h3>
        <p>
          <strong>Name:</strong> {name}
        </p>
        <p>
          <strong>Email:</strong> {email}
        </p>
        <p>
          <strong>Age:</strong> {age}
        </p>
        <p>
          <strong>Subscribed:</strong> {subscribe ? "Yes" : "No"}
        </p>
      </div>
    </div>
  );
};

export default UserForm;
