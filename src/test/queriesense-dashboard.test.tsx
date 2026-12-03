import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { QuerySenseDashboard } from "@/features/queriesense/dashboard";

describe("QuerySenseDashboard prototype flows", () => {
  it("renders cleanly on SSR via renderToString without throwing", () => {
    const html = renderToString(<QuerySenseDashboard />);
    expect(html).toContain("Support Operations");
    expect(html).toContain("Query Category Distribution");
    expect(html).toContain("Ticket Status Overview");
    expect(html).toContain("QS-001");
  });

  it("renders the Admin Overview with KPI cards, chart panels, quick actions, and recent tickets", () => {
    render(<QuerySenseDashboard />);

    expect(screen.getByRole("heading", { name: "Support Operations" })).toBeInTheDocument();
    expect(screen.queryByText(/Good morning, Admin!/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Frontend prototype/i)).not.toBeInTheDocument();

    expect(screen.getByText("Total Queries")).toBeInTheDocument();
    expect(screen.getByText("12,480")).toBeInTheDocument();
    expect(screen.getByText("+12.4%")).toBeInTheDocument();
    expect(screen.getByText("Open Tickets")).toBeInTheDocument();
    expect(screen.getByText("324")).toBeInTheDocument();
    expect(screen.getByText("-6.4%")).toBeInTheDocument();
    expect(screen.getAllByText("In Progress").length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("728")).toBeInTheDocument();
    expect(screen.getByText("-3.2%")).toBeInTheDocument();
    expect(screen.getAllByText("Resolved").length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText("11,428")).toBeInTheDocument();
    expect(screen.getByText("+16.2%")).toBeInTheDocument();

    expect(screen.getByLabelText("Query Category Distribution")).toBeInTheDocument();
    expect(screen.getByLabelText("Ticket Status Overview")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /Submit New Query/i })).toBeInTheDocument();

    expect(screen.getByText("QS-001")).toBeInTheDocument();
    expect(screen.getByText("Payment not reflected")).toBeInTheDocument();
    expect(screen.getByText("Router not connecting")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Demo Insight" })).toBeInTheDocument();
  });

  it("navigates across all sidebar views and supports sidebar collapse", () => {
    render(<QuerySenseDashboard />);

    const nav = screen.getByRole("navigation", { name: "Main navigation" });

    fireEvent.click(within(nav).getByRole("button", { name: "Category Management" }));
    expect(screen.getByRole("heading", { name: "Category Management" })).toBeInTheDocument();

    fireEvent.click(within(nav).getByRole("button", { name: "Analytics & Reports" }));
    expect(screen.getByRole("heading", { name: "Analytics & Reports" })).toBeInTheDocument();
    expect(screen.getByText("Category Volume Breakdown")).toBeInTheDocument();
    expect(screen.getByText("Weekly Query Throughput")).toBeInTheDocument();

    fireEvent.click(within(nav).getByRole("button", { name: "AI Insights" }));
    expect(screen.getByRole("heading", { name: "AI Insights" })).toBeInTheDocument();

    fireEvent.click(within(nav).getByRole("button", { name: "Settings" }));
    expect(screen.getByRole("heading", { name: "Settings" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Collapse sidebar" }));
    expect(screen.getByRole("button", { name: "Expand sidebar" })).toBeInTheDocument();
  });

  it("filters tickets by search and shows a resettable no-results state", () => {
    render(<QuerySenseDashboard />);

    fireEvent.click(screen.getByRole("button", { name: /View All Tickets/i }));
    expect(screen.getByRole("heading", { name: "Ticket Management" })).toBeInTheDocument();

    const searchInput = screen.getByLabelText("Search tickets by ID or subject");
    fireEvent.change(searchInput, { target: { value: "Router" } });

    expect(screen.getByText("Router not connecting")).toBeInTheDocument();
    expect(screen.queryByText("Payment not reflected")).not.toBeInTheDocument();

    fireEvent.change(searchInput, { target: { value: "nonexistent-ticket-xyz" } });
    expect(screen.getByText("No tickets match these filters")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Reset filters" }));
    expect(screen.getByText("Payment not reflected")).toBeInTheDocument();
  });

  it("validates query submission, handles simulated error recovery, displays ticket result, and links to My Tickets", async () => {
    render(<QuerySenseDashboard />);

    fireEvent.click(screen.getByRole("button", { name: /Submit New Query/i }));
    expect(screen.getByRole("heading", { name: "Query Classification" })).toBeInTheDocument();

    // Required field validation
    fireEvent.click(screen.getByRole("button", { name: "Submit Query" }));
    expect(screen.getByText("Subject is required.")).toBeInTheDocument();
    expect(screen.getByText("A query description is required.")).toBeInTheDocument();

    // Populate fields and preview simulated submission error + retry
    fireEvent.change(screen.getByLabelText(/Subject/i), {
      target: { value: "Billing portal invoice" },
    });
    fireEvent.change(screen.getByLabelText(/Query Description/i), {
      target: { value: "Need a copy of my November invoice PDF." },
    });
    fireEvent.click(screen.getByLabelText(/Simulate submission error/i));
    fireEvent.click(screen.getByRole("button", { name: "Submit Query" }));

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent("Submission error");
    });

    fireEvent.click(screen.getByRole("button", { name: "Retry" }));

    await waitFor(() => {
      expect(screen.getByText(/Ticket Result — QS-009/i)).toBeInTheDocument();
    });

    fireEvent.click(screen.getByRole("button", { name: /Go to My Tickets/i }));
    expect(screen.getByRole("heading", { name: "My Tickets" })).toBeInTheDocument();
    expect(screen.getByText("Billing portal invoice")).toBeInTheDocument();
  });

  it("supports admin ticket review with distinct predicted category and save error/success feedback", async () => {
    render(<QuerySenseDashboard />);

    fireEvent.click(screen.getByRole("button", { name: "View details for QS-001" }));

    const dialog = screen.getByRole("dialog");
    expect(within(dialog).getByText("Payment not reflected")).toBeInTheDocument();
    expect(within(dialog).getByText("Original Predicted Category")).toBeInTheDocument();

    fireEvent.click(within(dialog).getByLabelText(/Simulate save error/i));
    fireEvent.click(within(dialog).getByRole("button", { name: "Save Changes" }));

    await waitFor(() => {
      expect(within(dialog).getByRole("alert")).toHaveTextContent("Update failed");
    });

    fireEvent.click(within(dialog).getByRole("button", { name: "Retry" }));

    await waitFor(() => {
      expect(within(dialog).getByText("Ticket changes saved.")).toBeInTheDocument();
    });
  });
});
