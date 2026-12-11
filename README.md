# Pohlmann Automotiva

Website para a Pohlmann Automotiva, oficina mecânica em Joinville (SC).

## Contexto do projeto

**Problema identificado.** Antes do projeto, a oficina tinha baixa visibilidade na internet e carecia de um site próprio onde clientes pudessem conhecer a empresa, consultar os serviços e encontrar os canais de contato.

**Objetivo.** Criar uma presença digital para a oficina e facilitar o acesso a essas informações. O projeto usa SEO técnico e local para ajudar os buscadores a identificar a empresa, sua localização e seus serviços.

### Resultados esperados

- Fortalecer a presença digital e a credibilidade da oficina.
- Melhorar a visibilidade em pesquisas locais.
- Facilitar a consulta aos serviços e aos canais de contato.
- Ampliar as oportunidades de captar novos clientes.

## Como rodar localmente

Você precisa de Git e Node.js 20.9 ou superior, com npm. Se já tiver o repositório na sua máquina, execute apenas os dois últimos comandos a partir da raiz do projeto.

```bash
git clone https://github.com/MatheusGraciki/Automotiva-Pohlmann.git
cd Automotiva-Pohlmann
npm ci
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000). As variáveis de SEO são opcionais para o desenvolvimento local.

### Validação

| Comando                | Finalidade                                   |
| ---------------------- | -------------------------------------------- |
| `npm run lint`         | Analisa o código com ESLint.                 |
| `npm run typecheck`    | Verifica os tipos com TypeScript.            |
| `npm run format:check` | Confere a formatação sem editar os arquivos. |
| `npm run format`       | Aplica a formatação com Prettier.            |

### Build e publicação

```bash
npm run build
```

O Next.js gera o HTML, o CSS, o JavaScript e os demais arquivos estáticos em `out/`. Publique o conteúdo desse diretório em uma hospedagem estática com HTTPS.

Se tiver Python 3 instalado, você pode conferir a exportação localmente.

```bash
python3 -m http.server 8080 --bind 127.0.0.1 --directory out
```

Abra [http://localhost:8080](http://localhost:8080).

### Variáveis de ambiente

Use [`.env.example`](.env.example) como modelo para criar um arquivo `.env` ou configure as variáveis no ambiente de build da hospedagem.

| Variável               | Finalidade                                                                                                                                   |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Origem HTTPS do domínio público, sem caminho nem parâmetros. É obrigatória ao habilitar a indexação.                                         |
| `SITE_INDEXABLE`       | Use `true` no build de produção para permitir a indexação. Para desenvolvimento e prévias, use `false` ou deixe a variável sem configuração. |

Essas variáveis são lidas durante o build. Gere `out/` novamente após alterá-las.

## Requisitos funcionais (RF)

| ID   | Requisito                                                | Prioridade |
| ---- | -------------------------------------------------------- | ---------- |
| RF01 | Exibir informações institucionais da empresa.            | Alta       |
| RF02 | Exibir os serviços automotivos oferecidos.               | Alta       |
| RF03 | Permitir navegação entre as seções da página.            | Alta       |
| RF04 | Permitir contato via WhatsApp.                           | Alta       |
| RF05 | Permitir solicitação de atendimento via WhatsApp.        | Alta       |                      
| RF06 | Exibir informações comerciais verificadas.               | Alta       |
| RF07 | Exibir a localização real da oficina quando disponível.  | Alta       |
| RF08 | Permitir abertura de rotas no Google Maps.               | Alta       |
| RF09 | Disponibilizar links para redes sociais oficiais.        | Média      |
| RF10 | Disponibilizar menu de navegação em dispositivos móveis. | Alta       |



## Requisitos não funcionais (RNF)

| ID    | Categoria                   | Requisito                                                                                   |
| ----- | --------------------------- | ------------------------------------------------------------------------------------------- |
| RNF01 | Responsividade              | Funcionar em smartphones, tablets e desktops.                                               |
| RNF02 | Usabilidade                 | Oferecer navegação intuitiva, hierarquia visual clara e acesso fácil aos canais de contato. |
| RNF03 | Identidade visual           | Respeitar o design aprovado e a identidade visual da empresa.                               |
| RNF04 | Performance                 | Carregar rapidamente, inclusive em conexões móveis.                                         |
| RNF06 | Acessibilidade              | Buscar conformidade com WCAG 2.2, nível AA.                                                 |
| RNF07 | SEO                         | Disponibilizar todo o conteúdo relevante no HTML gerado durante o build.                    |
| RNF08 | Segurança                   | Utilizar HTTPS em produção e aplicar boas práticas de segurança web.                        |
| RNF10 | Manutenibilidade            | Manter o código modular, com tipagem consistente e separação de responsabilidades.          |
| RNF11 | Eficiência operacional      | Manter baixo custo e baixa complexidade na operação da infraestrutura.                      |
                                   

## Stack e arquitetura

| Tecnologia                  | Uso no projeto                                                      |
| --------------------------- | ------------------------------------------------------------------- |
| Next.js App Router e React  | Página institucional, componentes, metadados e exportação estática. |
| TypeScript                  | Tipagem da aplicação e das configurações.                           |
| HTML, CSS e Tailwind CSS v4 | Estilos, responsividade e tokens de design.     |
| Lucide React e React Icons  | Ícones dos componentes e canais de contato.                         |
| Node.js e npm               | Ambiente de desenvolvimento, dependências e build.                  |
| ESLint e Prettier           | Análise estática e formatação.                                      |
| Git e GitHub                | Controle de versão e hospedagem do código.                          |

O conteúdo da página é pré-renderizado durante o build (SSG) e exportado com `output: "export"`. Os Server Components são o padrão. O menu móvel e o carrossel de serviços usam Client Components para lidar com as interações no navegador.

| Caminho                                          | Responsabilidade                                       |
| ------------------------------------------------ | ------------------------------------------------------ |
| [`src/app/`](src/app/)                           | Página inicial, seções, layout e rotas de SEO.         |
| [`src/components/`](src/components/)             | Componentes de interface, cabeçalho, rodapé e JSON-LD. |
| [`src/config/company.ts`](src/config/company.ts) | Dados da oficina, endereço e canais de contato.        |
| [`src/config/seo.ts`](src/config/seo.ts)         | Metadados, domínio e controle da indexação.            |
| [`src/styles/`](src/styles/)                     | Estilos globais e tokens de design.                    |
| [`public/`](public/)                             | Imagens e demais arquivos públicos.                    |

## SEO técnico e local

- **Metadados e Open Graph.** Definem título e descrição da página e a imagem de compartilhamento quando o domínio de produção está configurado.
- **`robots.txt` e `sitemap.xml`.** O `robots.txt` permite o rastreamento do site. Quando a indexação está habilitada, ele aponta para o sitemap, que lista a URL oficial da página inicial.
- **JSON-LD com Schema.org (`AutoRepair`).** Descreve para os buscadores a oficina, seu endereço, telefone e catálogo de serviços. O componente reutiliza os dados da oficina e a mesma lista de serviços do carrossel.
