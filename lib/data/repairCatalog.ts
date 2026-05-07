import type { DeviceCategoryId } from "./brands";
import { getFallbackRepairs, getModelById, type DeviceModel } from "./models";
import type { PickupModeId } from "./pickupModes";
import { PICKUP_MODE_META } from "./pickupModes";
import { REPAIR_DATA, type RepairId } from "./repairs";

export function getRepairPricesForModel(modelId: string | null, category: DeviceCategoryId): Partial<Record<RepairId, number>> {
  if (!modelId || modelId === "unknown") {
    return getFallbackRepairs(category);
  }
  const m = getModelById(modelId);
  return m?.repairs ?? getFallbackRepairs(category);
}

export function sumRepairs(
  prices: Partial<Record<RepairId, number>>,
  selected: RepairId[],
): { subtotal: number; lines: { id: RepairId; price: number; label: string }[] } {
  const lines: { id: RepairId; price: number; label: string }[] = [];
  
  // Extract selected repair prices and data
  const selectedDetails = selected
    .filter(id => id !== "other")
    .map(id => ({
      id,
      basePrice: prices[id] ?? REPAIR_DATA[id]?.basePrice ?? 0,
      multiplier: REPAIR_DATA[id]?.secondaryMultiplier ?? 1.0,
      label: REPAIR_DATA[id]?.label ?? "Panne"
    }))
    .filter(item => item.basePrice > 0);

  // Sort by base price descending
  selectedDetails.sort((a, b) => b.basePrice - a.basePrice);

  let subtotal = 0;
  for (let i = 0; i < selectedDetails.length; i++) {
    const detail = selectedDetails[i];
    // First (most expensive) repair is full price, others are discounted
    const actualPrice = i === 0 ? detail.basePrice : Math.round(detail.basePrice * detail.multiplier);
    subtotal += actualPrice;
    lines.push({ id: detail.id, price: actualPrice, label: detail.label });
  }

  if (subtotal === 0 && selected.length > 0) {
    subtotal = 29;
    return {
      subtotal,
      lines: [{ id: "other", price: 29, label: "Diagnostic atelier / devis détaillé (estimé)" }],
    };
  }
  
  if (selected.includes("other")) {
    lines.push({ id: "other", price: 0, label: REPAIR_DATA.other.label });
  }
  
  return { subtotal, lines };
}

export function pickupSurcharge(mode: PickupModeId | null): number {
  if (!mode) return 0;
  return PICKUP_MODE_META[mode].priceEuro;
}

export function computeQuoteTotal(input: {
  modelId: string | null;
  category: DeviceCategoryId;
  repairs: RepairId[];
  pickup: PickupModeId | null;
}): {
  lines: { id: RepairId; price: number; label: string }[];
  repairsSubtotal: number;
  pickupFee: number;
  total: number;
} {
  const prices = getRepairPricesForModel(input.modelId, input.category);
  const { subtotal, lines } = sumRepairs(prices, input.repairs);
  const pickupFee = pickupSurcharge(input.pickup);
  return {
    lines,
    repairsSubtotal: subtotal,
    pickupFee,
    total: subtotal + pickupFee,
  };
}

export type { DeviceModel };
