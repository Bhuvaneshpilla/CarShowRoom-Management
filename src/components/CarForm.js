import React, { useEffect, useState } from "react";
import { addCar, getCar, updateCar } from "../services/api";
import { useNavigate, useParams } from "react-router-dom";

const CarForm = () => {
  const [car, setCar] = useState({
    brand: "",
    model: "",
    year: "",
    price: "",
    stock: "",
  });

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      getCar(id).then((res) => setCar(res.data));
    }
  }, [id]);

  const handleChange = (e) =>
    setCar({ ...car, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (id) await updateCar(id, car);
    else await addCar(car);
    navigate("/dashboard");
  };

  return (
    <div className="container mt-5" style={{ maxWidth: 500 }}>
      <div className="card shadow">
        <div className="card-header bg-primary text-white">
          <h4>{id ? "Edit Car" : "Add Car"}</h4>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            {["brand", "model", "year", "price", "stock"].map((f) => (
              <input
                key={f}
                name={f}
                className="form-control mb-3"
                placeholder={f.toUpperCase()}
                value={car[f]}
                onChange={handleChange}
                required
              />
            ))}
            <button className="btn btn-success w-100">Save</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CarForm;
