import { useState } from 'react'; 
import { InputText } from './componentes/Formulario.jsx'
import { Routes, Route, Link, Navigate } from 'react-router-dom';
import Login from './login.jsx';
import Home from './home.jsx';
import Meus_produtos from './meus_produtos.jsx';
import Conta from './conta.jsx';
import Detalhe_Produto from './detalhe_produto.jsx';
import Carrinho from './carrinho.jsx';
import Contato from './contato.jsx';
import Cadastro from './cadastro.jsx';
import Termos from './termos.jsx';

function App() {
  const [nomeUsuario, setNomeUsuario] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" replace />} />

      <Route path="/login" element={<Login />} />
      <Route path="/home" element={<Home />} />
      <Route path="/meus_produtos" element={<Meus_produtos />} />
      <Route path="/conta" element={<Conta />} />
      <Route path="/produto/:id" element={<Detalhe_Produto />} />
      <Route path="/carrinho" element={<Carrinho />} />
      <Route path="/contato" element={<Contato />} />
      <Route path="/cadastro" element={<Cadastro />} />
      <Route path="/termos" element={<Termos />} />
    </Routes>
  );
}

export default App;