import React from "react";

function Login() {
  return (
    <div>
      <div className="container my-3">
        <div className="row align-items-center">
          {/* Left side image */}
          <div className="col-md-6 mb-4 mb-md-0">
            <img
              src="img/login.png"   
              className="img-fluid img-thumbnail shadow"
              alt="Login to Indian Travel Website"
            />
          </div>

          {/* Right side login form */}
          <div className="col-md-6">
            <h2 className="text-muted">Login</h2>
            <form>
              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  Email Address
                </label>
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  placeholder="Enter your email"
                  autoComplete="off"
                />
              </div>

              <div className="mb-3">
                <label htmlFor="password" className="form-label">
                  Password
                </label>
                <input
                  type="password"
                  className="form-control"
                  id="password"
                  placeholder="Enter your password"
                  autoComplete="off"
                />
              </div>

              <div className="mb-3 form-check">
                <input
                  type="checkbox"
                  className="form-check-input"
                  id="remember"
                />
                <label className="form-check-label" htmlFor="remember">
                  Remember me
                </label>
              </div>

              <button type="submit" className="btn btn-primary">
                Login
              </button>
              <button type="reset" className="btn btn-secondary ms-2">
                Clear
              </button>
            </form>

            <p className="mt-3">
              Don’t have an account?{" "}
              <a href="/register" className="text-decoration-none">
                Register here
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
