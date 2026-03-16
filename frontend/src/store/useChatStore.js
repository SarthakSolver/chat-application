// import { create } from "zustand";
// import toast from "react-hot-toast";
// import { axiosInstance } from "../lib/axios.js";
// import { useAuthStore } from "./useAuthStore";

// export const useChatStore = create((set, get) => ({
//   messages: [],
//   users: [],
//   groups: [],
//   selectedUser: null,
//   isUsersLoading: false,
//   isMessagesLoading: false,

//   getUsers: async () => {
//     set({ isUsersLoading: true });
//     try {
//       const res = await axiosInstance.get("/messages/users");
//       set({ users: res.data });
//     } catch (error) {
//       toast.error(error.response.data.message);
//     } finally {
//       set({ isUsersLoading: false });
//     }
//   },

//   getMessages: async (userId) => {
//     set({ isMessagesLoading: true });
//     try {
//       const res = await axiosInstance.get(`/messages/${userId}`);
//       set({ messages: res.data });
//     } catch (error) {
//       toast.error(error.response.data.message);
//     } finally {
//       set({ isMessagesLoading: false });
//     }
//   },
//   sendMessage: async (messageData) => {
//     const { selectedUser, messages } = get();
//     try {
//       const res = await axiosInstance.post(`/messages/send/${selectedUser._id}`, messageData);
//       set({ messages: [...messages, res.data] });
//     } catch (error) {
//       toast.error(error.response.data.message);
//     }
//   },

//   subscribeToMessages: () => {
//     const { selectedUser } = get();
//     if (!selectedUser) return;

//     const socket = useAuthStore.getState().socket;

//     socket.on("newMessage", (newMessage) => {
//       const isMessageSentFromSelectedUser = newMessage.senderId === selectedUser._id;
//       if (!isMessageSentFromSelectedUser) return;

//       set({
//         messages: [...get().messages, newMessage],
//       });
//     });
//   },

//   unsubscribeFromMessages: () => {
//     const socket = useAuthStore.getState().socket;
//     socket.off("newMessage");
//   },

//   getGroups: async () => {
//   try {
//     const res = await axiosInstance.get("/groups");
//     set({ groups: res.data });
//   } catch (error) {
//     console.log(error);
//   }
// },

// createGroup: async (name, members) => {
//   try {
//     await axiosInstance.post("/groups/create", { name, members });
//     get().getGroups(); // refresh list
//   } catch (error) {
//     console.log(error);
//   }
// },

// getGroupMessages: async (groupId) => {
//   set({ isMessagesLoading: true });
//   try {
//     const res = await axiosInstance.get(`/groups/${groupId}`);
//     set({ messages: res.data });
//   } catch (error) {
//     console.log(error);
//   } finally {
//     set({ isMessagesLoading: false });
//   }
// },

// sendGroupMessage: async (groupId, messageData) => {
//   try {
//     const res = await axiosInstance.post(`/groups/send/${groupId}`, messageData);
//     set({ messages: [...get().messages, res.data] });
//   } catch (error) {
//     console.log(error);
//   }
// },

//   setSelectedUser: (selectedUser) => set({ selectedUser }),
// }));

import { create } from "zustand";
import toast from "react-hot-toast";
import { axiosInstance } from "../lib/axios.js";
import { useAuthStore } from "./useAuthStore";

export const useChatStore = create((set, get) => ({
  messages: [],
  users: [],
  groups: [],
  selectedUser: null,
  selectedGroup: null,
  isUsersLoading: false,
  isMessagesLoading: false,

  getUsers: async () => {
    set({ isUsersLoading: true });
    try {
      const res = await axiosInstance.get("/messages/users");
      set({ users: res.data });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to get users");
    } finally {
      set({ isUsersLoading: false });
    }
  },

  getMessages: async (userId) => {
    set({ isMessagesLoading: true });
    try {
      const res = await axiosInstance.get(`/messages/${userId}`);
      set({ messages: res.data });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to get messages");
    } finally {
      set({ isMessagesLoading: false });
    }
  },

  getGroups: async () => {
    try {
      const res = await axiosInstance.get("/groups");
      set({ groups: res.data });
    } catch (error) {
      toast.error("Failed to get groups");
    }
  },

  getGroupMessages: async (groupId) => {
    set({ isMessagesLoading: true });
    try {
      const res = await axiosInstance.get(`/groups/${groupId}`);
      set({ messages: res.data });
    } catch (error) {
      toast.error("Failed to get group messages");
    } finally {
      set({ isMessagesLoading: false });
    }
  },

  sendMessage: async (messageData) => {
    const { selectedUser, selectedGroup, messages } = get();

    if (selectedUser) {
      try {
        const res = await axiosInstance.post(`/messages/send/${selectedUser._id}`, messageData);
        set({ messages: [...messages, res.data] });
      } catch (error) {
        toast.error("Failed to send message");
      }
    } else if (selectedGroup) {
      try {
        const res = await axiosInstance.post(`/groups/send/${selectedGroup._id}`, messageData);
        set({ messages: [...messages, res.data] });
      } catch (error) {
        toast.error("Failed to send group message");
      }
    } else {
      toast.error("Select a user or group first");
    }
  },

  createGroup: async (name, members) => {
    try {
      await axiosInstance.post("/groups/create", { name, members });
      get().getGroups();
      toast.success("Group created successfully!");
    } catch (error) {
      toast.error("Failed to create group");
    }
  },

  setSelectedUser: (user) => set({ selectedUser: user, selectedGroup: null }),
  setSelectedGroup: (group) => set({ selectedGroup: group, selectedUser: null }),
}));
