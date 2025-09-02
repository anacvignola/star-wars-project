import React from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { register as apiRegister } from "./../lib/auth";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(4),
});

type Form = z.infer<typeof schema>;

export default function Register({ onSuccess }: { onSuccess: () => void }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<Form>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: Form) => {
    try {
      await apiRegister(data.email, data.name, data.password);
      onSuccess();
    } catch (e: any) {
      alert(e.message || "Erro");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-2xl mb-4">Registrar</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm">Nome</label>
          <input {...register("name")} className="w-full border rounded p-2" />
          {errors.name && (
            <p className="text-sm text-red-600">{errors.name.message}</p>
          )}
        </div>
        <div>
          <label className="block text-sm">Email</label>
          <input {...register("email")} className="w-full border rounded p-2" />
          {errors.email && (
            <p className="text-sm text-red-600">{errors.email.message}</p>
          )}
        </div>
        <div>
          <label className="block text-sm">Senha</label>
          <input
            type="password"
            {...register("password")}
            className="w-full border rounded p-2"
          />
          {errors.password && (
            <p className="text-sm text-red-600">{errors.password.message}</p>
          )}
        </div>
        <button
          disabled={isSubmitting}
          className="w-full py-2 rounded bg-emerald-600 text-white"
        >
          Criar conta
        </button>
      </form>
    </div>
  );
}
