
type SubscribeGuestInput = {
  email: string;
  name?: string;
  source?: string;
};

type SubscribeGuestResult = {
  ok: boolean;
  duplicate?: boolean;
  message?: string;
};

export async function subscribeGuest(
  input: SubscribeGuestInput
): Promise<SubscribeGuestResult> {
  try {
    const response = await fetch("/api/subscribe", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(input),
      cache: "no-store",
    });

    const data = await response.json();

    return {
      ok: response.ok && data.ok === true,
      duplicate: data.duplicate === true,
      message: data.message,
    };
  } catch {
    return {
      ok: false,
      message:
        "Unable to subscribe. Please try again.",
    };
  }
}