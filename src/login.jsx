import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './css/geral.css';

function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const usuarioLogado = localStorage.getItem('id_usuario');
    if (usuarioLogado) {
      alert("Você já está logado! Saia da conta para logar ou cadastrar uma nova.");
      navigate('/home');
    }
  }, [navigate]);

  const fazerLogin = async (e) => {
    e.preventDefault();
    const dados = {
      email: email,
      senha: senha
    };
    try {
      const URL = 'https://brechogeekpagina1.websiteseguro.com/api.php?acao=4';

      const resposta = await fetch(URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dados),
      });

      const resultado = await resposta.json();
      if (resultado.sucesso) {
        localStorage.setItem('id_usuario', resultado.id_usuario);
        localStorage.setItem('nome_usuario', resultado.nome_usuario);
        alert(`Bem vindo(a), ${resultado.nome_usuario}!`);
        navigate('/home');
      } else {
        alert("Erro no Login: " + (resultado.erro || "Erro desconhecido"));
      }
    } catch (erro) {
      console.error("Erro ao conectar com a API:", erro);
      alert("Não foi possível conectar ao backend.");
    }
  };

  return (
    <div className="alinhar-centro corpo">
      <h2>Login</h2>
      <form onSubmit={fazerLogin}>
        <div className="inputs3 inputs">
          <label>E-mail: </label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="inputs3 inputs">
          <label>Senha: </label>
          <input type="password" value={senha} onChange={(e) => setSenha(e.target.value)} required />
        </div>
        <div  className="alinhar-centro">
          <button className="btn-cadastro deslogar alterar" type="submit">Entrar</button>
        </div>
      </form>

      <p style={{ marginTop: '20px' }}>
        Não tem uma conta? <Link to="/cadastro">Cadastre-se aqui</Link>
      </p>
    </div>
  );
}

export default Login;