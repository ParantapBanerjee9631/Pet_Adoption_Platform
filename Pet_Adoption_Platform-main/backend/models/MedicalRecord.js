import mongoose from "mongoose";

const MedicalRecordSchema = new mongoose.Schema(
  {
    petId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Pet",
      required: true
    },
    title: {
      type: String,
      required: true
    },
    description: {
      type: String
    },
    vetName: {
      type: String
    },
    date: {
      type: Date,
      required: true
    }
  },
  { timestamps: true }
);

export default mongoose.model("MedicalRecord", MedicalRecordSchema);
