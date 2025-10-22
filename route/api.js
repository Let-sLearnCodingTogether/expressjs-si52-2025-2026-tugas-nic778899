import express from "express"

import * as faqController from "../controllers/faqController.js"

const api = express.Router()



api.get("/FAQ", faqController.listFAQ)
api.post("/FAQ", faqController.createFAQ)
api.put("/FAQ/:id", faqController.updateFAQ)
api.delete("/FAQ/:id", faqController.deleteFAQ)



export default api