# Apto 1102 · Vista Mar — datas livres

Página para corretores e imobiliárias verem as datas livres do apartamento, sem precisar abrir o Airbnb.

**Endereço:** https://contato597.github.io/apto-1102-vista-mar/

## Como funciona

- A cada ~15 minutos, o GitHub Actions lê o calendário (iCal) do anúncio no Airbnb e publica **só as datas ocupadas** em `disponibilidade.json`. Código de reserva, telefone e qualquer outro dado do hóspede ficam de fora.
- O link do calendário do Airbnb fica guardado como segredo do repositório (`ICAL_URL`), nunca no código.
- Qualquer data bloqueada ou reservada no Airbnb aparece como ocupada. Se fechar uma reserva por fora (corretor, imobiliária), **bloqueie a data no Airbnb** e a página atualiza sozinha.
- Se o calendário ficar mais de 3 horas sem atualizar, a página mostra um aviso para confirmar as datas.

## Atualização pelo Mac (reforço)

O agendamento do GitHub (`schedule`) não disparou nesta conta. Por isso o Mac do Mateus pede a atualização a cada 15 minutos, sempre que está ligado:

- Script: `~/Library/Scripts/apto-1102-atualizar.sh` (roda `gh workflow run`)
- Agendamento: `~/Library/LaunchAgents/com.apto1102.atualizar.plist` (launchd, a cada 900 s)
- Log: `~/Library/Logs/apto-1102-atualizar.log`

Para desligar:

```bash
launchctl bootout gui/$(id -u)/com.apto1102.atualizar && rm ~/Library/LaunchAgents/com.apto1102.atualizar.plist
```

## Atualizar na hora

Aba **Actions** → **Atualizar disponibilidade** → **Run workflow**.

## Valores por diária

Os valores **não** vêm do Airbnb automaticamente (o calendário iCal só traz datas). Ficam em `site/precos.json`:

- `periodos`: cada período tem `de` e `ate` (as noites), `diaria`, e opcionalmente `fimDeSemana` (sexta e sábado), `excecoes` (um dia com valor diferente), `minNoites` e `obs`.
- `padrao`: valor das datas fora dos períodos.
- `descontoSemanal` / `descontoMensal`: aplicados na simulação a partir de 7 e 28 noites.

Quando mudar um preço no Airbnb, mude aqui também.

## Mudar algo na página

- Textos, fotos e características: `site/index.html`.
- Botão de WhatsApp: preencha `const WHATSAPP = "55479..."` em `site/index.html`.
- Fotos: pasta `site/fotos/`.
