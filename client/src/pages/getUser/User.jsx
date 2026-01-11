import { useEffect, useState } from "react";
import axios from "axios";
import "./user.css";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const User = () => {
  const [users, setUsers] = useState([]);
  const baseURL = import.meta.env.VITE_BASE_API_URL;
  const fetchUsers = async () => {
    try {
      const res = await axios.get(`${baseURL}users`);
      if (res.status) {
        setUsers(res.data.data);
      }
    } catch (error) {
      console.log("Error while fetching the data", error);
    }
  };
  useEffect(() => {
    fetchUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleDelete = async (id) => {
    try {
      const res = await axios.delete(`${baseURL}delete/user/${id}`);
      if (res.data.status) {
        fetchUsers();
        toast.success(res.data.message, { position: "top-center" });
      }
    } catch (error) {
      console.log("error", error);
    }
  };

  return (
    <>
      <div className="userTable">
        <div className="button">
          <Link to="/add" type="button" className="btn btn-primary">
            Add User <i class="fa-solid fa-user-plus"></i>
          </Link>
        </div>

        <table className="table table-bordered">
          <thead>
            <tr>
              <th scope="col">S.No.</th>
              <th scope="col">Name</th>
              <th scope="col">Email</th>
              <th scope="col">Address</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => {
              return (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.address}</td>
                  <td className="actionButtons">
                    <Link
                      to={`/update/${user._id}`}
                      type="button"
                      class="btn btn-info"
                    >
                      <i class="fa-solid fa-pen-to-square"></i>
                    </Link>{" "}
                    <button
                      type="button"
                      class="btn btn-danger"
                      onClick={() => handleDelete(user._id)}
                    >
                      <i class="fa-solid fa-trash"></i>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default User;
