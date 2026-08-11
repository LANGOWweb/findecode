"use client";

import { useActionState } from "react";
import { addMemberByEmail } from "@/app/admin/actions";

type ActionResult = { ok?: boolean; error?: string } | null;

export default function AddMemberForm() {
  const [state, formAction, pending] = useActionState<ActionResult, FormData>(
    async (_prev, formData) => addMemberByEmail(formData),
    null
  );

  return (
    <form action={formAction} style={{ display: "flex", gap: 8, alignItems: "flex-start", flexWrap: "wrap" }}>
      <input
        type="email"
        name="email"
        placeholder="email@gmail.com"
        required
        style={{
          flex: "1 1 240px",
          fontSize: 13.5,
          padding: "10px 12px",
          border: "1px solid var(--line)",
          borderRadius: 10,
        }}
      />
      <button
        type="submit"
        disabled={pending}
        style={{
          background: "var(--amber)",
          color: "var(--amber-ink)",
          fontWeight: 700,
          fontSize: 13.5,
          border: "none",
          borderRadius: 10,
          padding: "10px 18px",
          cursor: "pointer",
        }}
      >
        {pending ? "Đang thêm…" : "Thêm thành viên"}
      </button>
      {state?.error && (
        <p style={{ width: "100%", color: "#C0472E", fontSize: 12.5, margin: 0 }}>{state.error}</p>
      )}
      {state?.ok && (
        <p style={{ width: "100%", color: "#1E6B49", fontSize: 12.5, margin: 0 }}>
          Đã thêm thành viên — mật khẩu mặc định 123456789.
        </p>
      )}
    </form>
  );
}
