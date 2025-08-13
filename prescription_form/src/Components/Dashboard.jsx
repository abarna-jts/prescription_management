import React, { useState, useEffect } from 'react'
import { Container, Row, Col, Form, InputGroup, Button } from 'react-bootstrap';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart,
  Pie, Cell
} from "recharts";
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import axios from 'axios';

function Dashboard() {
  const [prescription, setPrescription] = useState([]);
  const [totalPrescription, setTotalPrescription] = useState(0);
  const [totalPatient, setTotalPatient] = useState(0);
  const [prescriptionRecordData, setNursePrescriptionData] = useState([]);

  const apiRoute = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
  });

  useEffect(() => {
    const fetchTotalPrescription = async () => {
      try {
        const response = await apiRoute.get("/dashboard/totalPrescription");
        setTotalPrescription(response.data.totalPrescription);
      } catch (error) {
        console.error("Failed to fetch Prescription data:", error);
      }
    };

    fetchTotalPrescription(); // Call the async function
  }, []);

  useEffect(() => {
    const fetchTotalPatient = async () => {
      try {
        const response = await apiRoute.get("/dashboard/totalPatient");
        setTotalPatient(response.data.totalPatient);
      } catch (error) {
        console.error("Failed to fetch Patient data:", error);
      }
    };

    fetchTotalPatient(); // Call the async function
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await apiRoute.get("/dashboard/get_table_prescription");
        setPrescription(response.data);
      } catch (error) {
        console.error("Failed to fetch rescue data:", error);
      }
    };

    fetchData(); // Call the async function
  }, []);

  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
    "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  useEffect(() => {
    const fetchPrescriptionRecord = async () => {
      try {
        const res = await apiRoute.get("/dashboard/getMonthlyPrescription");
        // console.log("API response for Prescription record:", res.data);

        // Normalize and align the data
        const fullData = MONTHS.map(monthShort => {
          const found = res.data.find(item =>
            item.month.toLowerCase() === monthShort.toLowerCase()
          );
          return {
            prescription_date: monthShort,
            value: found ? found.value : 0
          };
        });

        console.log(fullData);
        setNursePrescriptionData(fullData);
      } catch (error) {
        console.error("Error fetching Prescription record data:", error);
      }
    };

    fetchPrescriptionRecord();
  }, []);

  // const nurseRecordData = [
  //   { name: "Jan", count: 24 },
  //   { name: "Feb", count: 18 },
  //   { name: "Mar", count: 32 },
  //   { name: "Apr", count: 27 },
  //   { name: "May", count: 40 },
  //   { name: "Jun", count: 35 },
  //   { name: "Jul", count: 20 },
  //   { name: "Aug", count: 10 },
  //   { name: "Sep", count: 16 },
  //   { name: "Oct", count: 37 },
  //   { name: "Nov", count: 23 },
  //   { name: "Dec", count: 31 },
  // ]

  const percentage = 75.55;

  return (
    <Container fluid className='pt-4'>
      <Row className='d-flex align-items-start justify-content-around'>
        <Col md={6}>
          <Row>
            <Col md={6}>
              <div className="rounded_box">
                <div className="content_text">
                  <h6>No.of Prescription</h6>
                  <h3>{totalPrescription}</h3>
                </div>
                <div className="icon_class">
                  <i className="fa-solid fa-pills"></i>
                </div>
              </div>
            </Col>

            <Col md={6}>
              <div className="rounded_box">
                <div className="content_text">
                  <h6>No.of Patients</h6>
                  <h3>{totalPatient}</h3>
                </div>
                <div className="icon_class">
                  <i className="fa-solid fa-user"></i>
                </div>
              </div>
            </Col>
          </Row>
          <Row className='mt-5 pt-2'>
            <h5>Monthly Health Report by Nurse</h5>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={prescriptionRecordData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" /> {/* changed from month */}
                <YAxis ticks={[0, 5, 10, 15, 20, 25, 30, 35, 40]} domain={[0, 'dataMax + 2']} />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" fill="rgb(156 222 255)" name="Monthly Entries" /> {/* changed from value */}
              </BarChart>
            </ResponsiveContainer>
          </Row>

        </Col>
        <Col md={5}>
          <div className="p-4 bg-white rounded-lg text-center circle_chart">
            <h5>Prescription Progress this Month</h5>
            <p className="text-muted">This chart displays month-wise prescription counts for this month.</p>

            <div style={{ width: 200, margin: '0 auto' }}>
              <CircularProgressbar
                value={percentage}
                text={`${percentage.toFixed(2)}%`}
                strokeWidth={10}
                styles={buildStyles({
                  textColor: '#000',
                  pathColor: 'rgb(156 222 255)',
                  trailColor: '#f3f2f2ff',
                })}
              />
            </div>

            <div className="mt-3">
              <span className="badge bg-success">+10%</span>
            </div>

            <p className="mt-2">
              This month, <strong>20 prescriptions</strong> have been created.<br />
              Keep up your work good!
            </p>
          </div>
        </Col>
      </Row>
      <Row className='mt-4 d-flex align-items-center justify-content-around'>
        <Col md={8}>
          <h5 className='text-start'>Latest Prescription</h5>
          <table className="table table-bordered dashboard_table">
            <thead>
              <tr>
                <th>S.no</th>
                <th>Prescription ID</th>
                <th>Patient Name</th>
                <th>Medicines</th>
                <th>Prescription Date</th>
                <th>Doctor Name</th>
                <th>Name of the Hospital</th>
              </tr>
            </thead>
            <tbody>
              {prescription.map((item, index) => (
                <tr key={item.id || index}>
                  <th scope="row">{index + 1}</th>
                  <td>{item.prescription_id}</td>
                  <td>{item.patient_name}</td>
                  <td>{item.medicine}</td>
                  <td>{item.prescription_date}</td>
                  <td>{item.dr_name}</td>
                  <td>{item.dr_name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Col>
        <Col md={2}>
          <div className="icon-class">

          </div>
        </Col>
      </Row>
    </Container>
  )
}

export default Dashboard
