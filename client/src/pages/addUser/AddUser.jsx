import { useState } from "react";
import "./addUser.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

const AddUser = () => {
  const initialValues = {
    name: "",
    email: "",
    address: "",
  };

  const [user, setUser] = useState(initialValues);
  const baseURL = import.meta.env.VITE_BASE_API_URL;
  const navigate = useNavigate();

  const inputHandler = (e) => {
    const { value, name } = e.target;

    setUser({
      ...user,
      [name]: value,
    });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    console.log("submitted");

    const { data } = await axios.post(`${baseURL}user`, user);

    if (data.status) {
      toast.success(data.message, { position: "top-right" });
      navigate("/");
    }
  };

  return (
    <div className="addUser">
      <h3>Add New User</h3>
      <form onSubmit={onSubmit} className="addUserForm">
        <div className="inputGroup">
          <label htmlFor="name">Name: </label>
          <input
            type="text"
            placeholder="Enter Your Name"
            id="name"
            name="name"
            autoComplete="off"
            onChange={inputHandler}
          />
        </div>
        <div className="inputGroup">
          <label htmlFor="name">Email: </label>
          <input
            type="email"
            placeholder="Enter Your Email"
            id="email"
            name="email"
            autoComplete="off"
            onChange={inputHandler}
          />
        </div>
        <div className="inputGroup">
          <label htmlFor="name">Address: </label>
          <input
            type="text"
            placeholder="Enter Your Address"
            id="address"
            name="address"
            autoComplete="off"
            onChange={inputHandler}
          />
        </div>
        <div className="inputGroup">
          <button type="submit" class="btn btn-primary">
            Submit
          </button>
        </div>
        <Link to="/" type="button" class="btn btn-secondary">
          <i class="fa-solid fa-backward"></i>
          Back
        </Link>
      </form>
    </div>
  );
};

export default AddUser;
