"use client";

import { useRef, useState } from "react";
import { useInvitation } from "@/hooks/useInvitation";
import InvitationForm from "@/components/editor/InvitationForm";
import InvitationCard from "@/components/preview/InvitationCard";
import { exportToPdf, exportToPng, slugifyFilename } from "@/lib/export";
import { CapIcon } from "@/components/preview/icons";

type Tab = "edit" | "preview";
type Toast = { kind: "ok" | "err"; msg: string } | null;

export default function EditorShell() {
  const { data, hydrated, update, setAudience, setTheme, reset } =
    useInvitation();
  const cardRef = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState<Tab>("edit");
  const [busy, setBusy] = useState<"png" | "pdf" | null>(null);
  const [toast, setToast] = useState<Toast>(null);

  function flash(t: Toast) {
    setToast(t);
    window.setTimeout(() => setToast(null), 3200);
  }

  async function handleExport(kind: "png" | "pdf") {
    const node = cardRef.current;
    if (!node) return;
    setBusy(kind);
    node.classList.add("exporting");
    try {
      const filename = slugifyFilename(
        `thiep-${data.hostName || "tot-nghiep"}`,
      );
      if (kind === "png") await exportToPng(node, filename);
      else await exportToPdf(node, filename);
      flash({ kind: "ok", msg: `Đã tải thiệp dạng ${kind.toUpperCase()}.` });
    } catch (e) {
      console.error(e);
      flash({ kind: "err", msg: "Có lỗi khi tạo file. Vui lòng thử lại." });
    } finally {
      node.classList.remove("exporting");
      setBusy(null);
    }
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 pb-10 sm:px-6">
      {/* Header */}
      <header className="sticky top-0 z-20 -mx-4 mb-4 border-b border-pink-100/70 bg-white/70 px-4 py-3 backdrop-blur-md sm:-mx-6 sm:px-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-pink-500 to-violet-500 text-white shadow-sm">
              <CapIcon width={20} height={20} />
            </span>
            <div>
              <h1 className="text-base font-bold leading-tight text-slate-800">
                Thiệp Mời Tốt Nghiệp
              </h1>
              <p className="hidden text-xs text-slate-400 sm:block">
                Tạo &amp; tải thiệp mời lễ tốt nghiệp của bạn
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (confirm("Đặt lại toàn bộ thông tin về mặc định?")) reset();
              }}
              className="hidden cursor-pointer rounded-lg px-3 py-2 text-sm font-medium text-slate-500 transition-colors hover:bg-pink-50 hover:text-slate-700 sm:block"
            >
              Đặt lại
            </button>
            <button
              type="button"
              onClick={() => handleExport("png")}
              disabled={busy !== null}
              className="cursor-pointer rounded-lg border border-pink-200 bg-white px-3 py-2 text-sm font-semibold text-pink-600 transition-colors hover:bg-pink-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {busy === "png" ? "Đang tạo…" : "Tải PNG"}
            </button>
            <button
              type="button"
              onClick={() => handleExport("pdf")}
              disabled={busy !== null}
              className="cursor-pointer rounded-lg bg-gradient-to-r from-pink-500 to-violet-500 px-3.5 py-2 text-sm font-semibold text-white shadow-sm transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {busy === "pdf" ? "Đang tạo…" : "Tải PDF"}
            </button>
          </div>
        </div>

        {/* Tab cho mobile */}
        <div className="mt-3 flex gap-1 rounded-xl bg-pink-50/80 p-1 lg:hidden">
          {(
            [
              ["edit", "Soạn thảo"],
              ["preview", "Xem trước"],
            ] as [Tab, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`flex-1 cursor-pointer rounded-lg py-2 text-sm font-medium transition-colors ${
                tab === id
                  ? "bg-white text-pink-600 shadow-sm"
                  : "text-slate-500"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </header>

      {/* Nội dung */}
      <div className="grid flex-1 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        {/* Cột form */}
        <div
          className={`thin-scroll lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto lg:pr-1 ${
            tab === "edit" ? "block" : "hidden lg:block"
          }`}
        >
          {hydrated ? (
            <InvitationForm
              data={data}
              update={update}
              setAudience={setAudience}
              setTheme={setTheme}
            />
          ) : (
            <div className="h-96 animate-pulse rounded-2xl bg-white/50" />
          )}
        </div>

        {/* Cột preview */}
        <div
          className={`${tab === "preview" ? "block" : "hidden lg:block"}`}
        >
          <div className="lg:sticky lg:top-28">
            <div className="mx-auto w-full max-w-[460px]">
              <InvitationCard ref={cardRef} data={data} />
            </div>

            {/* Slider độ mờ nền — chỉ hiện khi dùng kiểu ảnh nền toàn thiệp */}
            {data.photoStyle === "background" && (
              <div className="mx-auto mt-3 flex w-full max-w-[460px] items-center gap-3 rounded-2xl border border-pink-100 bg-white/80 px-4 py-3 backdrop-blur-sm">
                <span className="shrink-0 text-xs font-medium text-slate-500">
                  Độ mờ nền
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round((data.bgOverlayOpacity ?? 1) * 100)}
                  onChange={(e) =>
                    update("bgOverlayOpacity", Number(e.target.value) / 100)
                  }
                  className="flex-1 accent-pink-500"
                />
                <span className="w-9 shrink-0 text-right text-sm font-semibold text-pink-600">
                  {Math.round((data.bgOverlayOpacity ?? 1) * 100)}%
                </span>
              </div>
            )}

            <p className="mt-3 text-center text-xs text-slate-400">
              Hiệu ứng động sẽ tự tắt khi tải về để ảnh sắc nét.
            </p>
          </div>
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <div
          role="status"
          className={`fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-xl px-4 py-2.5 text-sm font-medium text-white shadow-lg ${
            toast.kind === "ok" ? "bg-emerald-600" : "bg-rose-600"
          }`}
        >
          {toast.msg}
        </div>
      )}
    </div>
  );
}
