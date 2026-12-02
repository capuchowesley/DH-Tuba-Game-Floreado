/* Configuração do modo Pro / anúncios do DigitaHinos Floreado.
   ATENÇÃO: copie os valores reais (pixKey, pixName, pixCity, scriptUrl, whatsapp, adRewardedId, produtoId, price)
   do pro-config.js do DH Tuba Game. Abaixo estão apenas valores de TESTE. */
window.PRO_CFG = {
  modo: 'pix',                       // 'pix' (site/APKPure) ou 'play' (o build da Play troca sozinho)
  app: 'floreado',
  produtoId: 'https://script.google.com/macros/s/AKfycbwx_CEnVMpRdDSI1mkXNNoLwQLf0X_0gCHZRuWYfosaGGJUz3bxhFyc-zOviWb64sVH/exec',      // ID do produto no Google Play Console (crie igual no app novo)
  pixKey: 'meuidwp@duck.com',                   // chave Pix (e-mail)
  pixName: 'WESLEY PHILIP A CAPUCHO',           // nome do recebedor (até 25 letras, sem acento)
  pixCity: 'SAO SEBASTIAO',                     // cidade (até 15 letras, sem acento)
  price: 9.90,                                 // valor em reais
  whatsapp: '5512974087661',                    // WhatsApp (com 55 + DDD) para receber o comprovantefreeHinos: 50,                     // hinos completos grátis
  freeHinos: 50,                                // hinos 1 a N completos no modo grátis (site/PWA e APK, sem anúncio)
  freeHinosPlay: 10,
  previewSec: 15,                    // prévia dos demais hinos (segundos)
  playCompra: true,
  price: 'R$ 9,90',
  adHoras: 1,
  adRewardedId: 'ca-app-pub-3940256099942544/5224354917',   // ID de TESTE do Google; troque pelo real antes de publicar
  pixKey: '', pixName: '', pixCity: '',
  scriptUrl: '', whatsapp: ''
};
