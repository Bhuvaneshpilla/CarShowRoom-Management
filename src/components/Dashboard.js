import React, { useEffect, useState } from "react";
import { getCars, deleteCar } from "../services/api";
import { Link, useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [cars, setCars] = useState([]);
  const navigate = useNavigate();
  const username = localStorage.getItem("username");

  useEffect(() => {
    //loadCars();
  }, []);

  const loadCars = async () => {
    try {
      const res = await getCars();
      setCars(res.data);
    } catch {
      handleLogout();
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this car?")) {
      await deleteCar(id);
      loadCars();
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <>
      <nav className="navbar navbar-dark bg-primary px-4">
        <span className="navbar-brand">Car Showroom</span>
        <div className="text-white">
          {username}
          <button onClick={handleLogout} className="btn btn-danger btn-sm ms-3">
            Logout
          </button>
        </div>
      </nav>

      <div className="container mt-4">
        <div className="d-flex justify-content-between mb-3">
          <h4>Inventory</h4>
          <Link to="/add-car" className="btn btn-success">
            + Add Car
          </Link>
        </div>

        <table className="table table-bordered table-hover">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Brand</th>
              <th>Model</th>
              <th>Year</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {cars.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center">
                  No cars found
                </td>
              </tr>
            ) : (
              cars.map((c) => (
                <tr key={c.id}>
                  <td>{c.id}</td>
                  <td>{c.brand}</td>
                  <td>{c.model}</td>
                  <td>{c.year}</td>
                  <td>{c.price}</td>
                  <td>{c.stock}</td>
                  <td>
                    <Link
                      to={`/edit-car/${c.id}`}
                      className="btn btn-warning btn-sm me-2"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => handleDelete(c.id)}
                      className="btn btn-danger btn-sm"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Dashboard;
