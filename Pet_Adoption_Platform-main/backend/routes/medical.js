import express from "express";
import MedicalRecord from "../models/MedicalRecord.js";

const router = express.Router();

// CREATE MEDICAL RECORD (ADMIN)
router.post("/", async (req, res) => {
  try {
    const { petId, title, description, vetName, date } = req.body;

    if (!petId || !title) {
      return res.status(400).json({ msg: "petId and title are required" });
    }

    const record = await MedicalRecord.create({
      petId,
      title,
      description,
      vetName,
      date
    });

    res.json(record);
  } catch (err) {
    console.error("MEDICAL CREATE ERROR:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

// ✅ GET MEDICAL RECORDS BY PET ID  (THIS WAS MISSING)
router.get("/pet/:petId", async (req, res) => {
  try {
    const records = await MedicalRecord.find({
      petId: req.params.petId
    }).sort({ date: -1 });

    res.json(records);
  } catch (err) {
    console.error("GET MEDICAL ERROR:", err);
    res.status(500).json({ msg: "Server error" });
  }
});
/* DELETE MEDICAL RECORD */
router.delete("/:id", async (req, res) => {
  try {
    const record = await MedicalRecord.findByIdAndDelete(req.params.id);

    if (!record) {
      return res.status(404).json({ msg: "Medical record not found" });
    }

    res.json({ msg: "Medical record deleted" });
  } catch (err) {
    console.error("DELETE MEDICAL ERROR:", err);
    res.status(500).json({ msg: "Server error" });
  }
});

// UPDATE MEDICAL RECORD
router.put("/:id", async (req, res) => {
  try {
    const { title, description, vetName, date } = req.body;

    const updated = await MedicalRecord.findByIdAndUpdate(
      req.params.id,
      { title, description, vetName, date },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ msg: "Medical record not found" });
    }

    res.json({ msg: "Medical record updated", record: updated });
  } catch (err) {
    console.error("MEDICAL UPDATE ERROR:", err);
    res.status(500).json({ msg: "Server error" });
  }
});


export default router;
