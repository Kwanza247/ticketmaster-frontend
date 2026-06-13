import {
  useForm,
} from "react-hook-form";

import {
  zodResolver,
} from "@hookform/resolvers/zod";

import { loginSchema } from "../../utils/loginSchema";

import type { LoginFormData } from "../../utils/loginSchema";

import { loginUser } from "../../services/auth.service";

import { useAuth } from "../../context/AuthContext";

import { useNavigate } from "react-router-dom";

import toast from "react-hot-toast";

const LoginPage = () => {
  const navigate =
    useNavigate();

  const { login } =
    useAuth();

  const {
    register,

    handleSubmit,

    formState: {
      errors,
      isSubmitting,
    },
  } = useForm<LoginFormData>({
    resolver:
      zodResolver(loginSchema),
  });

  const onSubmit = async (
    data: LoginFormData
  ) => {
    try {
      const response =
        await loginUser(data);

      login(
        response.data.token,

        response.data.user
      );

      toast.success(
        "Login successful"
      );

      navigate(
        "/my-tickets"
      );
    } catch (
      error: any
    ) {
      toast.error(
        error.response?.data
          ?.message ||
          "Login failed"
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <form
        onSubmit={handleSubmit(
          onSubmit
        )}
        className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md"
      >
        <h1 className="text-3xl font-bold mb-8 text-center">
          Ticketmaster
        </h1>

        <input
          {...register(
            "username"
          )}
          placeholder="Username"
          className="w-full border p-3 rounded-lg mb-2"
        />

        <p className="text-red-500 text-sm mb-4">
          {
            errors
              .username
              ?.message
          }
        </p>

        <input
          type="password"
          {...register(
            "password"
          )}
          placeholder="Password"
          className="w-full border p-3 rounded-lg mb-2"
        />

        <p className="text-red-500 text-sm mb-6">
          {
            errors
              .password
              ?.message
          }
        </p>

        <button
          disabled={
            isSubmitting
          }
          className="w-full bg-blue-600 text-white p-3 rounded-lg"
        >
          {isSubmitting
            ? "Logging in..."
            : "Login"}
        </button>
      </form>
    </div>
  );
};

export default LoginPage;