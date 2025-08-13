import React, { useState } from 'react';
import { Container, Row, Form, Col, Button } from 'react-bootstrap';

function Login() {
    const [isSignup, setIsSignup] = useState(false);

    const handleSignupClick = () => {
        setIsSignup(true);
    };

    const handleLoginClick = () => {
        setIsSignup(false);
    };

    return (
        <section className="d-flex align-items-center my-5 mt-lg-6 mb-lg-5">
            <div className="container">

                <div className="d-flex align-items-center justify-content-center col-12">
                    <div className="bg-white shadow-soft border rounded border-light p-4 p-lg-5 w-100 fmxw-500">
                        <div className="text-center text-md-center mb-4 mt-md-0">
                            <h3 className="mb-0">Sign in </h3>
                        </div>

                        <form className="mt-4">
                            {/* Email */}
                            <div id="email" className="mb-4">
                                <label className="form-label">Your Email</label>
                                <div className="input-group">
                                    <span className="input-group-text">
                                        <i className="fa-solid fa-envelope"></i>
                                    </span>
                                    <input
                                        required
                                        placeholder="example@company.com"
                                        type="email"
                                        className="form-control"
                                        style={{ padding: "10px" }}
                                    />
                                </div>
                            </div>

                            {/* Password */}
                            <div id="password" className="mb-4">
                                <label className="form-label">Your Password</label>
                                <div className="input-group">
                                    <span className="input-group-text">
                                        <i className="fa-solid fa-lock"></i>
                                    </span>
                                    <input
                                        required
                                        placeholder="Password"
                                        type="password"
                                        className="form-control"
                                        style={{ padding: "10px" }}
                                    />
                                </div>
                            </div>

                            {/* Remember Me */}
                            <div className="d-flex justify-content-between align-items-center mb-4">
                                <div>
                                    <input
                                        type="checkbox"
                                        id="defaultCheck5"
                                        className="me-2 form-check-input"
                                    />
                                    <label htmlFor="defaultCheck5" className="mb-0 form-check-label">
                                        Remember me
                                    </label>
                                </div>
                                <a className="small text-end card-link">Lost password?</a>
                            </div>

                            <button type="submit" className="w-100 btn btn-primary">
                                Sign in
                            </button>
                        </form>
                        <div className="d-flex justify-content-center align-items-center mt-4">
                            <span className="fw-normal">
                                Not registered?
                                <a className="fw-bold card-link" href="#/register"> Create account </a>
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Login
