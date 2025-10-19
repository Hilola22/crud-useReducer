import { useReducer, type ReactNode } from "react";
import { UserContext, type contextValuesT, type UserT } from "./userContext";

interface valueT {
  user: UserT;
  newUser?: Omit<UserT, "id">;
}
function fn(state: contextValuesT, action: { type: string; value: valueT }) {
  switch (action.type) {
    case "CREATE":
      return {
        users: [...state.users, action.value.user],
        totalUsers: state.totalUsers + 1,
      };
    case "DELETE": {
      const rest = state.users.filter(
        (user) => user.id !== action.value.user.id
      );
      return { users: rest, totalUsers: rest.length };
    }
    case "UPDATE": {
      const updated = state.users.map((user) =>
        user.id === action.value.user.id ? action.value.user : user
      );
      return { users: updated, totalUsers: updated.length };
    }
    default:
      return state;
  }
}

const UserContextProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(fn, {
    users: [
      {
        id: "1",
        name: "Ali",
        age: 12,
      },
    ],
    totalUsers: 0,
  });
  const value = {
    ...state,
    createUser: (value: UserT) => {
      dispatch({ type: "CREATE", value: { user: value } });
    },
    deleteUser: (user: UserT) => {
      dispatch({ type: "DELETE", value: { user } });
    },
    updateUser: (user: UserT) => {
      dispatch({ type: "UPDATE", value: { user } });
    },
  };
    return <UserContext.Provider value={value}>
        {children}
    </UserContext.Provider>;
};

export default UserContextProvider;
