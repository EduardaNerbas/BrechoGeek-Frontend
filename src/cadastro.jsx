import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { InputText } from './componentes/Formulario.jsx';
import './css/geral.css';

function Cadastro() {
  const [nomeUsuario, setNomeUsuario] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [aceitouTermos, setAceitouTermos] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const usuarioLogado = localStorage.getItem('id_usuario');
    if (usuarioLogado) {
      alert("Você já está logado! Saia da conta para logar ou cadastrar uma nova.");
      navigate('/home');
    }
  }, [navigate]);

  const CadastroUsuario = async (e) => {
    e.preventDefault();
    if (!aceitouTermos) {
      alert("Você precisa aceitar os Termos de Serviço e Política de Plágio para se cadastrar.");
      return;
    }

    const dados = {
      nome_usuario: nomeUsuario,
      email: email,
      senha: senha
    };

    try {
      const URL = 'https://brechogeekpagina1.websiteseguro.com/api.php?acao=1';
      const resposta = await fetch(URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dados),
      });

      const resultado = await resposta.json();
      if (resultado.sucesso) {
        alert("Cadastro completo!");
        navigate('/login');
      } else {
        alert("Erro no cadastro: " + (resultado.erro || "Erro desconhecido"));
      }
    } catch (erro) {
      console.error("Erro ao conectar com a API:", erro);
      alert("Não foi possível conectar ao backend.");
    }
  };

  return (
    <div className="alinhar-centro corpo">
      <h2>Cadastro Usuário</h2>
      <form onSubmit={CadastroUsuario}>
        <div className="inputs3 inputs">
          <label>Nome de Usuário: </label>
          <InputText type="text" value={nomeUsuario} onChange={(e) => setNomeUsuario(e.target.value)} required />
        </div>

        <div className="inputs3 inputs">
          <label>E-mail: </label>
          <InputText type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>

        <div className="inputs3 inputs">
          <label >Senha: </label>
          <InputText type="password" value={senha} onChange={(e) => setSenha(e.target.value)} required />
        </div>
        <div>
          <input
            type="checkbox"
            id="checkbox-termos"
            checked={aceitouTermos}
            onChange={(e) => setAceitouTermos(e.target.checked)}
            style={{ marginTop: '4px', cursor: 'pointer' }}
            required
          />
          <label htmlFor="checkbox-termos">
            Eu li e aceito os{' '}
            <Link to="/termos" target="_blank">
              Termos de Serviço e a Política de Plágio
            </Link>.
          </label>
        </div>
        <br />
        <div className="alinhar-centro">
          <button type="submit" disabled={!aceitouTermos} className="btn-cadastro deslogar alterar">
            Cadastrar
          </button>
        </div>

      </form>

      <p style={{ marginTop: '20px' }}>
        Já tem uma conta? <Link to="/login">Faça Login</Link>
      </p>
    </div>
  );
}

export default Cadastro;