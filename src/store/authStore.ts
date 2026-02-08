import { create } from "zustand";

export type UserRole = "candidate" | "recruiter";
export type User = { email: string; role: UserRole };

type State = {
   user: User | null;
   login: (user: User) => void;
   logout: () => void;
};

export const useUserStore = create<State>((set) => ({
   user: null,
   login: (user) => set({ user }),
   logout: () => set({ user: null }),
}));