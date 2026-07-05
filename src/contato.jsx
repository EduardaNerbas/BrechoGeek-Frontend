import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './css/geral.css';

function Contato() {
    const navigate = useNavigate();
    const [nomeCont, setNomeCont] = useState('');
    const [emailCont, setEmailCont] = useState('');
    const [assuntoCont, setAssuntoCont] = useState('');
    const [mensagemCont, setMensagemCont] = useState('');

    useEffect(() => {
            const usuarioLogado = localStorage.getItem('id_usuario');
            const nomeLogado = localStorage.getItem('nome_usuario');
            if (!usuarioLogado) {
                alert("Acesso negado! Faça login ou cadastre-se primeiro.");
                navigate('/cadastro');
                return;
            }
        }, [navigate]);
    

    const tratarEmail = async (e) => {
        e.preventDefault();

        if (!nomeCont.trim() || !emailCont.trim() || !assuntoCont.trim() || !mensagemCont.trim()) {
            alert("Por favor, preencha todos os campos!");
            return;
        }

        if (mensagemCont.trim().length < 10) {
            alert("Por favor, digite no mínimo 10 caracteres.");
            return;
        }
        const dados = {
            nome: nomeCont,
            email: emailCont,
            assunto: assuntoCont,
            mensagem: mensagemCont
        };
        try {
            const URL = 'https://brechogeekpagina1.websiteseguro.com/api.php?acao=12';
            const resposta = await fetch(URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(dados)
            });

            const resultado = await resposta.json();

            if (resultado.sucesso) {
                alert("Sua mensagem foi enviada! Entraremos em contato em breve.");
            } else {
                alert("Erro ao enviar: " + (resultado.erro || "Erro desconhecido"));
            }
        } catch (erro) {
            console.error("Erro na conexão:", erro);
            alert("Não foi possível conectar ao servidor de e-mail.");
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

            <div style={{ padding: '30px', fontFamily: 'sans-serif', maxWidth: '500px' }}>
                <h1>Fale Conosco</h1>
                <p>Envie uma mensagem para a nossa equipe!</p>
                <hr style={{ marginBottom: '20px' }} />

                <form onSubmit={tratarEmail}>
                    <div className=" inputs2 inputs">
                        <label>Seu Nome:</label>
                        <input
                            type="text"
                            value={nomeCont}
                            onChange={(e) => setNomeCont(e.target.value)}
                            required
                            style={{ width: '100%', padding: '6px' }}
                        />
                    </div>

                    <div className=" inputs2 inputs">
                        <label>Seu E-mail:</label>
                        <input
                            type="email"
                            value={emailCont}
                            onChange={(e) => setEmailCont(e.target.value)}
                            required
                            style={{ width: '100%', padding: '6px' }}
                        />
                    </div>

                    <div className=" inputs2 inputs">
                        <label>Assunto:</label>
                        <input
                            type="text"
                            value={assuntoCont}
                            onChange={(e) => setAssuntoCont(e.target.value)}
                            required
                            style={{ width: '100%', padding: '6px' }}
                        />
                    </div>

                    <div className="textarea1 inputs">
                        <label>Mensagem:</label>
                        <textarea
                            value={mensagemCont}
                            onChange={(e) => setMensagemCont(e.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" className="alterar deslogar">
                        Enviar Mensagem
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Contato;