const path = require("node:path");
const crypto = require("node:crypto");
const jwt = require("jsonwebtoken");

require("dotenv").config({
  path: path.join(__dirname, "../.env"),
  quiet: true
});

const base = "http://localhost:3000/api";
const origem = process.env.FRONTEND_URL || "http://localhost:5173";

let aprovados = 0;
let total = 0;

function verificar(nome, correto) {
  total++;

  if (correto) aprovados++;

  console.log(`${correto ? "PASSOU" : "FALHOU"} - ${nome}`);
}

async function requisicao(rota, opcoes = {}) {
  const {
    method = "GET",
    token,
    dados,
    headers = {}
  } = opcoes;

  const resposta = await fetch(base + rota, {
    method,
    headers: {
      ...(dados !== undefined
        ? { "Content-Type": "application/json" }
        : {}),
      ...(token
        ? { Authorization: `Bearer ${token}` }
        : {}),
      ...headers
    },
    body: dados !== undefined
      ? JSON.stringify(dados)
      : undefined
  });

  const texto = await resposta.text();

  let corpo;

  try {
    corpo = JSON.parse(texto);
  } catch {
    corpo = texto;
  }

  return {
    status: resposta.status,
    headers: resposta.headers,
    corpo
  };
}

async function criarConta() {
  const email = `teste-${crypto.randomUUID()}@example.com`;
  const senha = crypto.randomBytes(16).toString("hex");

  const cadastro = await requisicao("/auth/register", {
    method: "POST",
    dados: {
      nome: "Usuario de teste",
      email,
      senha
    }
  });

  if (cadastro.status !== 201) {
    throw new Error("Falha ao preparar conta de teste.");
  }

  const login = await requisicao("/auth/login", {
    method: "POST",
    dados: { email, senha }
  });

  if (login.status !== 200 || !login.corpo.token) {
    throw new Error("Falha ao autenticar conta de teste.");
  }

  return {
    email,
    senha,
    token: login.corpo.token,
    id: cadastro.corpo.usuario.id
  };
}

async function testar() {
  let contaA;
  let contaB;
  let chamadoId;

  try {
    if (!process.env.JWT_SECRET) {
      throw new Error("Configure o JWT_SECRET no ambiente de teste.");
    }

    contaA = await criarConta();
    contaB = await criarConta();

    const chamado = {
      titulo: "Chamado de teste",
      descricao: "Registro temporario para testes de seguranca.",
      categoria: "hardware",
      prioridade: "alta",
      status: "em andamento"
    };

    const criacao = await requisicao("/chamados", {
      method: "POST",
      token: contaA.token,
      dados: chamado
    });

    if (criacao.status !== 201 || !criacao.corpo._id) {
      throw new Error("Falha ao preparar chamado de teste.");
    }

    chamadoId = criacao.corpo._id;
    const rota = `/chamados/${chamadoId}`;

    console.log("\n=== CORS ===");

    let r = await requisicao("/health", {
      headers: { Origin: origem }
    });

    verificar(
      "Origem autorizada",
      r.status === 200 &&
      r.headers.get("access-control-allow-origin") === origem
    );

    const origemExterna = "http://site-externo.example";

    r = await requisicao("/health", {
      headers: { Origin: origemExterna }
    });

    verificar(
      "Origem externa sem permissao CORS",
      r.headers.get("access-control-allow-origin") !== origemExterna &&
      r.headers.get("access-control-allow-origin") !== "*"
    );

    r = await requisicao("/chamados", {
      method: "OPTIONS",
      headers: {
        Origin: origem,
        "Access-Control-Request-Method": "POST",
        "Access-Control-Request-Headers": "authorization,content-type"
      }
    });

    verificar(
      "Preflight",
      r.status === 204 &&
      r.headers.get("access-control-allow-origin") === origem &&
      (r.headers.get("access-control-allow-methods") || "").includes("POST") &&
      (r.headers.get("access-control-allow-headers") || "").includes("authorization") &&
      (r.headers.get("access-control-allow-headers") || "").includes("content-type")
    );

    console.log("\n=== Autenticacao ===");

    const autenticacoes = [
      ["Sem token", {}],
      ["Token invalido", { Authorization: "Bearer invalido" }],
      ["Esquema Basic", { Authorization: "Basic invalido" }],
      ["Bearer vazio", { Authorization: "Bearer" }]
    ];

    for (const [nome, headers] of autenticacoes) {
      r = await requisicao("/chamados", { headers });
      verificar(nome, r.status === 401);
    }

    const expirado = jwt.sign(
      { sub: contaA.id },
      process.env.JWT_SECRET,
      { algorithm: "HS256", expiresIn: -60 }
    );

    const partes = contaA.token.split(".");

    partes[2] =
      (partes[2][0] === "a" ? "b" : "a") +
      partes[2].slice(1);

    const tokens = [
      ["Token valido", contaA.token, 200],
      ["Token expirado", expirado, 401],
      ["Token adulterado", partes.join("."), 401]
    ];

    for (const [nome, token, esperado] of tokens) {
      r = await requisicao("/chamados", { token });
      verificar(nome, r.status === esperado);
    }

    console.log("\n=== Injecao NoSQL ===");

    const injecoes = [
      ["Operador no email", "POST", "/auth/login",
        { email: { $ne: null }, senha: contaA.senha }],
      ["Operador na senha", "POST", "/auth/login",
        { email: contaA.email, senha: { $ne: null } }],
      ["Operador no cadastro", "POST", "/auth/register",
        { nome: "Usuario Teste", email: { $ne: null }, senha: contaA.senha }],
      ["Operador no titulo", "POST", "/chamados",
        { ...chamado, titulo: { $ne: null } }],
      ["Operador na edicao", "PATCH", rota,
        { $set: { status: "resolvido" } }],
      ["Operador no status", "PATCH", rota,
        { status: { $ne: null } }]
    ];

    for (const [nome, method, endpoint, dados] of injecoes) {
      r = await requisicao(endpoint, {
        method,
        dados,
        token: contaA.token
      });

      verificar(nome, r.status === 400);
    }

    console.log("\n=== Validacao ===");

    const cadastro = {
      nome: "Usuario Teste",
      email: "validacao@example.com",
      senha: contaA.senha
    };

    const validacoes = [
      ["Nome curto", "POST", "/auth/register",
        { ...cadastro, nome: "A" }],
      ["Email invalido", "POST", "/auth/register",
        { ...cadastro, email: "invalido" }],
      ["Senha curta", "POST", "/auth/register",
        { ...cadastro, senha: "123" }],
      ["Campo desconhecido", "POST", "/chamados",
        { ...chamado, extra: "teste" }],
      ["Titulo numerico", "POST", "/chamados",
        { ...chamado, titulo: 123 }],
      ["Categoria invalida", "POST", "/chamados",
        { ...chamado, categoria: "invalida" }],
      ["Descricao curta", "POST", "/chamados",
        { ...chamado, descricao: "abc" }],
      ["Proprietario manual", "POST", "/chamados",
        { ...chamado, usuario: contaB.id }],
      ["Edicao vazia", "PATCH", rota, {}],
      ["Alteracao de proprietario", "PATCH", rota,
        { usuario: contaB.id }]
    ];

    for (const [nome, method, endpoint, dados] of validacoes) {
      r = await requisicao(endpoint, {
        method,
        dados,
        token: contaA.token
      });

      verificar(nome, r.status === 400);
    }

    console.log("\n=== Isolamento entre usuarios ===");

    r = await requisicao(rota, {
      token: contaB.token
    });

    verificar("Consulta de chamado alheio", r.status === 404);

    r = await requisicao(rota, {
      method: "PATCH",
      token: contaB.token,
      dados: { status: "resolvido" }
    });

    verificar("Edicao de chamado alheio", r.status === 404);

    r = await requisicao(rota, {
      method: "DELETE",
      token: contaB.token
    });

    verificar("Exclusao de chamado alheio", r.status === 404);

    r = await requisicao("/chamados", {
      token: contaB.token
    });

    verificar(
      "Isolamento na listagem",
      r.status === 200 &&
      Array.isArray(r.corpo) &&
      !r.corpo.some(item => item._id === chamadoId)
    );

    r = await requisicao(rota, {
      token: contaA.token
    });

    verificar(
      "Registro original preservado",
      r.status === 200 &&
      Object.entries(chamado).every(
        ([campo, valor]) => r.corpo[campo] === valor
      ) &&
      r.corpo.usuario === contaA.id
    );

    console.log(`\nResultado: ${aprovados}/${total}`);

    if (aprovados !== total) {
      process.exitCode = 1;
    }
  } finally {
    if (chamadoId && contaA) {
      const limpeza = await requisicao(`/chamados/${chamadoId}`, {
        method: "DELETE",
        token: contaA.token
      });

      console.log(
        limpeza.status === 204
          ? "Chamado temporario removido."
          : "Atencao: confira a limpeza do chamado temporario."
      );

      if (limpeza.status !== 204) {
        process.exitCode = 1;
      }
    }
  }
}

testar().catch(erro => {
  console.error(erro.message);
  process.exitCode = 1;
});