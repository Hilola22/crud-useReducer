import { useContext } from "react";
import { UserContext, type UserT } from "../context/userContext";
import { useForm } from "react-hook-form";

const FormComponent = () => {
  const { users, createUser } = useContext(UserContext);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Omit<UserT, "id">>();

  function submitForm(data: Omit<UserT, "id">) {
    const isDuplicate = users.some(
      (user) =>
        user.name.trim().toLowerCase() === data.name.trim().toLowerCase()
    );
    if (isDuplicate) {
      alert("❌ This user already exists!");
      return;
    }

    createUser({ ...data, id: Date.now().toString() });
    reset();
  }

  return (
    <div className="flex items-top justify-center px-8 py-5 bg-slate-400 min-h-screen">
      <form
        onSubmit={handleSubmit(submitForm)}
        className="bg-white shadow-xl rounded-2xl p-8 min-w-[400px] border border-gray-100 max-h-[300px] "
      >
        <h2 className="text-2xl font-semibold text-center text-gray-700 mb-6">
          Add New User
        </h2>

        <div className="flex flex-col gap-4">
          <div>
            <input
              {...register("name", {
                required: "Name is required",
                minLength: {
                  value: 2,
                  message: "Name must be at least 2 characters",
                },
              })}
              type="text"
              placeholder="Full name"
              className={`px-4 py-2 border ${
                errors.name ? "border-red-400" : "border-gray-300"
              } rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none w-full`}
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>
          <div>
            <input
              {...register("age", {
                required: "Age is required",
                min: { value: 10, message: "Age must be at least 10" },
                max: { value: 60, message: "Age must not exceed 60" },
              })}
              type="number"
              placeholder="Age"
              className={`px-4 py-2 border ${
                errors.age ? "border-red-400" : "border-gray-300"
              } rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none w-full`}
            />
            {errors.age && (
              <p className="text-red-500 text-sm mt-1">{errors.age.message}</p>
            )}
          </div>

          <button
            type="submit"
            className="mt-2 bg-blue-500 hover:bg-blue-600 transition text-white font-medium py-2 rounded-lg shadow-md"
          >
            Add User
          </button>
        </div>
      </form>
    </div>
  );
};

export default FormComponent;
