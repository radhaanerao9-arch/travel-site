import React from "react";

function Register() {
  return (
    <div className="container my-3">
      <div className="row align-items-center">
        <div className="col-md-6 mb-4 mb-md-0">
          <img
            src="img/register.png"  
            className="img-fluid img-thumbnail shadow"
            alt="Register for Indian Travel Website"
          />
        </div>

        <div className="col-md-6">
          <h2 className="text-muted">Create an Account</h2>
          <form>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">Full Name</label>
              <input type="text" className="form-control" id="name" placeholder="Enter full name" />
            </div>

            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email Address</label>
              <input type="email" className="form-control" id="email" placeholder="Enter email" />
            </div>

            <div className="mb-3">
              <label htmlFor="phone" className="form-label">Mobile Number</label>
              <input type="text" className="form-control" id="phone" placeholder="Enter mobile number" />
            </div>

            <div className="mb-3">
              <label htmlFor="password" className="form-label">Password</label>
              <input type="password" className="form-control" id="password" placeholder="Create password" />
            </div>

            <div className="mb-3">
              <label htmlFor="confirm" className="form-label">Confirm Password</label>
              <input type="password" className="form-control" id="confirm" placeholder="Confirm password" />
            </div>

            <button type="submit" className="btn btn-success">Register</button>
            <button type="reset" className="btn btn-secondary ms-2">Clear</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Register;
