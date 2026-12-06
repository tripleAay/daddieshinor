"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Loader2, X } from "lucide-react";
import { subscribeGuest } from "@/app/lib/subscribeGuest";

const STORAGE_KEY = "daddieshinor_subscribe_seen_v1";

type SubscribeModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function SubscribeModal({
  isOpen,
  onClose,
}: SubscribeModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }

    return () => {
      if (dialog.open) dialog.close();
    };
  }, [isOpen]);

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (status === "loading") return;

    const cleanEmail = email.trim().toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }

    setStatus("loading");
    setMessage("");

    try {
      const result = await subscribeGuest({
        email: cleanEmail,
        source: "daddieshinor_modal",
      });

      if (!result.ok) {
        throw new Error(
          result.message || "Subscription failed."
        );
      }

      setStatus("success");

      setMessage(
        result.duplicate
          ? "You are already part of our readership."
          : "Thank you for becoming part of our readership."
      );

      setEmail("");

      try {
        localStorage.setItem(STORAGE_KEY, "true");
      } catch {
        // Subscription remains successful.
      }
    } catch (error) {
      setStatus("error");

      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to subscribe. Please try again."
      );
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="edition-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      className="
        fixed inset-x-0 bottom-0 top-auto m-0
        max-h-[90dvh] w-full max-w-none
        overflow-y-auto rounded-t-2xl
        border border-[#34342d]
        bg-[#101010] p-0 text-[#f4f1e9]
        shadow-2xl
        backdrop:bg-black/70
        backdrop:backdrop-blur-sm
        sm:inset-0 sm:m-auto sm:h-fit
        sm:w-[calc(100%-2rem)]
        sm:max-w-[460px] sm:rounded-xl
      "
    >
      <section className="relative px-7 py-8 sm:px-10 sm:py-10">

        {/* Publication identity */}
        <div className="mb-7 flex items-center justify-between">
          <span className="
            text-[11px] font-semibold
            tracking-[0.24em] text-[#c3bb61]
          ">
            DADDIESHINOR
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close newsletter"
            autoFocus
            className="
              flex h-10 w-10 items-center
              justify-center rounded-full
              border border-white/10
              text-zinc-400 transition
              hover:border-white/30 hover:text-white
            "
          >
            <X size={17} />
          </button>
        </div>

        <div className="mb-7 h-px bg-white/10" />

        {status === "success" ? (
          <div className="py-5 text-center" role="status">

            <div className="
              mx-auto mb-6 flex h-14 w-14
              items-center justify-center
              rounded-full border border-[#c3bb61]
              text-[#c3bb61]
            ">
              <Check size={24} />
            </div>

            <h2
              id="edition-title"
              className="font-serif text-3xl leading-tight"
            >
              Welcome to the readership.
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              {message}
            </p>

            <button
              type="button"
              onClick={onClose}
              className="
                mt-8 w-full rounded-sm
                bg-[#c3bb61] px-5 py-4
                text-sm font-semibold text-[#101010]
              "
            >
              Continue reading
            </button>

          </div>
        ) : (
          <>
            {/* Editorial identity */}
            <p className="
              mb-4 text-[10px] font-medium
              uppercase tracking-[0.25em]
              text-[#c3bb61]
            ">
              The Daddieshinor Edition
            </p>

            <h2
              id="edition-title"
              className="
                font-serif text-[36px] font-normal
                leading-[1.12] tracking-tight
                sm:text-[44px]
              "
            >
              For minds that seek more.
            </h2>

            <p className="mt-5 text-sm leading-[1.8] text-zinc-400">
              Beyond the headlines. Beyond the noise.
              Thoughtful perspectives on technology,
              culture, branding and life.
            </p>

            {/* Email-only subscription */}
            <form
              onSubmit={handleSubmit}
              className="mt-7 space-y-3"
            >
              <label
                htmlFor="edition-email"
                className="sr-only"
              >
                Email address
              </label>

              <input
                id="edition-email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
                value={email}
                onChange={(event) =>
                  setEmail(event.target.value)
                }
                placeholder="Your email address"
                className="
                  h-14 w-full rounded-sm
                  border border-white/15
                  bg-[#181818] px-4 text-base
                  text-white outline-none
                  placeholder:text-zinc-500
                  transition focus:border-[#c3bb61]
                "
              />

              <button
                type="submit"
                disabled={status === "loading"}
                className="
                  flex h-14 w-full items-center
                  justify-center gap-3 rounded-sm
                  bg-[#c3bb61] px-5 text-sm
                  font-semibold text-[#101010]
                  transition hover:bg-[#d4cc79]
                  disabled:cursor-not-allowed
                  disabled:opacity-60
                "
              >
                {status === "loading" ? (
                  <>
                    <Loader2
                      size={17}
                      className="animate-spin"
                    />
                    Joining...
                  </>
                ) : (
                  <>
                    Join the readership
                    <ArrowRight size={17} />
                  </>
                )}
              </button>

              {status === "error" && (
                <p
                  role="alert"
                  className="text-xs text-rose-400"
                >
                  {message}
                </p>
              )}
            </form>

            {/* Editorial promise */}
            <p className="
              mt-5 text-center text-[11px]
              leading-relaxed text-zinc-400
            ">
              Independent thinking. Delivered to your inbox.
            </p>

            <p className="
              mt-3 text-center text-[10px]
              leading-relaxed text-zinc-500
            ">
              By joining, you agree to receive our newsletter.
              <br />
              <a
                href="/privacy"
                className="underline underline-offset-4"
              >
                Privacy policy
              </a>
            </p>

            <button
              type="button"
              onClick={onClose}
              className="
                mt-6 w-full border-t border-white/10
                pt-5 text-xs text-zinc-400
                transition hover:text-white
              "
            >
              Continue reading
            </button>
          </>
        )}
      </section>
    </dialog>
  );
}