export const validacao = {
  cliente(nome, cpf, email) {
    if (!nome || !cpf || !email) throw new Error("Preencha todos os campos.");
    if (cpf.length !== 11) throw new Error("O CPF deve ter 11 dígitos.");
  },

  op(valor, saldo, tipo) {
    if (valor <= 0) throw new Error("O valor deve ser maior que zero.");
    if (tipo === "Saque" && valor > saldo) throw new Error("Saldo insuficiente para esta operação.");
  }
};