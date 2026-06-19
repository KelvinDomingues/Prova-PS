//Kelvin Felipe Souza Domingues n 31
//Joao Victor Rocha Magalhaes n 30 

const express = require('express');

const app = express();

app.use(express.urlencoded({ extended: true }));



function vCPF(c) {
    
    c = c.replace(/\D/g, '');

    if (c.length !== 11 || /^(\d)\1{10}$/.test(c)) return false;

    let s = 0, r;

    for (let i = 1; i <= 9; i++) s += parseInt(c.substring(i-1, i)) * (11 - i);

    r = (s * 10) % 11; if (r === 10 || r === 11) r = 0; if (r !== parseInt(c.substring(9, 10))) return false;

    s = 0; for (let i = 1; i <= 10; i++) s += parseInt(c.substring(i-1, i)) * (12 - i);

    r = (s * 10) % 11; if (r === 10 || r === 11) r = 0; return r === parseInt(c.substring(10, 11));

}

const fmt = v => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v);


const pagina = (msg = '', n = '', c = '', v = '') => `
<h2>Tech Digital - Comissão</h2>

${msg ? `<b style="color:red">${msg}</b>` : ''}
<form method="POST">

  Nome: <input type="text" name="n" value="${n}"><br><br>

  CPF: <input type="text" name="c" value="${c}"><br><br>

  Valor Venda (R$): <input type="text" name="v" value="${v}"><br><br>
<button type="submit">Processar</button>
</form>`;

app.get('/', (req, res) => res.send(pagina()));

app.post('/', (req, res) => {

    const { n, c, v } = req.body;

    const val = parseFloat(v);


    if (!n || n.trim().length < 3) return res.send(pagina("Erro: Nome deve ter 3+ caracteres.", n, c, v));

    if (!c || !vCPF(c)) return res.send(pagina("Erro: CPF inválido (digite 11 números).", n, c, v));

    if (isNaN(val) || val <= 0) return res.send(pagina("Erro: Valor da venda deve ser maior que zero.", n, c, v));


    let p = val <= 5000 ? 3 : val <= 15000 ? 5 : 7;

    let comissao = val * (p / 100);


    res.send(`
<h2>Resumo do Processamento</h2>
<p><b>Nome do Vendedor:</b> ${n}</p>
<p><b>CPF:</b> ${c.replace(/\D/g, '').replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4")}</p>
<p><b>Valor da Venda:</b> ${fmt(val)}</p>
<p><b>Percentual aplicado:</b> ${p}%</p>
<p><b>Total a receber (Comissão):</b> <mark>${fmt(comissao)}</mark></p>
<br><a href="/">Voltar</a>

    `);

});

app.listen(3000, () => console.log('Rodando em http://localhost:3000'));
 