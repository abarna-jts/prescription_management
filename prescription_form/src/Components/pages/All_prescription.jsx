import React, { useState, useEffect } from 'react'
import { Container, Row, Col, Button, InputGroup, Breadcrumb, Table, Form } from 'react-bootstrap';
import axios from 'axios';
import { useNavigate } from 'react-router';

function All_prescription() {
    const [prescription_details, setPrescriptionDetails] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    const getPrescriptionDetails = async () => {
        try {
            const response = await apiRoute.get('/prescription/getPrescriptionAll');
            console.log("API response:", response.data);
            setPrescriptionDetails(response.data.data);
        } catch (error) {
            console.error('Error fetching Student:', error);
        }
    };
    useEffect(() => {
        getPrescriptionDetails();
    }, []);

    const searchFilteredRescueDetails = Array.isArray(prescription_details)
        ? prescription_details.filter((item) => {
            const searchTerm = searchQuery.toLowerCase();
            return (
                String(item.prescription_id).toLowerCase().includes(searchTerm) ||
                String(item.patient_name).toLowerCase().includes(searchTerm) ||
                String(item.dr_name).toLowerCase().includes(searchTerm) ||
                String(item.medicine).toLowerCase().includes(searchTerm) || 
                String(item.age).toLowerCase().includes(searchTerm)
            );
        })
        : [];


    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = searchFilteredRescueDetails.slice(indexOfFirstItem, indexOfLastItem);

    const totalPages = Math.ceil(searchFilteredRescueDetails.length / itemsPerPage);
    useEffect(() => {
        setCurrentPage(1);
    }, [searchQuery]);


    const apiRoute = axios.create({
        baseURL: import.meta.env.VITE_API_BASE_URL,
    });

    const navigate = useNavigate();

    const handleEditform = (prescription_id) =>{
        navigate(`/edit_prescription/${prescription_id}`);
    }

    const handleDelete = async (prescription_id) => {
        alert("Are you sure want to delete");
        try {
            const response = await apiRoute.delete(`/prescription/delete_prescription/${prescription_id}`);
            console.log(response);
            alert("Prescription Deleted successfully");
            getPrescriptionDetails();
        } catch (error) {
            console.error('Failed to delete item:', error);
        }
    };

    const fetchPrescriptionData = (prescription_id) =>{
        navigate(`/pdf_prescription/${prescription_id}`);
    }

    return (
        <>

            <Container fluid>
                <Row className='d-flex align-items-center justify-content-between mt-4'>
                    <Col md={2} className='text-start'>
                        <Breadcrumb className="d-none d-md-inline-block mb-0" listProps={{ className: "breadcrumb-dark breadcrumb-transparent" }}>
                            <Breadcrumb.Item></Breadcrumb.Item>
                            <Breadcrumb.Item>Home</Breadcrumb.Item>
                            <Breadcrumb.Item active>Prescription</Breadcrumb.Item>
                        </Breadcrumb>
                        <h6 className="breadcrumb_title">All Prescription</h6>
                    </Col>
                    <Col md={5} className="text-center">
                        <h3 className="section_title">Prescription Details</h3>
                    </Col>
                    <Col md={2}>
                        <Form className="navbar-search">
                            <Form.Group id="topbarSearch">
                                <InputGroup className="input-group-merge search-bar">
                                    <Form.Control
                                        type="text"
                                        placeholder="Search"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                    />

                                </InputGroup>
                            </Form.Group>
                        </Form>
                    </Col>
                </Row>
            </Container>
            <Container fluid>
                <Row>
                    <Col md={12} className="mt-3 my-3">

                        <Table responsive className="table-centered table-nowrap rounded mb-0">
                            <thead className="thead-light">
                                <tr>
                                    <th scope="col">S.No.</th>
                                    <th scope="col">Prescription ID</th>
                                    <th scope="col">Prescription Date</th>
                                    <th scope="col">Patient Name</th>
                                    <th scope="col">Age</th>
                                    <th scope="col">Medicine Name</th>
                                    <th scope="col">Doctor Name</th>
                                    <th scope="col">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {currentItems.length > 0 ? (
                                    currentItems.map((item, index) => (
                                        <>
                                            <tr key={item.id}>
                                                <td>{index + 1}</td>
                                                <td>{item.prescription_id}</td>
                                                <td>{item.prescription_date}</td>
                                                <td>{item.patient_name}</td>
                                                <td>{item.age}</td>
                                                <td>{item.medicine}</td>
                                                <td>{item.dr_name}</td>
                                                <td>
                                                    <button className="btn btn-success icon_details" onClick={() => {
                                                        fetchPrescriptionData(item.prescription_id);
                                                    }}>
                                                        <i className="fas fa-eye"></i>
                                                    </button>
                                                    <button className="btn btn-primary icon_details" onClick={() => {
                                                        handleEditform(item.prescription_id);
                                                    }}>
                                                        <i className="fas fa-edit"></i>
                                                    </button>
                                                    <button className="btn btn-danger icon_details" onClick={() =>{
                                                        handleDelete(item.prescription_id);
                                                    }}>
                                                        <i className="fas fa-trash"></i>
                                                    </button>
                                                </td>
                                            </tr>

                                        </>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="8" className="text-center text-danger">No data found</td>
                                    </tr>
                                )}
                            </tbody>
                        </Table>

                        <div className="d-flex justify-content-end align-items-center mb-3 mx-3 mt-4">
                            <button
                                className="btn btn-success me-2"
                                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                                disabled={currentPage === 1}
                            >
                                <i className="fas fa-chevron-left"></i>
                            </button>

                            <span> Page {currentPage} of {totalPages} </span>

                            <button
                                className="btn btn-success ms-2"
                                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                                disabled={currentPage === totalPages}
                            >
                                <i className="fas fa-chevron-right"></i>
                            </button>
                        </div>

                    </Col>
                </Row>
            </Container>
        </>
    )
}

export default All_prescription
