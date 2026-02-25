import { create } from "zustand";

export const useChatroomData = create((set) => ({
    recipientId: false,
    recipientName: "",
    recipientSurname: "",

    setRecipientId: (id, name, surname) => set((prev) => ({
        ...prev,
        recipientId: id,
        recipientName: name,
        recipientSurname: surname
    })),
    resetRecipientId: () => set((prev) => ({ ...prev, recipientId: false, recipientName: "", recipientSurname: "" }))
}));