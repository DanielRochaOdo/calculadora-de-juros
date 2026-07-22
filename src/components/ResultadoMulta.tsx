import type { ResultadoMulta } from '../types/multa';
import { formatarMoeda } from '../utils/formatadores';

type Props = {
  resultado: ResultadoMulta | null;
};

export function ResultadoMulta({ resultado }: Props) {
  if (!resultado) return null;

  return (
    <section className="result-card">
      <div className="result-header">
        <h2>Resumo do cálculo</h2>
        <p>Valores calculados com base nas regras informadas.</p>
      </div>

      <dl className="result-grid">
        <div><dt>Tipo de plano</dt><dd>{resultado.tipoPlano === 'clinico' ? 'Clínico' : 'Orto'}</dd></div>
        <div><dt>Vigência do contrato</dt><dd>{resultado.vigenciaContrato} meses</dd></div>
        <div><dt>Parcelas pagas</dt><dd>{resultado.parcelasPagas}</dd></div>
        <div><dt>Parcelas vencidas</dt><dd>{resultado.parcelasVencidas}</dd></div>
        <div><dt>Precisa gerar parcela do mês?</dt><dd>{resultado.precisaGerarParcelaMes ? 'Sim' : 'Não'}</dd></div>
        <div><dt>Total considerado</dt><dd>{resultado.totalConsiderado}</dd></div>
        <div><dt>Parcelas faltantes</dt><dd>{resultado.parcelasFaltantes}</dd></div>
        <div><dt>Percentual de multa</dt><dd>{(resultado.percentualMulta * 100).toFixed(0)}%</dd></div>
        <div><dt>Valor mensal do plano</dt><dd>{formatarMoeda(resultado.valorPlano)}</dd></div>
        <div><dt>Valor base da multa</dt><dd>{formatarMoeda(resultado.valorBaseMulta)}</dd></div>
        <div><dt>Multa considerada após regra mínima</dt><dd>{formatarMoeda(resultado.multaConsiderada)}</dd></div>
        <div><dt>Valor das parcelas vencidas</dt><dd>{formatarMoeda(resultado.valorParcelasVencidas)}</dd></div>
        <div><dt>Valor da parcela do mês</dt><dd>{formatarMoeda(resultado.valorParcelaMes)}</dd></div>
      </dl>

      <div className="final-value">
        <div className="final-value-main">
          <span>Valor final a pagar</span>
          <strong>{formatarMoeda(resultado.valorFinal)}</strong>
        </div>

        <div className="final-breakdown" aria-label="Composição do valor final">
          <div><span>Valor base da multa</span><strong>{formatarMoeda(resultado.valorBaseMulta)}</strong></div>
          <div><span>Valor das parcelas vencidas</span><strong>{formatarMoeda(resultado.valorParcelasVencidas)}</strong></div>
          <div><span>Valor da parcela do mês</span><strong>{formatarMoeda(resultado.valorParcelaMes)}</strong></div>
        </div>
      </div>
    </section>
  );
}
