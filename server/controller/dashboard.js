import db from '../db.js';

const getPrescription = async (req, res) => {
    try {
        const sql = `
      SELECT * FROM prescription_table 
      ORDER BY created_at DESC 
      LIMIT 2
    `;
        const [results] = await db.query(sql);
        res.json(results);
    } catch (err) {
        console.error("Error fetching data:", err);
        res.status(500).json({ error: "Database error" });
    }
}

const totalPrescription = async (req, res) => {
    try {
        const sql = "SELECT COUNT(*) as totalPrescription FROM prescription_table";
        const [results] = await db.query(sql);
        res.json(results[0]); // Send just the result object, not an array
    } catch (err) {
        console.error("Error fetching data:", err);
        res.status(500).json({ error: "Database error" });
    }
}

const totalPatient = async (req, res) => {
    try {
        const sql = "SELECT COUNT(DISTINCT patient_name) AS totalPatient FROM prescription_table";
        const [results] = await db.query(sql);
        res.json(results[0]); // Send just the result object, not an array
    } catch (err) {
        console.error("Error fetching data:", err);
        res.status(500).json({ error: "Database error" });
    }
}

const getMonthlyPrescription = async (req, res) => {
    try {
        const sql = `
            SELECT 
                DATE_FORMAT(prescription_date, '%Y-%m') AS month,
                COUNT(*) AS totalPrescriptions
            FROM prescription_table
            GROUP BY month
            ORDER BY month ASC
        `;
        const [results] = await db.query(sql);
        res.json(results);
    } catch (err) {
        console.error("Error fetching monthly prescription data:", err);
        res.status(500).json({ error: "Database error" });
    }
};


export {
    getPrescription,
    totalPrescription,
    totalPatient,
    getMonthlyPrescription
};