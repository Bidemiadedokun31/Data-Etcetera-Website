import { render, screen, fireEvent } from "@testing-library/react";
import ContactForm from "./ContactForm";

describe("ContactForm", () => {
  // Pure DOM assertions — no click needed, so no risk of triggering the
  // real fetch() call in handleSubmit.
  test("marks name, email, and message as required", () => {
    render(<ContactForm />);
    expect(screen.getByRole("textbox", { name: /full name/i })).toBeRequired();
    expect(screen.getByRole("textbox", { name: /^email/i })).toBeRequired();
    expect(screen.getByRole("textbox", { name: /how can we help/i })).toBeRequired();
  });

  test("organization field is optional", () => {
    render(<ContactForm />);
    expect(screen.getByRole("textbox", { name: /organization/i })).not.toBeRequired();
  });

  // This one *does* submit the form, so fetch has to be mocked first —
  // jsdom doesn't provide a real fetch() at all, so jest.spyOn would fail
  // with "property fetch does not exist." Assign a stub instead, and put
  // the original back afterward so this test doesn't leak into others.
  test("shows a success message after a successful submission", async () => {
    const originalFetch = global.fetch;
    global.fetch = jest
      .fn()
      .mockResolvedValue({ ok: true, json: async () => ({ ok: true }) } as Response);

    render(<ContactForm />);
    fireEvent.change(screen.getByRole("textbox", { name: /full name/i }), {
      target: { value: "Jane Doe" },
    });
    fireEvent.change(screen.getByRole("textbox", { name: /^email/i }), {
      target: { value: "jane@example.com" },
    });
    fireEvent.change(screen.getByRole("textbox", { name: /how can we help/i }), {
      target: { value: "Hello, I'd like to learn more." },
    });
    fireEvent.click(screen.getByRole("button", { name: /send message/i }));

    expect(await screen.findByText(/message received/i)).toBeInTheDocument();
    global.fetch = originalFetch;
  });
});
