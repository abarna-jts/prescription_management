import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import {Dropdown} from 'react-bootstrap';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import logo from '../Components/logo.png';
import profile from '../Components/profile.png';

function NavScrollExample() {
    return (
        <Navbar expand="lg" className="bg-body-tertiary" style={{background:"#fff"}}>
            <Container fluid>
                <div className="logo_img">
                    <img src={logo} alt="" className='img_fluid' />
                </div>

                <Navbar.Toggle aria-controls="navbarScroll" />
                <Navbar.Collapse id="navbarScroll">
                    <Nav
                        className="me-auto my-2 my-lg-0"
                        style={{ maxHeight: '100px' }}
                        navbarScroll
                    >
                    </Nav>
                    <Dropdown className="navbar_dropdown">
                        <Dropdown.Toggle variant="link" className="pt-1 px-0 text-dark d-flex align-items-center">
                            <div className="media d-flex align-items-center">
                                <div className="profile_img">
                                    <img src={profile} alt="" />
                                </div>
                                <div className="media-body ms-2 d-none d-lg-block">
                                    <span className="mb-0 fw-bold">
                                        Doctor
                                    </span>
                                </div>
                            </div>
                        </Dropdown.Toggle>

                        <Dropdown.Menu className="user-dropdown mt-2">
                            <Dropdown.Item className="fw-bold">My Profile</Dropdown.Item>
                            <Dropdown.Item className="fw-bold">Settings</Dropdown.Item>
                            <Dropdown.Item className="fw-bold">Messages</Dropdown.Item>
                            <Dropdown.Item className="fw-bold">Support</Dropdown.Item>
                            <Dropdown.Divider />
                            <Dropdown.Item className="fw-bold">Logout</Dropdown.Item>
                        </Dropdown.Menu>
                    </Dropdown>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default NavScrollExample;