# Trilhas de estudo

Aplicativo web instalável para organizar tarefas, exercícios, estudos e planilhas.

## Estrutura

- `frontend/`: interface, estilos, lógica do navegador e arquivos do PWA.
- `app.py`: servidor Flask, entrega a interface e disponibiliza as rotas de saúde.
- `requirements.txt`: dependências do servidor.

Os dados ficam salvos no navegador e não são sincronizados com o servidor.

## Executar localmente

No PowerShell, na pasta do projeto:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python app.py
```

Com o servidor rodando, abra [http://127.0.0.1:5000](http://127.0.0.1:5000). Esse endereço é local: só funciona no computador onde o servidor está iniciado.

## Publicar no Render

- Build command: `pip install -r requirements.txt`
- Start command: `gunicorn app:app`

O PWA precisa de HTTPS para instalação e uso offline. Abra o site publicado ao menos uma vez enquanto estiver online para que o navegador armazene os arquivos. Os dados permanecem neste navegador e dispositivo.
