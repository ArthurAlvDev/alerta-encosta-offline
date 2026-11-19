export const RISK_SIGNALS = [
  { id: 'rachadura', label: 'Rachaduras novas ou aumentando em paredes/piso', weight: 3 },
  { id: 'inclinacao', label: 'Árvores, postes ou muros inclinando', weight: 3 },
  { id: 'agua-barrenta', label: 'Água barrenta saindo da base do barranco', weight: 4 },
  { id: 'estalo', label: 'Estalos no terreno ou portas/janelas emperrando de repente', weight: 3 },
  { id: 'chuva-forte', label: 'Chuva contínua forte há mais de 24h', weight: 2 }
];

export function assessSlopeRisk(selectedIds = []) {
  const set = new Set(selectedIds);
  let score = 0;
  for (const s of RISK_SIGNALS) {
    if (set.has(s.id)) score += s.weight;
  }
  if (score >= 6 || set.has('agua-barrenta')) {
    return {
      level: 'CRÍTICO',
      score,
      action: 'Evacue imediatamente para local seguro e acione a Defesa Civil (199) ou Bombeiros (193).'
    };
  }
  if (score >= 3) {
    return {
      level: 'ATENÇÃO',
      score,
      action: 'Monitore de perto, prepare mochila de emergência e avise a Defesa Civil (199).'
    };
  }
  return {
    level: 'BAIXO',
    score,
    action: 'Sem sinais críticos imediatos. Mantenha calhas limpas e observe após chuvas.'
  };
}
