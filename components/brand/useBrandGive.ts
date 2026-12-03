"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { addToCart, type CartFreqKey, type CartGiftDetails, type CartRecurringSchedule } from "@/lib/minbar/cart";
import type { MinbarProject } from "@/lib/minbar/projects";
import { useMinbarMoney } from "@/hooks/useMinbarMoney";
import { useProjectPricing } from "@/hooks/useProjectPricing";
import { useDonationAmount } from "@/hooks/useDonationAmount";
import { useShareWording } from "@/hooks/useShareWording";

/** Fallback quick amounts (USD) for a campaign with none configured. */
const QUICK_AMOUNTS = [25, 50, 100, 250];

export interface GiveOption {
  /** USD value of one pick (or the share count for a shares campaign). */
  value: number;
  label: string;
}

/**
 * The giving state shared by the design's donate controls (project card, quick
 * donate, region give). Pricing, per-currency amounts, share campaigns and the
 * minimum-gift rule come from the same hooks the previous cards used, and the
 * basket row is the same shape, so checkout is unchanged.
 */
export function useBrandGive(project: MinbarProject | null | undefined, { card = false, presets }: { card?: boolean; presets?: readonly number[] } = {}) {
  const { formatNumber } = useMinbarMoney();
  const { fromLocal, fromChip, labelOf, tooSmall } = useDonationAmount();
  const empty = useMemo(() => ({ suggestedAmountsByCurrency: null, suggestedAmounts: null, cardAmounts: [], shares: null }) as unknown as MinbarProject, []);
  const p = project ?? empty;
  const shares = p.shares;
  const { countLabel } = useShareWording(shares);
  const usePresets = presets && !p.suggestedAmounts?.length && !p.suggestedAmountsByCurrency;
  const { chips, sharePrice } = useProjectPricing(
    usePresets ? ({ ...p, cardAmounts: [...presets], suggestedAmounts: [...presets] } as MinbarProject) : p,
    presets ?? QUICK_AMOUNTS,
    { card },
  );

  const options: GiveOption[] = shares
    ? (card ? shares.cardCounts.slice(0, 3) : shares.counts).map((count) => ({ value: count, label: countLabel(count, formatNumber(count)) }))
    : (card ? chips.slice(0, 3) : chips).map((c) => ({ value: c.usd, label: c.label }));

  /* The design preselects the second amount ("most chosen"). */
  const [picked, setPicked] = useState<number | null>(options.length > 1 ? 1 : options.length ? 0 : null);
  const [custom, setCustom] = useState("");
  useEffect(() => {
    setPicked(options.length > 1 ? 1 : options.length ? 0 : null);
    setCustom("");
    // A different campaign: start again from its own amounts.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [project?.id]);

  const chosen = custom ? Number(custom) : picked != null ? options[picked]?.value ?? 0 : 0;
  const shareCount = shares && Number.isInteger(chosen) && chosen > 0 ? chosen : 0;
  const given = shares
    ? fromChip(sharePrice, shareCount)
    : custom
      ? fromLocal(Number(custom))
      : picked != null && !shares
        ? fromChip(chips[picked])
        : { usd: 0 };

  const pick = useCallback((index: number) => {
    setPicked(index);
    setCustom("");
  }, []);
  const type = useCallback((raw: string) => {
    setCustom(raw.replace(/[^\d]/g, "").slice(0, 9));
    if (raw) setPicked(null);
  }, []);

  /** Puts the gift in the basket; false when there is nothing valid to add. */
  const add = useCallback(
    (freq: CartFreqKey = "once", extra: { schedule?: CartRecurringSchedule; typeKey?: "project" | "zakat" | "recurring"; gift?: CartGiftDetails } = {}) => {
      if (!project || !(given.usd > 0)) return false;
      if (tooSmall(given.usd, given.local, { frequency: freq, shares: Boolean(shares) })) return false;
      addToCart({
        projectId: project.slug,
        title: project.title,
        typeKey: extra.typeKey ?? (freq === "once" ? "project" : "recurring"),
        freqKey: freq,
        amount: given.usd,
        currency: "USD",
        ...(given.local ? { local: given.local } : {}),
        ...(shareCount ? { shareCount } : {}),
        ...(extra.schedule ? { schedule: extra.schedule } : {}),
        ...(extra.gift ? { gift: extra.gift } : {}),
      });
      return true;
    },
    [project, given.usd, given.local, shares, shareCount, tooSmall],
  );

  const belowMinimum = (freq: CartFreqKey = "once") => given.usd > 0 && tooSmall(given.usd, given.local, { frequency: freq, shares: Boolean(shares) });

  return { options, picked, custom, pick, type, given, label: given.usd > 0 ? labelOf(given) : "", add, belowMinimum, shares };
}
