import React from 'react'
import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Container, Row, Col, Form, InputGroup, Button } from 'react-bootstrap';
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import axios from 'axios';

function Edit_Prescription() {

    const { prescription_id } = useParams();

    const [viewData, setViewData] = useState({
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
        prescription_medicines: [],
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

    const handleAddRow = () => {
        const newRow = {
            patient_id: viewData.patient_id, // Auto assign existing prescription ID
            medicine: '',
            medicine_type: '',
            duration: '',
            intake: '',
            med_instruction: '',
            morning: '',
            afternoon: '',
            night: '',
        };

        setViewData((prevData) => ({
            ...prevData,
            prescription_medicines: [...prevData.prescription_medicines, newRow],
        }));
    };

    const apiRoute = axios.create({
        baseURL: import.meta.env.VITE_API_BASE_URL,
    });

    const handleRemoveRow = (index) => {
        setViewData(prev => {
            const newMedicines = [...prev.prescription_medicines];
            newMedicines.splice(index, 1); // remove the item at the given index
            return { ...prev, prescription_medicines: newMedicines };
        });
    };

    const handleMedicineChange = (index, newValue) => {
        setViewData(prevData => ({
            ...prevData,
            prescription_medicines: prevData.prescription_medicines.map((row, i) =>
                i === index ? { ...row, medicine: newValue } : row
            )
        }));
    };

    const medicineOptions = [
        "AMLONG 5MG", "ENALAPRIL 2.5 MG", "GLYNASE 5MG", "METFORMIN 500 MG",
        "METOPROLOL 25 MG", "DOLO 650", "BRUFEN 400 MG", "EMESET 4 MG",
        "DULCOLAX 10 MG", "PARACETAMOL 150MG", "EMESET 2MG", "AVIL 2ML",
        "DEXA 4MG", "BETADINE OINTMENT 15GM", "BETAMETHASONE OINTMENT 30GM",
        "MOOV CREAM 50GM", "LIQUID PARAFFIN", "CANDID POWDER", "AMLONG 5 MG", "B COMPLEX", "CALCIUM", "CARBAMAZEPINE 200 MG", "CHLORPROMAZINE 100 MG",
        "CLOAZEPAM 0.5MG", "CLOZAPINE 50MG", "DIAZEPAM 5MG", "ENALAPRIL 2.5MG",
        "FLUOXETINE 20 MG", "FST", "GLIPIZIDE 5 MG", "HALOPERIDOL 1.5 MG", "HALOPERIDOL 5 MG",
        "LORAZEPAM 2 MG", "METOPROLOL 25MG", "NITRAZEPAM 5MG",
        "OLANZIPINE 5MG", "OMEZ 20 MG", "PANDAP 40GM", "PHENITION SODIUM 100 MG",
        "PROPANOLOL 40 MG", "RANTAC 150 MG", "RISPERIDONE 2MG", "SODIUM VALPROATE 200MG",
        "TRIHEXYPHENIDYL 2MG", "VITAMIN C"
    ];

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setViewData(prevData => ({
            ...prevData,
            [name]: value
        }));
    };

    const handleCheckChange = (e) => {
        const { name, value } = e.target;
        setViewData((prev) => ({ ...prev, [name]: value }));
    };

    const handleRowChange = (index, e) => {
        const { name, value } = e.target;

        if (name === 'id') return; // skip id

        const updatedMedicines = [...viewData.prescription_medicines];
        updatedMedicines[index] = {
            ...updatedMedicines[index],
            [name]: value, // updates medicine or medicine_type
        };

        setViewData((prev) => ({
            ...prev,
            prescription_medicines: updatedMedicines,
        }));
    };

    useEffect(() => {
        const handleEditform = async () => {
            try {
                const response = await apiRoute.get(`/prescription/getPrescription/${prescription_id}`);
                const data = response.data.prescription;
                const meds = data.prescription_medicines;

                // console.log("Fetched meds:", meds);
                // console.log("Fetched data:", data);

                // Split values safely into arrays
                const splitByCommaOrJSON = (value) => {
                    if (!value) return [];
                    if (Array.isArray(value)) return value;

                    try {
                        const parsed = JSON.parse(value);
                        if (Array.isArray(parsed)) return parsed;
                    } catch (e) {
                        // Not JSON — fallback to comma splitting
                    }

                    if (typeof value === 'string') {
                        return value.split(',').map(item => item.trim());
                    }

                    return [];
                };

                if (Array.isArray(meds) && meds.length > 0) {
                    const firstMed = meds[0];

                    // ✅ If it’s already row-wise (each row is one medicine object), just use it
                    if (
                        typeof firstMed.medicine === "string" &&
                        !firstMed.medicine.trim().startsWith("[") &&
                        meds.length > 1
                    ) {
                        console.log("Detected row-wise medicine format.");
                        setViewData({
                            ...data,
                            prescription_medicines: meds,
                        });
                    } else {
                        // 🔄 Column-wise — split each field into arrays
                        console.log("Detected column-wise medicine format.");
                        const prescription_id = splitByCommaOrJSON(firstMed.prescription_id);
                        const medicines = splitByCommaOrJSON(firstMed.medicine);
                        const types = splitByCommaOrJSON(firstMed.medicine_type);
                        const durations = splitByCommaOrJSON(firstMed.duration);
                        const instructions = splitByCommaOrJSON(firstMed.med_instruction);
                        const mornings = splitByCommaOrJSON(firstMed.morning);
                        const afternoons = splitByCommaOrJSON(firstMed.afternoon);
                        const nights = splitByCommaOrJSON(firstMed.night);
                        const intakes = splitByCommaOrJSON(firstMed.intake);

                        console.log("Duration of edit", durations);

                        const formattedMeds = medicines.map((medName, i) => {
                            const isOther = !medicineOptions.includes(medName); // not in predefined list
                            return {
                                prescription_id: prescription_id[i],
                                medicine: medicines[i] || '',
                                medicine_type: types[i] || '',
                                duration: durations[i] || '',
                                med_instruction: instructions[i] || '',
                                morning: mornings[i] || '',
                                afternoon: afternoons[i] || '',
                                night: nights[i] || '',
                                intake: intakes[i] || '',
                            };
                        });


                        console.log("Parsed intake values:", intakes);

                        setViewData({
                            ...data,
                            prescription_medicines: formattedMeds,
                        });
                    }
                } else {
                    console.warn("No valid prescription_medicines data.");
                    setViewData({
                        ...data.prescription,
                        prescription_medicines: [],
                    });
                }
            } catch (error) {
                console.error('Error fetching prescription:', error);
            }
        };
        handleEditform();
    }, [prescription_id]);

    const handleUpdate = async (e) => {
        e.preventDefault();

        try {
            // Flatten helper
            const flattenField = (field) =>
                viewData.prescription_medicines.map(row => row[field] || '').join(',');

            const data = {
                ...viewData,
                medicine: flattenField('medicine'),
                medicine_type: flattenField('medicine_type'),
                duration: flattenField('duration'),
                intake: flattenField('intake'),
                med_instruction: flattenField('med_instruction'),
                morning: flattenField('morning'),
                afternoon: flattenField('afternoon'),
                night: flattenField('night'),
            };

            console.log("Sending update data:", data);

            const response = await apiRoute.put(
                `/prescription/updatePrescription/${prescription_id}`,
                data
            );

            if (response.status === 200) {
                alert("Updated successfully!");
            } else {
                alert(`Update failed: ${response.data.message}`);
            }
        } catch (error) {
            console.error("Axios update error:", error);
            if (error.response) {
                alert(`Error: ${error.response.data.message}`);
            } else {
                alert("Network or server error occurred.");
            }
        }
    };

    return (
        <>
            <Container fluid>
                <Row className='d-flex align-items-center justify-content-between my-4'>

                    <Col md={12} className="text-center">
                        <h3 className="section_title">Edit Prescription Form</h3>
                    </Col>

                </Row>
            </Container>

            <Container>
                <Row>
                    <Form onSubmit={handleUpdate}>
                        <h4 className='sub_heading'>Patient Details :</h4>
                        <Row>
                            <Col md={6}>
                                <Form.Group as={Row} className="mb-3">
                                    <Form.Label column sm={4}>Patient Name :</Form.Label>
                                    <Col sm={6}>
                                        <Form.Control
                                            type='text'
                                            name='patient_name'
                                            value={viewData.patient_name}
                                            onChange={handleInputChange}
                                            required />
                                    </Col>
                                </Form.Group>

                                <Form.Group as={Row} className="mb-3">
                                    <Form.Label column sm={4}>Age :</Form.Label>
                                    <Col sm={6}>
                                        <Form.Control
                                            type='text'
                                            name='age'
                                            value={viewData.age}
                                            onChange={handleInputChange}
                                            required />
                                    </Col>
                                </Form.Group>

                                <Form.Group as={Row} className="mb-3">
                                    <Form.Label column sm={4}>Phone No. :</Form.Label>
                                    <Col sm={6}>
                                        <Form.Control
                                            type='number'
                                            name='phone_no'
                                            value={viewData.phone_no}
                                            onChange={handleInputChange}
                                            required />
                                    </Col>
                                </Form.Group>


                            </Col>
                            <Col md={6}>
                                <Form.Group as={Row} className="mb-3">
                                    <Form.Label column sm={4}>Gender :</Form.Label>
                                    <Col sm={6} className='d-flex '>
                                        <Form.Check
                                            type="radio"
                                            label="Male"
                                            name="gender" // Important: Same name for all radios in a group
                                            value="Male"
                                            checked={viewData.gender === 'Male'}
                                            onChange={handleCheckChange}
                                        />
                                        <Form.Check
                                            type="radio"
                                            label="Female"
                                            name="gender"
                                            value="Female"
                                            checked={viewData.gender === 'Female'}
                                            onChange={handleCheckChange}
                                        />
                                    </Col>
                                </Form.Group>

                                <Form.Group as={Row} className="mb-3">
                                    <Form.Label column sm={4}>Patient Type :</Form.Label>
                                    <Col sm={6} className='d-flex '>
                                        <Form.Check
                                            type="radio"
                                            label="New"
                                            name="patient_type" // Important: Same name for all radios in a group
                                            value="New"
                                            checked={viewData.patient_type === 'New'}
                                            onChange={handleCheckChange}
                                        />
                                        <Form.Check
                                            type="radio"
                                            label="Review"
                                            name="patient_type"
                                            value="Review"
                                            checked={viewData.patient_type === 'Review'}
                                            onChange={handleCheckChange}
                                        />
                                    </Col>
                                </Form.Group>

                                <Form.Group as={Row} className="mb-3">
                                    <Form.Label column sm={4}>Location :</Form.Label>
                                    <Col sm={6}>
                                        <Form.Control
                                            type='text'
                                            name='location'
                                            value={viewData.location}
                                            onChange={handleInputChange}
                                            required />
                                    </Col>
                                </Form.Group>
                            </Col>
                        </Row>
                        <h4 className='sub_heading'>Prescription Details :</h4>
                        <Row>
                            <Col md={6}>
                                <Form.Group as={Row} className="mb-3">
                                    <Form.Label column sm={4}>Doctor Name :</Form.Label>
                                    <Col sm={6}>
                                        <Form.Control
                                            type='text'
                                            name='dr_name'
                                            value={viewData.dr_name}
                                            onChange={handleInputChange}
                                            required />
                                    </Col>
                                </Form.Group>
                                <Form.Group as={Row} className="mb-3">
                                    <Form.Label column sm={4}>Prescription Date :</Form.Label>
                                    <Col sm={6}>
                                        <Form.Control
                                            type='date'
                                            name='prescription_date'
                                            value={viewData.prescription_date}
                                            onChange={handleInputChange}
                                            required />
                                    </Col>
                                </Form.Group>
                                <Form.Group as={Row} className="mb-3">
                                    <Form.Label column sm={4}>SPO2 :</Form.Label>
                                    <Col sm={6}>
                                        <Form.Control
                                            type='text'
                                            name='spo2'
                                            value={viewData.spo2}
                                            onChange={handleInputChange}
                                            required />
                                    </Col>
                                </Form.Group>
                                <Form.Group as={Row} className="mb-3">
                                    <Form.Label column sm={4}>Name of the Hospital :</Form.Label>
                                    <Col sm={6}>
                                        <Form.Control
                                            type='text'
                                            name='hospital_name'
                                            value={viewData.hospital_name}
                                            onChange={handleInputChange}
                                            required />
                                    </Col>
                                </Form.Group>

                            </Col>
                            <Col md={6}>
                                <Form.Group as={Row} className="mb-3">
                                    <Form.Label column sm={4}>Weight :</Form.Label>
                                    <Col sm={6}>
                                        <Form.Control
                                            type='text'
                                            name='weight'
                                            value={viewData.weight}
                                            onChange={handleInputChange}
                                            required />
                                    </Col>
                                </Form.Group>
                                <Form.Group as={Row} className="mb-3">
                                    <Form.Label column sm={4}>Temperature :</Form.Label>
                                    <Col sm={6}>
                                        <Form.Control
                                            type='text'
                                            name='temperature'
                                            value={viewData.temperature}
                                            onChange={handleInputChange}
                                            required />
                                    </Col>
                                </Form.Group>
                                <Form.Group as={Row} className="mb-3">
                                    <Form.Label column sm={4}>BP :</Form.Label>
                                    <Col sm={6}>
                                        <Form.Control
                                            type='text'
                                            name='bp'
                                            value={viewData.bp}
                                            onChange={handleInputChange}
                                            required />
                                    </Col>
                                </Form.Group>
                                <Form.Group as={Row} className="mb-3">
                                    <Form.Label column sm={4}>Instruction</Form.Label>
                                    <Col sm={6}>
                                        <Form.Control as="textarea" rows={1} name='instruction'
                                            value={viewData.instruction}
                                            onChange={handleInputChange}
                                            required />
                                    </Col>
                                </Form.Group>
                            </Col>
                            <Row>

                                <Col md={4}>
                                    <Form.Group as={Row} className="mb-3">
                                        <Form.Label column sm={4}>Advice :</Form.Label>
                                        <Col sm={8}>
                                            <Form.Control as="textarea" rows={1} name='advice'
                                                value={viewData.advice}
                                                onChange={handleInputChange}
                                                required />
                                        </Col>
                                    </Form.Group>
                                </Col>
                                <Col md={4}>
                                    <Form.Group as={Row} className="mb-3">
                                        <Form.Label column sm={4}>Follow-up :</Form.Label>
                                        <Col sm={8}>
                                            <Form.Control as="textarea" rows={1} name='follow_up'
                                                value={viewData.follow_up}
                                                onChange={handleInputChange}
                                                required />
                                        </Col>
                                    </Form.Group>
                                </Col>
                                <Col md={4}>
                                    <Form.Group as={Row} className="mb-3">
                                        <Form.Label column sm={4}>Diagnosis :</Form.Label>
                                        <Col sm={8}>
                                            <Form.Control as="textarea" rows={1} name='diagnosis'
                                                value={viewData.diagnosis}
                                                onChange={handleInputChange}
                                                required />
                                        </Col>
                                    </Form.Group>
                                </Col>
                            </Row>
                        </Row>
                        <table className="table mt-3 prescription_table" style={{ overflowWrap: 'break-word', marginBottom: '0px' }}>
                            <thead>
                                <tr style={{ backgroundColor: 'rgb(69 125 153)', color: 'white' }}>
                                    <th>Action</th>
                                    <th className="text-center" style={{ width: "30%", margin: 'auto' }}>Medicine Name / Units</th>
                                    <th style={{ width: '50px', margin: 'auto' }}>Duration(Days)</th>
                                    <th style={{ width: '175px', margin: 'auto' }} >Instruction Intake</th>
                                    <th className="text-center" >Instruction</th>
                                    <th style={{ width: '20px', margin: 'auto' }}>Morning</th>
                                    <th style={{ width: '20px', margin: 'auto' }}>Afternoon</th>
                                    <th style={{ width: '20px', margin: 'auto' }}>Night</th>
                                </tr>
                            </thead>
                            <tbody id="medicine">
                                {viewData.prescription_medicines.map((med, index) => {
                                    return (
                                        <tr key={med.id}>
                                            <td>
                                                <Row>
                                                    <Col md={5}>
                                                        <button type="button" id="meadd" className="btn btn-sm btn-primary add" onClick={handleAddRow}>+</button>
                                                    </Col>
                                                    <Col md={7}>
                                                        {' '}
                                                        <button type="button" className="btn btn-sm btn-danger remove" onClick={() => handleRemoveRow(index)}>-</button>
                                                    </Col>
                                                </Row>
                                            </td>

                                            <td>
                                                <div className="input-group mb-2" style={{ margin: 'auto' }}>
                                                    <Row style={{ width: "100%" }}>
                                                        <Col md={9} className='px-1'>
                                                            <Autocomplete
                                                                options={medicineOptions}
                                                                value={med.medicine}
                                                                onChange={(event, newValue) => handleMedicineChange(index, newValue)}
                                                                renderInput={(params) => (
                                                                    <TextField {...params} label="Select Medicine" variant="outlined" />
                                                                )}
                                                            />

                                                        </Col>
                                                        <Col md={3} className='px-1'>
                                                            <select
                                                                className="form-select"
                                                                name="medicine_type"
                                                                value={med.medicine_type}
                                                                onChange={(e) => handleRowChange(index, e)}
                                                                required
                                                            >
                                                                <option value="" disabled hidden>Select Type</option>
                                                                <option value="mg">mg</option>
                                                                <option value="dl">dl</option>
                                                                <option value="ml">ml</option>
                                                            </select>
                                                        </Col>
                                                    </Row>
                                                    {/* Show SELECT only if not 'ANY OTHER MEDICINE' */}

                                                </div>

                                            </td>
                                            <td>
                                                <input
                                                    type="text"
                                                    min={1}
                                                    name="duration"
                                                    value={med.duration}
                                                    onChange={(e) => handleRowChange(index, e)}
                                                    required
                                                    placeholder="Duration"
                                                    className="form-control"
                                                />
                                            </td>

                                            <td>
                                                <select
                                                    className="form-select"
                                                    name="intake"
                                                    value={med.intake}
                                                    onChange={(e) => handleRowChange(index, e)}
                                                    required
                                                    style={{ width: '140px', margin: 'auto' }}
                                                >
                                                    <option value="" disabled hidden>Select Intake</option>
                                                    <option value="before_food">Before Food</option>
                                                    <option value="after_food">After Food</option>
                                                </select>
                                            </td>

                                            <td>
                                                <textarea
                                                    name="med_instruction"
                                                    placeholder="Instruction"
                                                    value={med.med_instruction}
                                                    onChange={(e) => handleRowChange(index, e)}
                                                    rows="1"
                                                    className="form-control"
                                                ></textarea>
                                            </td>

                                            <td>
                                                <input
                                                    type="text"
                                                    name="morning"
                                                    value={med.morning}
                                                    onChange={(e) => handleRowChange(index, e)}
                                                    placeholder="Morning"
                                                    className="form-control"
                                                />
                                            </td>

                                            <td>
                                                <input
                                                    type="text"
                                                    name="afternoon"
                                                    value={med.afternoon}
                                                    onChange={(e) => handleRowChange(index, e)}
                                                    placeholder="Afternoon"
                                                    className="form-control"
                                                />
                                            </td>

                                            <td>
                                                <input
                                                    type="text"
                                                    name="night"
                                                    value={med.night}
                                                    onChange={(e) => handleRowChange(index, e)}
                                                    placeholder="Night"
                                                    className="form-control"
                                                />
                                            </td>
                                        </tr>
                                    );
                                })}

                            </tbody>
                        </table>

                        <Col md={12} className="mt-3 mb-5 d-flex justify-content-center align-items-center">
                            <Button variant="btn btn-primary" type='submit'>Update</Button>
                        </Col>
                    </Form>
                </Row>
            </Container>
        </>
    )
}

export default Edit_Prescription
