import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import './css/geral.css';

function detalhe_produto() {
    const navigate = useNavigate();
    const [nome, setNome] = useState('');
    const [idUsuario, setIdUsuario] = useState('');
    const { id } = useParams();
    const [produto, setProduto] = useState(null);

    const Categorias = {
        "1": "Roupas e Camisetas",
        "2": "Action Figures e Colecionáveis",
        "3": "Jogos e Consoles",
        "4": "Quadrinhos e Mangás",
        "5": "Livros e RPG",
        "6": "Acessórios e Decoração",
        "7": "Outros"
    };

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
        buscarDetalhesProduto();
    }, [id]);

    const buscarDetalhesProduto = async () => {
        try {
            const URL = `https://brechogeekpagina1.websiteseguro.com/api.php?acao=13&id_produto=${id}`;
            const resposta = await fetch(URL);
            const resultado = await resposta.json();

            if (resultado.sucesso) {
                setProduto(resultado.resultado);
            } else {
                alert("Erro ao carregar detalhes: " + resultado.erro);
            }
        } catch (erro) {
            console.error("Erro na conexão:", erro);
        }
    };

    const adicionarAoCarrinho = async () => {
        const dados = {
            id_usuario: idUsuario,
            id_produto: id
        };

        try {
            const URL = 'https://brechogeekpagina1.websiteseguro.com/api.php?acao=9';
            const resposta = await fetch(URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(dados)
            });

            const resultado = await resposta.json();
            if (resultado.sucesso) {
                alert("Produto adicionado ao seu carrinho com sucesso!");
            } else {
                alert(resultado.erro || "Não foi possível adicionar ao carrinho.");
            }
        } catch (erro) {
            console.error("Erro ao conectar com o carrinho:", erro);
            alert("Erro de conexão ao tentar adicionar o item.");
        }
    };

    if (!produto) {
        return (
            <div style={{ padding: '30px' }}>
                <p>Produto não encontrado ou inexistente.</p>
                <Link to="/home">Voltar para a Página Inicial</Link>
            </div>
        );
    }


    const deslogar = () => {
        localStorage.clear();
        navigate('/login');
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


            <div className="produtodetalhe">
                <div className="cardprod">
                    <h2>{produto.nome_produto}</h2>

                    <img
                        src={`https://brechogeekpagina1.websiteseguro.com/uploads/${produto.imagem_produto}`}
                        alt={produto.nome_produto}
                        className="imgprod"
                    />

                    <p className="precoprod">
                        R$ {parseFloat(produto.preco).toFixed(2)}
                    </p>

                    <p><strong>Descrição do Item:</strong></p>
                    <p className="descricaoprod">
                        {produto.descricao || "Este produto não possui uma descrição."}
                    </p>

                    <p><strong>Categorias deste produto:</strong></p>
                    {produto.categorias && produto.categorias.length > 0 ? (
                        <ul>
                            {produto.categorias.map(catId => (
                                <li key={catId}>
                                    {Categorias[catId]}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p>Nenhuma categoria vinculada.</p>
                    )}

                    <button
                        onClick={adicionarAoCarrinho}
                        className="btncarrinho"
                    >
                        Adicionar ao carrinho
                    </button>
                </div>
            </div>
        </div>
    );
}

export default detalhe_produto;