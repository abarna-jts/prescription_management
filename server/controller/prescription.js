import db from '../db.js';

const createPrescription = async (req, res) => {
    const {
        patient_id,
        patient_name,
        age,
        phone_no,
        gender,
        patient_type,
        location,
        dr_name,
        prescription_date,
        spo2,
        weight,
        hospital_name,
        temperature,
        bp,
        instruction,
        advice,
        follow_up,
        diagnosis,
        medicine,
        medicine_type,
        duration,
        intake,
        med_instruction,
        morning,
        afternoon,
        night
    } = req.body;

    try {
        const insertQuery = `
      INSERT INTO prescription_table (
        patient_id, patient_name, age, phone_no, gender, patient_type, location, dr_name,
        prescription_date, spo2, weight,hospital_name, temperature,bp, instruction, advice, follow_up, diagnosis,
        medicine, medicine_type, duration, intake, med_instruction, morning, afternoon, night
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

        const values = [
            patient_id, patient_name, age, phone_no, gender, patient_type, location, dr_name,
            prescription_date, spo2, weight, hospital_name, temperature, bp, instruction, advice, follow_up, diagnosis,
            medicine, medicine_type, duration, intake, med_instruction, morning, afternoon, night
        ];

        await db.query(insertQuery, values);
        res.status(201).json({ message: "Prescription and Medicine Summary Saved Successfully" });
    } catch (error) {
        console.error("Error inserting prescription:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

export {
    createPrescription
};