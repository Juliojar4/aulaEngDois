const STATUS_FLOW = [
  "denúncia recebida",
  "em análise",
  "encaminhada",
  "concluída",
];

const denunciaForm = document.getElementById("denunciaForm");
const consultaForm = document.getElementById("consultaForm");
const formMsg = document.getElementById("formMsg");
const resultadoConsulta = document.getElementById("resultadoConsulta");

function getDenuncias() {
  return JSON.parse(localStorage.getItem("denuncias") || "[]");
}

function saveDenuncias(denuncias) {
  localStorage.setItem("denuncias", JSON.stringify(denuncias));
}

function gerarProtocolo() {
  const timePart = Date.now().toString(36).toUpperCase();
  const randomPart = Math.floor(100 + Math.random() * 900);
  return `DEN-${timePart}-${randomPart}`;
}

function obterCategoriasSelecionadas() {
  return [...document.querySelectorAll('input[name="categoria"]:checked')].map(
    (item) => item.value
  );
}

function listarAnexos(ids) {
  return ids
    .map((id) => document.getElementById(id).files[0]?.name)
    .filter(Boolean);
}

function calcularStatusAtual(createdAt) {
  const minutos = Math.floor((Date.now() - createdAt) / 60000);
  if (minutos >= 3) return STATUS_FLOW[3];
  if (minutos >= 2) return STATUS_FLOW[2];
  if (minutos >= 1) return STATUS_FLOW[1];
  return STATUS_FLOW[0];
}

function registrarMudancaStatus(denuncia) {
  const statusAtual = calcularStatusAtual(denuncia.createdAt);
  const ultimoStatus = denuncia.statusHistory[denuncia.statusHistory.length - 1]?.status;

  if (statusAtual !== ultimoStatus) {
    denuncia.statusHistory.push({ status: statusAtual, date: new Date().toISOString() });
  }

  return statusAtual;
}

function limparFormulario() {
  denunciaForm.reset();
}

denunciaForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const categorias = obterCategoriasSelecionadas();
  if (categorias.length === 0) {
    formMsg.textContent = "Selecione ao menos uma categoria para enviar a denúncia.";
    formMsg.className = "message info";
    return;
  }

  const protocolo = gerarProtocolo();
  const denuncias = getDenuncias();

  const novaDenuncia = {
    protocolo,
    categorias,
    descricao: document.getElementById("descricao").value.trim(),
    localizacao: {
      bairro: document.getElementById("bairro").value.trim(),
      rua: document.getElementById("rua").value.trim(),
      referencia: document.getElementById("referencia").value.trim(),
    },
    anexos: listarAnexos(["imagem", "video", "documento"]),
    createdAt: Date.now(),
    statusHistory: [{ status: STATUS_FLOW[0], date: new Date().toISOString() }],
  };

  denuncias.push(novaDenuncia);
  saveDenuncias(denuncias);

  formMsg.textContent = `Denúncia enviada com sucesso. Seu protocolo é: ${protocolo}`;
  formMsg.className = "message";
  limparFormulario();
});

consultaForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const protocoloBusca = document
    .getElementById("protocoloConsulta")
    .value.trim()
    .toUpperCase();

  const denuncias = getDenuncias();
  const denuncia = denuncias.find((item) => item.protocolo.toUpperCase() === protocoloBusca);

  if (!denuncia) {
    resultadoConsulta.innerHTML = `<p class="info">Protocolo não encontrado.</p>`;
    return;
  }

  const statusAtual = registrarMudancaStatus(denuncia);
  saveDenuncias(denuncias);

  const timeline = STATUS_FLOW.map((status) => {
    const ativo = status === statusAtual ? "ativo" : "";
    return `<li class="${ativo}">${status}</li>`;
  }).join("");

  resultadoConsulta.innerHTML = `
    <p><strong>Protocolo:</strong> ${denuncia.protocolo}</p>
    <p><strong>Status atual:</strong> ${statusAtual}</p>
    <ul class="timeline">${timeline}</ul>
  `;
});
