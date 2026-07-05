import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './css/geral.css';

function Conta() {
    const navigate = useNavigate();
    const [nome, setNome] = useState('');
    const [idUsuario, setIdUsuario] = useState('');
    const [nomeNovo, setNomeNovo] = useState('');
    const [senha, setSenha] = useState('');
    useEffect(() => {
        const usuarioLogado = localStorage.getItem('id_usuario');
        const nomeLogado = localStorage.getItem('nome_usuario');
        if (!usuarioLogado) {
            alert("Acesso negado! Faça login ou cadastre-se primeiro.");
            navigate('/cadastro');
            return;
        }
        setNome(nomeLogado);
        setIdUsuario(usuarioLogado);
    }, [navigate]);

    const deslogar = () => {
        localStorage.clear();
        navigate('/login');
    };

    const atualizarUsuario = async (e) => {
        e.preventDefault();

        const dados = {
            id_usuario: idUsuario,
            nome_usuario: nomeNovo,
            senha: senha
        };

        try {
            const URL = 'https://brechogeekpagina1.websiteseguro.com/api.php?acao=3';
            const resposta = await fetch(URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(dados)
            });

            const resultado = await resposta.json();

            if (resultado.sucesso) {
                alert("Conta atualizada com sucesso!");
                localStorage.setItem('nome_usuario', nomeNovo);
                setNome(nomeNovo);
                setSenha('');
            } else {
                alert("Erro ao atualizar: " + (resultado.erro || "Erro desconhecido"));
            }
        } catch (erro) {
            console.error("Erro ao atualizar a conta:", erro);
            alert("Não foi possível conectar ao backend.");
        }
    };

    const excluirUsuario = async () => {
        if (!window.confirm("Tem certeza que deseja excluir sua conta?")) return;
        const dados = { id_usuario: idUsuario };

        try {
            const URL = 'https://brechogeekpagina1.websiteseguro.com/api.php?acao=2';
            const resposta = await fetch(URL, {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(dados)
            });

            const resultado = await resposta.json();

            if (resultado.sucesso) {
                alert("Adeus!");
                deslogar();

            } else {
                alert("Erro ao excluir: " + (resultado.erro || "Erro desconhecido"));
            }
        } catch (erro) {
            console.error("Erro na conexão:", erro);
        }
    };

    return (
        <div className="corpo">
            <nav>
                <Link to="/home" className="link">Página inicial</Link>
                <Link to="/meus_produtos" className="link">Meus Produtos</Link>
                <Link to="/conta" className="link">Minha Conta</Link>
                <Link to="/carrinho" className="link">Carrinho</Link>
                <Link to="/contato" className="link">Fale Conosco</Link> 
                <button className='deslogar' onClick={deslogar}>
                    Sair da Conta
                </button>
            </nav>
            <div className="conta">
                <h2>Atualizar Conta:</h2>
                <hr />
                <form onSubmit={atualizarUsuario}>
                    <div className="inputs">
                        <label >Novo Nome:</label>
                        <input type="text" value={nomeNovo} onChange={(e) => setNomeNovo(e.target.value)} />
                    </div>
                    <div className="inputs">
                        <label>Nova Senha:</label>
                        <input type="password" value={senha} onChange={(e) => setSenha(e.target.value)} />
                    </div>
                    <button type="submit" className="alterar deslogar">
                        Confirmar Alteração
                    </button>
                </form>
                <hr />
                <button onClick={() => excluirUsuario()} className="deslogar">
                    Excluir Conta
                </button>
            </div>
        </div>
    );
}

export default Conta;