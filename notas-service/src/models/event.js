import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    type: { type: String, required: true }, // e.g., nota.created, nota.updated, nota.deleted
    entityId: { type: String },
    metadata: { type: Object },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export default mongoose.model("Event", eventSchema);


