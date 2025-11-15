# 🎞️ Fita de Milhões - E-commerce

Um site moderno de e-commerce com funcionalidades completas de cadastro, login, carrinho de compras, filtros e configurações de usuário.

## 📋 Funcionalidades

### 1. **Autenticação**
- ✅ Cadastro de novos usuários com validação
- ✅ Login seguro
- ✅ Persistência de dados do usuário (localStorage)

**Dados necessários para cadastro:**
- Nome Completo
- Email válido
- Telefone (mínimo 10 dígitos)
- Senha (mínimo 6 caracteres)

### 2. **Cabeçalho e Navegação**
- 🔍 **Barra de Busca**: Procure por produtos por nome ou descrição
- 🛒 **Carrinho**: Veja e gerencie seus produtos
- ⚙️ **Configurações**: Altere tema e dados do perfil

### 3. **Menu Principal**
O menu superior oferece 4 opções:

#### 🔍 Filtrar Produtos
- Filtrar por **preço mínimo e máximo**
- Filtrar por **tipo de produto** (Eletrônicos, Roupas, Livros, Alimentos)
- Combinação de filtros para busca precisa

#### ⭐ Melhores Produtos
- Exibe todos os produtos disponíveis
- Ordenados com os melhores descontos em destaque

#### 📂 Categorias
- **Eletrônicos**: Smartphones, Laptops, Fones
- **Roupas**: Camisetas, Calças, Moletons
- **Livros**: Livros técnicos e de referência
- **Alimentos**: Café, Chocolate e outros

#### 🎁 Ofertas
- Produtos com 10% de desconto
- Produtos com 20% de desconto
- Produtos com 50% de desconto
- Todas as ofertas

### 4. **Carrinho de Compras**
- ➕ Adicionar produtos ao carrinho
- ➖ Aumentar ou diminuir quantidade
- 🗑️ Remover produtos
- 💰 Cálculo automático do total
- ✅ Finalizar compra

### 5. **Configurações**
- **Tema**: Alterne entre modo claro e escuro
- **Perfil**: Veja seus dados (Nome, Email)
- **Editar Nome**: Altere seu nome de usuário
- **Sair**: Faça logout da plataforma

## 🚀 Como Usar

### Primeira Vez
1. Abra `index.html` no seu navegador
2. Clique na aba **"Cadastro"**
3. Preencha os campos obrigatórios:
   - Nome completo
   - Email válido
   - Telefone (mínimo 10 dígitos)
   - Senha (mínimo 6 caracteres)
   - Confirme a senha
4. Clique em **"Cadastrar"**
5. Você será redirecionado para a aba de Login

### Login
1. Insira o email e senha cadastrados
2. Clique em **"Entrar"**
3. Pronto! Você está na plataforma

### Navegando na Plataforma

**Para Buscar Produtos:**
- Use a barra de busca no topo
- Use o menu "Filtrar Produtos" para filtros avançados
- Navegue por categorias
- Veja ofertas especiais

**Para Comprar:**
1. Clique em **"Adicionar ao Carrinho"** em qualquer produto
2. Clique no botão **"🛒 Carrinho"** para ver seus itens
3. Aumente ou diminua a quantidade
4. Clique em **"Finalizar Compra"**

**Para Configurar sua Conta:**
1. Clique em **"⚙️ Configurações"**
2. Escolha o tema preferido (Claro ou Escuro)
3. Edite seu nome se desejar
4. Clique em **"Sair"** para fazer logout

## 📦 Produtos Disponíveis

| ID | Produto | Categoria | Preço | Desconto |
|----|---------|-----------|-------|----------|
| 1 | Smartphone X200 | Eletrônicos | R$ 2.500,00 | 15% |
| 2 | Laptop Pro | Eletrônicos | R$ 5.000,00 | 10% |
| 3 | Camiseta Básica | Roupas | R$ 89,00 | 20% |
| 4 | Calça Jeans | Roupas | R$ 150,00 | 0% |
| 5 | JavaScript Avançado | Livros | R$ 120,00 | 25% |
| 6 | Clean Code | Livros | R$ 95,00 | 0% |
| 7 | Café Premium | Alimentos | R$ 45,00 | 5% |
| 8 | Chocolate Belga | Alimentos | R$ 35,00 | 30% |
| 9 | Fone Wireless | Eletrônicos | R$ 450,00 | 20% |
| 10 | Moletom Esportivo | Roupas | R$ 200,00 | 15% |
| 11 | Design Patterns | Livros | R$ 140,00 | 10% |
| 12 | Chocolate Branco | Alimentos | R$ 28,00 | 0% |

## 💾 Armazenamento de Dados

O site utiliza **localStorage** para armazenar:
- Dados de cadastro do usuário
- Sessão atual (quem está logado)
- Itens do carrinho

**Importante**: Os dados são armazenados localmente no navegador. Se você limpar o cache, os dados serão perdidos.

## 🎨 Temas

### Tema Claro (Padrão)
- Fundo branco
- Texto escuro
- Interface clara e moderna

### Tema Escuro
- Fundo escuro
- Texto claro
- Perfeito para uso à noite

## 📱 Responsivo

O site é **totalmente responsivo** e funciona em:
- 💻 Computadores
- 📱 Tablets
- 📲 Celulares

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura do site
- **CSS3**: Estilização e responsividade
- **JavaScript Vanilla**: Lógica e interatividade
- **localStorage**: Persistência de dados

## 📝 Notas Importantes

1. **Senhas**: As senhas são armazenadas em texto plano (apenas para demonstração). Em um site real, seria necessário usar criptografia.
2. **Dados Locais**: Todos os dados são armazenados no navegador, não em um servidor.
3. **Produtos Exemplares**: Os produtos são apenas exemplos. Em um site real, viriam de um banco de dados.
4. **Validações**: Existe validação básica de formulários. Para produção, seria necessário validação do lado do servidor.

## 🎯 Próximas Melhorias Sugeridas

- [ ] Integração com banco de dados real
- [ ] Integração com gateway de pagamento
- [ ] Sistema de avaliações de produtos
- [ ] Chat de suporte ao cliente
- [ ] Histórico de compras
- [ ] Cupons de desconto
- [ ] Wishlist/Favoritos
- [ ] Notificações por email

## 👨‍💻 Desenvolvedor

Desenvolvido com ❤️ para oferecer a melhor experiência de compra online.

---

**Versão**: 1.0.0  
**Data**: Novembro 2025
