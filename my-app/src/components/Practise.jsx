import React, { useState } from "react";

const Practise = () => {
  const [data, setData] = useState({
    userName: "",
    email: "",
    password: "",
  });

  const [country, setCountry] = useState("");
  const [isChecked,setIsChecked] = useState(false)
  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("submitted", data,country);
    setCountry("")
    setData({
    userName: "",
    email: "",
    password: "",
  })
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="userName">Name: </label>
        <input
          name="userName"
          type="text"
          placeholder="Enter name"
          onChange={handleChange}
          value={data.userName}
        />
        <br />
        <label htmlFor="email">Email: </label>
        <input
          type="email"
          name="email"
          placeholder="Enter email"
          onChange={handleChange}
          value={data.email}
        />
        <br />
        <label htmlFor="name">Password: </label>
        <input
          type="password"
          name="password"
          placeholder="Enter password"
          onChange={handleChange}
          value={data.password}
        />
        <br />
        <label>Country</label>
        <select value={country} onChange={(e) => setCountry(e.target.value)}>
         <option value="">Select your country</option> 
          <option value="India">India</option>
          <option value="USA">USA</option>
          <option value="Japan">Japan</option>
          <option value="Korea">Korean</option>
        </select>
        <br />
        <button type="submit">Submit</button>
        <input type="checkbox" value={isChecked} onChange={(e)=>setIsChecked(true)} />
      </form>
    </div>
  );
};

export default Practise;
