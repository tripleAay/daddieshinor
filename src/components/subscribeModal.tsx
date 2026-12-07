
"use client";

import {
  FormEvent,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  ArrowRight,
  Check,
  Loader2,
  X,
} from "lucide-react";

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

    if (
      cleanEmail.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)
    ) {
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
        fixed inset-x-0 bottom-0 top-auto
        m-0 w-full max-w-none
        max-h-[94dvh]
        overflow-hidden
        rounded-t-2xl
        border border-[#34342d]
        bg-[#101010] p-0
        text-[#f4f1e9]
        shadow-2xl
        backdrop:bg-black/75
        backdrop:backdrop-blur-sm
        sm:inset-0 sm:m-auto
        sm:h-fit
        sm:w-[calc(100%-2rem)]
        sm:max-w-[800px]
        sm:max-h-[calc(100dvh-2rem)]
        sm:rounded-xl
      "
    >
      <section
        className="
          flex max-h-[94dvh] flex-col
          sm:max-h-[calc(100dvh-2rem)]
        "
      >
        {/* Publication identity */}

        <header
          className="
            flex shrink-0 items-center
            justify-between
            px-6 py-4
            sm:px-9 sm:py-5
          "
        >
          <span
            className="
              text-[10px] font-semibold
              tracking-[0.24em]
              text-[#c3bb61]
              sm:text-[11px]
            "
          >
            DADDIESHINOR
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close newsletter"
            autoFocus
            className="
              flex h-9 w-9 shrink-0
              items-center justify-center
              rounded-full
              border border-white/10
              text-zinc-400
              transition
              hover:border-white/30
              hover:text-white
              focus-visible:outline
              focus-visible:outline-[#c3bb61]
            "
          >
            <X size={16} />
          </button>
        </header>

        <div className="mx-6 shrink-0 border-t border-white/10 sm:mx-9" />

        {/* Scrollable content only when necessary */}

        <div
          className="
            min-h-0 overflow-y-auto
            overscroll-contain
            px-6 py-6
            sm:px-9 sm:py-8
          "
        >
          {status === "success" ? (
            <div
              className="
                mx-auto max-w-[420px]
                py-4 text-center sm:py-8
              "
              role="status"
            >
              <div
                className="
                  mx-auto mb-5 flex h-14 w-14
                  items-center justify-center
                  rounded-full
                  border border-[#c3bb61]
                  text-[#c3bb61]
                "
              >
                <Check size={24} />
              </div>

              <p
                className="
                  mb-3 text-[10px]
                  uppercase tracking-[0.22em]
                  text-[#c3bb61]
                "
              >
                The Daddieshinor Edition
              </p>

              <h2
                id="edition-title"
                className="
                  font-serif text-[32px]
                  leading-tight sm:text-[40px]
                "
              >
                Welcome to the readership.
              </h2>

              <p
                className="
                  mt-4 text-sm
                  leading-relaxed text-zinc-400
                "
              >
                {message}
              </p>
            </div>
          ) : (
            <div
              className="
                grid grid-cols-1 gap-6
                md:grid-cols-[1fr_1fr]
                md:items-center md:gap-10
              "
            >
              {/* Editorial introduction */}

              <div>
                <p
                  className="
                    mb-3 text-[9px]
                    font-medium uppercase
                    tracking-[0.22em]
                    text-[#c3bb61]
                    sm:text-[10px]
                  "
                >
                  The Daddieshinor Edition
                </p>

                <h2
                  id="edition-title"
                  className="
                    font-serif text-[34px]
                    font-normal
                    leading-[1.08]
                    tracking-tight
                    sm:text-[42px]
                    md:text-[48px]
                  "
                >
                  For minds that seek more.
                </h2>

                <p
                  className="
                    mt-4 max-w-[340px]
                    text-[13px]
                    leading-[1.75]
                    text-zinc-400
                    sm:text-sm
                  "
                >
                  Beyond the headlines. Beyond the noise.
                  Thoughtful perspectives on technology,
                  culture, branding and life.
                </p>
              </div>

              {/* Subscription form */}

              <div
                className="
                  border-t border-white/10 pt-5
                  md:border-l md:border-t-0
                  md:pl-8 md:pt-0
                "
              >
                <h3
                  className="
                    mb-4 text-sm
                    font-medium text-[#f4f1e9]
                  "
                >
                  Join the readership.
                </h3>

                <form
                  onSubmit={handleSubmit}
                  className="space-y-3"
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
                      h-[50px] w-full
                      rounded-sm
                      border border-white/15
                      bg-[#181818]
                      px-4 text-base text-white
                      outline-none
                      placeholder:text-zinc-500
                      transition
                      focus:border-[#c3bb61]
                      sm:h-[52px]
                    "
                  />

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="
                      flex h-[50px] w-full
                      items-center justify-center
                      gap-3 rounded-sm
                      bg-[#c3bb61]
                      px-4 text-sm font-semibold
                      text-[#101010]
                      transition
                      hover:bg-[#d4cc79]
                      disabled:cursor-not-allowed
                      disabled:opacity-60
                      focus-visible:outline
                      focus-visible:outline-offset-2
                      focus-visible:outline-[#c3bb61]
                      sm:h-[52px]
                    "
                  >
                    {status === "loading" ? (
                      <>
                        <Loader2
                          size={16}
                          className="animate-spin"
                        />
                        Joining...
                      </>
                    ) : (
                      <>
                        Subscribe
                        <ArrowRight size={16} />
                      </>
                    )}
                  </button>

                  {status === "error" && (
                    <p
                      role="alert"
                      className="
                        text-xs leading-relaxed
                        text-rose-400
                      "
                    >
                      {message}
                    </p>
                  )}
                </form>

                <p
                  className="
                    mt-4 text-[11px]
                    leading-relaxed text-zinc-400
                  "
                >
                  Independent thinking.
                  Delivered to your inbox.
                </p>

                <p
                  className="
                    mt-3 text-[10px]
                    leading-relaxed text-zinc-400
                  "
                >
                  By joining, you agree to receive
                  our newsletter.{" "}
                  <a
                    href="/privacy"
                    className="
                      underline underline-offset-4
                      transition hover:text-[#c3bb61]
                    "
                  >
                    Privacy policy
                  </a>
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Always-visible footer */}

        <footer
          className="
            shrink-0
            border-t border-white/10
            bg-[#101010]
            px-6 pt-3
            pb-[max(1rem,env(safe-area-inset-bottom))]
            sm:px-9 sm:py-4
          "
        >
          <button
            type="button"
            onClick={onClose}
            className="
              group flex min-h-11 w-full
              items-center justify-center gap-3
              rounded-sm
              text-[13px] font-medium
              text-[#f4f1e9]
              transition
              hover:bg-white/[0.03]
              hover:text-[#c3bb61]
              focus-visible:outline
              focus-visible:outline-[#c3bb61]
            "
          >
            Continue reading

            <ArrowRight
              size={15}
              className="
                text-[#c3bb61]
                transition-transform
                group-hover:translate-x-1
              "
            />
          </button>
        </footer>
      </section>
    </dialog>
  );
}