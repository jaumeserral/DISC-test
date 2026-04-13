import AuthForm from "@/components/AuthForm";

export default function Page() {
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col px-4 py-12">
      <div className="mb-10 text-center">
        <h1 className="mb-2 text-3xl font-semibold leading-tight tracking-tight text-neutral-900">
          TEST DISC
        </h1>
        <p className="text-base text-neutral-600">
          para los inquietos de PNL, que todo lo quieren probar.
        </p>
      </div>
      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <AuthForm />
      </div>
      <p className="mt-8 text-center text-xs text-neutral-500">
        Roles disponibles: madre, padre, vendedor, coach.
      </p>
    </main>
  );
}
