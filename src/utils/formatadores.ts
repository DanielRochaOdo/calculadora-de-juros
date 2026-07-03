export function formatarMoeda(valor: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(valor);
}

export function formatarData(data: Date): string {
  return new Intl.DateTimeFormat('pt-BR').format(data);
}

export function converterMoedaParaNumero(valor: string): number {
  const limpo = valor.replace(/\s/g, '').replace(/[R$\u00A0.]/g, '').replace(',', '.');
  const numero = Number(limpo);
  return Number.isFinite(numero) ? numero : NaN;
}

export function formatarMoedaInput(valor: string): string {
  const numeros = valor.replace(/\D/g, '');
  if (!numeros) return '';

  const centavos = Number(numeros) / 100;
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(centavos);
}
