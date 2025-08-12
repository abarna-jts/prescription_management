import express from 'express';
import { createPrescription, getPrescriptionAll, getPrescription, updatePrescription } from '../controller/prescription.js';
const router = express.Router();

router.post('/create_prescription', createPrescription);
router.get('/getPrescriptionAll', getPrescriptionAll);
router.get('/getPrescription/:prescription_id', getPrescription);
router.put('/updatePrescription/:prescription_id', updatePrescription)

export default router;