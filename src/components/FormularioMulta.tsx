import { useEffect, useState, type FormEvent } from 'react';
import type { DadosMulta, ResultadoMulta, TipoPlano } from '../types/multa';
import { calcularMulta } from '../utils/calcularMulta';
import { converterMoedaParaNumero, formatarMoedaInput } from '../utils/formatadores';

type Erros = Partial<Record<keyof Omit<DadosMulta, 'diaVencimento'> | 'geraParcelaMes' | 'valorPlanoTexto', string>>;

type Props = {
  onCalcular: (resultado: ResultadoMulta) => void;
  onLimpar: () => void;
};

export function FormularioMulta({ onCalcular, onLimpar }: Props) {
  const [tipoPlano, setTipoPlano] = useState<TipoPlano | ''>('');
  const [vigenciaContrato, setVigenciaContrato] = useState('');
  const [parcelasPagas, setParcelasPagas] = useState('');
  const [parcelasVencidas, setParcelasVencidas] = useState('');
  const [precisaGerarParcelaMes, setPrecisaGerarParcelaMes] = useState('');
  const [valorPlano, setValorPlano] = useState('');
  const [erros, setErros] = useState<Erros>({});

  useEffect(() => {
    if (tipoPlano === 'clinico') setVigenciaContrato('12');
    if (tipoPlano !== 'orto') setVigenciaContrato('');
  }, [tipoPlano]);

  const validar = () => {
    const novo: Erros = {};
    if (!tipoPlano) novo.tipoPlano = 'Informe o tipo de plano.';
    if (tipoPlano === 'orto' && !vigenciaContrato) novo.vigenciaContrato = 'Informe a vigência do contrato.';
    if (parcelasPagas === '' || Number(parcelasPagas) < 0 || !Number.isInteger(Number(parcelasPagas))) novo.parcelasPagas = 'Informe uma quantidade válida de parcelas pagas.';
    if (parcelasVencidas === '' || Number(parcelasVencidas) < 0 || !Number.isInteger(Number(parcelasVencidas))) novo.parcelasVencidas = 'Informe uma quantidade válida de parcelas vencidas.';
    if (!precisaGerarParcelaMes) novo.geraParcelaMes = 'Informe se precisa gerar parcela do mês.';
    const valorNumero = converterMoedaParaNumero(valorPlano);
    if (!valorPlano || !Number.isFinite(valorNumero) || valorNumero <= 0) novo.valorPlanoTexto = 'Informe um valor de plano maior que zero.';
    setErros(novo);
    return Object.keys(novo).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validar()) return;

    const dados: DadosMulta = {
      tipoPlano: tipoPlano as TipoPlano,
      vigenciaContrato: tipoPlano === 'clinico' ? 12 : Number(vigenciaContrato),
      parcelasPagas: Number(parcelasPagas),
      parcelasVencidas: Number(parcelasVencidas),
      diaVencimento: 0,
      precisaGerarParcelaMes: precisaGerarParcelaMes === 'sim',
      valorPlano: converterMoedaParaNumero(valorPlano),
    };

    onCalcular(calcularMulta(dados));
  };

  const handleLimpar = () => {
    setTipoPlano('');
    setVigenciaContrato('');
    setParcelasPagas('');
    setParcelasVencidas('');
    setPrecisaGerarParcelaMes('');
    setValorPlano('');
    setErros({});
    onLimpar();
  };

  return (
    <form className="panel" onSubmit={handleSubmit} noValidate>
      <div className="grid">
        <div className="field">
          <label htmlFor="tipoPlano">Tipo de plano</label>
          <select id="tipoPlano" value={tipoPlano} onChange={(e) => setTipoPlano(e.target.value as TipoPlano | '')}>
            <option value="">Selecione</option>
            <option value="clinico">Clínico</option>
            <option value="orto">Orto</option>
          </select>
          <small className="error">{erros.tipoPlano}</small>
        </div>

        {tipoPlano === 'orto' && (
          <div className="field">
            <label htmlFor="vigenciaContrato">Vigência</label>
            <select id="vigenciaContrato" value={vigenciaContrato} onChange={(e) => setVigenciaContrato(e.target.value)}>
              <option value="">Selecione</option>
              <option value="24">24 meses</option>
              <option value="36">36 meses</option>
            </select>
            <small className="error">{erros.vigenciaContrato}</small>
          </div>
        )}

        <div className="field">
          <label htmlFor="parcelasPagas">Parcelas pagas</label>
          <input id="parcelasPagas" type="number" min={0} step={1} value={parcelasPagas} onChange={(e) => setParcelasPagas(e.target.value)} />
          <small className="error">{erros.parcelasPagas}</small>
        </div>

        <div className="field">
          <label htmlFor="parcelasVencidas">Parcelas vencidas</label>
          <input id="parcelasVencidas" type="number" min={0} step={1} value={parcelasVencidas} onChange={(e) => setParcelasVencidas(e.target.value)} />
          <small className="error">{erros.parcelasVencidas}</small>
        </div>

        <div className="field">
          <span className="label">Precisa gerar parcela do mês?</span>
          <div className="radio-group">
            <label><input type="radio" name="gera" checked={precisaGerarParcelaMes === 'sim'} onChange={() => setPrecisaGerarParcelaMes('sim')} /> Sim</label>
            <label><input type="radio" name="gera" checked={precisaGerarParcelaMes === 'nao'} onChange={() => setPrecisaGerarParcelaMes('nao')} /> Não</label>
          </div>
          <small className="error">{erros.geraParcelaMes}</small>
        </div>

        <div className="field">
          <label htmlFor="valorPlano">Valor do plano</label>
          <input
            id="valorPlano"
            value={valorPlano}
            onChange={(e) => setValorPlano(formatarMoedaInput(e.target.value))}
            placeholder="R$ 1.234,56"
            inputMode="numeric"
          />
          <small className="error">{erros.valorPlanoTexto}</small>
        </div>
      </div>

      <div className="actions">
        <button type="submit" className="primary">Calcular Multa</button>
        <button type="button" className="secondary" onClick={handleLimpar}>Limpar</button>
      </div>
    </form>
  );
}
