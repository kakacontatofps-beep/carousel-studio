# Configurar a integração Meta/Instagram

Este guia prepara o Carousel Studio para a integração oficial da Meta. Ele não substitui a implementação do OAuth no código: no estado atual do projeto, a interface usa `mock` para que o editor possa ser testado sem credenciais.

## 1. Pré-requisitos

Para o fluxo **Instagram API with Facebook Login**, use:

- uma conta do Instagram configurada como **Business** ou **Creator**;
- uma Página do Facebook administrada por você;
- a conta profissional do Instagram vinculada à Página;
- uma conta de desenvolvedor no [Meta for Developers](https://developers.facebook.com/).

Contas pessoais comuns, perfis privados e dados privados não são compatíveis com este fluxo. Não use senha do Instagram dentro do Carousel Studio.

## 2. Criar o aplicativo na Meta

1. Acesse [Meta for Developers](https://developers.facebook.com/) e entre na sua conta.
2. Abra **My Apps** e escolha **Create App**.
3. Selecione o tipo de aplicativo voltado a negócios, quando essa opção aparecer, e dê um nome como `Carousel Studio`.
4. Depois de criar o app, anote o **App ID**.
5. No painel do app, adicione os produtos de login/API necessários para a configuração escolhida. A interface da Meta pode mudar de nome e posição; confirme sempre a configuração atual na documentação oficial do Instagram.

Documentação oficial:

- [Instagram Platform](https://developers.facebook.com/documentation/instagram-platform)
- [Business Discovery](https://developers.facebook.com/documentation/instagram-platform/instagram-graph-api/reference/ig-user/business_discovery)
- [Content Publishing](https://developers.facebook.com/documentation/instagram-platform/content-publishing)

## 3. Configurar o login e o callback

No produto de login da Meta, cadastre exatamente esta URL de retorno para o ambiente local:

```text
http://127.0.0.1:42813/oauth/callback
```

Ela deve ser igual ao valor de `META_REDIRECT_URI`. Não use uma URL diferente no código e no painel. Para uma versão distribuída a vários usuários, a troca do código OAuth e o armazenamento dos tokens devem ficar em um backend seguro, não no React renderer.

## 4. Permissões

Solicite somente o que o recurso precisar. Para o fluxo baseado em Facebook Login, a configuração do projeto prevê normalmente:

- `pages_show_list` — localizar Páginas administradas pelo usuário;
- `pages_read_engagement` — ler dados necessários da Página;
- `instagram_basic` — acessar dados básicos da conta profissional;
- `instagram_content_publish` — publicar conteúdo na própria conta conectada.

Os nomes, níveis de acesso e requisitos podem mudar conforme a versão da API e o fluxo escolhido. Consulte o painel e a documentação da Meta antes de solicitar permissões novas.

Durante o desenvolvimento, adicione administradores, desenvolvedores ou testadores do app como pessoas de teste e use uma conta profissional de teste. Para atender usuários que não têm uma função no app, a Meta pode exigir **App Review**, acesso avançado e verificações adicionais.

## 5. Preencher o ambiente local

Na raiz do projeto:

```powershell
Copy-Item .env.example .env
```

Preencha apenas localmente:

```env
META_APP_ID=seu_app_id
META_APP_SECRET=COLE_SEU_APP_SECRET_AQUI
META_REDIRECT_URI=http://127.0.0.1:42813/oauth/callback
META_API_VERSION=vXX.X
AI_PROVIDER=mock
AI_API_KEY=
```

O `META_APP_SECRET` deve ser usado somente no processo principal/backend. Nunca coloque o segredo, token de acesso ou resposta completa do OAuth no renderer, em `localStorage`, em logs ou no GitHub.

## 6. Fluxo esperado no aplicativo

Quando o OAuth for implementado, o botão **Conectar Instagram** deverá:

1. abrir a tela oficial de autorização da Meta;
2. receber o `code` no callback local;
3. trocar o código por um token em uma camada segura;
4. descobrir a conta profissional autorizada;
5. armazenar o token com segurança no sistema operacional ou backend;
6. mostrar no Carousel Studio apenas o perfil conectado e o estado da autorização.

Para consultar referências, o serviço `InstagramDiscoveryService` deverá usar o endpoint oficial de Business Discovery, com cache, paginação e tratamento de conta inexistente, perfil não profissional, token expirado e limite de requisições.

Para publicar um carrossel, a Meta exige que os arquivos estejam disponíveis por HTTPS. O fluxo deve criar os containers dos itens, criar o container `CAROUSEL`, aguardar o processamento e só então publicar. O aplicativo deve pedir uma confirmação explícita antes de chamar `media_publish`.

## 7. Segurança e remoção de credenciais

- Nunca envie `.env` para o GitHub.
- Não cole tokens em issues, README, screenshots ou mensagens.
- Se uma chave foi exposta, revogue-a no painel da Meta e crie uma nova.
- Não reutilize um token de teste em produção.
- Faça logs apenas de erros sanitizados, sem tokens ou segredos.
- Remova referências salvas e dados locais quando o usuário solicitar.

O repositório contém apenas `.env.example` com valores vazios. O arquivo `.gitignore` bloqueia arquivos `.env*` e pastas de saída locais.
