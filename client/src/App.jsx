import "./App.css";
import AddUser from "./pages/addUser/AddUser";
import User from "./pages/getUser/User";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import UpdateUser from "./pages/updateUser/updateUser";

function App() {
  const route = createBrowserRouter([
    {
      path: "/",
      element: <User />,
    },
    {
      path: "/add",
      element: <AddUser />,
    },
    {
      path: "/update/:id",
      element: <UpdateUser />,
    },
  ]);

  return (
    <>
      <RouterProvider router={route} />
    </>
  );
}

export default App;
