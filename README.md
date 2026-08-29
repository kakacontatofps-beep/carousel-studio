# Carousel Studio

MVP desktop para criar carrosséis originais para Instagram, desenvolvido com Electron, React, TypeScript e Vite.

> O projeto usa somente integrações oficiais da Meta quando elas forem implementadas. Não usa scraping, automação de navegador, coleta de senha, cookies ou qualquer tentativa de contornar limites do Instagram.

## Como usar

1. Instale Node.js 20 ou superior.
2. Instale as dependências:

   ```powershell
   pnpm install
   ```

3. Inicie o modo de desenvolvimento:

   ```powershell
   pnpm dev
   ```

4. No Dashboard, clique em **Novo carrossel** para abrir o editor.
5. Selecione um slide na coluna esquerda e altere etiqueta, título, texto, fundo ou cor no painel direito.
6. Use **Adicionar slide** para ampliar o carrossel e **Salvar** para testar o fluxo local.

O MVP começa em modo `mock`, portanto não exige conta do Instagram nem credenciais para explorar a interface.

## Conectar uma conta da Meta/Instagram

O tutorial completo está em [`docs/META_SETUP.md`](docs/META_SETUP.md). Em resumo, será necessário:

- uma conta profissional do Instagram (Business ou Creator);
- uma Página do Facebook vinculada, quando for usado o fluxo Instagram API with Facebook Login;
- um aplicativo criado no [Meta for Developers](https://developers.facebook.com/);
- uma URL de callback cadastrada;
- permissões aprovadas pela Meta para cada recurso usado.

Este MVP já deixa a configuração e a tela de conexão preparadas, mas o OAuth real, Business Discovery e a publicação ainda pertencem às próximas fases do desenvolvimento. Preencher o `.env` sozinho não ativa a integração.

## Variáveis de ambiente

Copie `.env.example` para `.env` apenas na sua máquina:

```powershell
Copy-Item .env.example .env
```

Nunca faça commit do `.env`, de tokens ou de segredos. O `.gitignore` já bloqueia arquivos `.env*`, mantendo apenas o `.env.example` versionável. Se uma credencial já tiver sido publicada, revogue-a no painel da Meta e gere outra antes de continuar.

## Estado atual

Esta primeira versão implementa:

- Dashboard com métricas e projetos recentes;
- navegação lateral entre Dashboard, Novo carrossel, Referências, Projetos, Templates e Configurações;
- modo mock para explorar o produto sem credenciais externas;
- editor inicial com 2–10 slides, seleção, adição, remoção e reordenação visual futura;
- edição de etiqueta, título, texto, fundo e cor de destaque;
- cinco templates visuais iniciais;
- tela de referências com pesquisa mock, filtros visuais e links preservados;
- tela de conexão Instagram preparada para OAuth oficial da Meta.

OAuth, Business Discovery, SQLite, exportação PNG/JPG/ZIP e publicação são as próximas fases. O código não usa scraping, automação de navegador, senha ou cookies do Instagram.

## Build de produção

```powershell
pnpm build
pnpm start
```

Para publicar uma versão distribuível do Windows, ainda será necessário adicionar o empacotamento (por exemplo, Electron Builder) e configurar assinatura do instalador.

## Executar

Requer Node.js 20+.

```powershell
pnpm install
pnpm dev
```

Para gerar a build:

```powershell
pnpm build
pnpm start
```

Copie `.env.example` para `.env` quando as integrações forem implementadas. Segredos nunca devem ser enviados ao renderer ou registrados nos logs.

## Estrutura

```text
src/
  main/       processo principal do Electron
  preload/    API limitada e segura para o renderer
  renderer/   interface React, páginas, editor e estilos
```
