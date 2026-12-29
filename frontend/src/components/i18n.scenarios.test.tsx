// @vitest-environment jsdom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { expect, it, vi } from "vitest";
import { LanguageContext } from "@/lib/i18n";
import { ConfirmDialog } from "@/components/agent/ConfirmDialog";
import { InlineConfirm } from "@/components/ui/InlineConfirm";

it("translates confirmation and known errors while retaining unknown details", async () => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const container = document.createElement("div");
  const root = createRoot(container);
  const view = (errorText: string) => <LanguageContext.Provider value={{ language: "zh", setLanguage: () => {} }}><ConfirmDialog open title="Delete Agent" isError errorText={errorText} onConfirm={() => {}} onClose={() => {}}>内容</ConfirmDialog><InlineConfirm confirming onRequest={() => {}} onConfirm={() => {}} onCancel={() => {}} triggerLabel="Delete credential" /></LanguageContext.Provider>;
  try {
    await act(async () => root.render(view("Failed to delete agent. It may have running loops.")));
    expect(container.textContent).toContain("删除智能体失败");
    expect(container.querySelector('[aria-label="确认删除"]')).not.toBeNull();
    expect(container.querySelector('[aria-label="取消删除"]')).not.toBeNull();
    await act(async () => root.render(view("Custom upstream error")));
    expect(container.textContent).toContain("Custom upstream error");
  } finally {
    await act(async () => root.unmount());
    vi.unstubAllGlobals();
  }
});
