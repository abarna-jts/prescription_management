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
        <Container className="d-flex justify-content-center align-items-center min-vh-100">
            <Row>
                <Col>
                    <div className="wrapper">
                        <div className="title-text" style={{ marginLeft: isSignup ? "-50%" : "0%" }}>
                            <div className="title login">Login Form</div>
                            <div className="title signup">Signup Form</div>
                        </div>

                        <div className="form-container">
                            <div className="slide-controls">
                                <input
                                    type="radio"
                                    name="slide"
                                    id="login"
                                    checked={!isSignup}
                                    onChange={handleLoginClick}
                                />
                                <input
                                    type="radio"
                                    name="slide"
                                    id="signup"
                                    checked={isSignup}
                                    onChange={handleSignupClick}
                                />
                                <label htmlFor="login" className="slide login">
                                    Login
                                </label>
                                <label htmlFor="signup" className="slide signup">
                                    Signup
                                </label>
                                <div
                                    className="slider-tab"
                                    style={{ left: isSignup ? "50%" : "0%" }}
                                ></div>
                            </div>

                            <div
                                className="form-inner"
                                style={{ marginLeft: isSignup ? "-50%" : "0%" }}
                            >
                                {/* Login Form */}
                                <Form className="login">
                                    <div className="field">
                                        <Form.Control type="text" placeholder="Email Address" required />
                                    </div>
                                    <div className="field">
                                        <Form.Control type="password" placeholder="Password" required />
                                    </div>
                                    <div className="pass-link">
                                        <a href="#">Forgot password?</a>
                                    </div>
                                    <div className="field btn">
                                        <div className="btn-layer"></div>
                                        <Button type="submit" className="w-100" variant="primary">
                                            Login
                                        </Button>
                                    </div>
                                    <div className="signup-link">
                                        Not a member?{" "}
                                        <a href="#" onClick={(e) => { e.preventDefault(); handleSignupClick(); }}>
                                            Signup now
                                        </a>
                                    </div>
                                </Form>

                                {/* Signup Form */}
                                <Form className="signup">
                                    <div className="field">
                                        <Form.Control type="text" placeholder="Email Address" required />
                                    </div>
                                    <div className="field">
                                        <Form.Control type="password" placeholder="Password" required />
                                    </div>
                                    <div className="field">
                                        <Form.Control type="password" placeholder="Confirm password" required />
                                    </div>
                                    <div className="field btn">
                                        <div className="btn-layer"></div>
                                        <Button type="submit" className="w-100" variant="success">
                                            Signup
                                        </Button>
                                    </div>
                                </Form>
                            </div>
                        </div>
                    </div>
                </Col>
            </Row>
        </Container>
    )
}

export default Login
