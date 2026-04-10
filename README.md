# Canal de Denúncia Segura (simples)

Projeto simples em **HTML + CSS + JavaScript** para atividade com:

- categorias de denúncia em blocos;
- campos de localização (bairro, rua, ponto de referência);
- upload simulado de evidências (imagem, vídeo, documento);
- geração automática de protocolo;
- consulta de status por protocolo.

## Como usar

1. Abra o arquivo `index.html` no navegador.
2. Preencha o formulário e clique em **Enviar denúncia**.
3. Copie o protocolo gerado.
4. Vá em **Acompanhar status** e consulte pelo protocolo.

> Observação: os dados ficam salvos no `localStorage` do navegador (simulação local, sem backend).

## Status implementados

- denúncia recebida
- em análise
- encaminhada
- concluída

A progressão de status é simulada pelo tempo após o envio da denúncia.
