import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    type: { type: String, required: true }, // user.registered, user.logged_in
    entityId: { type: String },
    metadata: { type: Object },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export default mongoose.model("UserEvent", eventSchema);


