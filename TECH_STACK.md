# HiperAGI Mentoria - Stack Tecnológico

## 🚀 Frontend
- **React 19** - Framework UI moderno com hooks
- **TypeScript 5.6** - Type safety e melhor DX
- **Vite 7** - Build tool ultrarrápido
- **Tailwind CSS 4** - Utility-first CSS framework
- **shadcn/ui** - Componentes acessíveis e reutilizáveis
- **Framer Motion** - Animações fluidas
- **Wouter** - Roteamento client-side leve

## 🎨 Design & UI
- **Lucide React** - Ícones SVG modernos
- **Radix UI** - Componentes primitivos acessíveis
- **Tailwind Merge** - Merge de classes Tailwind
- **Tailwind Animate** - Animações CSS nativas

## 📱 Funcionalidades
- **Integração WhatsApp** - Links diretos com mensagens pré-preenchidas
- **Formulário Modal** - Captura de dados da lista de espera
- **Responsive Design** - Mobile-first, totalmente responsivo
- **Dark/Light Theme** - Suporte a temas (configurável)

## 🔧 Ferramentas de Desenvolvimento
- **pnpm** - Package manager rápido
- **ESBuild** - Bundler ultrarrápido
- **Prettier** - Code formatter
- **TypeScript Compiler** - Type checking

## 📦 Estrutura do Projeto

```
hiperagi-mentoria/
├── client/
│   ├── public/
│   │   ├── images/          # Imagens geradas e do mentor
│   │   └── __manus__/       # Assets do Manus
│   ├── src/
│   │   ├── pages/           # Páginas (Home.tsx)
│   │   ├── components/      # Componentes reutilizáveis
│   │   ├── contexts/        # React contexts
│   │   ├── hooks/           # Custom hooks
│   │   ├── lib/             # Utilitários
│   │   ├── App.tsx          # Roteamento principal
│   │   ├── main.tsx         # Entry point
│   │   └── index.css        # Estilos globais e design tokens
│   └── index.html           # HTML template
├── server/
│   └── index.ts             # Express server (produção)
├── shared/
│   └── const.ts             # Constantes compartilhadas
├── package.json             # Dependências
└── pnpm-lock.yaml           # Lock file
```

## 🚀 Como Usar

### Desenvolvimento Local
```bash
pnpm install
pnpm dev
# Acessa em http://localhost:5173
```

### Build para Produção
```bash
pnpm build
pnpm preview
```

### Verificar Tipos
```bash
pnpm check
```

### Formatar Código
```bash
pnpm format
```

## 🌐 Deploy

### Vercel (Recomendado)
1. Push para GitHub
2. Conecte seu repositório no Vercel
3. Vercel detecta automaticamente e faz deploy
4. Acesso em `seu-projeto.vercel.app`

### Outras Plataformas
- **Netlify**: Conecte seu repo, configure build command como `pnpm build`
- **Railway**: Faça push, Railway detecta automaticamente
- **Manus Hosting**: Use a plataforma nativa de hospedagem

## 📊 Performance
- **Vite**: ~100ms dev server startup
- **Tailwind CSS 4**: Otimização automática de CSS
- **Code splitting**: Automático via Vite
- **Image optimization**: Imagens otimizadas no build

## 🔐 Segurança
- **TypeScript**: Type safety em tempo de compilação
- **HTTPS**: Automático em todas as plataformas de deploy
- **No sensitive data**: Nenhuma chave de API no frontend
- **CORS**: Configurado para WhatsApp Web API

## 📝 Notas Importantes
- Integração WhatsApp usa links diretos (sem backend necessário)
- Formulário de lista de espera envia via WhatsApp Business API
- Todas as imagens são otimizadas e responsivas
- Design system baseado em CSS variables para fácil customização

## 🎯 Próximos Passos
1. Publicar no GitHub
2. Conectar no Vercel para deploy automático
3. Configurar domínio customizado
4. Adicionar Google Analytics/Meta Pixel
5. Integrar com Hotmart quando vagas abrirem
