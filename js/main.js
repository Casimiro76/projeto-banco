import { api } from './api.js';
import { ui } from './ui.js';
import { validacao } from './validacao.js';

async function refresh() {
  const [clis, accs, txs] = await Promise.all([
    api.get('clientes'),
    api.get('contas'),
    api.get('transacoes')
  ]);

  ui.renderClientes(clis, (c) => {
    document.querySelector('#cliente-id').value = c.id;
    document.querySelector('#nome').value = c.nome;
    document.querySelector('#cpf').value = c.cpf;
    document.querySelector('#email').value = c.email;
  }, async (id) => {
    if (confirm("Excluir cliente?")) {
      await api.delete('clientes', id);
      refresh();
    }
  });

  ui.renderContas(accs, clis, async (id, s) => {
    await api.patch('contas', id, { status: s === "Ativa" ? "Inativa" : "Ativa" });
    refresh();
  }, async (id) => {
    if (confirm("Excluir conta?")) {
      await api.delete('contas', id);
      refresh();
    }
  });

  ui.renderTransacoes(txs, accs);
}

document.querySelector('#form-cliente').onsubmit = async (e) => {
  e.preventDefault();
  const id = document.querySelector('#cliente-id').value;
  const d = {
    nome: document.querySelector('#nome').value,
    cpf: document.querySelector('#cpf').value,
    email: document.querySelector('#email').value
  };

  try {
    validacao.cliente(d.nome, d.cpf, d.email);
    id ? await api.put('clientes', id, d) : await api.post('clientes', d);
    e.target.reset();
    document.querySelector('#cliente-id').value = "";
    refresh();
  } catch (err) {
    alert(err.message);
  }
};

document.querySelector('#form-conta').onsubmit = async (e) => {
  e.preventDefault();
  const novaConta = {
    numero: Math.floor(1000 + Math.random() * 9000),
    clienteId: document.querySelector('#select-cliente').value,
    tipo: document.querySelector('#tipo-conta').value,
    saldo: 0,
    status: "Ativa"
  };
  await api.post('contas', novaConta);
  refresh();
};

document.querySelector('#form-transacao').onsubmit = async (e) => {
  e.preventDefault();
  const id = document.querySelector('#select-conta').value;
  const tipo = document.querySelector('#tipo-op').value;
  const valor = parseFloat(document.querySelector('#valor-op').value);

  const accs = await api.get('contas');
  const acc = accs.find(a => a.id == id);

  try {
    validacao.op(valor, acc.saldo, tipo);
    const novoSaldo = tipo === "Depósito" ? acc.saldo + valor : acc.saldo - valor;
    await api.patch('contas', id, { saldo: novoSaldo });
    await api.post('transacoes', {
      contaId: id,
      tipo,
      valor,
      novoSaldo,
      data: new Date().toLocaleString()
    });
    e.target.reset();
    refresh();
  } catch (err) {
    alert(err.message);
  }
};

document.querySelector('#btn-buscar-extrato').onclick = async () => {
  const cpf = document.querySelector('#input-busca-extrato').value;
  const [clis, accs, txs] = await Promise.all([
    api.get('clientes'),
    api.get('contas'),
    api.get('transacoes')
  ]);

  const c = clis.find(x => x.cpf === cpf);
  const a = accs.find(x => x.clienteId == c?.id);

  if (!a) return alert("Dados não encontrados para este CPF.");

  document.querySelector('#ext-nome').innerText = c.nome;
  document.querySelector('#ext-conta').innerText = a.numero;
  document.querySelector('#ext-saldo').innerText = a.saldo.toFixed(2);

  document.querySelector('#tbody-extrato').innerHTML = txs
    .filter(t => t.contaId == a.id)
    .map(t => `
      <tr>
        <td>${t.data}</td>
        <td>${t.tipo}</td>
        <td>R$ ${t.valor.toFixed(2)}</td>
        <td>R$ ${t.novoSaldo.toFixed(2)}</td>
      </tr>
    `).join('');

  document.querySelector('#resultado-extrato').classList.remove('hidden');
};

document.querySelectorAll('.btn-toggle').forEach(b => b.onclick = () => {
  const t = document.getElementById(b.dataset.target);
  t.classList.toggle('hidden');
  b.innerText = t.classList.contains('hidden') ? "Mostrar" : "Ocultar";
});

const btnT = document.querySelector('#btn-tema');
if (localStorage.getItem('dark') === 'true') document.body.classList.add('dark');
btnT.onclick = () => {
  const d = document.body.classList.toggle('dark');
  localStorage.setItem('dark', d);
};

refresh();
