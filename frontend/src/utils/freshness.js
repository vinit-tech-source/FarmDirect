export function calcFreshness(category, harvestDatetime, conditionScore = 80) {
  const hrs = (Date.now() - new Date(harvestDatetime).getTime()) / 3600000;
  const rates = { A: 0.001, B: 0.05, C: 2.5 };
  const rate = rates[category] || 0.05;
  const decay = Math.max(0, 100 - hrs * rate);
  return Math.min(100, Math.max(0, Math.round((decay * 0.7 + conditionScore * 0.3) * 10) / 10));
}

export function getConditionLabel(score) {
  if (score >= 90) return { label: "Optimal", color: "#1B5E20", bg: "#E8F5E9" };
  if (score >= 70) return { label: "Good", color: "#2E7D32", bg: "#C8E6C9" };
  if (score >= 50) return { label: "Moderate Risk", color: "#FF8F00", bg: "#FFF8E1" };
  if (score >= 30) return { label: "High Risk", color: "#E65100", bg: "#FBE9E7" };
  return { label: "Critical", color: "#C62828", bg: "#FFEBEE" };
}

export function suggestPrice(marketRate, freshness) {
  let mult = freshness >= 90 ? 1.10 : freshness >= 70 ? 1.00 : freshness >= 50 ? 0.85 : 0.65;
  return Math.round(marketRate * mult * 100) / 100;
}
