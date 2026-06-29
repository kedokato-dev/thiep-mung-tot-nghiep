"use client";

import { useCallback, useEffect, useState } from "react";
import type { AudienceType, InvitationData } from "@/lib/types";
import { DEFAULT_INVITATION, STORAGE_KEY } from "@/lib/defaults";
import { getAudience, getThemeById } from "@/lib/themes";

export function useInvitation() {
  const [data, setData] = useState<InvitationData>(DEFAULT_INVITATION);
  const [hydrated, setHydrated] = useState(false);

  // Nạp dữ liệu đã lưu (chỉ chạy client).
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<InvitationData>;
        // Đọc localStorage chỉ sau khi mount để tránh hydration mismatch — đây là
        // ngoại lệ hợp lệ của quy tắc set-state-in-effect.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setData({ ...DEFAULT_INVITATION, ...parsed });
      }
    } catch {
      // dữ liệu hỏng -> dùng mặc định
    }
    setHydrated(true);
  }, []);

  // Lưu mỗi khi thay đổi (sau khi đã hydrate).
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // bỏ qua nếu localStorage không khả dụng
    }
  }, [data, hydrated]);

  const update = useCallback(
    <K extends keyof InvitationData>(key: K, value: InvitationData[K]) => {
      setData((prev) => ({ ...prev, [key]: value }));
    },
    [],
  );

  // Đổi nhóm đối tượng: cập nhật câu mời + theme mặc định (nếu chưa chỉnh tay).
  const setAudience = useCallback((audience: AudienceType) => {
    setData((prev) => {
      const a = getAudience(audience);
      const theme = getThemeById(a.defaultThemeId);
      return {
        ...prev,
        audience,
        greeting: a.defaultGreeting,
        themeId: theme.id,
        fontId: theme.defaultFontId,
        effectId: theme.defaultEffectId,
      };
    });
  }, []);

  // Đổi theme: kéo theo font + hiệu ứng gợi ý của theme.
  const setTheme = useCallback((themeId: string) => {
    setData((prev) => {
      const theme = getThemeById(themeId);
      return {
        ...prev,
        themeId,
        fontId: theme.defaultFontId,
        effectId: theme.defaultEffectId,
      };
    });
  }, []);

  const reset = useCallback(() => setData(DEFAULT_INVITATION), []);

  return { data, hydrated, update, setAudience, setTheme, reset };
}
