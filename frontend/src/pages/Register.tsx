import { useState } from "react";
import { Link } from "react-router-dom";

import { register } from "../services/auth";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle registration logic here
    console.log("Register form submitted");
    register(name, email, password)
      .then((data) => {
        console.log("Registration successful:", data);
        // You can redirect the user or update the UI accordingly
      })
      .catch((error) => {
        console.error("Registration error:", error);
        // Show error message to the user
      });
  };

  return (
    <>
      <section className="vh-100" style={{ backgroundColor: "#508bfc" }}>
        <div className="container h-100">
          <div className="row d-flex justify-content-center align-items-center h-100">
            <div className="col-12 col-md-8 col-lg-6 col-xl-5">
              <div
                className="card shadow-2-strong"
                style={{ borderRadius: "1rem" }}
              >
                <div className="card-body p-5 text-center">
                  <h3 className="mb-5">Register</h3>
                  <form onSubmit={handleRegister}>
                    <div data-mdb-input-init="" className="form-outline mb-4">
                      <input
                        type="text"
                        id="typeNameX-2"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="form-control form-control-lg"
                      />
                      <label className="form-label" htmlFor="typeNameX-2">
                        Name
                      </label>
                    </div>
                    <div data-mdb-input-init="" className="form-outline mb-4">
                      <input
                        type="email"
                        id="typeEmailX-2"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="form-control form-control-lg"
                      />
                      <label className="form-label" htmlFor="typeEmailX-2">
                        Email
                      </label>
                    </div>
                    <div data-mdb-input-init="" className="form-outline mb-4">
                      <input
                        type="password"
                        id="typePasswordX-2"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="form-control form-control-lg"
                      />
                      <label className="form-label" htmlFor="typePasswordX-2">
                        Password
                      </label>
                    </div>
                    {/* Checkbox */}
                    <button
                      data-mdb-button-init=""
                      data-mdb-ripple-init=""
                      className="btn btn-primary btn-lg btn-block"
                      type="submit"
                    >
                      Register
                    </button>
                  </form>
                  <br />
                  <br />
                  <div className="form-check d-flex justify-content-center mb-4">
                    <Link to="/login">Login here</Link>
                  </div>
                  <hr className="my-4" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
