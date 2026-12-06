"use client";

import { useEffect, useState } from "react";
import { SubscribeModal } from "@/components/subscribeModal";

const FOREVER_KEY = "daddieshinor_subscribe_seen_v1";
const DISMISSED_KEY = "daddieshinor_newsletter_dismissed_until";
const SESSION_KEY = "daddieshinor_subscribe_closed_session";

const SEVEN_DAYS = 7 * 24 * 60 * 60 * 1000;
const POPUP_DELAY = 30000;

export function SubscribeModalTrigger() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    function shouldSuppress() {
      try {
        const subscribed = localStorage.getItem(FOREVER_KEY);
        const dismissedUntil = Number(
          localStorage.getItem(DISMISSED_KEY) || 0
        );
        const closedSession = sessionStorage.getItem(SESSION_KEY);

        return Boolean(
          subscribed ||
          closedSession ||
          dismissedUntil > Date.now()
        );
      } catch {
        return false;
      }
    }

    if (shouldSuppress()) return;

    let opened = false;

    const showPopup = () => {
      if (opened || shouldSuppress()) return;
      if (document.visibilityState !== "visible") return;

      opened = true;
      setIsOpen(true);
    };

    const timer = window.setTimeout(showPopup, POPUP_DELAY);

    return () => window.clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsOpen(false);

    try {
      localStorage.setItem(
        DISMISSED_KEY,
        String(Date.now() + SEVEN_DAYS)
      );

      sessionStorage.setItem(SESSION_KEY, "true");
    } catch {
      // Closing still works without browser storage.
    }
  };

  return (
    <SubscribeModal
      isOpen={isOpen}
      onClose={handleClose}
    />
  );
}
