"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FORM_ENDPOINT } from "@/lib/brand";

type Status = "idle" | "loading" | "success" | "error";

interface Fields {
  name: string;
  email: string;
  company: string;
  product: string;
  quantity: string;
  message: string;
}

const empty: Fields = {
  name: "",
  email: "",
  company: "",
  product: "",
  quantity: "",
  message: "",
};

export default function QuoteForm() {
  const params = useSearchParams();
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    const product = params?.get("product");
    if (product) setFields((f) => ({ ...f, product }));
  }, [params]);

  function update(key: keyof Fields, value: string) {
    setFields((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function validate(): boolean {
    const next: Partial<Record<keyof Fields, string>> = {};
    if (!fields.name.trim()) next.name = "Please enter your name.";
    if (!fields.email.trim()) next.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email))
      next.email = "Please enter a valid email.";
    if (!fields.message.trim()) next.message = "Please tell us what you need.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;
    setStatus("loading");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(fields),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setFields(empty);
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="border-2 border-brand-ink bg-brand-cream p-8 text-brand-ink"
      >
        <CheckCircle2 className="h-8 w-8 text-brand-orange" />
        <h3 className="mt-4 font-heading text-2xl font-bold uppercase">
          Request received
        </h3>
        <p className="mt-2 text-sm text-brand-ink/70">
          Thanks. We&apos;ll reply within one business day with next steps and
          pricing guidance.
        </p>
        <Button
          variant="secondary"
          className="mt-6"
          onClick={() => setStatus("idle")}
        >
          Send another request
        </Button>
      </div>
    );
  }

  const inputClass =
    "h-11 w-full rounded-[3px] border-2 border-brand-line bg-brand-cream px-3 text-sm text-brand-ink placeholder:text-brand-ink/40 focus:border-brand-ink focus:outline-none";
  const labelClass =
    "block font-heading text-xs uppercase tracking-[0.1em] text-brand-ink/70";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="name">Name *</label>
          <input
            id="name"
            className={`mt-2 ${inputClass}`}
            value={fields.name}
            onChange={(e) => update("name", e.target.value)}
            aria-invalid={!!errors.name}
          />
          {errors.name && <p className="mt-1 text-xs text-brand-orange">{errors.name}</p>}
        </div>
        <div>
          <label className={labelClass} htmlFor="email">Email *</label>
          <input
            id="email"
            type="email"
            className={`mt-2 ${inputClass}`}
            value={fields.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={!!errors.email}
          />
          {errors.email && <p className="mt-1 text-xs text-brand-orange">{errors.email}</p>}
        </div>
        <div>
          <label className={labelClass} htmlFor="company">Company</label>
          <input
            id="company"
            className={`mt-2 ${inputClass}`}
            value={fields.company}
            onChange={(e) => update("company", e.target.value)}
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="product">Product</label>
          <input
            id="product"
            className={`mt-2 ${inputClass}`}
            value={fields.product}
            onChange={(e) => update("product", e.target.value)}
            placeholder="e.g. Track One Leather Suit"
          />
        </div>
        <div className="sm:col-span-2">
          <label className={labelClass} htmlFor="quantity">Estimated quantity</label>
          <input
            id="quantity"
            className={`mt-2 ${inputClass}`}
            value={fields.quantity}
            onChange={(e) => update("quantity", e.target.value)}
            placeholder="e.g. 50 per style"
          />
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="message">What do you need? *</label>
        <textarea
          id="message"
          rows={5}
          className="mt-2 w-full rounded-[3px] border-2 border-brand-line bg-brand-cream p-3 text-sm text-brand-ink placeholder:text-brand-ink/40 focus:border-brand-ink focus:outline-none"
          value={fields.message}
          onChange={(e) => update("message", e.target.value)}
          aria-invalid={!!errors.message}
        />
        {errors.message && <p className="mt-1 text-xs text-brand-orange">{errors.message}</p>}
      </div>

      {status === "error" && (
        <p role="alert" className="text-sm text-brand-orange">
          Something went wrong sending the form. Please try again or email us.
        </p>
      )}

      <Button type="submit" size="lg" disabled={status === "loading"} showArrow>
        {status === "loading" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending
          </>
        ) : (
          "Send Request"
        )}
      </Button>
    </form>
  );
}