import { useEffect } from 'react';
import { InputText } from './componentes/Formulario.jsx';
import './css/geral.css';

function Termos() {

  return (
    <div className = "alinhar-centro corpo">
        <h1>Brechó Geek - Termos de Uso e Políticas</h1>

        <h2>1. Termos de Serviço</h2>
        <p>
          Bem-vindo ao <strong>Brechó Geek</strong>. Ao utilizar nossa plataforma para anunciar, comprar ou interagir, você concorda integralmente com as regras descritas neste documento. Este sistema funciona como um intermediador para a comunidade fã de cultura pop, jogos, animes e colecionáveis.
        </p>
        <p>
          O usuário compromete-se a fornecer informações verdadeiras no momento do cadastro e assume total responsabilidade pelo conteúdo de seus anúncios e transações realizadas na plataforma.
        </p>

        <h2>2. Política Estrita Antiplágio e Autenticidade</h2>
        <p>
          Em total conformidade com as diretrizes acadêmicas e legais vigentes, o Brechó Geek adota uma política de <strong>tolerância zero</strong> contra o plágio de conteúdo e propriedade intelectual.
        </p>
        
        <p>
          Ao cadastrar um item no brechó (action figures, mangás, vestuário, etc.), o usuário <strong>deve utilizar fotos reais e autorais do próprio produto</strong>. É terminantemente proibido utilizar imagens capturadas de outros sites, e-commerces ou anúncios de terceiros sem a devida autorização expressa. As descrições dos produtos também devem ser originais.
        </p>

        <h3>2.2 Penalidades</h3>
        <p>
          A identificação de qualquer cópia não autorizada de textos, códigos de terceiros na plataforma ou imagens resultará na <strong>remoção imediata do anúncio</strong> e na suspensão temporária ou definitiva da conta do usuário infrator.
        </p>
        <h2>3. Limitação de Responsabilidade</h2>
        <p>
          O Brechó Geek fornece o espaço tecnológico para a exposição dos produtos, não se responsabilizando por vícios ocultos, defeitos de fabricação ou divergências que caibam exclusivamente à negociação direta entre o usuário comprador e o usuário vendedor.
        </p>
    </div>
  );
}

export default Termos;