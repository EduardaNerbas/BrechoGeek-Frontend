import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './css/geral.css';

function Home() {
    const navigate = useNavigate();
    const [nome, setNome] = useState('');
    const [produtos, setProdutos] = useState([]);
    const [categoriaSelecionada, setCategoriaSelecionada] = useState('');

    useEffect(() => {
        const usuarioLogado = localStorage.getItem('id_usuario');
        const nomeLogado = localStorage.getItem('nome_usuario');
        if (!usuarioLogado) {
            alert("Acesso negado! Faça login ou cadastre-se primeiro.");
            navigate('/cadastro');
            return;
        }
        setNome(nomeLogado);
    }, [navigate]);

    useEffect(() => {
        buscarProdutos();
    }, [categoriaSelecionada]);

    const buscarProdutos = async () => {
        try {
            let Filtro = '';
            if (categoriaSelecionada !== '') {
                Filtro = `&id_categoria=${categoriaSelecionada}`;
            }
            const URL = `https://brechogeekpagina1.websiteseguro.com/api.php?acao=8${Filtro}`;
            const resposta = await fetch(URL);
            const resultado = await resposta.json();
            if (resultado.sucesso) {
                setProdutos(resultado.resultado);
            } else {
                console.error("Erro ao buscar produtos:", resultado.erro);
            }
        } catch (erro) {
            console.error("Erro na conexão com a API:", erro);
        }
    };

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

            <div>
                <p className="saudacao">Olá, {nome}!</p>
                <hr />
                <h3>Filtrar por Categoria:</h3>
                <div  className="filtrocat">
                    <label>
                        <input type="radio" name="categoria" value="" checked={categoriaSelecionada === ''} onChange={(e) => setCategoriaSelecionada(e.target.value)}/>
                        Todas
                    </label>

                    <label>
                        <input type="radio" name="categoria" value="1" checked={categoriaSelecionada === '1'} onChange={(e) => setCategoriaSelecionada(e.target.value)} />
                        Roupas e Camisetas
                    </label>

                    <label>
                        <input type="radio" name="categoria" value="2" checked={categoriaSelecionada === '2'} onChange={(e) => setCategoriaSelecionada(e.target.value)} />
                        Action Figures e Colecionáveis
                    </label>

                    <label>
                        <input type="radio" name="categoria" value="3" checked={categoriaSelecionada === '3'} onChange={(e) => setCategoriaSelecionada(e.target.value)} />
                        Jogos e Consoles
                    </label>

                    <label>
                        <input type="radio" name="categoria" value="4" checked={categoriaSelecionada === '4'} onChange={(e) => setCategoriaSelecionada(e.target.value)} />
                        Quadrinhos e Mangás
                    </label>

                    <label>
                        <input type="radio" name="categoria" value="5" checked={categoriaSelecionada === '5'} onChange={(e) => setCategoriaSelecionada(e.target.value)} />
                        Livros e RPG
                    </label>

                    <label>
                        <input type="radio" name="categoria" value="6" checked={categoriaSelecionada === '6'} onChange={(e) => setCategoriaSelecionada(e.target.value)} />
                        Acessórios e Decoração
                    </label>

                    <label>
                        <input type="radio" name="categoria" value="7" checked={categoriaSelecionada === '7'} onChange={(e) => setCategoriaSelecionada(e.target.value)} />
                        Outros
                    </label>
                </div>

                <hr />
                <h3>Produtos Disponíveis no Brechó</h3>

                {produtos.length === 0 && <p>Nenhum produto encontrado para esta categoria.</p>}

                {produtos.map((prod) => (
                    <div key={prod.id_produto} className="produtosprincipal">
                        <img
                            src={`https://brechogeekpagina1.websiteseguro.com/uploads/${prod.imagem_produto}`}
                            alt={prod.nome_produto}
                        />

                        <p>
                            <strong>Nome: </strong>
                            <Link to={`/produto/${prod.id_produto}`} className="linkprod">
                                {prod.nome_produto}
                            </Link>
                        </p>

                        <p><strong>Preço:</strong> R$ {parseFloat(prod.preco).toFixed(2)}</p>
                        <p><strong>Descrição:</strong> {prod.descricao || "Sem descrição"}</p>
                    </div>
                ))}
                
            </div>

        </div>
    );
}

export default Home;