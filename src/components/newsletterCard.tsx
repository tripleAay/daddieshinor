"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { subscribeGuest } from "@/app/lib/subscribeGuest";

interface NewsletterCardProps {
  title: string;
  subtitle: string;
  badgeText?: string;
  buttonText?: string;
  footerText?: string;
  source?: string;
}

export default function NewsletterCard({
  title,
  subtitle,
  badgeText = "The Edition",
  buttonText = "Join the readership",
  footerText = "Independent thinking. Delivered to your inbox.",
  source = "daddieshinor_post_sidebar",
}: NewsletterCardProps) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (loading) return;

    setLoading(true);
    setMessage("");

    try {
      const result = await subscribeGuest({
        email: email.trim().toLowerCase(),
        source,
      });

      if (!result.ok) {
        throw new Error(result.message || "Subscription failed.");
      }

      setSuccess(true);
      setMessage(
        result.duplicate
          ? "You are already subscribed."
          : "Welcome to the readership."
      );

      setEmail("");

      try {
        localStorage.setItem(
          "daddieshinor_subscribe_seen_v1",
          "true"
        );
      } catch {
        // Preserve successful subscription.
      }
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="rounded-lg border border-[#c3bb61]/25
      bg-[#101010] p-5 text-[#f4f1e9]">

      <p className="text-[10px] font-semibold uppercase
        tracking-[0.2em] text-[#c3bb61]">
        Daddieshinor / {badgeText}
      </p>

      <div className="my-4 h-px bg-white/10" />

      <h3 className="font-serif text-2xl leading-tight">
        {title}
      </h3>

      <p className="mt-3 text-xs leading-relaxed text-zinc-400">
        {subtitle}
      </p>

      {success ? (
        <div role="status" className="mt-5 flex items-center
          gap-2 text-sm text-[#c3bb61]">
          <Check size={18} />
          {message}
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-5 space-y-3">
          <input
            type="email"
            aria-label="Email address"
            autoComplete="email"
            required
            maxLength={254}
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Your email address"
            className="h-12 w-full rounded-sm border border-white/15
            bg-[#181818] px-3 text-base text-white outline-none
            focus:border-[#c3bb61]"
          />

          <button
            type="submit"
            disabled={loading}
            className="flex min-h-12 w-full items-center justify-center
            gap-2 rounded-sm bg-[#c3bb61] px-3 py-3
            text-xs font-semibold text-black transition
            hover:bg-[#d4cc79] disabled:opacity-60"
          >
            {loading ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <>
                {buttonText}
                <ArrowRight size={15} />
              </>
            )}
          </button>

          {message && (
            <p role="alert" className="text-xs text-rose-400">
              {message}
            </p>
          )}
        </form>
      )}

      <p className="mt-4 text-center text-[10px]
        leading-relaxed text-zinc-400">
        {footerText}
      </p>

      <p className="mt-2 text-center text-[10px] text-zinc-400">
        Subscribe to receive our newsletter.
        <br />
        <a href="/privacy" className="underline">
          Privacy policy
        </a>
      </p>
    </section>
  );
}
