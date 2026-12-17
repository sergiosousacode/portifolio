# Portfólio - Sérgio Sousa

Portfólio Full Stack de Sérgio Sousa, com projetos de front-end e back-end que abrangem interfaces web, APIs, integrações e persistência de dados.

## Destaques

- Quatro estudos de caso em `projetos/` apresentam o problema, a solução, a arquitetura e as funcionalidades de cada projeto em destaque.
- A página inicial reúne os destaques e os projetos complementares em HTML, acessíveis mesmo sem JavaScript.
- O layout se adapta a celulares, tablets e computadores.
- Os temas claro e escuro seguem a preferência do sistema até que o visitante escolha um tema no navegador.

## Estudos de caso

- [Ampla TecServ — Assessoria Regulatória](projetos/ampla-regulatorio.html)
- [Event Experience Builder](projetos/event-experience.html)
- [MCP Farma](projetos/mcp-farma.html)
- [Necrópolis](projetos/necropolis.html)

## Preview

![Telas](assets/image/preview.png)

## Links

- Site: https://portifoliosergiosousacode.netlify.app/
- Vídeo: https://drive.google.com/file/d/1ZJPXJMSzfYgF_UGboJweMg1v6RJqFIVu/view?usp=sharing
- Figma: https://www.figma.com/proto/ux8qPpDddFM78JbjT3jxZO/portifolio-profissional?node-id=2-70&t=s2C3MNSJrgeJDCKs-1

## Tecnologias

- HTML5
- CSS3
- JavaScript
- Bootstrap Icons

## Como editar os projetos

1. Em `index.html`, edite o `article.project-card` em `#projetos` (destaques) ou `#projetos-complementares`. Para adicionar um projeto, copie um card da mesma seção.
2. Atualize título, descrição, tecnologias e links. Se houver uma captura real, inclua texto alternativo descritivo e use `loading="lazy"` para imagens fora da área inicial.
3. Para cada destaque, mantenha o status e o link para `./projetos/nome-do-projeto.html`. Ao criar um estudo, copie uma página de `projetos/` e revise os metadados, o conteúdo, o diagrama SVG e sua descrição acessível.
4. Confira se o card e o estudo apresentam as mesmas tecnologias. Teste o retorno a `../index.html#projetos` e mantenha os caminhos dos recursos relativos a `../assets/`.

## Como visualizar localmente

Como este é um projeto estático, você pode abrir o arquivo `index.html` diretamente no navegador.

## Próximos passos sugeridos

- Adicionar filtro por tecnologia nos projetos
- Criar versão bilíngue em `pt-BR` e `en`
- Incluir métricas reais de impacto em cada projeto
