import { useState } from "react";
import { Link } from "react-router-dom";
import { login } from "../redux/auth/actions";
import { useAppDispatch } from "../hooks/useAppDispatch";

export default function Login() {

  const dispatch = useAppDispatch();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(login({email, password}));
  }

  return (
    <>
      <section className="vh-100" style={{ backgroundColor: "#508bfc" }}>
        <div className="container py-5 h-100">
          <div className="row d-flex justify-content-center align-items-center h-100">
            <div className="col-12 col-md-8 col-lg-6 col-xl-5">
              <div className="card shadow-2-strong" style={{ borderRadius: "1rem" }} >

                <form onSubmit={handleLogin}>
                  <div className="card-body p-5 text-center">
                    <h3 className="mb-5">Sign in</h3>
                    <div data-mdb-input-init="" className="form-outline mb-4">
                      <label className="form-label" htmlFor="typeEmailX-2"> Email </label>
                      <input type="email" id="typeEmailX-2" className="form-control form-control-lg" value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div data-mdb-input-init="" className="form-outline mb-4">
                      <label className="form-label" htmlFor="typePasswordX-2"> Password </label>
                      <input type="password" id="typePasswordX-2" className="form-control form-control-lg" value={password} onChange={(e) => setPassword(e.target.value)} />
                    </div>
                    {/* Checkbox */}
                    <div className="form-check d-flex justify-content-between mb-4">
                      <div>
                        <input className="form-check-input" type="checkbox" defaultValue="" id="form1Example3" />
                        <label className="form-check-label" htmlFor="form1Example3" > Remember password </label>
                      </div>
                      <div>
                        <Link to="/register">Register here</Link>
                      </div>
                    </div>
                    <button data-mdb-button-init="" data-mdb-ripple-init="" className="btn btn-primary btn-lg btn-block" type="submit" > Login </button>
                    <hr className="my-4" />
                  </div>
                </form>
                
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
