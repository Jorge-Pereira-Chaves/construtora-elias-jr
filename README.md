# Construtora Elias Jr.

Landing page da Construtora Elias Jr., feita com React, TypeScript e Vite para a atividade de Desenvolvimento Web.

## Execução local

Use Node.js 22.12 ou superior.

```sh
npm ci
npm run dev
```

Para testar a Netlify Function localmente, copie `.env.example` para `.env`, configure o SMTP com um remetente autorizado e use seu próprio e-mail em `CONTACT_TO`. Execute `npm run dev:netlify` e abra a URL informada pelo CLI. Use `npm run build` para verificar a compilação de produção.

## Entrega do bimestre

1. Envie os arquivos deste diretório para o repositório Git. O arquivo `.env` está no `.gitignore`.
2. No Netlify, importe o repositório como projeto. O arquivo `netlify.toml` define o build, a pasta publicada e a pasta das funções.
3. Nas variáveis de ambiente do Netlify, configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM` e `CONTACT_TO` para uso pelas Functions. Use o remetente autorizado pelo provedor em `MAIL_FROM`. Use o seu e-mail em `CONTACT_TO` primeiro.
4. Faça o deploy, envie uma mensagem pela aplicação e confira o recebimento na sua caixa de entrada.
5. Para entrega acadêmica, altere `CONTACT_TO` para `sandro.ramos@prof.unipar.br` e faça novo deploy. Reserve o teste de envio dessa versão para o professor.
6. Entregue a URL pública do Netlify e a URL do repositório Git. Para usar a mesma página comercialmente, configure um deploy separado com o destinatário da construtora em `CONTACT_TO`.

## Componentes e desafios

- Header com menu responsivo, fechamento por Escape e bloqueio do scroll durante a abertura.
- Hero com foto do perfil, título da empresa e favicon.
- Solutions com componente reutilizável `Card`.
- Portfólio com Vila Firenze, Tropical 2 e Tropical 3. O cartão da Vila Firenze tem navegação manual entre três fotos. As imagens remetem às publicações ou aos destaques de origem.
- A seção Depoimentos apresenta três avaliações ilustrativas com o componente `TestimonialCard`.
- Os cartões de orçamento carregam `planos.json` com `fetch`. Os botões preenchem o assunto no formulário.
- Contact e Footer. O formulário envia JSON para `/.netlify/functions/send-email`. A função valida os campos e envia via Nodemailer e SMTP. O endereço de destino vem do ambiente.

## Referências

- [Guia do primeiro bimestre](https://maze-leaf-ed4.notion.site/Desenvolvimento-Web-Primeiro-BI-3b3f1f16927f804db553d17b942c2845)
- [Guia do segundo bimestre](https://maze-leaf-ed4.notion.site/Desenvolvimento-Web-Segundo-BI-3b3f1f16927f803cabcad5d336c35c22)
- [Variáveis das Netlify Functions](https://docs.netlify.com/build/functions/environment-variables/)
- [Configuração SMTP do Nodemailer](https://nodemailer.com/smtp)
