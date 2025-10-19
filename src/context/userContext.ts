import { createContext } from "react";

export interface UserT {
  id: string;
  name: string;
  age: number;
}

export interface contextValuesT {
  users: UserT[];
  totalUsers: number;
}

export interface contextActionsT {
  createUser: (value: UserT) => void;
  deleteUser: (user: UserT) => void;
  updateUser: (user: UserT) => void
}

export const UserContext = createContext<contextValuesT & contextActionsT>({
  users: [],
  totalUsers: 0,
  createUser: () => {},
  deleteUser: () => {},
  updateUser: () => {},
});
