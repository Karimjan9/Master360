"use client";

import { FormEvent, useState } from "react";
import { Send } from "lucide-react";
import { apiPost } from "@/lib/api";

type FormState = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [state, setState] = useState<FormState>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");

    const form = new FormData(event.currentTarget);

    try {
      await apiPost("/leads", {
        name: form.get("name"),
        phone: form.get("phone"),
        messenger: form.get("messenger"),
        service_type: form.get("service_type"),
        location: form.get("location"),
        message: form.get("message"),
      });

      event.currentTarget.reset();
      setState("sent");
    } catch {
      setState("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 rounded border border-black/10 bg-white p-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium">
          Ism
          <input
            name="name"
            required
            className="h-11 rounded border border-black/15 px-3 outline-none focus:border-[#184d47]"
            placeholder="Ali"
          />
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Telefon
          <input
            name="phone"
            required
            className="h-11 rounded border border-black/15 px-3 outline-none focus:border-[#184d47]"
            placeholder="+998 90 000 00 00"
          />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-medium">
          Messenger
          <select name="messenger" className="h-11 rounded border border-black/15 px-3 outline-none focus:border-[#184d47]">
            <option>Telegram</option>
            <option>WhatsApp</option>
            <option>Telefon</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-medium">
          Xizmat turi
          <input
            name="service_type"
            className="h-11 rounded border border-black/15 px-3 outline-none focus:border-[#184d47]"
            placeholder="Shpaklyovka, oboy, bo‘yoq"
          />
        </label>
      </div>
      <label className="grid gap-2 text-sm font-medium">
        Manzil
        <input
          name="location"
          className="h-11 rounded border border-black/15 px-3 outline-none focus:border-[#184d47]"
          placeholder="Toshkent, Yunusobod"
        />
      </label>
      <label className="grid gap-2 text-sm font-medium">
        Xabar
        <textarea
          name="message"
          rows={5}
          className="rounded border border-black/15 p-3 outline-none focus:border-[#184d47]"
          placeholder="Xona maydoni, ish turi va qulay vaqtni yozing"
        />
      </label>
      <button
        type="submit"
        disabled={state === "sending"}
        className="inline-flex h-11 items-center justify-center gap-2 rounded bg-[#184d47] px-5 text-sm font-semibold text-white hover:bg-[#123b36] disabled:cursor-wait disabled:opacity-70"
      >
        {state === "sending" ? "Yuborilmoqda" : "Ariza yuborish"} <Send size={17} />
      </button>
      {state === "sent" && <p className="text-sm font-medium text-[#184d47]">Ariza qabul qilindi.</p>}
      {state === "error" && (
        <p className="text-sm font-medium text-[#a2402a]">
          Yuborishda xatolik bo‘ldi. Backend server ishlab turganini tekshiring.
        </p>
      )}
    </form>
  );
}
