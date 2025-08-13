import db from '../db.js';

const createPrescription = async (req, res) => {
    const {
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
        const [rows] = await db.query(
            'SELECT prescription_id FROM prescription_table ORDER BY prescription_id DESC LIMIT 1'
        );

        let nextNumber = 1;
        if (rows.length > 0 && rows[0].prescription_id) {
            const lastId = parseInt(String(rows[0].prescription_id).replace('PID', ''), 10);
            nextNumber = lastId + 1;
        }

        const prescription_id = `PID${String(nextNumber).padStart(3, '0')}`;
        console.log("prescription ID:", prescription_id);


        const insertQuery = `
      INSERT INTO prescription_table (
        prescription_id, patient_name, age, phone_no, gender, patient_type, location, dr_name,
        prescription_date, spo2, weight,hospital_name, temperature,bp, instruction, advice, follow_up, diagnosis,
        medicine, medicine_type, duration, intake, med_instruction, morning, afternoon, night
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

        const values = [
            prescription_id, patient_name, age, phone_no, gender, patient_type, location, dr_name,
            prescription_date, spo2, weight, hospital_name, temperature, bp, instruction, advice, follow_up, diagnosis,
            medicine, medicine_type, duration, intake, med_instruction, morning, afternoon, night
        ];

        console.log("Insert Values:", values);

        await db.query(insertQuery, values);
        res.status(201).json({ message: "Prescription and Medicine Summary Saved Successfully" });
    } catch (error) {
        console.error("Error inserting prescription:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

const getPrescriptionAll = async (req, res) => {
    try {
        const [rows] = await db.query("SELECT * FROM prescription_table");

        res.status(200).json({
            message: "Perscription Medicines Record Retrieved Successfully",
            data: rows, // ✅ THIS is what your frontend expects
        });
    } catch (error) {
        console.error("Error fetching visit details:", error);
        res.status(500).json({ message: "Server Error" });
    }
}

const getPrescription = async (req, res) => {
    const prescription_id = req.params.prescription_id;

    const query = `
   SELECT * from prescription_table WHERE prescription_id=?;
  `;

    try {
        const [results] = await db.query(query, [prescription_id]);
        if (results.length === 0) {
            return res.status(404).json({ message: 'Prescription not found' });
        }
        const prescription = {
            patient_name: results[0].patient_name,
            age: results[0].age,
            phone_no: results[0].phone_no,
            gender: results[0].gender,
            patient_type: results[0].patient_type,
            location: results[0].location,
            dr_name: results[0].dr_name,
            prescription_date: results[0].prescription_date,
            spo2: results[0].spo2,
            weight: results[0].weight,
            hospital_name: results[0].hospital_name,
            temperature: results[0].temperature,
            bp: results[0].bp,
            instruction: results[0].instruction,
            advice: results[0].instruction,
            follow_up: results[0].follow_up,
            diagnosis: results[0].diagnosis,

            prescription_medicines: results.map(row => ({
                prescription_id: row.prescription_id,
                medicine: row.medicine,
                medicine_type: row.medicine_type,
                duration: row.duration,
                intake: row.intake,
                med_instruction: row.med_instruction,
                morning: row.morning,
                afternoon: row.afternoon,
                night: row.night,
            })),
        };
        res.status(200).json({ prescription });
    } catch (err) {
        console.error('Error fetching prescription by ID:', err);
        return res.status(500).json({ message: 'Database error' });
    }
}

const updatePrescription = async (req, res) => {
    try {
        const prescription_id = req.params.prescription_id;

        const {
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

        const updateQuery = `
      UPDATE prescription_table SET patient_name = ?, age = ?, phone_no = ?, gender = ?, patient_type = ?,
        location =?, dr_name = ?, prescription_date = ?, spo2 = ?, weight = ?, hospital_name = ?,
        temperature = ?, bp = ?, instruction = ?, advice = ?, follow_up = ?, diagnosis= ?,
        medicine = ?, medicine_type = ?, duration =?, intake = ?, med_instruction = ?,
        morning = ?, afternoon = ?, night = ?
      WHERE prescription_id = ?
    `;

        const values = [
            patient_name, age, phone_no, gender, patient_type, location, dr_name,
            prescription_date, spo2, weight, hospital_name, temperature, bp, instruction, advice, follow_up, diagnosis,
            medicine, medicine_type, duration, intake, med_instruction, morning, afternoon, night,
            prescription_id // <-- WHERE clause at the end
        ];

        const [result] = await db.query(updateQuery, values);

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Prescription not found or not updated' });
        }

        res.status(200).json({ message: 'Prescription updated successfully' });
    } catch (error) {
        console.error("❌ Error updating prescription:", error);
        res.status(500).json({ error: "Internal server error" });
    }
}

const deletePrescription = async (req, res) =>{
    const prescription_id = req.params.prescription_id;

    const deletequery = "DELETE FROM prescription_table WHERE prescription_id = ?";
    const values = [
        prescription_id
    ];

    db.query(deletequery, values, (err, data) => {
        if (err) {
            return res.status(500).json({ message: "Database Error", error: err });
        }
        res
            .status(201)
            .json({ message: "Prescription Deleted Successfully", data: data });
    });
}
export {
    createPrescription,
    getPrescriptionAll,
    getPrescription,
    updatePrescription,
    deletePrescription
};