import express from 'express';
import { getPrescription, totalPrescription, totalPatient, getMonthlyPrescription} from '../controller/dashboard.js';
const router = express.Router();

router.get('/get_table_prescription', getPrescription);
router.get('/totalPrescription', totalPrescription);
router.get('/totalPatient', totalPatient);
router.get('/getMonthlyPrescription', getMonthlyPrescription);

export default router;