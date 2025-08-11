import express from 'express';
import { createPrescription } from '../controller/prescription.js';
const router = express.Router();

router.post('/create_prescription', createPrescription);

export default router;