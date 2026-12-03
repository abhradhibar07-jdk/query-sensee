import type { DemoTicket, QueryCategory, TicketStatus } from "@/features/queriesense/data";

/**
 * Frontend-only prototype API boundary.
 * Replace these functions with Flask API HTTP calls once backend endpoints are available.
 * No live NLP classification or database persistence occurs here.
 */

export type SubmitQueryPayload = {
  subject: string;
  description: string;
  simulateError?: boolean;
};

export type UpdateTicketPayload = {
  ticketId: string;
  category: QueryCategory;
  status: TicketStatus;
  simulateError?: boolean;
};

export const DEMO_PLACEHOLDER_CATEGORY: QueryCategory = "Billing";

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function formatCurrentDemoTimestamp(): string {
  const now = new Date();
  const day = now.getDate();
  const month = now.toLocaleString("en-US", { month: "short" });
  const time = now.toLocaleString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
  return `${day} ${month}, ${time}`;
}

export async function submitDemoQuery(
  payload: SubmitQueryPayload,
  nextSequenceNumber: number,
): Promise<DemoTicket> {
  await delay(320);

  if (payload.simulateError) {
    throw new Error(
      "Simulated submission error: unable to reach the prototype ticket service. Please retry.",
    );
  }

  return {
    id: `QS-${String(nextSequenceNumber).padStart(3, "0")}`,
    subject: payload.subject.trim(),
    query: payload.description.trim(),
    predictedCategory: DEMO_PLACEHOLDER_CATEGORY,
    category: DEMO_PLACEHOLDER_CATEGORY,
    status: "Open",
    createdAt: formatCurrentDemoTimestamp(),
    isMyTicket: true,
  };
}

export async function updateDemoTicket(payload: UpdateTicketPayload): Promise<UpdateTicketPayload> {
  await delay(260);

  if (payload.simulateError) {
    throw new Error("Simulated update error: ticket changes could not be saved. Please try again.");
  }

  return payload;
}
