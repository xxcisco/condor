// @vitest-environment jsdom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";
import { expect, it, vi } from "vitest";
import { LanguageProvider } from "@/components/LanguageProvider";
import { LANGUAGE_KEY } from "@/lib/sessionState";
import { Settings } from "./Settings";
vi.mock("@/hooks/useIsAdmin", () => ({ useIsAdmin: () => false }));
vi.mock("@/hooks/useServer", () => ({ useServer: () => ({ server: "Demo" }) }));
vi.mock("@/lib/auth", () => ({ useAuth: () => ({ logout: vi.fn() }) }));
it("changes the language and restores it after remount", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const container = document.createElement("div");
  const root = createRoot(container);
  const view = <LanguageProvider><MemoryRouter initialEntries={["/settings?tab=language"]}><Settings /></MemoryRouter></LanguageProvider>;
  try {
    localStorage.setItem(LANGUAGE_KEY, "en");
    await act(async () => root.render(view));
    const select = container.querySelector<HTMLSelectElement>('select[aria-label="Language"]')!;
    await act(async () => { select.value = "zh"; select.dispatchEvent(new Event("change", { bubbles: true })); });
    expect(container.querySelector("h1")?.textContent).toBe("设置");
    expect(container.querySelector("nav")?.textContent).toContain("密钥与钱包");
    expect(document.documentElement.lang).toBe("zh-CN");
    await act(async () => root.render(null));
    await act(async () => root.render(view));
    expect(container.querySelector("h1")?.textContent).toBe("设置");
    const chinese = container.querySelector<HTMLSelectElement>('select[aria-label="语言"]')!;
    await act(async () => { chinese.value = "en"; chinese.dispatchEvent(new Event("change", { bubbles: true })); });
    expect(container.querySelector("h1")?.textContent).toBe("Settings");
  } finally {
    await act(async () => root.unmount());
    localStorage.removeItem(LANGUAGE_KEY);
    vi.unstubAllGlobals();
  }
});
