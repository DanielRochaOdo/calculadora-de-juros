import type { DadosMulta, ResultadoMulta } from '../types/multa';

export function calcularMulta(dados: DadosMulta): ResultadoMulta {
  const percentualMulta = dados.tipoPlano === 'clinico' ? 0.2 : 0.5;
  const parcelaDoMes = dados.precisaGerarParcelaMes ? 1 : 0;
  const totalConsiderado = dados.parcelasPagas + parcelaDoMes;
  const parcelasFaltantes = Math.max(
    dados.vigenciaContrato - (dados.parcelasPagas + dados.parcelasVencidas + parcelaDoMes),
    0,
  );
  const valorBaseMulta = (dados.valorPlano * parcelasFaltantes) * percentualMulta;
  const valorParcelasVencidas = dados.parcelasVencidas * dados.valorPlano;
  const multaCalculada = valorBaseMulta + valorParcelasVencidas;
  const multaConsiderada = Math.max(multaCalculada, dados.valorPlano);
  const valorParcelaMes = dados.precisaGerarParcelaMes ? dados.valorPlano : 0;
  const valorFinal = multaConsiderada + valorParcelaMes;

  return {
    ...dados,
    totalConsiderado,
    parcelasFaltantes,
    percentualMulta,
    valorBaseMulta,
    multaConsiderada,
    valorParcelasVencidas,
    valorParcelaMes,
    valorFinal,
  };
}
