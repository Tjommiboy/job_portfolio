import { describe, it, expect, vi } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderWithProviders } from "../test/renderWithProviders";
import ChatBot from "../components/ChatBot";

// Instead of calling the real AI (slow, costs money), the tests replace
// fetch with a fake that answers straight away.
function fakeServer(reply) {
  return vi.spyOn(globalThis, "fetch").mockResolvedValue({
    json: async () => reply,
  });
}

async function askQuestion(user, text) {
  await user.click(screen.getByRole("button", { name: "Open Chat" }));
  await user.type(screen.getByRole("textbox", { name: "Your question" }), text);
  await user.click(screen.getByRole("button", { name: "Send" }));
}

describe("chatbot", () => {
  it("shows the question and the answer", async () => {
    const user = userEvent.setup();
    fakeServer({ reply: "Hjerterom is a live site." });
    renderWithProviders(<ChatBot />);

    await askQuestion(user, "Tell me about Hjerterom");

    expect(screen.getByText("Tell me about Hjerterom")).toBeInTheDocument();
    expect(await screen.findByText("Hjerterom is a live site.")).toBeInTheDocument();
  });

  it("sends the chosen language, so the bot answers in it", async () => {
    const user = userEvent.setup();
    localStorage.setItem("lang", "no");
    const fetchSpy = fakeServer({ reply: "Hei!" });
    renderWithProviders(<ChatBot />);

    await user.click(screen.getByRole("button", { name: "Åpne chat" }));
    await user.type(screen.getByRole("textbox", { name: "Spørsmålet ditt" }), "Hei");
    await user.click(screen.getByRole("button", { name: "Send" }));

    const body = JSON.parse(fetchSpy.mock.calls[0][1].body);
    expect(body).toEqual({ question: "Hei", lang: "no" });
  });

  it("doesn't send empty questions", async () => {
    const user = userEvent.setup();
    const fetchSpy = fakeServer({ reply: "?" });
    renderWithProviders(<ChatBot />);

    await askQuestion(user, "   ");
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it("shows an error when the server can't be reached", async () => {
    const user = userEvent.setup();
    vi.spyOn(globalThis, "fetch").mockRejectedValue(new Error("offline"));
    vi.spyOn(console, "error").mockImplementation(() => {}); // keep test output tidy
    renderWithProviders(<ChatBot />);

    await askQuestion(user, "Hello?");
    expect(await screen.findByText("Error: could not reach server")).toBeInTheDocument();
  });

  it("can be closed", async () => {
    const user = userEvent.setup();
    renderWithProviders(<ChatBot />);

    await user.click(screen.getByRole("button", { name: "Open Chat" }));
    await user.click(screen.getByRole("button", { name: "Close chat" }));
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument();
  });
});
