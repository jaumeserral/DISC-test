"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function LogoutButton({ email }: { email: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  async function onClick() {
    setLoading(true);
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <div className="flex flex-col items-end gap-1 text-right text-xs text-neutral-500">
      {email && <span className="max-w-[180px] truncate">{email}</span>}
      <button
        onClick={onClick}
        disabled={loading}
        className="text-neutral-600 underline-offset-2 hover:underline disabled:opacity-50"
      >
        {loading ? "..." : "Cerrar sesión"}
      </button>
    </div>
  );
}
