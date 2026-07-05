import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './css/geral.css';

function MeusProdutos() {
    const navigate = useNavigate();
    const [nome, setNome] = useState('');
    const [idUsuario, setIdUsuario] = useState('');
    const [nomeProduto, setNomeProduto] = useState('');
    const [preco, setPreco] = useState('');
    const [descricao, setDescricao] = useState('');
    const [categoria1, setCategoria1] = useState('');
    const [categoria2, setCategoria2] = useState('');
    const [imagem, setImagem] = useState(null);
    const [produtos, setProdutos] = useState([]);
    const [produtoEmEdicao, setProdutoEmEdicao] = useState(null);
    const [editNome, setEditNome] = useState('');
    const [editPreco, setEditPreco] = useState('');
    const [editDescricao, setEditDescricao] = useState('');
    const [editCategoria1, setEditCategoria1] = useState('');
    const [editCategoria2, setEditCategoria2] = useState('');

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
        buscarProdutos(usuarioLogado);
    }, [navigate]);

    const buscarProdutos = async (idUser) => {
        try {
            const URL = `https://brechogeekpagina1.websiteseguro.com/api.php?acao=14&id_usuario=${idUser}`;
            const resposta = await fetch(URL);
            const resultado = await resposta.json();

            if (resultado.sucesso) {
                setProdutos(resultado.resultado);
            } else {
                console.error("Erro do PHP:", resultado.erro);
            }
        } catch (erro) {
            console.error("Erro ao carregar produtos:", erro);
        }
    };

    const excluirProduto = async (idProduto) => {
        if (!window.confirm("Tem certeza que deseja excluir este produto?")) return;
        const dados = { id_produto: idProduto };

        try {
            const URL = 'https://brechogeekpagina1.websiteseguro.com/api.php?acao=6';
            const resposta = await fetch(URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(dados)
            });

            const resultado = await resposta.json();

            if (resultado.sucesso) {
                alert("Produto excluído com sucesso!");
                buscarProdutos(idUsuario);
                if (produtoEmEdicao?.id_produto === idProduto) {
                    setProdutoEmEdicao(null);
                }
            } else {
                alert("Erro ao excluir: " + (resultado.erro || "Erro desconhecido"));
            }
        } catch (erro) {
            console.error("Erro na conexão:", erro);
        }
    };

    const cadastrarProduto = async (e) => {
        e.preventDefault();
        if (!imagem) { alert("Selecione uma imagem."); return; }

        const formDataEnvio = new FormData();
        formDataEnvio.append('nome_produto', nomeProduto);
        formDataEnvio.append('preco', preco);
        formDataEnvio.append('descricao', descricao);
        formDataEnvio.append('id_usuario', idUsuario);
        formDataEnvio.append('categoria_1', categoria1);
        formDataEnvio.append('categoria_2', categoria2);
        formDataEnvio.append('imagem_produto', imagem);

        try {
            const URL = 'https://brechogeekpagina1.websiteseguro.com/api.php?acao=5';
            const resposta = await fetch(URL, { method: 'POST', body: formDataEnvio });
            const resultado = await resposta.json();

            if (resultado.sucesso) {
                alert("Produto cadastrado com sucesso!");
                document.getElementById('input-imagem').value = '';
                buscarProdutos(idUsuario);
            } else {
                alert("Erro: " + resultado.erro);
            }
        } catch (erro) {
            alert("Não foi possível conectar ao backend.");
        }
    };

    const iniciarEdicao = (prod) => {
        setProdutoEmEdicao(prod);
        setEditNome(prod.nome_produto);
        setEditPreco(prod.preco);
        setEditDescricao(prod.descricao || '');
        setEditCategoria1('');
        setEditCategoria2('');
    };

    const atualizarProduto = async (e) => {
        e.preventDefault();

        const dados = {
            id_produto: produtoEmEdicao.id_produto,
            nome_produto: editNome,
            preco: editPreco,
            descricao: editDescricao,
            categoria_1: editCategoria1 !== '' ? editCategoria1 : null,
            categoria_2: editCategoria2 !== '' ? editCategoria2 : null
        };

        try {
            const URL = 'https://brechogeekpagina1.websiteseguro.com/api.php?acao=7';
            const resposta = await fetch(URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(dados)
            });

            const resultado = await resposta.json();

            if (resultado.sucesso) {
                alert("Produto atualizado com sucesso!");
                setProdutoEmEdicao(null);
                buscarProdutos(idUsuario);
            } else {
                alert("Erro ao atualizar: " + (resultado.erro || "Erro desconhecido"));
            }
        } catch (erro) {
            console.error("Erro ao atualizar produto:", erro);
            alert("Não foi possível conectar ao backend.");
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
                <button className="deslogar" onClick={deslogar}>
                    Sair da Conta
                </button>
            </nav>

            <div className="conta bloco-prod">
                <h1>Meus produtos</h1>
                <hr />

                <h3>Adicionar Novo Produto</h3>
                <form onSubmit={cadastrarProduto}>
                    <div className="inputs2 inputs">
                        <label>Nome do Produto:</label>
                        <input type="text" value={nomeProduto} onChange={(e) => setNomeProduto(e.target.value)} required />
                    </div>
                    <div className="inputs2 inputs">
                        <label>Preço:</label>
                        <input type="number" step="0.01" value={preco} onChange={(e) => setPreco(e.target.value)} required />
                    </div>
                    <div className="textarea1 inputs">
                        <label>Descrição:</label>
                        <textarea value={descricao} onChange={(e) => setDescricao(e.target.value)} />
                    </div>
                    <div className="inputs2 inputs">
                        <label>Categoria 1:</label>
                        <select value={categoria1} onChange={(e) => setCategoria1(e.target.value)} required>
                            <option value="">Selecione...</option>
                            <option value="1">Roupas e Camisetas</option>
                            <option value="2">Action Figures e Colecionáveis</option>
                            <option value="3">Jogos e Consoles</option>
                            <option value="4">Quadrinhos e Mangás</option>
                            <option value="5">Livros e RPG</option>
                            <option value="6">Acessórios e Decoração</option>
                            <option value="7">Outros</option>
                        </select>
                    </div>
                    <div className="inputs2 inputs">
                        <label>Categoria 2:</label>
                        <select value={categoria2} onChange={(e) => setCategoria2(e.target.value)}>
                            <option value="">Nenhuma</option>
                            <option value="1">Roupas e Camisetas</option>
                            <option value="2">Action Figures e Colecionáveis</option>
                            <option value="3">Jogos e Consoles</option>
                            <option value="4">Quadrinhos e Mangás</option>
                            <option value="5">Livros e RPG</option>
                            <option value="6">Acessórios e Decoração</option>
                            <option value="7">Outros</option>
                        </select>
                    </div>
                    <div className="inputs2 inputs">
                        <label>Imagem:</label>
                        <div>
                            <input className="input-imagem" id="input-imagem" type="file" accept="image/*" onChange={(e) => setImagem(e.target.files[0])} required />
                        </div>
                    </div>

                    <button type="submit" className="deslogar salvar">Salvar Produto</button>
                </form>

                <hr />
                <h3>Lista de Produtos Cadastrados</h3>
                {produtos.length === 0 && <p>Nenhum produto cadastrado em seu nome.</p>}

                {produtos.map((prod) => (
                    <div key={prod.id_produto} className="produtosprincipal box-gerenciar">
                        <img
                            src={`https://brechogeekpagina1.websiteseguro.com/uploads/${prod.imagem_produto}`}
                            alt={prod.nome_produto}
                        />
                        <div className="textos-gerenciar">
                            <p>Nome: {prod.nome_produto}</p>
                            <p>Preço: R$ {parseFloat(prod.preco).toFixed(2)}</p>
                            <p>Descrição: {prod.descricao || "Sem descrição"}</p>

                            <div className="botoes-lado">
                                <button type="button" onClick={() => iniciarEdicao(prod)} className="btn-cinza deslogar alterar">
                                    Editar
                                </button>
                                <button type="button" onClick={() => excluirProduto(prod.id_produto)} className="btn-vermelho deslogar alterar">
                                    Excluir
                                </button>
                            </div>
                        </div>

                        {produtoEmEdicao?.id_produto === prod.id_produto && (
                            <div className="aba-edicao">
                                <h4>Editando: {prod.nome_produto}</h4>
                                <form onSubmit={atualizarProduto}>
                                    <div className="inputs2 inputs">
                                        <label>Novo Nome:</label>
                                        <input type="text" value={editNome} onChange={(e) => setEditNome(e.target.value)} />
                                    </div>
                                    <div className="inputs2 inputs">
                                        <label>Novo Preço:</label>
                                        <input type="number" step="0.01" value={editPreco} onChange={(e) => setEditPreco(e.target.value)} />
                                    </div>
                                    <div className="textarea1 inputs">
                                        <label>Nova Descrição:</label>
                                        <textarea value={editDescricao} onChange={(e) => setEditDescricao(e.target.value)} />
                                    </div>
                                    <div className="inputs2 inputs">
                                        <label>Categoria 1:</label>
                                        <select value={editCategoria1} onChange={(e) => setEditCategoria1(e.target.value)}>
                                            <option value="">Não alterar</option>
                                            <option value="1">Roupas e Camisetas</option>
                                            <option value="2">Action Figures e Colecionáveis</option>
                                            <option value="3">Jogos e Consoles</option>
                                            <option value="4">Quadrinhos e Mangás</option>
                                            <option value="5">Livros e RPG</option>
                                            <option value="6">Acessórios e Decoração</option>
                                            <option value="7">Outros</option>
                                        </select>
                                    </div>
                                    <div className="inputs2 inputs">
                                        <label>Categoria 2:</label>
                                        <select value={editCategoria2} onChange={(e) => setEditCategoria2(e.target.value)}>
                                            <option value="">Nenhuma</option>
                                            <option value="1">Roupas e Camisetas</option>
                                            <option value="2">Action Figures e Colecionáveis</option>
                                            <option value="3">Jogos e Consoles</option>
                                            <option value="4">Quadrinhos e Mangás</option>
                                            <option value="5">Livros e RPG</option>
                                            <option value="6">Acessórios e Decoração</option>
                                            <option value="7">Outros</option>
                                        </select>
                                    </div>
                                    <div className="botoes-lado">
                                        <button type="submit" className="deslogar alterar">
                                            Confirmar
                                        </button>
                                        <button type="button" onClick={() => setProdutoEmEdicao(null)} className="btn-cinza deslogar alterar">
                                            Cancelar
                                        </button>
                                    </div>
                                </form>
                            </div>
                        )}
                    </div>
                ))}

            </div>
        </div>
    );
}

export default MeusProdutos;