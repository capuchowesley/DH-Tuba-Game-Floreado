/* Configuração do modo Pro / anúncios do DigitaHinos Floreado. */
window.PRO_CFG = {
  modo: 'pix',                      // 'pix' (site/APK fora da Play); o build da Play troca sozinho para 'play'
  app: 'floreado',                  // nome do app enviado ao script (separa a aba/planilha do Floreado)
  scriptUrl: 'https://script.google.com/macros/s/AKfycbwx_CEnVMpRdDSI1mkXNNoLwQLf0X_0gCHZRuWYfosaGGJUz3bxhFyc-zOviWb64sVH/exec',  // URL do Apps Script (implantação "App da Web")
  produtoId: 'pro_desbloqueio',     // ID do produto no Google Play Console (só modo Play)
  pixKey: 'meuidwp@duck.com',       // chave Pix
  pixName: 'WESLEY PHILIP A CAPUCHO', // recebedor (até 25 letras, sem acento)
  pixCity: 'SAO SEBASTIAO',         // cidade (até 15 letras, sem acento)
  price: 9.90,                      // valor em reais (NUMERO, sem aspas)
  whatsapp: '5512974087661',        // WhatsApp com 55 + DDD, para receber o comprovante
  freeHinos: 50,                    // hinos 1 a N completos no modo grátis (site/APK)
  freeHinosPlay: 10,                // idem na versão da Play
  previewSec: 15,                   // prévia dos demais hinos (segundos)
  playCompra: true,
  adHoras: 1,
  adRewardedId: 'ca-app-pub-3940256099942544/5224354917'   // ID de TESTE do Google: troque pelo real antes de publicar na Play
};
