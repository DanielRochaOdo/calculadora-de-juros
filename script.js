const form = document.getElementById('multaForm');
const tipoPlano = document.getElementById('tipoPlano');
const vigenciaWrap = document.getElementById('vigenciaWrap');
const vigencia = document.getElementById('vigencia');
const dataSolicitacao = document.getElementById('dataSolicitacao');
const limparBtn = document.getElementById('limparBtn');
const alertaErros = document.getElementById('alertaErros');
const resultadoCard = document.getElementById('resultadoCard');

const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

function setToday() {
  dataSolicitacao.value = new Date().toISOString().slice(0, 10);
}

function formatMoney(value) {
  return currency.format(value || 0);
}

function parseMoney(value) {
  const cleaned = String(value).replace(/\s/g, '').replace(/[R$\u00A0.]/g, '').replace(',', '.');
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : NaN;
}

function clearErrors() {
  document.querySelectorAll('.error').forEach((el) => { el.textContent = ''; });
  alertaErros.hidden = true;
  alertaErros.textContent = '';
}

function showError(field, message) {
  const target = document.querySelector(`[data-error-for="${field}"]`);
  if (target) target.textContent = message;
}

function getRadioValue(name) {
  return form.querySelector(`input[name="${name}"]:checked`)?.value || '';
}

function toggleVigencia() {
  const isOrto = tipoPlano.value === 'orto';
  vigenciaWrap.hidden = !isOrto;
  vigencia.required = isOrto;
  if (!isOrto) vigencia.value = '';
}

function syncPlano() {
  clearErrors();
  toggleVigencia();
}

function validateNumberField(value, fieldName, min, max) {
  if (value === '') return `${fieldName} é obrigatório.`;
  if (!Number.isInteger(Number(value))) return `${fieldName} deve ser inteiro.`;
  const num = Number(value);
  if (num < min) return `${fieldName} não pode ser menor que ${min}.`;
  if (max !== undefined && num > max) return `${fieldName} não pode ser maior que ${max}.`;
  return '';
}

function buildErrorList(messages) {
  const list = messages.filter(Boolean);
  if (!list.length) return;
  alertaErros.hidden = false;
  alertaErros.innerHTML = `<strong>Corrija os campos abaixo:</strong><br>${list.join('<br>')}`;
}

function setResult(id, value) {
  document.getElementById(id).textContent = value;
}

function calculate() {
  clearErrors();
  const errors = [];

  const tipo = tipoPlano.value;
  const vig = tipo === 'clinico' ? 12 : Number(vigencia.value);
  const pagas = Number(document.getElementById('parcelasPagas').value);
  const vencidas = Number(document.getElementById('parcelasVencidas').value);
  const dia = Number(document.getElementById('diaVencimento').value);
  const geraMes = getRadioValue('geraParcelaMes');
  const valorPlanoRaw = document.getElementById('valorPlano').value;
  const valorPlano = parseMoney(valorPlanoRaw);

  if (!tipo) errors.push('Tipo de plano é obrigatório.');
  if (tipo === 'orto' && !vigencia.value) errors.push('Vigência é obrigatória para plano Orto.');

  const pagasError = validateNumberField(document.getElementById('parcelasPagas').value, 'Parcelas pagas', 0);
  const vencidasError = validateNumberField(document.getElementById('parcelasVencidas').value, 'Parcelas vencidas', 0);
  const diaError = validateNumberField(document.getElementById('diaVencimento').value, 'Dia de vencimento', 1, 31);
  if (pagasError) errors.push(pagasError);
  if (vencidasError) errors.push(vencidasError);
  if (diaError) errors.push(diaError);
  if (!geraMes) errors.push('Informe se precisa gerar parcela do mês.');
  if (!valorPlanoRaw || !Number.isFinite(valorPlano) || valorPlano <= 0) errors.push('Valor do plano deve ser maior que zero.');

  if (errors.length) {
    showError('tipoPlano', !tipo ? 'Selecione o tipo de plano.' : '');
    showError('vigencia', tipo === 'orto' && !vigencia.value ? 'Selecione a vigência.' : '');
    showError('parcelasPagas', pagasError);
    showError('parcelasVencidas', vencidasError);
    showError('diaVencimento', diaError);
    showError('geraParcelaMes', !geraMes ? 'Selecione Sim ou Não.' : '');
    showError('valorPlano', (!valorPlanoRaw || !Number.isFinite(valorPlano) || valorPlano <= 0) ? 'Informe um valor válido.' : '');
    buildErrorList(errors);
    resultadoCard.hidden = true;
    return;
  }

  const vigenciaContrato = tipo === 'clinico' ? 12 : vig;
  const percentual = tipo === 'clinico' ? 0.2 : 0.5;
  const parcelaMes = geraMes === 'sim' ? 1 : 0;
  const totalConsiderado = pagas + parcelaMes;
  const parcelasFaltam = Math.max(vigenciaContrato - (pagas + vencidas), 0);
  const valorBase = (valorPlano * parcelasFaltam) * percentual;
  const multaConsiderada = Math.max(valorBase, valorPlano);
  const valorVencidas = vencidas * valorPlano;
  const valorParcelaMes = parcelaMes ? valorPlano : 0;
  const valorFinal = multaConsiderada + valorVencidas + valorParcelaMes;

  setResult('resTipoPlano', tipo === 'clinico' ? 'Clínico' : 'Orto');
  setResult('resVigencia', `${vigenciaContrato} meses`);
  setResult('resDataSolicitacao', new Date(`${dataSolicitacao.value}T00:00:00`).toLocaleDateString('pt-BR'));
  setResult('resParcelasPagas', String(pagas));
  setResult('resParcelasVencidas', String(vencidas));
  setResult('resDiaVencimento', String(dia).padStart(2, '0'));
  setResult('resGeraParcelaMes', geraMes === 'sim' ? 'Sim' : 'Não');
  setResult('resTotalConsiderado', String(totalConsiderado));
  setResult('resParcelasFaltam', String(parcelasFaltam));
  setResult('resPercentualMulta', `${(percentual * 100).toFixed(0)}%`);
  setResult('resValorPlano', formatMoney(valorPlano));
  setResult('resValorBase', formatMoney(valorBase));
  setResult('resMultaConsiderada', formatMoney(multaConsiderada));
  setResult('resValorVencidas', formatMoney(valorVencidas));
  setResult('resValorMes', formatMoney(valorParcelaMes));
  setResult('resValorFinal', formatMoney(valorFinal));

  resultadoCard.hidden = false;
  resultadoCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

tipoPlano.addEventListener('change', syncPlano);
limparBtn.addEventListener('click', () => {
  form.reset();
  resultadoCard.hidden = true;
  clearErrors();
  setToday();
  syncPlano();
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  calculate();
});

setToday();
syncPlano();
