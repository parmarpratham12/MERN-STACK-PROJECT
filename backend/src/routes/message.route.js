import express from 'express';
import { protectRoute } from '../middleware/auth.middleware.js';
import { getUserForSidebar } from '../controllers/meassage.controller.js';
import { getMessaeges } from '../controllers/meassage.controller.js';
import { sendMessage } from '../controllers/meassage.controller.js';

const router = express.Router();

router.get("/users",protectRoute , getUserForSidebar);
router.get("/:id",protectRoute , getMessaeges);

router.post("/send/:id", protectRoute, sendMessage);    




export default router;

