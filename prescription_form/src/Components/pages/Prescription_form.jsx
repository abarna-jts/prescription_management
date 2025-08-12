import React, { useState } from 'react'
import { Container, Row, Col, Form, InputGroup, Button } from 'react-bootstrap';
import Select from "react-select";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import axios from 'axios';

function Prescription_form() {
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
    setRows(prevRows => [...prevRows, {
      medicine: '',
      medicine_type: '',
      duration: '',
      intake: '',
      med_instruction: '',
      morning: '',
      afternoon: '',
      night: '',
    }]);
  };

  const apiRoute = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
  });

  const handleRemoveRow = (index) => {
    setRows(prevRows => prevRows.filter((_, i) => i !== index));
  };

  const handleMedicineChange = (index, newValue) => {
    setRows(prevRows =>
      prevRows.map((row, i) =>
        i === index ? { ...row, medicine: newValue } : row
      )
    );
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
    setFormData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  const handleCheckChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleRowChange = (index, e) => {
    const updatedRows = [...rows];
    const { name, value } = e.target;
    updatedRows[index][name] = value;
    setRows(updatedRows);
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!formData.gender) {
      alert("Please select Gender Category.");
      return;
    }

    if (!formData.patient_type) {
      alert("Please select Patient Type.");
      return;
    }

    const flattenField = (field) => rows.map(r => r[field] || '').join(',');

    const data = {
      ...formData,
      medicine: flattenField('medicine'),
      medicine_type: flattenField('medicine_type'),
      duration: flattenField('duration'),
      intake: flattenField('intake'),
      med_instruction: flattenField('med_instruction'),
      morning: flattenField('morning'),
      afternoon: flattenField('afternoon'),
      night: flattenField('night'),
    };

    console.log("Submitting data:", data);

    try {
      const res = await apiRoute.post('/prescription/create_prescription', data);
      console.log(res);
      alert("Prescription Form Submitted Successfully");

    } catch (error) {
      alert("Error submitting form");
      console.error("Error submitting form", error);
    }
  };

  // const PrescriptionID = (e) =>{
  //   e.preventDefault();
  //   const count = 
  //   const prescriptionID = "PID00".count;

  //   console.log(prescriptionID);

  // }

  return (
    <div>
      <Container fluid>
        <Row className='d-flex align-items-center justify-content-between my-4'>

          <Col md={12} className="text-center">
            <h3 className="section_title">Prescription Form</h3>
          </Col>

        </Row>
      </Container>

      <Container>
        <Row>
          <Form onSubmit={handleSubmit}>
            <h4 className='sub_heading'>Patient Details :</h4>
            <Row>
              <Col md={6}>
                <Form.Group as={Row} className="mb-3">
                  <Form.Label column sm={4}>Patient Name :</Form.Label>
                  <Col sm={6}>
                    <Form.Control
                      type='text'
                      name='patient_name'
                      value={formData.patient_name}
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
                      value={formData.age}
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
                      value={formData.phone_no}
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
                      checked={formData.gender === 'Male'}
                      onChange={handleCheckChange}
                    />
                    <Form.Check
                      type="radio"
                      label="Female"
                      name="gender"
                      value="Female"
                      checked={formData.gender === 'Female'}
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
                      checked={formData.patient_type === 'New'}
                      onChange={handleCheckChange}
                    />
                    <Form.Check
                      type="radio"
                      label="Review"
                      name="patient_type"
                      value="Review"
                      checked={formData.patient_type === 'Review'}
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
                      value={formData.location}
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
                      value={formData.dr_name}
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
                      value={formData.prescription_date}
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
                      value={formData.spo2}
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
                      value={formData.hospital_name}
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
                      value={formData.weight}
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
                      value={formData.temperature}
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
                      value={formData.bp}
                      onChange={handleInputChange}
                      required />
                  </Col>
                </Form.Group>
                <Form.Group as={Row} className="mb-3">
                  <Form.Label column sm={4}>Instruction</Form.Label>
                  <Col sm={6}>
                    <Form.Control as="textarea" rows={1} name='instruction'
                      value={formData.instruction}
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
                        value={formData.advice}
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
                        value={formData.follow_up}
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
                        value={formData.diagnosis}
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
                {rows.map((_, i) => (
                  <tr key={i}>
                    <td>
                      <Row>
                        <Col md={5} className='px-0'>
                          <button type="button" id="meadd" className="btn btn-sm btn-primary add" onClick={handleAddRow}>+</button>
                        </Col>
                        <Col md={7} className='px-0'>
                          {' '}
                          <button type="button" className="btn btn-sm btn-danger remove" onClick={() => handleRemoveRow(i)}>-</button>
                        </Col>
                      </Row>
                    </td>

                    <td>
                      <div className="input-group mb-2" style={{ margin: 'auto' }}>
                        <Row style={{ width: "100%" }}>
                          <Col md={9} className='px-1'>
                            <Autocomplete
                              options={medicineOptions}
                              value={rows[i].medicine}
                              onChange={(event, newValue) => handleMedicineChange(i, newValue)}
                              required
                              // value={rows.medicine}
                              // onChange={(event, newValue) => handleMedicineChange(i, newValue)}
                              renderInput={(params) => (
                                <TextField {...params} label="Select Medicine" variant="outlined" />
                              )}
                            />

                          </Col>
                          <Col md={3} className='px-1'>
                            <select
                              className="form-select"
                              name="medicine_type"
                              value={rows[i].medicine_type}
                              onChange={(e) => handleRowChange(i, e)}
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
                        min={1}
                        name="duration"
                        required
                        value={rows[i].duration}
                        onChange={(e) => handleRowChange(i, e)}
                        placeholder="Duration"
                        autoComplete="off"
                        className="form-control"

                      />
                    </td>

                    <td>
                      <select
                        className="form-select"
                        name="intake"
                        defaultValue="" // ← for initial default
                        value={rows[i].intake}
                        onChange={(e) => handleRowChange(i, e)}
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
                        placeholder="instruction"
                        value={rows[i].instruction}
                        onChange={(e) => handleRowChange(i, e)}
                        rows="1"
                        className="form-control"

                      ></textarea>
                    </td>

                    <td>
                      <input
                        type="text"
                        name="morning"
                        min={0}
                        value={rows[i].morning}
                        onChange={(e) => handleRowChange(i, e)}
                        placeholder="morning"
                        autoComplete="off"
                        className="form-control"
                        style={{ width: '100%', margin: 'auto' }}
                      />
                    </td>

                    <td>
                      <input
                        type="text"
                        name="afternoon"
                        min={0}
                        placeholder="afternoon"
                        value={rows[i].afternoon}
                        onChange={(e) => handleRowChange(i, e)}
                        autoComplete="off"
                        className="form-control"
                        style={{ width: '100%', margin: 'auto' }}
                      />
                    </td>

                    <td>
                      <input
                        type="text"
                        name="night"
                        min={0}
                        placeholder="Days"
                        value={rows[i].night}
                        onChange={(e) => handleRowChange(i, e)}
                        autoComplete="off"
                        className="form-control"
                        style={{ width: '100%', margin: 'auto' }}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            <Col md={12} className="mt-3 mb-5 d-flex justify-content-center align-items-center">
              <Button variant="btn btn-primary" type='submit'>Save</Button>
            </Col>
          </Form>
        </Row>
      </Container>
    </div>
  )
}

export default Prescription_form
