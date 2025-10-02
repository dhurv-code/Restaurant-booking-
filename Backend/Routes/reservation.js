import express from 'express'
import {sendReservation} from "../controller/transer_to_backend.js"

const router = express.Router();

router.post("/send",sendReservation)

export default router;

