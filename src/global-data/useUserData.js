import { create } from "zustand";

export const useUserData = create((set) => ({
    isLoggedIn: false,
    id: false,
    name: "",
    surname: "",

    setUserData: (data) => set((prev) => ({
        ...prev,
        isLoggedIn: data.isLoggedIn,
        id: data.id,
        name: data.name || "",
        surname: data.surname || ""
    })),
    resetUserData: () => set((prev) => ({ ...prev, id: false, name: "", surname: "" }))
}));