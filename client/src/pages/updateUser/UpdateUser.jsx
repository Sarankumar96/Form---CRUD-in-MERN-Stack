import { useEffect, useState } from "react";
import "./updateUser.css";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";

const UpdateUser = () => {
  const initialValues = {
    name: "",
    email: "",
    address: "",
  };

  const [user, setUser] = useState(initialValues);
  console.log("user", user);
  const baseURL = import.meta.env.VITE_BASE_API_URL;
  const navigate = useNavigate();
  const { id } = useParams();

  const inputHandler = (e) => {
    const { value, name } = e.target;

    setUser({
      ...user,
      [name]: value,
    });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const { data } = await axios.put(`${baseURL}update/user/${id}`, user);

    if (data.status) {
      toast.success(data.message, { position: "top-right" });
      navigate("/");
    }
  };

  useEffect(() => {
    const getSingleUser = async () => {
      try {
        const { data } = await axios.get(`${baseURL}user/${id}`);
        console.log("data", data);
        if (data.status) {
          setUser(data.data);
        }
      } catch (error) {
        console.log("error", error);
      }
    };
    getSingleUser();
  }, [id]);

  return (
    <div className="addUser">
      <h3>Update New User</h3>
      <form onSubmit={onSubmit} className="addUserForm">
        <div className="inputGroup">
          <label htmlFor="name">Name: </label>
          <input
            type="text"
            placeholder="Enter Your Name"
            id="name"
            name="name"
            value={user.name}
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
            value={user.email}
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
            value={user.address}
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

export default UpdateUser;
