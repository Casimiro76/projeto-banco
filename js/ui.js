export const ui = {
  renderClientes(clientes, onEdit, onDelete) {
    const list = document.querySelector('#lista-clientes');
    list.innerHTML = clientes.map(c => `
      <tr>
        <td>${c.nome}</td>
        <td>${c.cpf}</td>
        <td>${c.email}</td>
        <td>
          <button class="btn-edit" onclick="window.edCli('${c.id}')">✏️</button>
          <button class="btn-del" onclick="window.deCli('${c.id}')">🗑️</button>
        </td>
      </tr>
    `).join('');

    window.edCli = (id) => onEdit(clientes.find(cli => cli.id == id));
    window.deCli = onDelete;

    document.querySelector('#select-cliente').innerHTML = '<option value="">Selecione</option>' +
      clientes.map(c => `<option value="${c.id}">${c.nome}</option>`).join('');
  },

  renderContas(contas, clientes, onToggle, onDelete) {
    const list = document.querySelector('#lista-contas');
    const sel = document.querySelector('#select-conta');
    list.innerHTML = '';
    sel.innerHTML = '<option value="">Selecione</option>';

    contas.forEach(acc => {
      const cli = clientes.find(c => c.id == acc.clienteId);
      list.innerHTML += `
        <tr>
          <td>${acc.numero}</td>
          <td>${cli?.nome || 'N/A'}</td>
          <td>R$ ${acc.saldo.toFixed(2)}</td>
          <td>${acc.status}</td>
          <td>
            <button onclick="window.toAcc('${acc.id}','${acc.status}')">Status</button>
            <button class="btn-del" onclick="window.deAcc('${acc.id}')">🗑️</button>
          </td>
        </tr>
      `;
      if (acc.status === "Ativa") {
        sel.innerHTML += `<option value="${acc.id}">${acc.numero} - ${cli?.nome}</option>`;
      }
    });

    window.toAcc = onToggle;
    window.deAcc = onDelete;
  },

  renderTransacoes(txs, contas) {
    const list = document.querySelector('#lista-transacoes');
    list.innerHTML = txs.map(t => {
      const conta = contas.find(c => c.id == t.contaId);
      return `
        <tr>
          <td>${t.data}</td>
          <td>${conta ? conta.numero : 'N/A'}</td>
          <td>${t.tipo}</td>
          <td>R$ ${t.valor.toFixed(2)}</td>
          <td>R$ ${t.novoSaldo.toFixed(2)}</td>
        </tr>
      `;
    }).reverse().join('');
  }
};