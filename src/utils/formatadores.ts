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

export function formatarCpfInput(valor: string): string {
  const numeros = valor.replace(/\D/g, '').slice(0, 10);
  const parte1 = numeros.slice(0, 3);
  const parte2 = numeros.slice(3, 6);
  const parte3 = numeros.slice(6, 8);
  const parte4 = numeros.slice(8, 10);

  let cpf = parte1;
  if (parte2) cpf += `.${parte2}`;
  if (parte3) cpf += `.${parte3}`;
  if (parte4) cpf += `-${parte4}`;

  return cpf;
}
