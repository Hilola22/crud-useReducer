import { useContext, useState } from "react";
import { UserContext, type UserT } from "../context/userContext";

const UserView = () => {
  const { users, deleteUser, updateUser } = useContext(UserContext);
  const [editingItem, setEditingItem] = useState<string | null>(null);
  const [editedName, setEditedName] = useState("");
  const [editedAge, setEditedAge] = useState<number | string>("");

  function handleEdit(user: UserT) {
    setEditingItem(user.id);
    setEditedName(user.name);
    setEditedAge(user.age);
  }

  function handleSave(id: string) {
    updateUser({ id, name: editedName, age: Number(editedAge) });
    setEditingItem(null);
  }

  return (
    <div className="pb-3 w-full">
      <h1 className="text-3xl font-semibold text-center text-gray-700 mb-8 w-full pt-5">
        Users List
      </h1>

      <div
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl pl-8"
      >
        {users?.map((user) => (
          <div
            key={user.id}
            className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100 hover:shadow-xl transition"
          >
            {editingItem === user.id ? (
              <div className="flex flex-col gap-3">
                <input
                  value={editedName}
                  onChange={(e) => setEditedName(e.target.value)}
                  className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
                  placeholder="Name"
                />
                <input
                  value={editedAge}
                  onChange={(e) => setEditedAge(e.target.value)}
                  className="px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
                  placeholder="Age"
                  type="number"
                />
                <div className="flex justify-between mt-3">
                  <button
                    onClick={() => handleSave(user.id)}
                    className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditingItem(null)}
                    className="bg-gray-400 text-white px-4 py-2 rounded-lg hover:bg-gray-500 transition"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <div className="text-xl font-semibold text-gray-800">
                  {user.name}
                </div>
                <div className="text-gray-500 text-sm mb-4">
                  Age: {user.age}
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => handleEdit(user)}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition"
                  >
                  Edit
                  </button>
                  <button
                    onClick={() => deleteUser(user)}
                    className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserView;
