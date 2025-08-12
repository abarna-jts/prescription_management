import React from 'react'
import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Container, Row, Col, Form, InputGroup, Button } from 'react-bootstrap';
import axios from 'axios';
import { Alert } from "react-bootstrap";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { useRef } from "react";
import company_logo from '../../Components/logo.png';

function PDF_prescription() {
    const [previewRequested, setPreviewRequested] = useState(false);

    const { prescription_id } = useParams();

    const [formData, setFormData] = useState({
        patient_name: '',
        age: '',
        phone_no: '',
        gender: '',
        patient_type: '',
        location: '',
        dr_name: '',
        prescription_date: '',
        spo2: '',
        weight: '',
        hospital_name: '',
        temperature: '',
        bp: '',
        instruction: '',
        advice: '',
        follow_up: '',
        diagnosis: '',
        prescription_medicines: []
    })
    const [rows, setRows] = React.useState([
        {
            medicine: '',
            medicine_type: '',
            duration: '',
            intake: '',
            med_instruction: '',
            morning: '',
            afternoon: '',
            night: '',
        },
    ]);


    const apiRoute = axios.create({
        baseURL: import.meta.env.VITE_API_BASE_URL,
    });

    useEffect(() => {
        const fetchPrescriptionData = async () => {
            try {
                const response = await apiRoute.get(`/prescription/getPrescription/${prescription_id}`);
                const data = response.data;

                const meds = data.prescription?.prescription_medicines;

                if (!meds || meds.length === 0) {
                    console.warn("No prescription medicines found.");
                    setFormData({ ...data.prescription, prescription_medicines: [] });
                    return;
                }

                const medData = meds[0]; // Single object with comma-separated fields

                const splitByComma = (val) => {
                    if (!val) return [];
                    if (Array.isArray(val)) return val;
                    if (typeof val === 'string') return val.split(',').map((item) => item.trim());
                    return [];
                };

                const medicines = splitByComma(medData.medicine);
                const types = splitByComma(medData.medicine_type);
                const durations = splitByComma(medData.duration);
                const instructions = splitByComma(medData.med_instruction);
                const mornings = splitByComma(medData.morning);
                const afternoons = splitByComma(medData.afternoon);
                const nights = splitByComma(medData.night);
                const intakes = splitByComma(medData.intake);

                console.log("Duration", durations);

                const prescriptionRows = medicines.map((_, i) => ({
                    medicine: medicines[i] || '',
                    medicine_type: types[i] || '',
                    duration: durations[i] || '',
                    med_instruction: instructions[i] || '',
                    morning: mornings[i] || '',
                    afternoon: afternoons[i] || '',
                    night: nights[i] || '',
                    intake: intakes[i] || '',
                }));

                setFormData({
                    ...data.prescription,
                    prescription_medicines: prescriptionRows,
                });

                setPreviewRequested(true);
            } catch (err) {
                console.error("Fetch error:", err);
            }
        };
        fetchPrescriptionData();
    }, [prescription_id]);

    useEffect(() => {
        if (previewRequested) {
            // Delay slightly to allow DOM updates
            setTimeout(() => {
                generatePDF();
                setPreviewRequested(false);
            }, 100); // 100ms delay is often enough
        }
    }, [previewRequested]);

    const formRef = useRef();

    const generatePDF = async () => {
        const input = formRef.current;
        if (!input) {
            console.error("Form reference is not defined");
            return;
        }

        const canvas = await html2canvas(input, { scale: 2 });
        const imgData = canvas.toDataURL("image/png");
        const pdf = new jsPDF('p', 'mm', 'a4');
        const imgProps = pdf.getImageProperties(imgData);
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        const pdfBlob = pdf.output('blob');
        const pdfUrl = URL.createObjectURL(pdfBlob);
        window.open(pdfUrl, '_blank');
    };

    return (
        <>
            <div ref={formRef} style={{ position: "absolute", left: "-9999px", top: 0, background: "#fff", padding: "20px", width: "210mm" }}>
                <Row className="d-flex align-items-center justify-content-between mb-2">
                    <Col md={3} className='d-flex align-items-center pdf_logo'>
                        <img src={company_logo} alt="" />
                    </Col>
                    <Col md={9}>
                        <h4 className="text-center">Prescription Medicine Details</h4>
                    </Col>
                </Row>
                <Container>
                    <Row className='mt-4'>
                        <Col md={6}>
                            <h5>Prescription ID : {prescription_id}</h5>
                        </Col>
                        <Col md={6}>
                            <h5>Prescription Date : {formData.prescription_date}</h5>
                        </Col>
                    </Row>
                    <Row>
                        <Col md={12}>
                            <Form>
                                <h4 className='sub_heading'>Patient Details :</h4>
                                <Row>
                                    <Col md={6}>
                                        <Form.Group as={Row} className="mb-3">
                                            <Form.Label column sm="5">Patient Name:</Form.Label>
                                            <Col sm="7">
                                                <Form.Control readOnly value={formData.patient_name} />
                                            </Col>
                                        </Form.Group>
                                    </Col>
                                    <Col md={6}>
                                        <Form.Group as={Row} className="mb-3">
                                            <Form.Label column sm="5">Age:</Form.Label>
                                            <Col sm="7">
                                                <Form.Control readOnly value={formData.age} />
                                            </Col>
                                        </Form.Group>
                                    </Col>
                                </Row>
                                <Row>
                                    <Col md={6}>
                                        <Form.Group as={Row} className="mb-3">
                                            <Form.Label column sm="5">Phone No.:</Form.Label>
                                            <Col sm="7">
                                                <Form.Control readOnly value={formData.phone_no} />
                                            </Col>
                                        </Form.Group>
                                    </Col>
                                    <Col md={6}>
                                        <Form.Group as={Row} className="mb-3">
                                            <Form.Label column sm="5">Gender:</Form.Label>
                                            <Col sm="7">
                                                <Form.Control readOnly value={formData.gender} />
                                            </Col>
                                        </Form.Group>
                                    </Col>

                                </Row>
                                <Row>
                                    <Col md={6}>
                                        <Form.Group as={Row} className="mb-3">
                                            <Form.Label column sm="5">Patient Type :</Form.Label>
                                            <Col sm="7">
                                                <Form.Control readOnly value={formData.patient_type} />
                                            </Col>
                                        </Form.Group>
                                    </Col>

                                    <Col md={6}>
                                        <Form.Group as={Row} className="mb-3">
                                            <Form.Label column sm="5">Location:</Form.Label>
                                            <Col sm="7">
                                                <Form.Control readOnly value={formData.location} />
                                            </Col>
                                        </Form.Group>
                                    </Col>
                                </Row>
                                <h4 className='sub_heading'>Prescription Details :</h4>
                                <Row>
                                    <Col md={6}>
                                        <Form.Group as={Row} className="mb-3">
                                            <Form.Label column sm="5">Doctor Name:</Form.Label>
                                            <Col sm="7">
                                                <Form.Control readOnly value={formData.dr_name} />
                                            </Col>
                                        </Form.Group>
                                    </Col>
                                    <Col md={6}>
                                        <Form.Group as={Row} className="mb-3">
                                            <Form.Label column sm="5">Name of the Hospital:</Form.Label>
                                            <Col sm="7">
                                                <Form.Control readOnly value={formData.hospital_name} />
                                            </Col>
                                        </Form.Group>
                                    </Col>

                                </Row>
                                <Row>
                                    <Col md={6}>
                                        <Form.Group as={Row} className="mb-3">
                                            <Form.Label column sm="5">Weight:</Form.Label>
                                            <Col sm="7">
                                                <Form.Control readOnly value={formData.weight} />
                                            </Col>
                                        </Form.Group>
                                    </Col>

                                    <Col md={6}>
                                        <Form.Group as={Row} className="mb-3">
                                            <Form.Label column sm="5">Temperature:</Form.Label>
                                            <Col sm="7">
                                                <Form.Control readOnly value={formData.temperature} />
                                            </Col>
                                        </Form.Group>
                                    </Col>
                                </Row>

                                <Row>
                                    <Col md={6}>
                                        <Form.Group as={Row} className="mb-3">
                                            <Form.Label column sm="5">BP:</Form.Label>
                                            <Col sm="7">
                                                <Form.Control readOnly value={formData.bp} />
                                            </Col>
                                        </Form.Group>
                                    </Col>

                                    <Col md={6}>
                                        <Form.Group as={Row} className="mb-3">
                                            <Form.Label column sm="5">SPO2:</Form.Label>
                                            <Col sm="7">
                                                <Form.Control readOnly value={formData.spo2} />
                                            </Col>
                                        </Form.Group>
                                    </Col>
                                </Row>

                                <Row>
                                    <Col md={6}>
                                        <Form.Group as={Row} className="mb-3">
                                            <Form.Label column sm="5">Instruction :</Form.Label>
                                            <Col sm="7">
                                                <Form.Control readOnly value={formData.instruction} />
                                            </Col>
                                        </Form.Group>
                                    </Col>

                                    <Col md={6}>
                                        <Form.Group as={Row} className="mb-3">
                                            <Form.Label column sm="5">Advice:</Form.Label>
                                            <Col sm="7">
                                                <Form.Control readOnly value={formData.advice} />
                                            </Col>
                                        </Form.Group>
                                    </Col>
                                </Row>

                                <Row>
                                    <Col md={6}>
                                        <Form.Group as={Row} className="mb-3">
                                            <Form.Label column sm="5">Follow-up :</Form.Label>
                                            <Col sm="7">
                                                <Form.Control readOnly value={formData.follow_up} />
                                            </Col>
                                        </Form.Group>
                                    </Col>

                                    <Col md={6}>
                                        <Form.Group as={Row} className="mb-3">
                                            <Form.Label column sm="5">Diagnosis :</Form.Label>
                                            <Col sm="7">
                                                <Form.Control readOnly value={formData.diagnosis} />
                                            </Col>
                                        </Form.Group>
                                    </Col>
                                </Row>

                                <table className="table table-bordered mt-3">
                                    <thead>
                                        <tr>
                                            <th rowSpan="2">Drug Name</th>
                                            <th rowSpan="2">Units</th>
                                            <th rowSpan="2">Days</th>
                                            <th rowSpan="2">Instruction</th>
                                            <th colSpan="3">Frequency</th>
                                            <th rowSpan="2">Intake</th>
                                        </tr>
                                        <tr>
                                            <th>MNG</th>
                                            <th>AFN</th>
                                            <th>NIGHT</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {formData.prescription_medicines.map((med, index) => (
                                            <tr key={index}>
                                                <td>{med.medicine}</td>
                                                <td>{med.medicine_type}</td>
                                                <td>{med.duration}</td>
                                                <td>{med.med_instruction}</td>
                                                <td>{med.morning}</td>
                                                <td>{med.afternoon}</td>
                                                <td>{med.night}</td>
                                                <td>{med.intake}</td>
                                            </tr>
                                        ))}
                                    </tbody>

                                </table>
                            </Form>
                        </Col>
                    </Row>
                </Container>
            </div>
        </>
    )
}

export default PDF_prescription
