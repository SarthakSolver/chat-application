import { Group } from "../models/group.model.js";
import  Message  from "../models/message.model.js";

export const createGroup = async (req, res) => {
  const { name, members } = req.body;
  const admin = req.user._id;

  try {
    const group = await Group.create({ name, members: [...members, admin], admin });
    res.status(201).json(group);
  } catch (err) {
    res.status(500).json({ message: "Failed to create group" });
  }
};

export const getUserGroups = async (req, res) => {
  try {
    const groups = await Group.find({ members: req.user._id }).populate("members", "name profilePic");
    res.json(groups);
  } catch (err) {
    res.status(500).json({ message: "Unable to fetch groups" });
  }
};

export const sendGroupMessage = async (req, res) => {
  try {
    const { groupId } = req.params;
    const { message } = req.body;

    const newMessage = await GroupMessage.create({
      groupId,
      sender: req.user._id,
      message,
      image: req.file ? `/uploads/${req.file.filename}` : null
    });

    res.status(201).json(newMessage);
  } catch (error) {
    res.status(500).json({ message: "Error sending group message" });
  }
};


export const getGroupMessages = async (req, res) => {
  const { groupId } = req.params;
  try {
    const messages = await Message.find({ group: groupId }).populate("sender", "name profilePic");
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: "Failed to get messages" });
  }
};
