# Guia de Contribuição

Obrigado por considerar contribuir para o Finance Dashboard! Este documento fornece diretrizes e instruções para contribuir com o projeto.

## 📋 Código de Conduta

Este projeto adota um Código de Conduta para garantir um ambiente acolhedor e respeitoso. Esperamos que todos os contribuidores sigam estas diretrizes.

## 🐛 Reportando Bugs

Antes de criar um relatório de bug, verifique se o problema já foi reportado. Se você encontrar um bug, crie uma issue com as seguintes informações:

- **Título descritivo**: Use um título claro e descritivo
- **Descrição exata**: Descreva o comportamento observado e o esperado
- **Passos para reproduzir**: Liste os passos específicos para reproduzir o problema
- **Exemplos específicos**: Forneça exemplos específicos para demonstrar os passos
- **Screenshots**: Se possível, inclua screenshots
- **Seu ambiente**: Inclua seu sistema operacional, navegador e versão do Node.js

## 💡 Sugerindo Melhorias

Sugestões de melhorias são sempre bem-vindas! Para sugerir uma melhoria:

1. Use um **título claro e descritivo**
2. Forneça uma **descrição detalhada** da melhoria sugerida
3. Liste **exemplos específicos** para demonstrar a ideia
4. Descreva o **comportamento atual** e o **comportamento esperado**

## 🔧 Processo de Desenvolvimento

### Setup Local

```bash
# Clone o repositório
git clone https://github.com/yourusername/finance-dashboard.git
cd finance-dashboard

# Instale as dependências
pnpm install

# Inicie o servidor de desenvolvimento
pnpm dev
```

### Branches

- `main` - Versão estável e pronta para produção
- `develop` - Versão de desenvolvimento
- `feature/*` - Novas funcionalidades
- `fix/*` - Correções de bugs
- `docs/*` - Atualizações de documentação

### Commits

Siga a convenção de commits semânticos:

```
<tipo>(<escopo>): <assunto>

<corpo>

<rodapé>
```

**Tipos:**
- `feat`: Uma nova funcionalidade
- `fix`: Uma correção de bug
- `docs`: Mudanças na documentação
- `style`: Mudanças que não afetam o código (formatação, etc)
- `refactor`: Refatoração de código sem mudança de funcionalidade
- `perf`: Melhorias de performance
- `test`: Adição ou atualização de testes
- `chore`: Mudanças em build, dependências, etc

**Exemplo:**
```
feat(dashboard): adicionar gráfico de tendências

Implementa um novo gráfico que mostra tendências de gastos
ao longo do tempo com análise preditiva.

Fixes #123
```

### Pull Requests

1. **Fork** o repositório
2. Crie uma **branch** para sua feature (`git checkout -b feature/AmazingFeature`)
3. **Commit** suas mudanças (`git commit -m 'feat: add AmazingFeature'`)
4. **Push** para a branch (`git push origin feature/AmazingFeature`)
5. Abra um **Pull Request**

#### Checklist para Pull Requests

- [ ] Meu código segue o estilo do projeto
- [ ] Executei `pnpm format` para formatar o código
- [ ] Executei `pnpm check` para verificar tipos TypeScript
- [ ] Adicionei testes para novas funcionalidades
- [ ] Atualizei a documentação conforme necessário
- [ ] Meus commits têm mensagens claras e descritivas

## 📐 Padrões de Código

### TypeScript

- Use tipos explícitos sempre que possível
- Evite usar `any`
- Prefira interfaces a tipos quando apropriado

### React

- Use functional components com hooks
- Mantenha componentes pequenos e focados
- Use nomes descritivos para componentes e props

### Tailwind CSS

- Use classes utilitárias do Tailwind
- Evite CSS customizado quando possível
- Siga a paleta de cores definida em `index.css`

### Formatação

- Executar `pnpm format` antes de fazer commit
- Usar 2 espaços para indentação
- Quebras de linha no final dos arquivos

## 🧪 Testes

Antes de submeter um pull request, certifique-se de:

1. Testar a aplicação localmente
2. Verificar responsividade em diferentes tamanhos de tela
3. Testar em diferentes navegadores
4. Verificar o modo claro e escuro

## 📚 Documentação

Se sua mudança afeta a funcionalidade pública, atualize a documentação:

- `README.md` - Documentação principal
- `CONTRIBUTING.md` - Este arquivo
- Comentários no código - Para lógica complexa

## 🎯 Prioridades

Priorizamos contribuições que:

1. Corrigem bugs reportados
2. Implementam funcionalidades solicitadas
3. Melhoram a performance
4. Melhoram a acessibilidade
5. Melhoram a documentação

## 📞 Contato

Se tiver dúvidas, abra uma issue ou entre em contato através do GitHub.

---

Obrigado por contribuir! 🎉
