# DigitaHinos Floreado

Jogo de digitação de hinos para tuba, com arranjo floreado (estilo CCB) em duas vozes:
- **Baixo** → som de tuba (voz principal)
- **Soprano** → som de clarinete, só como fundo musical (não jogável)

480 hinos em `hinos/` (MusicXML compactado). Sons: `sons/tuba/` e `sons/clarinete/` (tonejs-instruments, CC-BY 3.0). Player: `lib/Tone.js`.

## Gerar APK/AAB
`bash gerar-apk.sh` (APK com Pix) · `bash gerar-apk.sh play` (AAB de teste) · `bash gerar-apk.sh play producao` (AAB de produção). Detalhes em `PUBLICAR-PLAY.md`.

## Antes de publicar
- `pro-config.js`: colocar as chaves Pix e o ID de anúncio real.
- `.github/workflows/build-apk.yml`: trocar `ADMOB_APP_ID` pelo ID do app novo no AdMob.
- `capacitor.config.json`: conferir o `appId` (precisa ser único na Play).
- Ao mudar hinos ou sons, aumentar o `CACHE_NAME` em `sw.js`.
