export type TipoPlano = 'clinico' | 'orto';

export interface DadosMulta {
  tipoPlano: TipoPlano;
  vigenciaContrato: number;
  parcelasPagas: number;
  parcelasVencidas: number;
  diaVencimento: number;
  precisaGerarParcelaMes: boolean;
  valorPlano: number;
}

export interface ResultadoMulta {
  tipoPlano: TipoPlano;
  vigenciaContrato: number;
  parcelasPagas: number;
  parcelasVencidas: number;
  diaVencimento: number;
  precisaGerarParcelaMes: boolean;
  totalConsiderado: number;
  parcelasFaltantes: number;
  percentualMulta: number;
  valorPlano: number;
  valorBaseMulta: number;
  multaConsiderada: number;
  valorParcelasVencidas: number;
  valorParcelaMes: number;
  valorFinal: number;
}
