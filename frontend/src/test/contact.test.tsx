import { afterEach, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.resetModules();
});

async function submit(mode: string, ok: boolean, message = "Test & verify") {
  vi.stubEnv("VITE_CONTACT_MODE", mode);
  const fetch = vi.fn().mockResolvedValue({ ok, json: async () => ({ success: ok }) });
  vi.stubGlobal("fetch", fetch);
  const { default: Contact } = await import("../components/sections/Contact");
  render(<Contact />);
  for (const [name, value] of Object.entries({Name:"  QA tester ", Email:"qa@example.com", Message:message})) {
    fireEvent.change(screen.getByLabelText(name), { target: { value } });
  }
  await act(async () => { fireEvent.submit(screen.getByRole("form")); });
  return fetch;
}

it("sends the exact Netlify form name and URL-encoded fields in production", async () => {
  const fetch = await submit("netlify", true);
  await screen.findByText(/message was submitted/);
  const [url, options] = fetch.mock.calls[0];
  expect(url).toBe("/");
  expect(options.method).toBe("POST");
  expect(options.headers["Content-Type"]).toBe("application/x-www-form-urlencoded");
  expect(options.body.toString()).toBe("form-name=contact&name=QA+tester&email=qa%40example.com&message=Test+%26+verify");
  expect(screen.getByLabelText("Message")).toHaveValue("");
});

it("keeps the message if the host rejects it", async () => {
  await submit("netlify", false);
  await screen.findByText(/Delivery failed/);
  expect(screen.getByLabelText("Message")).toHaveValue("Test & verify");
});

it("sends local submissions to the local inbox only", async () => {
  const fetch = await submit("local", true);
  await screen.findByText(/local inbox/);
  const [url, options] = fetch.mock.calls[0];
  expect(url).toBe("/api/contact");
  expect(JSON.parse(options.body)).toEqual({ name:"QA tester", email:"qa@example.com", message:"Test & verify" });
});

it("blocks whitespace-only messages", async () => {
  const fetch = await submit("netlify", true, "   ");
  await screen.findByText(/complete all three/);
  expect(fetch).not.toHaveBeenCalled();
});
