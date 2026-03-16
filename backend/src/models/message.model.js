import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    senderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    receiverId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    text: {
      type: String,
    },
    image: {
      type: String,
    },
    // Message will be automatically deleted after 7 days
    createdAt: { type: Date, default: Date.now, expires:604800},
  },
  { timestamps: true }
);

const Message = mongoose.model("Message", messageSchema);

export default Message;