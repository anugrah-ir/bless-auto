import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Accordion } from "./Accordion";

const sampleItems = [
  {
    id: "q1",
    question: "Apakah bisa cek kaki-kaki dulu?",
    answer: "Ya, Anda dapat melakukan inspeksi awal sebelum memutuskan servis.",
  },
  {
    id: "q2",
    question: "Apakah ada garansi pengerjaan?",
    answer: "Ya, setiap pengerjaan dilengkapi jaminan garansi sesuai layanan.",
  },
];

describe("Accordion", () => {
  it("opens the first item by default and toggles items with aria-expanded", async () => {
    const user = userEvent.setup();
    render(<Accordion items={sampleItems} defaultOpenId="q1" />);

    const firstTrigger = screen.getByRole("button", {
      name: /apakah bisa cek kaki-kaki dulu/i,
    });
    const secondTrigger = screen.getByRole("button", {
      name: /apakah ada garansi pengerjaan/i,
    });

    expect(firstTrigger).toHaveAttribute("aria-expanded", "true");
    expect(secondTrigger).toHaveAttribute("aria-expanded", "false");
    expect(
      screen.getByText(/anda dapat melakukan inspeksi awal/i)
    ).toBeVisible();

    await user.click(secondTrigger);
    expect(firstTrigger).toHaveAttribute("aria-expanded", "false");
    expect(secondTrigger).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByText(/setiap pengerjaan dilengkapi jaminan garansi/i)
    ).toBeVisible();

    await user.click(secondTrigger);
    expect(secondTrigger).toHaveAttribute("aria-expanded", "false");
  });
});
