import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './css/geral.css';

function Carrinho() {
    const navigate = useNavigate();
    const [nome, setNome] = useState('');
    const [idUsuario, setIdUsuario] = useState('');
    const [produtos, setProdutos] = useState([]);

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
        buscarCarrinho(usuarioLogado);
    }, [navigate]);

    const deslogar = () => {
        localStorage.clear();
        navigate('/login');
    };


    const buscarCarrinho = async (idUser) => {
        const id = idUser || idUsuario;
        try {
            const URL = `https://brechogeekpagina1.websiteseguro.com/api.php?acao=11&id_usuario=${id}`;
            const resposta = await fetch(URL);
            const resultado = await resposta.json();

            if (resultado.sucesso) {
                setProdutos(resultado.resultado || []);
            } else {
                console.error("Erro do PHP:", resultado.erro);
            }
        } catch (erro) {
            console.error("Erro ao carregar Carrinho:", erro);
        }
    };

    const excluirCarrinho = async (idProduto) => {
        if (!window.confirm("Tem certeza que deseja remover este produto do seu carrinho?")) return;
        const dados = {
            id_produto: idProduto,
            id_usuario: idUsuario
        };

        try {
            const URL = 'https://brechogeekpagina1.websiteseguro.com/api.php?acao=10';
            const resposta = await fetch(URL, {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(dados)
            });

            const resultado = await resposta.json();

            if (resultado.sucesso) {
                alert("Produto removido do carrinho!");
                buscarCarrinho(idUsuario);
            } else {
                alert("Erro ao excluir: " + (resultado.erro || "Erro desconhecido"));
            }
        } catch (erro) {
            console.error("Erro na conexão:", erro);
            alert("Não foi possível conectar ao servidor.");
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

            <div>
                <br />
                <h1 className="saudacao">Seu Carrinho de Compras</h1>
                <p>Olá, {nome}! Veja abaixo os itens que você selecionou:</p>
                <br />
                <hr />
                {produtos.length === 0 && <p>Nenhum produto no carrinho.</p>}

                {produtos.map((prod) => (
                    <div key={prod.id_produto} className="produtosprincipal">
                        <img
                            src={`https://brechogeekpagina1.websiteseguro.com/uploads/${prod.imagem_produto}`}
                            alt={prod.nome_produto}
                        />

                        <p>
                            <strong> Nome: </strong>
                            <Link to={`/produto/${prod.id_produto}`} className="linkprod">
                                {prod.nome_produto}
                            </Link>
                        </p>

                        <p><strong>Preço:</strong> R$ {parseFloat(prod.preco).toFixed(2)}</p>
                        <p><strong>Descrição:</strong> {prod.descricao || "Sem descrição"}</p>

                        <button
                            onClick={() => excluirCarrinho(prod.id_produto)}
                            className="deslogar"
                        >
                            Remover do Carrinho
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Carrinho;