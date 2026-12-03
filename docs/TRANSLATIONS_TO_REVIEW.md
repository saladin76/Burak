# Translations to review

The site runs in exactly eight languages: **ar** (default, RTL), en, fr, tr, id, pt, es, de. Every other language, including Urdu, was removed.

This file lists text that was **not** taken from a reviewed source and needs a native speaker's check before launch.

## Sources at a glance

| Language | Shell text (navigation, buttons, footer) | Rest of the site |
|---|---|---|
| ar, en, fr, tr, de | Approved design (`../Burak-design/lib/dict`) | Existing translations, rebranded to Burak |
| id | Approved design | Existing translations + **machine-assisted translation of untranslated strings (below)** |
| es, pt | **Translated here (below)**: the design has no es/pt | Existing translations + **machine-assisted translation of untranslated strings (below)** |

Also translated here for es and pt (the design has no copy for them), in `lib/site-config.ts`: the foundation name (Fundación Burak / Fundação Burak), tagline, description, SEO page titles and keywords; and the bank-transfer page title/description in `app/[locale]/bank-transfer/layout.tsx`.

Known gaps, not translated in this pass: fr, de and tr still contain about 140, 140 and 30 strings identical to English (many are names and terms that are legitimately the same; `npm run i18n:audit` lists them).

## 1. Shell text taken from the design

Copied verbatim from the approved design for ar, en, fr, tr, id, de, so they need no translation review, only a check that the shorter design wording fits the old placement. For es and pt the same strings were **translated here** and need review.

### ar (from design)

| Key | Before | Now |
|---|---|---|
| `navigation.projects` | المشاريع | مشاريعنا |
| `navigation.news` | الأخبار | الأخبار والأنشطة |
| `navigation.volunteer` | تطوع معنا | تطوّع وشراكة |
| `navigation.bankAccounts` | الحسابات البنكية | حساباتنا البنكية |
| `navigation.cart` | السلة | سلة التبرعات |
| `common.donate` | تبرّع الآن | تبرع الآن |
| `common.donateNow` | تبرّع الآن | تبرع الآن |
| `common.share` | مشاركة | شارك |
| `common.monthly` | شهريًا | شهرياً |
| `Footer.aboutUsDesc1` | مؤسسة إنسانية تعمل منذ عام 2011. | مؤسسة إنسانية تأسست عام 2011 للتعريف بالمسجد الأقصى المبارك والقدس الشريف، وإعمارها، ودعم صمود المقدسيين. |

### en (from design)

| Key | Before | Now |
|---|---|---|
| `navigation.news` | News | News & Activities |
| `navigation.contact` | Contact Us | Contact |
| `navigation.volunteer` | Volunteer | Get Involved |
| `navigation.cart` | Cart | Donation basket |
| `common.readMore` | Read More | Read more |
| `common.contactWhatsApp` | Message us on WhatsApp | Chat on WhatsApp |
| `Footer.aboutUsDesc1` | A humanitarian organisation serving since 2011. | A humanitarian organisation founded in 2011 to introduce, revive and serve Al-Aqsa Mosque and Al-Quds, and to support the steadfastness of Jerusalemites. |

### fr (from design)

| Key | Before | Now |
|---|---|---|
| `navigation.about` | À Propos | Qui sommes-nous |
| `navigation.contact` | Nous Contacter | Contact |
| `navigation.volunteer` | Devenir Bénévole | S'engager |
| `navigation.bankAccounts` | Comptes Bancaires | Comptes bancaires |
| `navigation.cart` | Panier | Panier de dons |
| `common.donate` | Faire un Don | Faire un don |
| `common.donateNow` | Faire un Don | Faire un don |
| `common.zakatCalculator` | Calculateur de Zakat | Calcul de la Zakat |
| `common.readMore` | En Savoir Plus | Lire la suite |
| `common.contactWhatsApp` | Écrivez-nous Sur WhatsApp | Discuter sur WhatsApp |
| `Footer.aboutUsDesc1` | Une organisation humanitaire à votre service depuis 2011. | Organisation humanitaire fondée en 2011 pour faire connaître, faire revivre et servir la mosquée Al-Aqsa et Al-Qods, et soutenir la résilience des Jérusalémites. |

### tr (from design)

| Key | Before | Now |
|---|---|---|
| `navigation.home` | Ana Sayfa | Anasayfa |
| `navigation.news` | Haberler | Haberler & Faaliyetler |
| `navigation.volunteer` | Gönüllü Ol | Gönüllülük |
| `navigation.bankAccounts` | Banka Hesapları | Hesap Numaralarımız |
| `navigation.cart` | Sepet | Bağış sepeti |
| `common.donateNow` | Şimdi Bağış Yap | Bağış Yap |
| `common.contactWhatsApp` | WhatsApp'tan Yazın | WhatsApp ile iletişim |
| `Footer.aboutUsDesc1` | 2011'den bu yana hizmet veren bir insani yardım kuruluşu. | 2011'de kurulan; Mescid-i Aksa ve Kudüs-i Şerif'i tanıtan, imar eden ve Kudüslülerin direnişini destekleyen insani yardım kuruluşu. |

### id (from design)

| Key | Before | Now |
|---|---|---|
| `navigation.projects` | Proyek | Program |
| `navigation.news` | Berita | Berita & Kegiatan |
| `navigation.contact` | Hubungi Kami | Kontak |
| `navigation.volunteer` | Jadi Relawan | Ikut Terlibat |
| `navigation.cart` | Keranjang | Keranjang donasi |
| `common.readMore` | Baca Selengkapnya | Selengkapnya |
| `common.contactWhatsApp` | Hubungi Kami di WhatsApp | Chat via WhatsApp |
| `Footer.aboutUsDesc1` | Organisasi kemanusiaan yang berkhidmat sejak 2011. | Lembaga kemanusiaan yang berdiri pada 2011 untuk memperkenalkan, memakmurkan, dan melayani Masjid Al-Aqsa dan Al-Quds, serta mendukung keteguhan warga Al-Quds. |

### de (from design)

| Key | Before | Now |
|---|---|---|
| `navigation.about` | Über Uns | Über uns |
| `navigation.news` | Nachrichten | Aktuelles |
| `navigation.bankAccounts` | Bankkonten | Bankverbindungen |
| `navigation.cart` | Warenkorb | Spendenkorb |
| `common.donate` | Jetzt Spenden | Jetzt spenden |
| `common.donateNow` | Jetzt Spenden | Jetzt spenden |
| `common.readMore` | Mehr Lesen | Weiterlesen |
| `common.contactWhatsApp` | Schreiben Sie Uns Auf WhatsApp | Per WhatsApp schreiben |
| `Footer.aboutUsDesc1` | Eine humanitäre Organisation, die seit 2011 tätig ist. | Eine 2011 gegründete humanitäre Organisation, die die Al-Aqsa-Moschee und Al-Quds bekannt macht, belebt und ihnen dient und die Standhaftigkeit der Jerusalemer stärkt. |

### es (translated, review)

| Key | Before | Now |
|---|---|---|
| `navigation.about` | Quiénes Somos | Quiénes somos |
| `navigation.news` | Noticias | Noticias y actividades |
| `navigation.volunteer` | Voluntariado | Participa |
| `navigation.bankAccounts` | Cuentas Bancarias | Cuentas bancarias |
| `navigation.cart` | Carrito | Cesta de donaciones |
| `common.donate` | Donar Ahora | Dona ahora |
| `common.donateNow` | Donar Ahora | Dona ahora |
| `common.zakatCalculator` | Calculadora de Zakat | Calculadora de zakat |
| `common.readMore` | Leer Más | Leer más |
| `Footer.aboutUsDesc1` | Una organización humanitaria al servicio desde 2011. | Organización humanitaria fundada en 2011 para dar a conocer, revitalizar y servir a la mezquita de Al-Aqsa y a Al-Quds, y apoyar la firmeza de sus habitantes. |

### pt (translated, review)

| Key | Before | Now |
|---|---|---|
| `navigation.about` | Sobre Nós | Quem somos |
| `navigation.news` | Notícias | Notícias e atividades |
| `navigation.contact` | Contacte-nos | Contacto |
| `navigation.volunteer` | Voluntariado | Participe |
| `navigation.bankAccounts` | Contas Bancárias | Contas bancárias |
| `navigation.cart` | Carrinho | Cesto de donativos |
| `common.donate` | Doar Agora | Doe agora |
| `common.donateNow` | Doar Agora | Doe agora |
| `common.zakatCalculator` | Calculadora de Zakat | Calculadora de zakat |
| `common.readMore` | Ler Mais | Ler mais |
| `common.contactWhatsApp` | Fale Connosco no WhatsApp | Fale connosco pelo WhatsApp |
| `Footer.aboutUsDesc1` | Uma organização humanitária ao serviço desde 2011. | Organização humanitária fundada em 2011 para dar a conhecer, revitalizar e servir a Mesquita de Al-Aqsa e Al-Quds, e apoiar a firmeza dos seus habitantes. |

## 2. Untranslated strings translated in this pass

These strings were still in English in the language file. They were translated in this pass (machine-assisted, checked for placeholders and ICU syntax) and **all need a native review**. Brand names, Arabic verses, Islamic terms, place names and placeholders were deliberately left unchanged.

### Spanish (es): 561 strings

Points to check first:

- Register: informal "tú", as in the rest of es.json.
- `giftPage.*`: "charity" rendered as "sadaqa" ("Regala una sadaqa…").
- `giftPage.occasions.memory.msg1` / `msg2`: masculine "él" / "perdónale" (English uses "them"; Spanish has no natural neutral form).
- `zakat.unitGram`: kept "G"; Spanish normally writes "g".
- `Profile.password.strengthOk`: "OK" → "Aceptable".
- `ramadan.wd0`–`wd6`: Sá/Do/Lu/Ma/Mi/Ju/Vi, starting on Saturday as in English.
- `aqsa.mapQaytbay` → "Fuente de Qaytbay"; `aqsa.lm8_*` "Cup Ablution Place" → "fuente de abluciones de Al-Kas".

<details><summary>All strings</summary>

| Key | English | es |
|---|---|---|
| `DonationFailed.reassurance` | You haven't been charged for the attempt. Let's get this fixed. | No se te ha cobrado nada por el intento. Vamos a solucionarlo. |
| `DonationFailed.loading` | Looking up your donation… | Buscando tu donación… |
| `DonationFailed.severitySoft` | Card issue | Problema con la tarjeta |
| `DonationFailed.severityHard` | Bank declined | Rechazada por el banco |
| `DonationFailed.howToFixTitle` | How to fix it | Cómo solucionarlo |
| `DonationFailed.rawMessageToggle` | Technical details from the bank | Detalles técnicos del banco |
| `DonationFailed.rawCodeLabel` | Code | Código |
| `DonationFailed.retry.title` | Try this donation again | Vuelve a intentar esta donación |
| `DonationFailed.retry.description` | One tap retries the exact same donation through our secure checkout  no need to re-enter the details. | Con un solo toque reintentas exactamente la misma donación a través de nuestro pago seguro, sin necesidad de volver a introducir los datos. |
| `DonationFailed.retry.cta` | Retry donation now | Reintentar la donación ahora |
| `DonationFailed.retry.ctaMonthly` | Continue to monthly checkout | Continuar al pago mensual |
| `DonationFailed.retry.amountLabel` | Amount | Importe |
| `DonationFailed.retry.perMonth` | / month | / mes |
| `DonationFailed.retry.moreItems` | +{count} more project(s) | +{count} proyecto(s) más |
| `DonationFailed.retry.monthly` | Monthly | Mensual |
| `DonationFailed.retry.oneTime` | One-time | Única |
| `DonationFailed.retry.securedBy` | Secure checkout powered by Stripe. | Pago seguro gestionado por Stripe. |
| `DonationFailed.retry.failed` | We couldn't restart your donation. Please try again or use the bank transfer below. | No hemos podido reiniciar tu donación. Inténtalo de nuevo o usa la transferencia bancaria que aparece abajo. |
| `DonationFailed.retry.payforHint` | Please re-enter your card on the campaign page to complete the donation. | Vuelve a introducir tu tarjeta en la página de la campaña para completar la donación. |
| `DonationFailed.noDonation.title` | Pick a project to support | Elige un proyecto que apoyar |
| `DonationFailed.noDonation.description` | We couldn't find the failed donation. You can start a new donation from any of our projects. | No hemos encontrado la donación fallida. Puedes empezar una nueva donación desde cualquiera de nuestros proyectos. |
| `DonationFailed.noDonation.cta` | Browse projects | Ver proyectos |
| `DonationFailed.errors.commonTips.tipRetry` | Try the same card again  temporary errors usually clear within a few minutes. | Vuelve a probar con la misma tarjeta: los errores temporales suelen resolverse en pocos minutos. |
| `DonationFailed.errors.commonTips.tipCheckBalance` | Make sure your card has enough balance for the donation amount. | Asegúrate de que tu tarjeta tiene saldo suficiente para el importe de la donación. |
| `DonationFailed.errors.commonTips.tipUseAnotherCard` | Try a different card or payment method. | Prueba con otra tarjeta u otro método de pago. |
| `DonationFailed.errors.commonTips.tipContactBank` | Call your bank to ask why the payment was blocked. | Llama a tu banco para preguntar por qué se bloqueó el pago. |
| `DonationFailed.errors.commonTips.tipUseTransfer` | Use the bank transfer option below  it always works. | Usa la opción de transferencia bancaria que aparece abajo: siempre funciona. |
| `DonationFailed.errors.insufficientFunds.title` | Insufficient funds | Fondos insuficientes |
| `DonationFailed.errors.insufficientFunds.reason` | Your bank reported that the card doesn't have enough balance to complete this donation. | Tu banco ha indicado que la tarjeta no tiene saldo suficiente para completar esta donación. |
| `DonationFailed.errors.insufficientFunds.fix` | Top up your card, lower the donation amount, or try a different card. | Recarga tu tarjeta, reduce el importe de la donación o prueba con otra tarjeta. |
| `DonationFailed.errors.cardDeclined.title` | Your bank declined the card | Tu banco ha rechazado la tarjeta |
| `DonationFailed.errors.cardDeclined.reason` | Your card issuer refused this transaction. This is the bank's call, not ours  they don't always share the exact reason. | El emisor de tu tarjeta ha rechazado esta operación. Es decisión del banco, no nuestra, y no siempre comparten el motivo exacto. |
| `DonationFailed.errors.cardDeclined.fix` | Try another card, or contact your bank to find out why it was blocked. | Prueba con otra tarjeta o contacta con tu banco para saber por qué se bloqueó. |
| `DonationFailed.errors.expiredCard.title` | The card has expired | La tarjeta ha caducado |
| `DonationFailed.errors.expiredCard.reason` | The card you used is past its expiry date. Banks won't process payments on expired cards. | La tarjeta que usaste ha superado su fecha de caducidad. Los bancos no procesan pagos con tarjetas caducadas. |
| `DonationFailed.errors.expiredCard.fix` | Switch to a valid card. Your bank can issue a replacement if needed. | Usa una tarjeta válida. Tu banco puede emitirte una nueva si la necesitas. |
| `DonationFailed.errors.invalidCvc.title` | The security code (CVV) was wrong | El código de seguridad (CVV) era incorrecto |
| `DonationFailed.errors.invalidCvc.reason` | The 3- or 4-digit CVV/CVC didn't match what your bank has on file. | El CVV/CVC de 3 o 4 dígitos no coincide con el que tiene registrado tu banco. |
| `DonationFailed.errors.invalidCvc.fix` | Double-check the security code on the back of your card and try again. | Comprueba el código de seguridad del reverso de tu tarjeta y vuelve a intentarlo. |
| `DonationFailed.errors.incorrectNumber.title` | The card number looks wrong | El número de tarjeta parece incorrecto |
| `DonationFailed.errors.incorrectNumber.reason` | The card number we sent didn't match a valid card at your bank. | El número de tarjeta que enviamos no corresponde a ninguna tarjeta válida de tu banco. |
| `DonationFailed.errors.incorrectNumber.fix` | Re-enter the 16-digit card number carefully and try again. | Vuelve a introducir con cuidado el número de tarjeta de 16 dígitos e inténtalo de nuevo. |
| `DonationFailed.errors.lostOrStolen.title` | Card reported lost or stolen | Tarjeta denunciada como perdida o robada |
| `DonationFailed.errors.lostOrStolen.reason` | Your bank flagged this card as lost or stolen and won't allow new payments on it. | Tu banco ha marcado esta tarjeta como perdida o robada y no permite nuevos pagos con ella. |
| `DonationFailed.errors.lostOrStolen.fix` | Contact your bank for a replacement, then try a different card here. | Contacta con tu banco para obtener una nueva y, mientras tanto, prueba aquí con otra tarjeta. |
| `DonationFailed.errors.doNotHonor.title` | Generic decline by your bank | Rechazo genérico de tu banco |
| `DonationFailed.errors.doNotHonor.reason` | Your bank refused the transaction without telling us exactly why. This is often a fraud-prevention block on cross-border donations. | Tu banco ha rechazado la operación sin indicarnos el motivo exacto. A menudo se trata de un bloqueo antifraude en donaciones internacionales. |
| `DonationFailed.errors.doNotHonor.fix` | Call the number on the back of your card and ask them to approve this charity donation, then retry. | Llama al número que aparece en el reverso de tu tarjeta, pide que autoricen esta donación benéfica y vuelve a intentarlo. |
| `DonationFailed.errors.limitExceeded.title` | Daily or monthly limit reached | Límite diario o mensual alcanzado |
| `DonationFailed.errors.limitExceeded.reason` | Your card's daily spend limit or transaction count for the month has been exceeded. | Se ha superado el límite de gasto diario de tu tarjeta o el número de operaciones permitidas en el mes. |
| `DonationFailed.errors.limitExceeded.fix` | Lower the donation amount, wait until tomorrow, or try a different card. | Reduce el importe de la donación, espera a mañana o prueba con otra tarjeta. |
| `DonationFailed.errors.currencyNotSupported.title` | Currency not supported by your card | Tu tarjeta no admite esta divisa |
| `DonationFailed.errors.currencyNotSupported.reason` | Your card can't process payments in the donation currency. | Tu tarjeta no puede procesar pagos en la divisa de la donación. |
| `DonationFailed.errors.currencyNotSupported.fix` | Switch the currency from the top-right of the site, or use a card that supports international payments. | Cambia la divisa desde la esquina superior derecha del sitio o usa una tarjeta que admita pagos internacionales. |
| `DonationFailed.errors.authenticationFailed.title` | 3-D Secure check failed | Falló la verificación 3-D Secure |
| `DonationFailed.errors.authenticationFailed.reason` | Your bank's 3-D Secure verification didn't go through. This usually means the SMS/app code was wrong or timed out. | La verificación 3-D Secure de tu banco no se completó. Normalmente significa que el código del SMS o de la app era incorrecto o caducó. |
| `DonationFailed.errors.authenticationFailed.fix` | Make sure your phone is reachable, then retry. Have the bank's 3DS app ready before you tap retry. | Asegúrate de tener el teléfono a mano y vuelve a intentarlo. Ten abierta la app 3DS de tu banco antes de pulsar reintentar. |
| `DonationFailed.errors.processingError.title` | Temporary processing error | Error temporal de procesamiento |
| `DonationFailed.errors.processingError.reason` | The payment didn't go through, but it's not a problem with your card  something on the bank's side glitched. | El pago no se completó, pero no es un problema de tu tarjeta: algo falló por parte del banco. |
| `DonationFailed.errors.processingError.fix` | Wait a minute and retry. Most processing errors clear by themselves. | Espera un minuto y vuelve a intentarlo. La mayoría de los errores de procesamiento se resuelven solos. |
| `DonationFailed.errors.networkError.title` | Connection problem | Problema de conexión |
| `DonationFailed.errors.networkError.reason` | We couldn't reach the bank to process the payment. This is almost always a transient network issue. | No hemos podido conectar con el banco para procesar el pago. Casi siempre se trata de un problema de red pasajero. |
| `DonationFailed.errors.networkError.fix` | Check your internet connection, then retry. The exact same card will most likely succeed. | Comprueba tu conexión a internet y vuelve a intentarlo. Lo más probable es que la misma tarjeta funcione. |
| `DonationFailed.errors.issuerUnavailable.title` | Your bank's system is unavailable | El sistema de tu banco no está disponible |
| `DonationFailed.errors.issuerUnavailable.reason` | Your card issuer's payment system is temporarily down or unreachable. | El sistema de pagos del emisor de tu tarjeta está caído o inaccesible temporalmente. |
| `DonationFailed.errors.issuerUnavailable.fix` | Wait a few minutes and try again, or use a different card from another bank. | Espera unos minutos y vuelve a intentarlo, o usa una tarjeta de otro banco. |
| `DonationFailed.errors.fraudSuspected.title` | Blocked as suspected fraud | Bloqueada por sospecha de fraude |
| `DonationFailed.errors.fraudSuspected.reason` | Your bank's fraud system flagged the donation. Charity donations from a new merchant can trigger this  it's a false positive most of the time. | El sistema antifraude de tu banco ha marcado la donación. Las donaciones benéficas a un comercio nuevo pueden activarlo; casi siempre es un falso positivo. |
| `DonationFailed.errors.fraudSuspected.fix` | Call the number on the back of your card, confirm it's really you, and ask them to whitelist this merchant. | Llama al número del reverso de tu tarjeta, confirma que eres tú y pide que añadan este comercio a la lista de confianza. |
| `DonationFailed.errors.generic.title` | Payment didn't go through | El pago no se completó |
| `DonationFailed.errors.generic.reason` | Something stopped the payment from completing. We weren't given a specific reason. | Algo impidió que se completara el pago. No nos han indicado un motivo concreto. |
| `DonationFailed.errors.generic.fix` | Try again, switch to a different card, or use the bank transfer option below. | Vuelve a intentarlo, cambia a otra tarjeta o usa la opción de transferencia bancaria que aparece abajo. |
| `Profile.nav.settingsDesc` | Security, password and notification preferences | Seguridad, contraseña y preferencias de notificaciones |
| `Profile.toast.notificationsUpdated` | Notification preferences saved | Preferencias de notificaciones guardadas |
| `Profile.account.namePlaceholder` | Your name | Tu nombre |
| `Profile.account.addressTitle` | Address | Dirección |
| `Profile.settings.securityTitle` | Security & password | Seguridad y contraseña |
| `Profile.support.newTitle` | Open a support request | Abrir una solicitud de soporte |
| `Profile.support.newSubtitle` | Our team will get back to you by email. | Nuestro equipo te responderá por correo electrónico. |
| `Profile.support.subjectLabel` | Topic | Tema |
| `Profile.support.bodyLabel` | Your message | Tu mensaje |
| `Profile.support.bodyPlaceholder` | Tell us what's going on… | Cuéntanos qué ocurre… |
| `Profile.support.bodyHint` | {remaining} characters remaining | Quedan {remaining} caracteres |
| `Profile.support.submit` | Send request | Enviar solicitud |
| `Profile.support.sent` | Your message was sent | Tu mensaje se ha enviado |
| `Profile.support.failed` | Could not send your message | No se ha podido enviar tu mensaje |
| `Profile.support.errorMin` | Message must be at least 3 characters | El mensaje debe tener al menos 3 caracteres |
| `Profile.support.historyTitle` | Your previous requests | Tus solicitudes anteriores |
| `Profile.support.historySubtitle` | The last 50 messages you've sent through this form. | Los últimos 50 mensajes que has enviado mediante este formulario. |
| `Profile.support.historyEmpty` | You haven't sent any support messages yet. | Todavía no has enviado ningún mensaje de soporte. |
| `Profile.support.subjects.COMPLAINT` | Complaint | Reclamación |
| `Profile.support.subjects.DONATION_ISSUE` | Donation issue | Problema con una donación |
| `Profile.support.subjects.CAMPAIGN_SUPPORT` | Project / campaign question | Pregunta sobre un proyecto o campaña |
| `Profile.support.subjects.PARTNERSHIP` | Partnership | Colaboración |
| `Profile.support.subjects.VOLUNTEERING` | Volunteering | Voluntariado |
| `Profile.avatar.change` | Change photo | Cambiar foto |
| `Profile.avatar.remove` | Remove photo | Eliminar foto |
| `Profile.avatar.updated` | Profile photo updated | Foto de perfil actualizada |
| `Profile.avatar.removed` | Profile photo removed | Foto de perfil eliminada |
| `Profile.avatar.failed` | Could not update your photo | No se ha podido actualizar tu foto |
| `Profile.avatar.notImage` | Please pick an image file | Elige un archivo de imagen |
| `Profile.avatar.tooLarge` | Image must be smaller than 2 MB | La imagen debe pesar menos de 2 MB |
| `Profile.countryPicker.title` | Choose your country | Elige tu país |
| `Profile.countryPicker.search` | Search countries… | Buscar países… |
| `Profile.countryPicker.noResults` | No countries match your search | Ningún país coincide con tu búsqueda |
| `Profile.countryPicker.none` | Not specified | Sin especificar |
| `Profile.password.label` | Password | Contraseña |
| `Profile.password.descSet` | Your account is protected with a password. You can change it any time. | Tu cuenta está protegida con una contraseña. Puedes cambiarla cuando quieras. |
| `Profile.password.descUnset` | You signed in with a social provider. Set a password to also sign in with email. | Iniciaste sesión con una red social. Crea una contraseña para poder entrar también con tu correo electrónico. |
| `Profile.password.change` | Change password | Cambiar contraseña |
| `Profile.password.set` | Set a password | Crear una contraseña |
| `Profile.password.currentLabel` | Current password | Contraseña actual |
| `Profile.password.newLabel` | New password | Nueva contraseña |
| `Profile.password.confirmLabel` | Confirm new password | Confirmar nueva contraseña |
| `Profile.password.hint` | At least 8 characters. Mix letters, numbers and a symbol for a strong password. | Al menos 8 caracteres. Combina letras, números y un símbolo para que sea segura. |
| `Profile.password.show` | Show password | Mostrar contraseña |
| `Profile.password.hide` | Hide password | Ocultar contraseña |
| `Profile.password.save` | Save password | Guardar contraseña |
| `Profile.password.cancel` | Cancel | Cancelar |
| `Profile.password.success` | Password updated | Contraseña actualizada |
| `Profile.password.failed` | Could not update your password | No se ha podido actualizar tu contraseña |
| `Profile.password.errorMinLength` | Password must be at least 8 characters | La contraseña debe tener al menos 8 caracteres |
| `Profile.password.errorMismatch` | New passwords do not match | Las nuevas contraseñas no coinciden |
| `Profile.password.strengthWeak` | Weak | Débil |
| `Profile.password.strengthOk` | OK | Aceptable |
| `Profile.password.strengthStrong` | Strong | Segura |
| `Profile.impact.totalGiven` | Total given | Total donado |
| `Profile.impact.monthlyMrr` | Monthly giving | Donación mensual |
| `Profile.impact.supportedCampaigns` | Supported projects | Proyectos apoyados |
| `Profile.impact.streak` | Streak | Racha |
| `Profile.impact.acrossDonations` | across {count} donation(s) | en {count} donación(es) |
| `Profile.impact.acrossSubs` | across {count} subscription(s) | en {count} suscripción(es) |
| `Profile.impact.distinctCampaigns` | Distinct projects you've supported | Proyectos distintos que has apoyado |
| `Profile.impact.monthsStreak` | {count} month(s) in a row | {count} mes(es) seguidos |
| `Profile.impact.noStreak` | Start a streak | Empieza una racha |
| `Profile.impact.lastDonation` | Last donation | Última donación |
| `Profile.impact.badgesEarned` | {count} badge(s) earned | {count} insignia(s) conseguida(s) |
| `Profile.impact.badgesHint` | View your badges on the homepage donor board | Consulta tus insignias en el tablero de donantes de la página de inicio |
| `achievements.programsKpi1` | Meals and parcels delivered | Comidas y lotes de alimentos entregados |
| `achievements.programsKpi2` | Litres of water and distribution points | Litros de agua y puntos de distribución |
| `achievements.programsKpi3` | Families equipped | Familias equipadas |
| `achievements.programsKpi4` | Students continuing their education | Estudiantes que continúan sus estudios |
| `achievements.programsKpi5` | Homes restored and families still in place | Viviendas restauradas y familias que siguen en su hogar |
| `achievements.programsKpi6` | Medical cases supported | Casos médicos atendidos |
| `aqsa.lm1_tag` | Center of the Mosque | Centro de la mezquita |
| `aqsa.lm1_title` | The Dome of the Rock | La Cúpula de la Roca |
| `aqsa.lm1_slotHint` | Image of the Dome of the Rock | Imagen de la Cúpula de la Roca |
| `aqsa.lm1_text` | It stands at the center of the raised Rock courtyard above the Noble Rock  an octagonal building topped with a golden dome, its walls faced with blue tiles renewed in the Ottoman era. It is among the oldest Islamic buildings still standing today. | Se alza en el centro de la explanada elevada de la Roca, sobre la Noble Roca: un edificio octogonal coronado por una cúpula dorada, con muros revestidos de azulejos azules renovados en la época otomana. Es uno de los edificios islámicos más antiguos que siguen en pie hoy. |
| `aqsa.lm1_k1` | Built: | Construcción: |
| `aqsa.lm1_v1` | Under Abd al-Malik ibn Marwan, completed 72 AH | Bajo Abd al-Malik ibn Marwan, terminada en el año 72 H |
| `aqsa.lm1_k2` | Location: | Ubicación: |
| `aqsa.lm1_v2` | The Rock courtyard, at the centre of the mosque grounds | La explanada de la Roca, en el centro del recinto de la mezquita |
| `aqsa.lm2_tag` | South of the Mosque | Sur de la mezquita |
| `aqsa.lm2_title` | Al-Qibli Prayer Hall | Sala de oración Al-Qibli |
| `aqsa.lm2_slotHint` | Image of Al-Qibli Prayer Hall | Imagen de la sala de oración Al-Qibli |
| `aqsa.lm2_text` | The large lead-domed building at the southernmost, qibla-facing end of the mosque  the main hall for Friday and congregational prayer. Built in the Umayyad era, and rebuilt in succession by the Umayyads, Abbasids, Fatimids, Ayyubids, Mamluks and Ottomans. | El gran edificio de cúpula de plomo situado en el extremo sur de la mezquita, orientado hacia la alquibla: la sala principal para la oración del viernes y la oración en congregación. Construido en la época omeya, fue reconstruido sucesivamente por omeyas, abasíes, fatimíes, ayubíes, mamelucos y otomanos. |
| `aqsa.lm2_k1` | Area: | Superficie: |
| `aqsa.lm2_v1` | About 4,000 m² · 80 × 55 m, with 11 doors | Unos 4.000 m² · 80 × 55 m, con 11 puertas |
| `aqsa.lm2_k2` | Notable feature: | Elemento destacado: |
| `aqsa.lm2_v2` | The mihrab, the minbar and Maqam al-Arba'in | El mihrab, el minbar y el Maqam al-Arba'in |
| `aqsa.lm3_tag` | South-east | Sudeste |
| `aqsa.lm3_title` | Al-Marwani Prayer Hall | Sala de oración Al-Marwani |
| `aqsa.lm3_slotHint` | Image of Al-Marwani Prayer Hall | Imagen de la sala de oración Al-Marwani |
| `aqsa.lm3_text` | A vast vaulted hall on massive columns beneath the south-eastern corner of the mosque, part of the levelling that raised the mosque courtyard. It was cleared and prepared for prayer in the 1990s, becoming one of its largest halls. | Una enorme sala abovedada sobre columnas macizas bajo la esquina sudeste de la mezquita, parte de la nivelación que elevó la explanada. Se limpió y se acondicionó para la oración en la década de 1990, convirtiéndose en una de sus salas más grandes. |
| `aqsa.lm3_k1` | Location: | Ubicación: |
| `aqsa.lm3_v1` | Below the level of the south-eastern courtyard | Por debajo del nivel de la explanada sudeste |
| `aqsa.lm3_k2` | Character: | Carácter: |
| `aqsa.lm3_v2` | Massive Stone Arcades and Arches | Enormes arcadas y arcos de piedra |
| `aqsa.lm4_tag` | Beneath Al-Qibli | Bajo Al-Qibli |
| `aqsa.lm4_title` | The Old Aqsa Mosque | La Antigua Mezquita de Al-Aqsa |
| `aqsa.lm4_slotHint` | Image of the Old Aqsa Mosque | Imagen de la Antigua Mezquita de Al-Aqsa |
| `aqsa.lm4_text` | A vaulted passage and prayer hall extending beneath Al-Qibli, ending at the Double Gate in the southern wall  once an entrance for worshippers before the southern gates were closed. | Un pasaje abovedado y una sala de oración que se extienden bajo Al-Qibli y terminan en la Puerta Doble del muro sur, que fue una entrada para los fieles antes de que se cerraran las puertas meridionales. |
| `aqsa.lm4_k1` | Connects to: | Conecta con: |
| `aqsa.lm4_v1` | Leads to the closed Double Gate | Conduce a la Puerta Doble, hoy cerrada |
| `aqsa.lm4_k2` | Status: | Estado: |
| `aqsa.lm4_v2` | Opened for prayer during crowded times | Se abre para la oración en los momentos de gran afluencia |
| `aqsa.lm5_tag` | East of the Dome | Al este de la Cúpula |
| `aqsa.lm5_title` | The Dome of the Chain | La Cúpula de la Cadena |
| `aqsa.lm5_slotHint` | Image of the Dome of the Chain | Imagen de la Cúpula de la Cadena |
| `aqsa.lm5_text` | A small open dome resting on marble columns directly east of the Dome of the Rock, among the oldest domes still standing in the mosque, used as a prayer spot and a place for sitting and teaching. | Una pequeña cúpula abierta apoyada en columnas de mármol, justo al este de la Cúpula de la Roca. Es una de las cúpulas más antiguas que siguen en pie en la mezquita y se usa como lugar de oración, de reunión y de enseñanza. |
| `aqsa.lm5_k1` | Style: | Estilo: |
| `aqsa.lm5_v1` | An open structure on columns, without walls | Una estructura abierta sobre columnas, sin muros |
| `aqsa.lm5_k2` | Location: | Ubicación: |
| `aqsa.lm5_v2` | Adjoining the Dome of the Rock to the east | Junto a la Cúpula de la Roca, por el este |
| `aqsa.lm6_tag` | The Mosque's Walls | Los muros de la mezquita |
| `aqsa.lm6_title` | The Four Minarets | Los cuatro minaretes |
| `aqsa.lm6_slotHint` | Image of one of the mosque's minarets | Imagen de uno de los minaretes de la mezquita |
| `aqsa.lm6_text` | The mosque has four standing minarets: the Bab al-Asbat minaret to the north, the Bab al-Ghawanima minaret to the north-west, the Bab al-Silsila minaret to the west, and the Fakhriyya minaret to the south-west. Most were built in the Ayyubid and Mamluk eras. | La mezquita tiene cuatro minaretes en pie: el de Bab al-Asbat al norte, el de Bab al-Ghawanima al noroeste, el de Bab al-Silsila al oeste y el minarete Fakhriyya al sudoeste. La mayoría se construyeron en las épocas ayubí y mameluca. |
| `aqsa.lm6_k1` | Number: | Número: |
| `aqsa.lm6_v1` | Four minarets on the northern and western walls | Cuatro minaretes en los muros norte y oeste |
| `aqsa.lm6_k2` | Architecture: | Arquitectura: |
| `aqsa.lm6_v2` | Ayyubid and Mamluk | Ayubí y mameluca |
| `aqsa.lm7_tag` | The Courtyards | Las explanadas |
| `aqsa.lm7_title` | The Arcades and Learning Platforms | Las arcadas y las plataformas de enseñanza |
| `aqsa.lm7_slotHint` | Image of the mosque's arcades and learning platforms | Imagen de las arcadas y las plataformas de enseñanza de la mezquita |
| `aqsa.lm7_text` | Stone arcades and vaults surround the Rock courtyard, and learning platforms are spread across the grounds, where teaching and memorisation circles have been held for centuries and are still used for lessons and retreat. | Arcadas y bóvedas de piedra rodean la explanada de la Roca, y por todo el recinto se reparten plataformas de enseñanza donde durante siglos se han celebrado círculos de estudio y memorización, que aún hoy se usan para lecciones y retiro. |
| `aqsa.lm7_k1` | Use: | Uso: |
| `aqsa.lm7_v1` | Study and memorisation circles, and gatherings of the murabitun | Círculos de estudio y memorización, y reuniones de los murabitun |
| `aqsa.lm7_k2` | Extent: | Extensión: |
| `aqsa.lm7_v2` | Around the Rock courtyard and across the grounds | Alrededor de la explanada de la Roca y por todo el recinto |
| `aqsa.lm8_tag` | Water | Agua |
| `aqsa.lm8_title` | The Wells and Fountains | Los pozos y las fuentes |
| `aqsa.lm8_slotHint` | Image of Qaytbay's fountain or the mosque's wells | Imagen de la fuente de Qaytbay o de los pozos de la mezquita |
| `aqsa.lm8_text` | The mosque has thirty-seven wells collecting rainwater, and fountains for drinking and ablution, the most famous being the Mamluk-era Qaytbay Fountain west of the Rock courtyard, alongside the Cup Ablution Place between Al-Qibli and the Rock courtyard. | La mezquita tiene treinta y siete pozos que recogen el agua de lluvia, y fuentes para beber y para la ablución. La más famosa es la Fuente de Qaytbay, de época mameluca, al oeste de la explanada de la Roca, junto a la fuente de abluciones de Al-Kas, entre Al-Qibli y la explanada de la Roca. |
| `aqsa.lm8_k1` | Wells: | Pozos: |
| `aqsa.lm8_v1` | 37 wells · managed by the Jerusalem Waqf Department | 37 pozos · gestionados por el Departamento del Waqf de Jerusalén |
| `aqsa.lm8_k2` | Most notable: | Lo más destacado: |
| `aqsa.lm8_v2` | Qaytbay Fountain · the Cup Ablution Place | Fuente de Qaytbay · la fuente de abluciones de Al-Kas |
| `aqsa.lm9_tag` | The Surroundings | Los alrededores |
| `aqsa.lm9_title` | The Schools and Zawiyas | Las escuelas y las zawiyas |
| `aqsa.lm9_slotHint` | Image of the schools surrounding the mosque | Imagen de las escuelas que rodean la mezquita |
| `aqsa.lm9_text` | Ayyubid and Mamluk-era schools, hospices and zawiyas surround the mosque to the north and west, built to serve students and residents; many today are homes for Jerusalemite families adjoining the mosque walls. | Escuelas, hospederías y zawiyas de las épocas ayubí y mameluca rodean la mezquita por el norte y el oeste, construidas para servir a estudiantes y residentes; hoy muchas son hogares de familias jerosolimitanas pegados a los muros de la mezquita. |
| `aqsa.lm9_k1` | Era: | Época: |
| `aqsa.lm9_v1` | Ayyubid and Mamluk | Ayubí y mameluca |
| `aqsa.lm9_k2` | Examples: | Ejemplos: |
| `aqsa.lm9_v2` | Al-Ashrafiyya · Al-Tankiziyya · Al-Umariyya schools | Escuelas Al-Ashrafiyya · Al-Tankiziyya · Al-Umariyya |
| `aqsa.tl1_year` | Before Islam | Antes del islam |
| `aqsa.tl1_title` | The Second Mosque on Earth | La segunda mezquita de la Tierra |
| `aqsa.tl1_text` | Built forty years after the Sacred Mosque, its structure maintained successively by the prophets, peace be upon them. | Construida cuarenta años después de la Mezquita Sagrada, su estructura fue mantenida sucesivamente por los profetas, la paz sea con ellos. |
| `aqsa.tl2_year` | 15 AH / 637 CE | 15 H / 637 d. C. |
| `aqsa.tl2_title` | The Umarid Conquest | La conquista de Umar |
| `aqsa.tl2_text` | Umar ibn al-Khattab entered Jerusalem peacefully and gave its people the Umarid Covenant, securing them and their churches. | Umar ibn al-Jattab entró en Jerusalén de forma pacífica y concedió a sus habitantes el Pacto de Umar, que les garantizaba la seguridad a ellos y a sus iglesias. |
| `aqsa.tl3_year` | 72 AH / 691 CE | 72 H / 691 d. C. |
| `aqsa.tl3_title` | Construction of the Dome of the Rock | Construcción de la Cúpula de la Roca |
| `aqsa.tl3_text` | The Dome of the Rock was completed under Abd al-Malik ibn Marwan, and Al-Qibli Prayer Hall was later built in the Umayyad era. | La Cúpula de la Roca se terminó bajo Abd al-Malik ibn Marwan, y más tarde, en la época omeya, se construyó la sala de oración Al-Qibli. |
| `aqsa.tl4_year` | 492 AH / 1099 CE | 492 H / 1099 d. C. |
| `aqsa.tl4_title` | The Crusader Occupation | La ocupación cruzada |
| `aqsa.tl4_text` | Jerusalem was occupied and the mosque converted into a church and stable, lasting about ninety years. | Jerusalén fue ocupada y la mezquita se convirtió en iglesia y establo durante unos noventa años. |
| `aqsa.tl5_year` | 583 AH / 1187 CE | 583 H / 1187 d. C. |
| `aqsa.tl5_title` | The Liberation by Saladin | La liberación por Saladino |
| `aqsa.tl5_text` | Saladin liberated Jerusalem after the Battle of Hattin, restored the mosque, and installed the minbar of Nur al-Din. | Saladino liberó Jerusalén tras la batalla de Hattin, restauró la mezquita e instaló el minbar de Nur al-Din. |
| `aqsa.tl6_year` | 947 AH / 1541 CE | 947 H / 1541 d. C. |
| `aqsa.tl6_title` | The Ottoman Era | La época otomana |
| `aqsa.tl6_text` | Jerusalem's wall was renewed under Sultan Suleiman the Magnificent, and the Dome of the Rock was faced with tiles. | La muralla de Jerusalén se renovó bajo el sultán Solimán el Magnífico, y la Cúpula de la Roca se revistió de azulejos. |
| `aqsa.tl7_year` | 1967 CE | 1967 d. C. |
| `aqsa.tl7_title` | The Occupation of East Jerusalem | La ocupación de Jerusalén Este |
| `aqsa.tl7_text` | East Jerusalem, containing Al-Aqsa Mosque, was occupied, and the Maghariba Quarter adjoining the Western Wall was demolished. | Jerusalén Este, donde se encuentra la mezquita de Al-Aqsa, fue ocupada, y el barrio de los Magrebíes, junto al Muro Occidental, fue demolido. |
| `aqsa.tl8_year` | 1969 CE | 1969 d. C. |
| `aqsa.tl8_title` | The Mosque Fire | El incendio de la mezquita |
| `aqsa.tl8_text` | Fire was set in Al-Qibli Prayer Hall, consuming the historic minbar of Nur al-Din Zangi, later replaced. | Se provocó un incendio en la sala de oración Al-Qibli que destruyó el histórico minbar de Nur al-Din Zangi, sustituido posteriormente. |
| `aqsa.th1_title` | Repeated Incursions | Incursiones repetidas |
| `aqsa.th1_text` | Settler groups enter via Bab al-Maghariba under armed protection and perform rituals in our courtyards. | Grupos de colonos entran por Bab al-Maghariba bajo protección armada y realizan rituales en nuestras explanadas. |
| `aqsa.th2_title` | Temporal and Spatial Division | División temporal y espacial |
| `aqsa.th2_text` | Attempts to allocate times and spaces inside the mosque to non-Muslims at the expense of worshippers. | Intentos de asignar horarios y espacios dentro de la mezquita a no musulmanes a costa de los fieles. |
| `aqsa.th3_title` | Excavations Beneath the Mosque | Excavaciones bajo la mezquita |
| `aqsa.th3_text` | Tunnels and excavations around and beneath it threaten its foundations and structure. | Los túneles y excavaciones a su alrededor y por debajo amenazan sus cimientos y su estructura. |
| `aqsa.th4_title` | Entry Restrictions and Expulsions | Restricciones de acceso y expulsiones |
| `aqsa.th4_text` | Barring categories of people from access, and expulsion orders against murabitun, staff and guards. | Se impide el acceso a categorías de personas y se dictan órdenes de expulsión contra murabitun, personal y guardias. |
| `aqsa.th5_title` | Restricting Restoration and Maintenance | Restricciones a la restauración y el mantenimiento |
| `aqsa.th5_text` | Obstruction of restoration work inside it, leaving damage in the buildings and arcades. | Se obstaculizan las obras de restauración en su interior, lo que deja daños en los edificios y las arcadas. |
| `aqsa.th6_title` | Emptying the surroundings of their people | Vaciar los alrededores de sus habitantes |
| `aqsa.th6_text` | Taxes and demolition and eviction orders against Old City residents to displace them from the mosque. | Impuestos y órdenes de demolición y desalojo contra los residentes de la Ciudad Vieja para alejarlos de la mezquita. |
| `aqsa.mapQaytbay` | Sabil Qaytbay | Fuente de Qaytbay |
| `cart.cardOnBankPage` | You will enter your card details securely on the bank’s own payment page after you continue. | Introducirás los datos de tu tarjeta de forma segura en la propia página de pago del banco después de continuar. |
| `cart.cardUnavailable` | Card payment is temporarily unavailable. Please use bank transfer. | El pago con tarjeta no está disponible temporalmente. Usa la transferencia bancaria. |
| `common.bookletTagFoundation` | Association Publication | Publicación de la Asociación |
| `common.bookletIsharatSummary` | A reading of the Qur'anic signs concerning the Children of Israel and the qualities of those raised against them, in a plain, foundational style. | Una lectura de las señales coránicas sobre los Hijos de Israel y las cualidades de quienes se alzarán contra ellos, en un estilo sencillo y fundamental. |
| `common.readBooklet` | Read the Booklet | Leer el folleto |
| `common.bookletFormatPdf` | Booklet · PDF | Folleto · PDF |
| `common.bookletLanguageArabic` | In Arabic | En árabe |
| `volunteer.heroTitle` | Volunteer With Us | Hazte voluntario |
| `volunteer.heroSubtitle` | Our field team in Al-Quds and Gaza depends on trusted volunteers. Choose your area and share your time and expertise with us. | Nuestro equipo de campo en Al-Quds y Gaza depende de voluntarios de confianza. Elige tu área y comparte con nosotros tu tiempo y tu experiencia. |
| `volunteer.formTitle` | Volunteering Form | Formulario de voluntariado |
| `volunteer.countryLabel` | Country | País |
| `volunteer.bioLabel` | About Your Experience | Sobre tu experiencia |
| `volunteer.errorValidation` | Check your name and email address before sending. | Revisa tu nombre y tu correo electrónico antes de enviar. |
| `volunteer.receivedNote` | The "{field}" team will review your application and contact you by email shortly. | El equipo de «{field}» revisará tu solicitud y se pondrá en contacto contigo por correo electrónico en breve. |
| `volunteer.track1Title` | Translation | Traducción |
| `volunteer.track1Text` | Translating content and reports between Arabic, Turkish and English. | Traducción de contenidos e informes entre árabe, turco e inglés. |
| `volunteer.track2Title` | Media and Content | Medios y contenido |
| `volunteer.track2Text` | Photography, writing, and running the social media accounts. | Fotografía, redacción y gestión de las redes sociales. |
| `volunteer.track3Title` | Technology | Tecnología |
| `volunteer.track3Text` | Technical support and development for the website and internal systems. | Soporte técnico y desarrollo del sitio web y de los sistemas internos. |
| `volunteer.track4Title` | Remote Support | Apoyo a distancia |
| `volunteer.track4Text` | Administrative and technical work done from anywhere in the world. | Trabajo administrativo y técnico desde cualquier lugar del mundo. |
| `volunteer.track5Title` | Association Representative in Your Country | Representante de la Asociación en tu país |
| `volunteer.track5Text` | Representing the association officially in your country and following up its activities and donors there. | Representar oficialmente a la Asociación en tu país y hacer seguimiento de sus actividades y donantes allí. |
| `Gift.emailOpenCta` | Open your gift | Abre tu regalo |
| `CardGive.hadithSource` | Hadith · Bukhari & Muslim | Hadiz · Bujari y Muslim |
| `ramadan.dollarNotice` | To verify your card we charge only $1 now, counted as a donation to the same projects. Your scheduled donations start in Ramadan as you chose. | Para verificar tu tarjeta solo cobramos ahora 1 $, que cuenta como donación a los mismos proyectos. Tus donaciones programadas empiezan en Ramadán, tal como elegiste. |
| `ramadan.homeBadge` | Ramadan {year} · starts in {days, plural, one {# day} other {# days}} | Ramadán {year} · empieza en {days, plural, one {# día} other {# días}} |
| `ramadan.homeBadgeNow` | Ramadan {year} | Ramadán {year} |
| `ramadan.homeBannerTitle` | Schedule your giving for all of Ramadan | Programa tus donaciones para todo Ramadán |
| `ramadan.homeBannerAccent` | now | ahora |
| `ramadan.homeBannerText` | Choose the days and the amount once; your donation goes out automatically every day after Fajr or before Maghrib. | Elige los días y el importe una sola vez; tu donación se realiza automáticamente cada día después del Fajr o antes del Maghrib. |
| `ramadan.homeStart` | Start scheduling | Empezar a programar |
| `ramadan.homeHow` | How it works | Cómo funciona |
| `ramadan.homeSectionBadge` | New · Ramadan {year} | Nuevo · Ramadán {year} |
| `ramadan.homeSectionTitle` | Ramadan giving, | Donaciones de Ramadán, |
| `ramadan.homeSectionAccent` | scheduled ahead | programadas con antelación |
| `ramadan.homeSectionText` | Plan the whole month's giving in two minutes, and we make each donation on its day. | Planifica las donaciones de todo el mes en dos minutos y nosotros realizamos cada donación en su día. |
| `ramadan.homePoint1` | Choose your days | Elige tus días |
| `ramadan.homePoint1Desc` | All of Ramadan, Fridays, the last ten nights or chosen days | Todo Ramadán, los viernes, las diez últimas noches o los días que elijas |
| `ramadan.homePoint2` | Make it yours | Hazlo a tu manera |
| `ramadan.homePoint2Desc` | Give more on the 27th night or on Fridays | Dona más la noche 27 o los viernes |
| `ramadan.homePoint3` | Given automatically | Donación automática |
| `ramadan.homePoint3Desc` | After Fajr or before Maghrib in your city, for the projects you choose | Después del Fajr o antes del Maghrib en tu ciudad, para los proyectos que elijas |
| `ramadan.homeSectionCta` | Schedule your giving | Programa tus donaciones |
| `ramadan.homeStartsOn` | Ramadan is expected to start on {date} | Se prevé que Ramadán empiece el {date} |
| `ramadan.hadithRef` | Bukhari and Muslim | Bujari y Muslim |
| `ramadan.summaryTitle` | Schedule summary | Resumen de la programación |
| `ramadan.mapTitle` | Donations across the month | Donaciones a lo largo del mes |
| `ramadan.firstCharge` | First donation | Primera donación |
| `ramadan.lastCharge` | Last donation | Última donación |
| `ramadan.completeCardHint` | Enter the card details and CVC and accept the terms to confirm | Introduce los datos de la tarjeta y el CVC y acepta las condiciones para confirmar |
| `ramadan.metaTitle` | Schedule your Ramadan giving | Programa tus donaciones de Ramadán |
| `ramadan.metaDescription` | Set your Ramadan donations for the whole month in advance; they go out automatically on the days and at the times you choose. | Configura con antelación tus donaciones de Ramadán para todo el mes; se realizan automáticamente los días y a las horas que elijas. |
| `ramadan.title` | Ramadan giving schedule | Programación de donaciones de Ramadán |
| `ramadan.previewBadge` | Team preview · not published | Vista previa del equipo · no publicada |
| `ramadan.back` | Back | Atrás |
| `ramadan.stepOf` | Step {step} of {total} · {name} | Paso {step} de {total} · {name} |
| `ramadan.stepsLabel` | Scheduling steps | Pasos de la programación |
| `ramadan.stepDays` | Days | Días |
| `ramadan.stepCalendar` | Calendar | Calendario |
| `ramadan.stepProjects` | Projects | Proyectos |
| `ramadan.stepReview` | Review | Revisión |
| `ramadan.introTitle` | Ramadan giving schedule | Programación de donaciones de Ramadán |
| `ramadan.introBody` | Set your donations for the whole of Ramadan in advance. They are made automatically on the days and at the times you choose, for the projects you select. | Configura con antelación tus donaciones para todo Ramadán. Se realizan automáticamente los días y a las horas que elijas, para los proyectos que selecciones. |
| `ramadan.daysTitle` | Giving days | Días de donación |
| `ramadan.daysHint` | You can combine plans, such as Fridays and the last ten nights | Puedes combinar planes, por ejemplo los viernes y las diez últimas noches |
| `ramadan.plan_all` | All of Ramadan | Todo Ramadán |
| `ramadan.plan_all_desc` | A donation every day of the month | Una donación cada día del mes |
| `ramadan.plan_fridays` | Ramadan Fridays | Los viernes de Ramadán |
| `ramadan.plan_fridays_desc` | Every Friday of the month | Todos los viernes del mes |
| `ramadan.plan_last10` | The last ten nights | Las diez últimas noches |
| `ramadan.plan_last10_desc` | From the 21st to the 30th | Del 21 al 30 |
| `ramadan.plan_witr` | The odd nights | Las noches impares |
| `ramadan.plan_witr_desc` | Nights 21, 23, 25, 27, 29 | Noches 21, 23, 25, 27 y 29 |
| `ramadan.plan_custom` | Choose the days myself on the calendar | Elegir yo los días en el calendario |
| `ramadan.daysCount` | {count, plural, one {# day} other {# days}} | {count, plural, one {# día} other {# días}} |
| `ramadan.amountTitle` | Daily amount | Importe diario |
| `ramadan.otherAmount` | Other amount (USD) | Otro importe (USD) |
| `ramadan.doubleTitle` | Double it in the last ten nights | Duplícalo en las diez últimas noches |
| `ramadan.doubleHint` | Twice the daily amount from 21 to 30 Ramadan | El doble del importe diario del 21 al 30 de Ramadán |
| `ramadan.calendarTitle` | Ramadan {year} calendar | Calendario de Ramadán {year} |
| `ramadan.datesConfirmed` | Dates confirmed by the moon sighting | Fechas confirmadas por el avistamiento de la luna |
| `ramadan.datesEstimated` | Dates are estimated and adjust automatically when the moon is sighted | Las fechas son estimadas y se ajustan automáticamente cuando se aviste la luna |
| `ramadan.clearAll` | Clear all | Borrar todo |
| `ramadan.wd0` | Sa | Sá |
| `ramadan.wd1` | Su | Do |
| `ramadan.wd2` | Mo | Lu |
| `ramadan.wd3` | Tu | Ma |
| `ramadan.wd4` | We | Mi |
| `ramadan.wd5` | Th | Ju |
| `ramadan.wd6` | Fr | Vi |
| `ramadan.dayAria` | Ramadan {day}, {date}, {amount} | {day} de Ramadán, {date}, {amount} |
| `ramadan.notScheduled` | not scheduled | sin programar |
| `ramadan.calendarHint` | Tap any day to add or remove it, or to set its own amount. | Toca cualquier día para añadirlo o quitarlo, o para fijar su propio importe. |
| `ramadan.projectsTitle` | Projects and intention | Proyectos e intención |
| `ramadan.splitNote` | The daily amount is shared equally between {count} projects | El importe diario se reparte a partes iguales entre {count} proyectos |
| `ramadan.intentTitle` | Intention | Intención |
| `ramadan.intent_self` | For myself | Por mí |
| `ramadan.intent_parents` | For my parents | Por mis padres |
| `ramadan.intent_other` | For someone else | Por otra persona |
| `ramadan.onBehalfLabel` | Their name (shown in the confirmation messages) | Su nombre (se muestra en los mensajes de confirmación) |
| `ramadan.timeTitle` | Daily donation time | Hora de la donación diaria |
| `ramadan.slot_fajr` | After Fajr | Después del Fajr |
| `ramadan.slot_maghrib` | Before Maghrib | Antes del Maghrib |
| `ramadan.timeNote` | In your city's local time ({city}); Fajr and Maghrib are calculated each day | En la hora local de tu ciudad ({city}); el Fajr y el Maghrib se calculan cada día |
| `ramadan.remindTitle` | WhatsApp message with each donation | Mensaje de WhatsApp con cada donación |
| `ramadan.remindHint` | A confirmation for each donation and a final report at the end of the month | Una confirmación por cada donación y un informe final al terminar el mes |
| `ramadan.reviewTitle` | Review your schedule | Revisa tu programación |
| `ramadan.totalLabel` | Total scheduled donations | Total de donaciones programadas |
| `ramadan.mapAria` | Donations scheduled on {count} of 30 days | Donaciones programadas en {count} de 30 días |
| `ramadan.rDays` | Days | Días |
| `ramadan.rDaily` | Daily amount | Importe diario |
| `ramadan.rProject` | Project | Proyecto |
| `ramadan.rProjects` | Projects | Proyectos |
| `ramadan.edit` | Edit | Editar |
| `ramadan.signInToConfirm` | Sign in to confirm the schedule | Inicia sesión para confirmar la programación |
| `ramadan.cardTitle` | Donation card | Tarjeta de donación |
| `ramadan.cardHint` | Your bank will confirm the card with a code by text message. Nothing is charged now; charges start on your first chosen day. | Tu banco confirmará la tarjeta con un código por SMS. No se cobra nada ahora; los cargos empiezan el primer día que hayas elegido. |
| `ramadan.consent` | I agree to a $1 charge now to verify my card, then to my scheduled donations ({count} days, {total} in total) being charged to this card on their days. | Acepto un cargo de 1 $ ahora para verificar mi tarjeta y, después, que mis donaciones programadas ({count} días, {total} en total) se carguen a esta tarjeta en sus días. |
| `ramadan.errorGeneric` | We could not complete the schedule. Check the card details and try again. | No hemos podido completar la programación. Revisa los datos de la tarjeta e inténtalo de nuevo. |
| `ramadan.errorProjects` | One of the chosen projects is no longer available. Please review your projects. | Uno de los proyectos elegidos ya no está disponible. Revisa tus proyectos. |
| `ramadan.barCaption` | {count, plural, one {# day} other {# days}} · total | {count, plural, one {# día} other {# días}} · total |
| `ramadan.next` | Next | Siguiente |
| `ramadan.confirm` | Confirm schedule | Confirmar programación |
| `ramadan.close` | Close | Cerrar |
| `ramadan.dayTitle` | Ramadan {day} | {day} de Ramadán |
| `ramadan.friday` | Friday | Viernes |
| `ramadan.witrNight` | Odd night | Noche impar |
| `ramadan.hint27` | Laylat al-Qadr is sought in the odd nights of the last ten; many donors give more on the 27th night. | La Noche del Decreto (Laylat al-Qadr) se busca en las noches impares de las diez últimas; muchos donantes dan más la noche 27. |
| `ramadan.removeDay` | Remove day | Quitar día |
| `ramadan.cancel` | Cancel | Cancelar |
| `ramadan.saveDay` | Save day | Guardar día |
| `ramadan.successTitle` | Your Ramadan giving is scheduled | Tus donaciones de Ramadán están programadas |
| `ramadan.successBody` | Your card was confirmed without any charge. Your donations will go out on their dates; you will find the schedule in your account. | Tu tarjeta se ha confirmado sin ningún cargo. Tus donaciones se realizarán en sus fechas; encontrarás la programación en tu cuenta. |
| `ramadan.successCta` | View my schedule | Ver mi programación |
| `ramadan.failedTitle` | The schedule was not completed | La programación no se completó |
| `ramadan.failedBody` | The bank did not confirm the card and nothing was charged. You can try again. | El banco no confirmó la tarjeta y no se ha cobrado nada. Puedes intentarlo de nuevo. |
| `ramadan.failedCta` | Try again | Intentar de nuevo |
| `giftPage.metaTitle` | Gift a charity to someone you love | Regala una sadaqa a alguien a quien quieres |
| `giftPage.metaDescription` | A donation in the name of someone you love, with the intention you choose and a designed card sent by WhatsApp or email, with a certificate in their name. | Una donación en nombre de alguien a quien quieres, con la intención que elijas y una tarjeta diseñada enviada por WhatsApp o correo electrónico, con un certificado a su nombre. |
| `giftPage.title` | Gift a charity to someone you love | Regala una sadaqa a alguien a quien quieres |
| `giftPage.badge` | Gifts | Regalos |
| `giftPage.heroTitle` | A donation in their name, and a card that lasts | Una donación en su nombre y una tarjeta que perdura |
| `giftPage.heroSub` | For a joy, a prayer for recovery, or an ongoing charity for a loved one who passed: choose the intention and value, we suggest the right gift, then you design its card and it reaches them with a message and a certificate in their name. | Por una alegría, como súplica por una recuperación o como sadaqa continua por un ser querido que falleció: elige la intención y el valor, te sugerimos el regalo adecuado, luego diseñas su tarjeta y le llega con un mensaje y un certificado a su nombre. |
| `giftPage.stepOf` | Step {n} of 4 · {name} | Paso {n} de 4 · {name} |
| `giftPage.stepsLabel` | Gift steps | Pasos del regalo |
| `giftPage.steps.intention` | Intention | Intención |
| `giftPage.steps.gift` | Gift | Regalo |
| `giftPage.steps.card` | Card | Tarjeta |
| `giftPage.steps.send` | Delivery | Envío |
| `giftPage.back` | Back | Atrás |
| `giftPage.next` | Next | Siguiente |
| `giftPage.payAndSend` | Continue to payment | Continuar al pago |
| `giftPage.intentionTitle` | What is your intention? | ¿Cuál es tu intención? |
| `giftPage.intentionSub` | Choose your intention and the gift's value; we then suggest the right gift. | Elige tu intención y el valor del regalo; después te sugerimos el regalo adecuado. |
| `giftPage.occasions.ramadan.label` | Ramadan | Ramadán |
| `giftPage.occasions.ramadan.head` | Ramadan Kareem | Ramadán Karim |
| `giftPage.occasions.ramadan.msg1` | I gave this charity for you this Ramadan. May Allah accept our good deeds. | He dado esta sadaqa por ti este Ramadán. Que Allah acepte nuestras buenas obras. |
| `giftPage.occasions.ramadan.msg2` | May Allah fill your Ramadan with light and accept your fasting and prayers. | Que Allah llene tu Ramadán de luz y acepte tu ayuno y tus oraciones. |
| `giftPage.occasions.eid.msg1` | Eid Mubarak! I gave a charity for you this Eid; may all your days be joyful. | ¡Eid Mubarak! He dado una sadaqa por ti en este Eid; que todos tus días estén llenos de alegría. |
| `giftPage.occasions.eid.msg2` | May Allah accept from us and from you, and bring it back with blessings. | Que Allah lo acepte de nosotros y de ti, y que vuelva a llegar con bendiciones. |
| `giftPage.occasions.baby.label` | New baby | Nuevo bebé |
| `giftPage.occasions.baby.head` | Congratulations on the baby | Enhorabuena por el bebé |
| `giftPage.occasions.baby.msg1` | May you be blessed in the gift you were given, thank the Giver, and see the child grow in goodness. | Que seas bendecido en el regalo que se te ha concedido, que agradezcas al Dador y que veas al niño crecer en el bien. |
| `giftPage.occasions.baby.msg2` | May Allah make the child the joy of your eyes and raise them well. | Que Allah haga del niño la alegría de tus ojos y le dé una buena crianza. |
| `giftPage.occasions.wedding.label` | Wedding | Boda |
| `giftPage.occasions.wedding.msg1` | May Allah bless you both and unite you in goodness. | Que Allah os bendiga a ambos y os una en el bien. |
| `giftPage.occasions.wedding.msg2` | May Allah fill your home with love and mercy. | Que Allah llene vuestro hogar de amor y misericordia. |
| `giftPage.occasions.recovery.label` | For recovery | Por una recuperación |
| `giftPage.occasions.recovery.head` | Get well soon | Que te mejores pronto |
| `giftPage.occasions.recovery.msg1` | No harm, a purification, God willing. I gave a charity for your quick recovery. | No es nada, es una purificación, si Allah quiere. He dado una sadaqa por tu pronta recuperación. |
| `giftPage.occasions.recovery.msg2` | I ask Allah the Almighty, Lord of the Mighty Throne, to cure you. | Pido a Allah, el Grandioso, Señor del Trono Grandioso, que te cure. |
| `giftPage.occasions.success.label` | Success | Éxito |
| `giftPage.occasions.success.head` | Congratulations | Enhorabuena |
| `giftPage.occasions.success.msg1` | Congratulations on your success! I gave a charity in thanks to Allah, and to greater successes. | ¡Enhorabuena por tu éxito! He dado una sadaqa en agradecimiento a Allah, y por éxitos aún mayores. |
| `giftPage.occasions.success.msg2` | May Allah grant you success and make your knowledge of benefit to you and to others. | Que Allah te conceda el éxito y haga que tu conocimiento te beneficie a ti y a los demás. |
| `giftPage.occasions.hajj.label` | Hajj & Umrah | Hajj y Umrah |
| `giftPage.occasions.hajj.head` | May Allah accept it | Que Allah lo acepte |
| `giftPage.occasions.hajj.msg1` | May your Hajj be accepted, your efforts rewarded and your sins forgiven. | Que tu Hajj sea aceptado, tu esfuerzo recompensado y tus pecados perdonados. |
| `giftPage.occasions.hajj.msg2` | May Allah accept your worship and bring you back safely. | Que Allah acepte tu adoración y te haga volver sano y salvo. |
| `giftPage.occasions.memory.label` | For a loved one who passed | Por un ser querido que falleció |
| `giftPage.occasions.memory.head` | Ongoing charity | Sadaqa continua |
| `giftPage.occasions.memory.msg1` | O Allah, forgive and have mercy on them, and make this charity a light for them. | Oh Allah, perdónale y ten misericordia de él, y haz de esta sadaqa una luz para él. |
| `giftPage.occasions.memory.msg2` | O Allah, make their grave a garden of Paradise and grant them the reward of this charity. | Oh Allah, haz de su tumba un jardín del Paraíso y concédele la recompensa de esta sadaqa. |
| `giftPage.occasions.none.label` | With love and appreciation | Con cariño y aprecio |
| `giftPage.occasions.none.head` | A gift of goodness | Un regalo de bien |
| `giftPage.occasions.none.msg1` | I wanted to gift you the reward of this charity; may Allah accept it from us both. | Quería regalarte la recompensa de esta sadaqa; que Allah nos la acepte a los dos. |
| `giftPage.occasions.none.msg2` | Because you are dear to me, I gave a charity whose reward lasts. | Porque me eres querido, he dado una sadaqa cuya recompensa perdura. |
| `giftPage.valueTitle` | Gift value | Valor del regalo |
| `giftPage.otherValue` | Other value (USD) | Otro valor (USD) |
| `giftPage.giftTitle` | Choose the gift | Elige el regalo |
| `giftPage.suggestedFor` | Best for {intention} | Ideal para {intention} |
| `giftPage.otherGifts` | Other gifts | Otros regalos |
| `giftPage.allGifts` | Gifts | Regalos |
| `giftPage.waqfShare` | Waqf share | Participación de waqf |
| `giftPage.waqfShareNote` | In the endowments of Jerusalem; its reward continues as long as the waqf | En los awqaf de Jerusalén; su recompensa continúa mientras dure el waqf |
| `giftPage.waqfMeter` | Waqf metre | Metro de waqf |
| `giftPage.waqfMeterNote` | A full metre in an endowment in Jerusalem | Un metro completo en un waqf de Jerusalén |
| `giftPage.perShare` | share | participación |
| `giftPage.perMeter` | metre | metro |
| `giftPage.badgeWaqf` | Waqf certificate | Certificado de waqf |
| `giftPage.badgeGift` | Gift certificate | Certificado de regalo |
| `giftPage.openName` | A donation at the value you choose | Una donación del valor que elijas |
| `giftPage.openNote` | Spent where the need is greatest | Se destina donde más se necesita |
| `giftPage.openShort` | A donation in their name | Una donación en su nombre |
| `giftPage.pickGift` | Choose the gift | Elige el regalo |
| `giftPage.waqfAdjusted` | Waqf comes in shares and metres: your {value} becomes {total} ({count} {unit}), and the certificate is issued for that number. | El waqf se da en participaciones y metros: tus {value} pasan a ser {total} ({count} {unit}), y el certificado se emite por esa cantidad. |
| `giftPage.cardTitle` | Design the card | Diseña la tarjeta |
| `giftPage.tabsLabel` | Customisation | Personalización |
| `giftPage.tabs.design` | Design | Diseño |
| `giftPage.tabs.text` | Text | Texto |
| `giftPage.tabs.names` | Names | Nombres |
| `giftPage.front` | Front | Anverso |
| `giftPage.backSide` | Back | Reverso |
| `giftPage.sidesLabel` | Card sides | Caras de la tarjeta |
| `giftPage.themesLabel` | Card design | Diseño de la tarjeta |
| `giftPage.themes.dome` | Dome | Cúpula |
| `giftPage.themes.night` | Crescent | Media luna |
| `giftPage.themes.ivory` | Ivory | Marfil |
| `giftPage.themes.arabesque` | Arabesque | Arabesco |
| `giftPage.themes.calm` | Calm | Sereno |
| `giftPage.color` | Colour | Color |
| `giftPage.colorN` | Colour {n} | Color {n} |
| `giftPage.layout` | Layout | Disposición |
| `giftPage.layouts.classic` | Classic | Clásica |
| `giftPage.layouts.center` | Centred | Centrada |
| `giftPage.layouts.minimal` | Simple | Sencilla |
| `giftPage.pattern` | Background pattern | Motivo de fondo |
| `giftPage.showLogo` | Burak Foundation logo | Logotipo de la Fundación Burak |
| `giftPage.showSeal` | Burak Foundation seal | Sello de la Fundación Burak |
| `giftPage.headlineTitle` | Headline | Titular |
| `giftPage.headlineOwn` | My own headline | Mi propio titular |
| `giftPage.headlinePlaceholder` | e.g. To my dear mother | p. ej., Para mi querida madre |
| `giftPage.font` | Font | Tipografía |
| `giftPage.fonts.modern` | Modern | Moderna |
| `giftPage.size` | Size | Tamaño |
| `giftPage.sizes.s` | Small | Pequeño |
| `giftPage.sizes.m` | Medium | Mediano |
| `giftPage.sizes.l` | Large | Grande |
| `giftPage.readyMessage` | A ready message for the intention | Un mensaje listo para la intención |
| `giftPage.writeMessage` | Or write your own | O escribe el tuyo |
| `giftPage.toWhom` | To whom? | ¿Para quién? |
| `giftPage.namePlaceholder` | Name | Nombre |
| `giftPage.recipientN` | Recipient {n} | Destinatario {n} |
| `giftPage.remove` | Remove | Quitar |
| `giftPage.addRecipient` | + Gift another person with the same card | + Regalar a otra persona con la misma tarjeta |
| `giftPage.signature` | Signature | Firma |
| `giftPage.signaturePlaceholder` | e.g. your son Ahmad | p. ej., tu hijo Ahmad |
| `giftPage.showAmount` | Show the gift's value on the back of the card and in the message | Mostrar el valor del regalo en el reverso de la tarjeta y en el mensaje |
| `giftPage.sendTitle` | How and when should it arrive? | ¿Cómo y cuándo debe llegar? |
| `giftPage.chooseChannels` | Choose one way or both | Elige una forma o ambas |
| `giftPage.channelsLabel` | Delivery methods | Métodos de envío |
| `giftPage.whatsappNote` | A message with a link to the card | Un mensaje con un enlace a la tarjeta |
| `giftPage.email` | Email | Correo electrónico |
| `giftPage.emailNote` | With the card and the certificate | Con la tarjeta y el certificado |
| `giftPage.whatsappNumber` | WhatsApp number with country code | Número de WhatsApp con prefijo del país |
| `giftPage.emailLabel` | Email | Correo electrónico |
| `giftPage.whenTitle` | When should it arrive? | ¿Cuándo debe llegar? |
| `giftPage.whenLabel` | Delivery time | Momento del envío |
| `giftPage.whenNow` | As soon as I pay | En cuanto pague |
| `giftPage.whenDate` | On a date and time I choose | En la fecha y hora que yo elija |
| `giftPage.date` | Date | Fecha |
| `giftPage.time` | Time | Hora |
| `giftPage.whenNote` | In your own time ({zone}) | En tu hora local ({zone}) |
| `giftPage.anonymous` | Gift as "A well-wisher" | Regalar como «Un benefactor» |
| `giftPage.anonymousNote` | Your name and signature are not shown | No se muestran tu nombre ni tu firma |
| `giftPage.anonymousName` | A well-wisher | Un benefactor |
| `giftPage.review.intention` | Intention | Intención |
| `giftPage.review.gift` | Gift | Regalo |
| `giftPage.review.to` | To | Para |
| `giftPage.review.delivery` | Delivery | Envío |
| `giftPage.review.each` | Per person | Por persona |
| `giftPage.totalFor` | Total for {n} people | Total para {n} personas |
| `giftPage.giftValue` | Gift value | Valor del regalo |
| `giftPage.cardKicker` | A gift of goodness from Burak Foundation | Un regalo de bien de la Fundación Burak |
| `giftPage.memoryKicker` | To Allah we belong and to Him we return | De Allah venimos y a Él volveremos |
| `giftPage.cardTo` | To: | Para: |
| `giftPage.cardFrom` | From: | De: |
| `giftPage.cardWishes` | With sincere prayers | Con sinceras súplicas |
| `giftPage.aboutGift` | About this gift | Sobre este regalo |
| `giftPage.valueLine` | Value: {amount} | Valor: {amount} |
| `giftPage.backNote` | It reaches its purpose in full; they receive a message and a gift certificate in their name. | Llega íntegro a su destino; la persona recibe un mensaje y un certificado de regalo a su nombre. |
| `giftPage.backNoteWaqf` | A waqf in their name in Jerusalem, its reward continuing for them; they receive the waqf certificate in their name. | Un waqf a su nombre en Jerusalén, cuya recompensa sigue llegándole; recibe el certificado de waqf a su nombre. |
| `giftPage.backNumber` | The gift number is issued once it is complete | El número del regalo se emite una vez completado |
| `giftPage.recipientFallback` | Recipient's name | Nombre del destinatario |
| `giftPage.andOthers` | {name} and {n} others | {name} y {n} más |
| `giftPage.logoAlt` | Burak Foundation | Fundación Burak |
| `giftPage.sealAlt` | Burak Foundation seal | Sello de la Fundación Burak |
| `giftPage.preview` | Admin preview: the page is hidden from visitors until it is enabled in the dashboard. | Vista previa de administración: la página está oculta para los visitantes hasta que se active en el panel. |
| `giftPage.notConfigured` | The page's gifts are not set yet. Add them in the dashboard → Gift page settings. | Aún no se han configurado los regalos de la página. Añádelos en el panel → Ajustes de la página de regalos. |
| `giftPage.openMetaTitle` | You have a gift \| Burak Foundation | Tienes un regalo \| Fundación Burak |
| `giftPage.openHello` | {name}, you have a gift | {name}, tienes un regalo |
| `giftPage.openFrom` | {name} gave a donation in your name through Burak Foundation | {name} ha hecho una donación en tu nombre a través de la Fundación Burak |
| `giftPage.openButton` | Open the gift | Abrir el regalo |
| `giftPage.openCert` | Your gift certificate | Tu certificado de regalo |
| `giftPage.openCertWaqf` | Your waqf certificate | Tu certificado de waqf |
| `giftPage.openProject` | See its impact | Ver su impacto |
| `giftPage.openGiftBack` | Give a gift too | Haz tú también un regalo |
| `giftPage.openNotYet` | Your gift is on its way and will reach you on time. | Tu regalo está en camino y te llegará a tiempo. |
| `giftPage.errors.amount` | Choose the gift's value | Elige el valor del regalo |
| `giftPage.errors.gift` | Choose the gift | Elige el regalo |
| `giftPage.errors.name` | Write the recipient's name | Escribe el nombre del destinatario |
| `giftPage.errors.channel` | Choose WhatsApp, email or both | Elige WhatsApp, correo electrónico o ambos |
| `giftPage.errors.phone` | {name}'s WhatsApp number is not valid; include the country code | El número de WhatsApp de {name} no es válido; incluye el prefijo del país |
| `giftPage.errors.email` | {name}'s email address is not valid | La dirección de correo electrónico de {name} no es válida |
| `giftPage.errors.date` | Choose a time at least 5 minutes from now and within a year | Elige una hora al menos 5 minutos a partir de ahora y dentro de un año |
| `giftPage.errors.generic` | The gift could not be added to the basket. Check the details and try again. | No se ha podido añadir el regalo a la cesta. Revisa los datos e inténtalo de nuevo. |

</details>

### Portuguese (pt): 568 strings

Points to check first:

- European Portuguese, as in the rest of pt.json (donativo, contacto, equipa, palavra-passe, Ramadão, telemóvel).
- `ramadan.wd0`–`wd6`: three-letter Sáb/Dom/Seg/Ter/Qua/Qui/Sex (English uses two letters); check they fit the calendar cells.
- `ramadan.homeBadge`: reworded as "começa {days, plural, one {dentro de # dia} …}".
- `aqsa.minbarSaladinName`: "(Saladino)" added after "Salah al-Din Yusuf".
- `giftPage.occasions.ramadan.head`: "Ramadão Kareem".
- `ramadan.dollarNotice` / `ramadan.consent`: "$1" written as "1 $".
- `Profile.password.strengthOk`: "OK" → "Razoável"; `zakat.unitGram`: "G" → "g".
- `common.bookletIsharatSummary`: ambiguous English ("those raised against them"); rendered as "aqueles que são enviados contra eles".

<details><summary>All strings</summary>

| Key | English | pt |
|---|---|---|
| `DonationFailed.reassurance` | You haven't been charged for the attempt. Let's get this fixed. | Não lhe foi cobrado nada por esta tentativa. Vamos resolver isto. |
| `DonationFailed.loading` | Looking up your donation… | A procurar o seu donativo… |
| `DonationFailed.severitySoft` | Card issue | Problema com o cartão |
| `DonationFailed.severityHard` | Bank declined | Recusado pelo banco |
| `DonationFailed.howToFixTitle` | How to fix it | Como resolver |
| `DonationFailed.rawMessageToggle` | Technical details from the bank | Detalhes técnicos do banco |
| `DonationFailed.rawCodeLabel` | Code | Código |
| `DonationFailed.retry.title` | Try this donation again | Tente este donativo novamente |
| `DonationFailed.retry.description` | One tap retries the exact same donation through our secure checkout  no need to re-enter the details. | Com um toque, repetimos exatamente o mesmo donativo através do nosso pagamento seguro  sem ter de introduzir novamente os dados. |
| `DonationFailed.retry.cta` | Retry donation now | Repetir o donativo agora |
| `DonationFailed.retry.ctaMonthly` | Continue to monthly checkout | Continuar para o pagamento mensal |
| `DonationFailed.retry.amountLabel` | Amount | Valor |
| `DonationFailed.retry.perMonth` | / month | / mês |
| `DonationFailed.retry.moreItems` | +{count} more project(s) | +{count} projeto(s) adicional(is) |
| `DonationFailed.retry.monthly` | Monthly | Mensal |
| `DonationFailed.retry.oneTime` | One-time | Único |
| `DonationFailed.retry.securedBy` | Secure checkout powered by Stripe. | Pagamento seguro processado pela Stripe. |
| `DonationFailed.retry.failed` | We couldn't restart your donation. Please try again or use the bank transfer below. | Não foi possível reiniciar o seu donativo. Tente novamente ou utilize a transferência bancária abaixo. |
| `DonationFailed.retry.payforHint` | Please re-enter your card on the campaign page to complete the donation. | Introduza novamente o seu cartão na página da campanha para concluir o donativo. |
| `DonationFailed.noDonation.title` | Pick a project to support | Escolha um projeto para apoiar |
| `DonationFailed.noDonation.description` | We couldn't find the failed donation. You can start a new donation from any of our projects. | Não encontrámos o donativo falhado. Pode iniciar um novo donativo a partir de qualquer um dos nossos projetos. |
| `DonationFailed.noDonation.cta` | Browse projects | Ver projetos |
| `DonationFailed.errors.commonTips.tipRetry` | Try the same card again  temporary errors usually clear within a few minutes. | Tente novamente com o mesmo cartão  os erros temporários costumam resolver-se em poucos minutos. |
| `DonationFailed.errors.commonTips.tipCheckBalance` | Make sure your card has enough balance for the donation amount. | Certifique-se de que o seu cartão tem saldo suficiente para o valor do donativo. |
| `DonationFailed.errors.commonTips.tipUseAnotherCard` | Try a different card or payment method. | Experimente outro cartão ou outro método de pagamento. |
| `DonationFailed.errors.commonTips.tipContactBank` | Call your bank to ask why the payment was blocked. | Ligue para o seu banco e pergunte por que motivo o pagamento foi bloqueado. |
| `DonationFailed.errors.commonTips.tipUseTransfer` | Use the bank transfer option below  it always works. | Utilize a opção de transferência bancária abaixo  funciona sempre. |
| `DonationFailed.errors.insufficientFunds.title` | Insufficient funds | Saldo insuficiente |
| `DonationFailed.errors.insufficientFunds.reason` | Your bank reported that the card doesn't have enough balance to complete this donation. | O seu banco informou que o cartão não tem saldo suficiente para concluir este donativo. |
| `DonationFailed.errors.insufficientFunds.fix` | Top up your card, lower the donation amount, or try a different card. | Carregue o seu cartão, reduza o valor do donativo ou experimente outro cartão. |
| `DonationFailed.errors.cardDeclined.title` | Your bank declined the card | O seu banco recusou o cartão |
| `DonationFailed.errors.cardDeclined.reason` | Your card issuer refused this transaction. This is the bank's call, not ours  they don't always share the exact reason. | O emissor do seu cartão recusou esta transação. A decisão é do banco, não nossa  e nem sempre indicam o motivo exato. |
| `DonationFailed.errors.cardDeclined.fix` | Try another card, or contact your bank to find out why it was blocked. | Experimente outro cartão ou contacte o seu banco para saber por que foi bloqueado. |
| `DonationFailed.errors.expiredCard.title` | The card has expired | O cartão expirou |
| `DonationFailed.errors.expiredCard.reason` | The card you used is past its expiry date. Banks won't process payments on expired cards. | O cartão que utilizou já passou a data de validade. Os bancos não processam pagamentos com cartões expirados. |
| `DonationFailed.errors.expiredCard.fix` | Switch to a valid card. Your bank can issue a replacement if needed. | Utilize um cartão válido. O seu banco pode emitir um cartão de substituição, se necessário. |
| `DonationFailed.errors.invalidCvc.title` | The security code (CVV) was wrong | O código de segurança (CVV) estava errado |
| `DonationFailed.errors.invalidCvc.reason` | The 3- or 4-digit CVV/CVC didn't match what your bank has on file. | O CVV/CVC de 3 ou 4 dígitos não corresponde ao que o seu banco tem registado. |
| `DonationFailed.errors.invalidCvc.fix` | Double-check the security code on the back of your card and try again. | Verifique o código de segurança no verso do seu cartão e tente novamente. |
| `DonationFailed.errors.incorrectNumber.title` | The card number looks wrong | O número do cartão parece estar errado |
| `DonationFailed.errors.incorrectNumber.reason` | The card number we sent didn't match a valid card at your bank. | O número do cartão que enviámos não corresponde a um cartão válido no seu banco. |
| `DonationFailed.errors.incorrectNumber.fix` | Re-enter the 16-digit card number carefully and try again. | Introduza novamente, com atenção, o número do cartão de 16 dígitos e tente outra vez. |
| `DonationFailed.errors.lostOrStolen.title` | Card reported lost or stolen | Cartão declarado perdido ou roubado |
| `DonationFailed.errors.lostOrStolen.reason` | Your bank flagged this card as lost or stolen and won't allow new payments on it. | O seu banco assinalou este cartão como perdido ou roubado e não permite novos pagamentos com ele. |
| `DonationFailed.errors.lostOrStolen.fix` | Contact your bank for a replacement, then try a different card here. | Contacte o seu banco para obter um cartão de substituição e, entretanto, experimente outro cartão aqui. |
| `DonationFailed.errors.doNotHonor.title` | Generic decline by your bank | Recusa genérica do seu banco |
| `DonationFailed.errors.doNotHonor.reason` | Your bank refused the transaction without telling us exactly why. This is often a fraud-prevention block on cross-border donations. | O seu banco recusou a transação sem nos dizer exatamente porquê. Muitas vezes trata-se de um bloqueio antifraude em donativos internacionais. |
| `DonationFailed.errors.doNotHonor.fix` | Call the number on the back of your card and ask them to approve this charity donation, then retry. | Ligue para o número no verso do seu cartão, peça que aprovem este donativo de beneficência e tente novamente. |
| `DonationFailed.errors.limitExceeded.title` | Daily or monthly limit reached | Limite diário ou mensal atingido |
| `DonationFailed.errors.limitExceeded.reason` | Your card's daily spend limit or transaction count for the month has been exceeded. | Foi ultrapassado o limite diário de gastos do seu cartão ou o número de transações do mês. |
| `DonationFailed.errors.limitExceeded.fix` | Lower the donation amount, wait until tomorrow, or try a different card. | Reduza o valor do donativo, aguarde até amanhã ou experimente outro cartão. |
| `DonationFailed.errors.currencyNotSupported.title` | Currency not supported by your card | Moeda não suportada pelo seu cartão |
| `DonationFailed.errors.currencyNotSupported.reason` | Your card can't process payments in the donation currency. | O seu cartão não consegue processar pagamentos na moeda do donativo. |
| `DonationFailed.errors.currencyNotSupported.fix` | Switch the currency from the top-right of the site, or use a card that supports international payments. | Mude a moeda no canto superior direito do site ou utilize um cartão que aceite pagamentos internacionais. |
| `DonationFailed.errors.authenticationFailed.title` | 3-D Secure check failed | A verificação 3-D Secure falhou |
| `DonationFailed.errors.authenticationFailed.reason` | Your bank's 3-D Secure verification didn't go through. This usually means the SMS/app code was wrong or timed out. | A verificação 3-D Secure do seu banco não foi concluída. Normalmente significa que o código por SMS/aplicação estava errado ou expirou. |
| `DonationFailed.errors.authenticationFailed.fix` | Make sure your phone is reachable, then retry. Have the bank's 3DS app ready before you tap retry. | Certifique-se de que o seu telemóvel está contactável e tente novamente. Tenha a aplicação 3DS do banco pronta antes de tocar em repetir. |
| `DonationFailed.errors.processingError.title` | Temporary processing error | Erro temporário de processamento |
| `DonationFailed.errors.processingError.reason` | The payment didn't go through, but it's not a problem with your card  something on the bank's side glitched. | O pagamento não foi concluído, mas o problema não é do seu cartão  houve uma falha do lado do banco. |
| `DonationFailed.errors.processingError.fix` | Wait a minute and retry. Most processing errors clear by themselves. | Aguarde um minuto e tente novamente. A maioria dos erros de processamento resolve-se sozinha. |
| `DonationFailed.errors.networkError.title` | Connection problem | Problema de ligação |
| `DonationFailed.errors.networkError.reason` | We couldn't reach the bank to process the payment. This is almost always a transient network issue. | Não conseguimos contactar o banco para processar o pagamento. Trata-se quase sempre de uma falha de rede passageira. |
| `DonationFailed.errors.networkError.fix` | Check your internet connection, then retry. The exact same card will most likely succeed. | Verifique a sua ligação à Internet e tente novamente. O mesmo cartão deverá funcionar. |
| `DonationFailed.errors.issuerUnavailable.title` | Your bank's system is unavailable | O sistema do seu banco está indisponível |
| `DonationFailed.errors.issuerUnavailable.reason` | Your card issuer's payment system is temporarily down or unreachable. | O sistema de pagamentos do emissor do seu cartão está temporariamente em baixo ou inacessível. |
| `DonationFailed.errors.issuerUnavailable.fix` | Wait a few minutes and try again, or use a different card from another bank. | Aguarde alguns minutos e tente novamente, ou utilize um cartão de outro banco. |
| `DonationFailed.errors.fraudSuspected.title` | Blocked as suspected fraud | Bloqueado por suspeita de fraude |
| `DonationFailed.errors.fraudSuspected.reason` | Your bank's fraud system flagged the donation. Charity donations from a new merchant can trigger this  it's a false positive most of the time. | O sistema antifraude do seu banco assinalou o donativo. Donativos de beneficência a um comerciante novo podem provocar isto  na maioria das vezes é um falso positivo. |
| `DonationFailed.errors.fraudSuspected.fix` | Call the number on the back of your card, confirm it's really you, and ask them to whitelist this merchant. | Ligue para o número no verso do seu cartão, confirme que é mesmo você e peça que autorizem este comerciante. |
| `DonationFailed.errors.generic.title` | Payment didn't go through | O pagamento não foi concluído |
| `DonationFailed.errors.generic.reason` | Something stopped the payment from completing. We weren't given a specific reason. | Algo impediu a conclusão do pagamento. Não nos foi indicado um motivo específico. |
| `DonationFailed.errors.generic.fix` | Try again, switch to a different card, or use the bank transfer option below. | Tente novamente, mude para outro cartão ou utilize a opção de transferência bancária abaixo. |
| `CartSheet.item` | item | artigo |
| `Profile.nav.settingsDesc` | Security, password and notification preferences | Segurança, palavra-passe e preferências de notificação |
| `Profile.toast.notificationsUpdated` | Notification preferences saved | Preferências de notificação guardadas |
| `Profile.account.namePlaceholder` | Your name | O seu nome |
| `Profile.account.addressTitle` | Address | Morada |
| `Profile.settings.securityTitle` | Security & password | Segurança e palavra-passe |
| `Profile.donations.status` | Status | Estado |
| `Profile.support.newTitle` | Open a support request | Abrir um pedido de apoio |
| `Profile.support.newSubtitle` | Our team will get back to you by email. | A nossa equipa responder-lhe-á por e-mail. |
| `Profile.support.subjectLabel` | Topic | Assunto |
| `Profile.support.bodyLabel` | Your message | A sua mensagem |
| `Profile.support.bodyPlaceholder` | Tell us what's going on… | Conte-nos o que se passa… |
| `Profile.support.bodyHint` | {remaining} characters remaining | {remaining} caracteres restantes |
| `Profile.support.submit` | Send request | Enviar pedido |
| `Profile.support.sent` | Your message was sent | A sua mensagem foi enviada |
| `Profile.support.failed` | Could not send your message | Não foi possível enviar a sua mensagem |
| `Profile.support.errorMin` | Message must be at least 3 characters | A mensagem deve ter pelo menos 3 caracteres |
| `Profile.support.historyTitle` | Your previous requests | Os seus pedidos anteriores |
| `Profile.support.historySubtitle` | The last 50 messages you've sent through this form. | As últimas 50 mensagens que enviou através deste formulário. |
| `Profile.support.historyEmpty` | You haven't sent any support messages yet. | Ainda não enviou nenhuma mensagem de apoio. |
| `Profile.support.subjects.COMPLAINT` | Complaint | Reclamação |
| `Profile.support.subjects.DONATION_ISSUE` | Donation issue | Problema com um donativo |
| `Profile.support.subjects.CAMPAIGN_SUPPORT` | Project / campaign question | Questão sobre um projeto / campanha |
| `Profile.support.subjects.PARTNERSHIP` | Partnership | Parceria |
| `Profile.support.subjects.VOLUNTEERING` | Volunteering | Voluntariado |
| `Profile.support.subjects.GENERAL` | General | Geral |
| `Profile.avatar.change` | Change photo | Alterar fotografia |
| `Profile.avatar.remove` | Remove photo | Remover fotografia |
| `Profile.avatar.updated` | Profile photo updated | Fotografia de perfil atualizada |
| `Profile.avatar.removed` | Profile photo removed | Fotografia de perfil removida |
| `Profile.avatar.failed` | Could not update your photo | Não foi possível atualizar a sua fotografia |
| `Profile.avatar.notImage` | Please pick an image file | Escolha um ficheiro de imagem |
| `Profile.avatar.tooLarge` | Image must be smaller than 2 MB | A imagem deve ter menos de 2 MB |
| `Profile.countryPicker.title` | Choose your country | Escolha o seu país |
| `Profile.countryPicker.search` | Search countries… | Pesquisar países… |
| `Profile.countryPicker.noResults` | No countries match your search | Nenhum país corresponde à sua pesquisa |
| `Profile.countryPicker.none` | Not specified | Não especificado |
| `Profile.password.label` | Password | Palavra-passe |
| `Profile.password.descSet` | Your account is protected with a password. You can change it any time. | A sua conta está protegida por uma palavra-passe. Pode alterá-la a qualquer momento. |
| `Profile.password.descUnset` | You signed in with a social provider. Set a password to also sign in with email. | Iniciou sessão através de uma rede social. Defina uma palavra-passe para também poder entrar com o seu e-mail. |
| `Profile.password.change` | Change password | Alterar palavra-passe |
| `Profile.password.set` | Set a password | Definir uma palavra-passe |
| `Profile.password.currentLabel` | Current password | Palavra-passe atual |
| `Profile.password.newLabel` | New password | Nova palavra-passe |
| `Profile.password.confirmLabel` | Confirm new password | Confirmar nova palavra-passe |
| `Profile.password.hint` | At least 8 characters. Mix letters, numbers and a symbol for a strong password. | Pelo menos 8 caracteres. Combine letras, números e um símbolo para uma palavra-passe forte. |
| `Profile.password.show` | Show password | Mostrar palavra-passe |
| `Profile.password.hide` | Hide password | Ocultar palavra-passe |
| `Profile.password.save` | Save password | Guardar palavra-passe |
| `Profile.password.cancel` | Cancel | Cancelar |
| `Profile.password.success` | Password updated | Palavra-passe atualizada |
| `Profile.password.failed` | Could not update your password | Não foi possível atualizar a sua palavra-passe |
| `Profile.password.errorMinLength` | Password must be at least 8 characters | A palavra-passe deve ter pelo menos 8 caracteres |
| `Profile.password.errorMismatch` | New passwords do not match | As novas palavras-passe não coincidem |
| `Profile.password.strengthWeak` | Weak | Fraca |
| `Profile.password.strengthOk` | OK | Razoável |
| `Profile.password.strengthStrong` | Strong | Forte |
| `Profile.impact.totalGiven` | Total given | Total doado |
| `Profile.impact.monthlyMrr` | Monthly giving | Donativos mensais |
| `Profile.impact.supportedCampaigns` | Supported projects | Projetos apoiados |
| `Profile.impact.streak` | Streak | Sequência |
| `Profile.impact.acrossDonations` | across {count} donation(s) | em {count} donativo(s) |
| `Profile.impact.acrossSubs` | across {count} subscription(s) | em {count} subscrição(ões) |
| `Profile.impact.distinctCampaigns` | Distinct projects you've supported | Projetos diferentes que apoiou |
| `Profile.impact.monthsStreak` | {count} month(s) in a row | {count} mês(es) seguido(s) |
| `Profile.impact.noStreak` | Start a streak | Comece uma sequência |
| `Profile.impact.lastDonation` | Last donation | Último donativo |
| `Profile.impact.badgesEarned` | {count} badge(s) earned | {count} distintivo(s) conquistado(s) |
| `Profile.impact.badgesHint` | View your badges on the homepage donor board | Veja os seus distintivos no quadro de doadores da página inicial |
| `achievements.programsKpi1` | Meals and parcels delivered | Refeições e cabazes entregues |
| `achievements.programsKpi2` | Litres of water and distribution points | Litros de água e pontos de distribuição |
| `achievements.programsKpi3` | Families equipped | Famílias equipadas |
| `achievements.programsKpi4` | Students continuing their education | Estudantes que continuam os seus estudos |
| `achievements.programsKpi5` | Homes restored and families still in place | Casas recuperadas e famílias que permanecem nelas |
| `achievements.programsKpi6` | Medical cases supported | Casos médicos apoiados |
| `aqsa.virtue1Source` | Surah Al-Isra: 1 | Surata Al-Isra: 1 |
| `aqsa.lm1_tag` | Center of the Mosque | Centro da Mesquita |
| `aqsa.lm1_title` | The Dome of the Rock | A Cúpula da Rocha |
| `aqsa.lm1_slotHint` | Image of the Dome of the Rock | Imagem da Cúpula da Rocha |
| `aqsa.lm1_text` | It stands at the center of the raised Rock courtyard above the Noble Rock  an octagonal building topped with a golden dome, its walls faced with blue tiles renewed in the Ottoman era. It is among the oldest Islamic buildings still standing today. | Ergue-se no centro da esplanada elevada da Rocha, sobre a Nobre Rocha  um edifício octogonal coroado por uma cúpula dourada, com as paredes revestidas de azulejos azuis renovados na época otomana. É um dos mais antigos edifícios islâmicos que ainda se mantêm de pé. |
| `aqsa.lm1_k1` | Built: | Construção: |
| `aqsa.lm1_v1` | Under Abd al-Malik ibn Marwan, completed 72 AH | Sob Abd al-Malik ibn Marwan, concluída em 72 H |
| `aqsa.lm1_k2` | Location: | Localização: |
| `aqsa.lm1_v2` | The Rock courtyard, at the centre of the mosque grounds | A esplanada da Rocha, no centro do recinto da mesquita |
| `aqsa.lm2_tag` | South of the Mosque | Sul da Mesquita |
| `aqsa.lm2_title` | Al-Qibli Prayer Hall | A Sala de Oração Al-Qibli |
| `aqsa.lm2_slotHint` | Image of Al-Qibli Prayer Hall | Imagem da Sala de Oração Al-Qibli |
| `aqsa.lm2_text` | The large lead-domed building at the southernmost, qibla-facing end of the mosque  the main hall for Friday and congregational prayer. Built in the Umayyad era, and rebuilt in succession by the Umayyads, Abbasids, Fatimids, Ayyubids, Mamluks and Ottomans. | O grande edifício com cúpula de chumbo no extremo sul da mesquita, voltado para a qibla  a sala principal da oração de sexta-feira e da oração em congregação. Construído na época omíada, foi reconstruído sucessivamente pelos omíadas, abássidas, fatímidas, aiúbidas, mamelucos e otomanos. |
| `aqsa.lm2_k1` | Area: | Área: |
| `aqsa.lm2_v1` | About 4,000 m² · 80 × 55 m, with 11 doors | Cerca de 4000 m² · 80 × 55 m, com 11 portas |
| `aqsa.lm2_k2` | Notable feature: | Elemento notável: |
| `aqsa.lm2_v2` | The mihrab, the minbar and Maqam al-Arba'in | O mihrab, o minbar e o Maqam al-Arba'in |
| `aqsa.lm3_tag` | South-east | Sudeste |
| `aqsa.lm3_title` | Al-Marwani Prayer Hall | A Sala de Oração Al-Marwani |
| `aqsa.lm3_slotHint` | Image of Al-Marwani Prayer Hall | Imagem da Sala de Oração Al-Marwani |
| `aqsa.lm3_text` | A vast vaulted hall on massive columns beneath the south-eastern corner of the mosque, part of the levelling that raised the mosque courtyard. It was cleared and prepared for prayer in the 1990s, becoming one of its largest halls. | Uma vasta sala abobadada sobre colunas maciças, sob o ângulo sudeste da mesquita, que faz parte do nivelamento que elevou a esplanada da mesquita. Foi limpa e preparada para a oração na década de 1990, tornando-se uma das suas maiores salas. |
| `aqsa.lm3_k1` | Location: | Localização: |
| `aqsa.lm3_v1` | Below the level of the south-eastern courtyard | Abaixo do nível da esplanada sudeste |
| `aqsa.lm3_k2` | Character: | Características: |
| `aqsa.lm3_v2` | Massive Stone Arcades and Arches | Arcadas e arcos maciços de pedra |
| `aqsa.lm4_tag` | Beneath Al-Qibli | Sob Al-Qibli |
| `aqsa.lm4_title` | The Old Aqsa Mosque | A Antiga Mesquita Al-Aqsa |
| `aqsa.lm4_slotHint` | Image of the Old Aqsa Mosque | Imagem da Antiga Mesquita Al-Aqsa |
| `aqsa.lm4_text` | A vaulted passage and prayer hall extending beneath Al-Qibli, ending at the Double Gate in the southern wall  once an entrance for worshippers before the southern gates were closed. | Uma passagem abobadada e sala de oração que se estende sob Al-Qibli e termina na Porta Dupla da muralha sul  outrora uma entrada para os fiéis, antes de as portas do sul serem fechadas. |
| `aqsa.lm4_k1` | Connects to: | Ligação: |
| `aqsa.lm4_v1` | Leads to the closed Double Gate | Conduz à Porta Dupla, hoje fechada |
| `aqsa.lm4_k2` | Status: | Estado: |
| `aqsa.lm4_v2` | Opened for prayer during crowded times | Aberta para a oração nos períodos de maior afluência |
| `aqsa.lm5_tag` | East of the Dome | A leste da Cúpula |
| `aqsa.lm5_title` | The Dome of the Chain | A Cúpula da Corrente |
| `aqsa.lm5_slotHint` | Image of the Dome of the Chain | Imagem da Cúpula da Corrente |
| `aqsa.lm5_text` | A small open dome resting on marble columns directly east of the Dome of the Rock, among the oldest domes still standing in the mosque, used as a prayer spot and a place for sitting and teaching. | Uma pequena cúpula aberta assente em colunas de mármore, imediatamente a leste da Cúpula da Rocha, uma das mais antigas cúpulas ainda de pé na mesquita, usada como local de oração e para sentar e ensinar. |
| `aqsa.lm5_k1` | Style: | Estilo: |
| `aqsa.lm5_v1` | An open structure on columns, without walls | Uma estrutura aberta sobre colunas, sem paredes |
| `aqsa.lm5_k2` | Location: | Localização: |
| `aqsa.lm5_v2` | Adjoining the Dome of the Rock to the east | Contígua à Cúpula da Rocha, do lado leste |
| `aqsa.lm6_tag` | The Mosque's Walls | As muralhas da Mesquita |
| `aqsa.lm6_title` | The Four Minarets | Os Quatro Minaretes |
| `aqsa.lm6_slotHint` | Image of one of the mosque's minarets | Imagem de um dos minaretes da mesquita |
| `aqsa.lm6_text` | The mosque has four standing minarets: the Bab al-Asbat minaret to the north, the Bab al-Ghawanima minaret to the north-west, the Bab al-Silsila minaret to the west, and the Fakhriyya minaret to the south-west. Most were built in the Ayyubid and Mamluk eras. | A mesquita tem quatro minaretes de pé: o minarete de Bab al-Asbat a norte, o minarete de Bab al-Ghawanima a noroeste, o minarete de Bab al-Silsila a oeste e o minarete Fakhriyya a sudoeste. A maioria foi construída nas épocas aiúbida e mameluca. |
| `aqsa.lm6_k1` | Number: | Número: |
| `aqsa.lm6_v1` | Four minarets on the northern and western walls | Quatro minaretes nas muralhas norte e oeste |
| `aqsa.lm6_k2` | Architecture: | Arquitetura: |
| `aqsa.lm6_v2` | Ayyubid and Mamluk | Aiúbida e mameluca |
| `aqsa.lm7_tag` | The Courtyards | As Esplanadas |
| `aqsa.lm7_title` | The Arcades and Learning Platforms | As Arcadas e as Plataformas de Ensino |
| `aqsa.lm7_slotHint` | Image of the mosque's arcades and learning platforms | Imagem das arcadas e plataformas de ensino da mesquita |
| `aqsa.lm7_text` | Stone arcades and vaults surround the Rock courtyard, and learning platforms are spread across the grounds, where teaching and memorisation circles have been held for centuries and are still used for lessons and retreat. | Arcadas e abóbadas de pedra rodeiam a esplanada da Rocha, e plataformas de ensino espalham-se pelo recinto, onde há séculos se realizam círculos de ensino e de memorização, ainda hoje usados para aulas e retiro. |
| `aqsa.lm7_k1` | Use: | Utilização: |
| `aqsa.lm7_v1` | Study and memorisation circles, and gatherings of the murabitun | Círculos de estudo e memorização, e reuniões dos murabitun |
| `aqsa.lm7_k2` | Extent: | Extensão: |
| `aqsa.lm7_v2` | Around the Rock courtyard and across the grounds | Em redor da esplanada da Rocha e por todo o recinto |
| `aqsa.lm8_tag` | Water | Água |
| `aqsa.lm8_title` | The Wells and Fountains | Os Poços e as Fontes |
| `aqsa.lm8_slotHint` | Image of Qaytbay's fountain or the mosque's wells | Imagem da fonte de Qaytbay ou dos poços da mesquita |
| `aqsa.lm8_text` | The mosque has thirty-seven wells collecting rainwater, and fountains for drinking and ablution, the most famous being the Mamluk-era Qaytbay Fountain west of the Rock courtyard, alongside the Cup Ablution Place between Al-Qibli and the Rock courtyard. | A mesquita tem trinta e sete poços que recolhem a água da chuva, e fontes para beber e para as abluções, sendo a mais famosa a Fonte de Qaytbay, da época mameluca, a oeste da esplanada da Rocha, a par do local de abluções Al-Kas, entre Al-Qibli e a esplanada da Rocha. |
| `aqsa.lm8_k1` | Wells: | Poços: |
| `aqsa.lm8_v1` | 37 wells · managed by the Jerusalem Waqf Department | 37 poços · geridos pelo Departamento do Waqf de Jerusalém |
| `aqsa.lm8_k2` | Most notable: | Mais notáveis: |
| `aqsa.lm8_v2` | Qaytbay Fountain · the Cup Ablution Place | Fonte de Qaytbay · o local de abluções Al-Kas |
| `aqsa.lm9_tag` | The Surroundings | Os Arredores |
| `aqsa.lm9_title` | The Schools and Zawiyas | As Escolas e as Zawiyas |
| `aqsa.lm9_slotHint` | Image of the schools surrounding the mosque | Imagem das escolas em redor da mesquita |
| `aqsa.lm9_text` | Ayyubid and Mamluk-era schools, hospices and zawiyas surround the mosque to the north and west, built to serve students and residents; many today are homes for Jerusalemite families adjoining the mosque walls. | Escolas, hospícios e zawiyas das épocas aiúbida e mameluca rodeiam a mesquita a norte e a oeste, construídos para servir estudantes e residentes; muitos são hoje casas de famílias hierosolimitanas contíguas às muralhas da mesquita. |
| `aqsa.lm9_k1` | Era: | Época: |
| `aqsa.lm9_v1` | Ayyubid and Mamluk | Aiúbida e mameluca |
| `aqsa.lm9_k2` | Examples: | Exemplos: |
| `aqsa.lm9_v2` | Al-Ashrafiyya · Al-Tankiziyya · Al-Umariyya schools | Escolas Al-Ashrafiyya · Al-Tankiziyya · Al-Umariyya |
| `aqsa.tl1_year` | Before Islam | Antes do Islão |
| `aqsa.tl1_title` | The Second Mosque on Earth | A Segunda Mesquita na Terra |
| `aqsa.tl1_text` | Built forty years after the Sacred Mosque, its structure maintained successively by the prophets, peace be upon them. | Construída quarenta anos depois da Mesquita Sagrada, a sua estrutura foi mantida sucessivamente pelos profetas, que a paz esteja com eles. |
| `aqsa.tl2_year` | 15 AH / 637 CE | 15 H / 637 d.C. |
| `aqsa.tl2_title` | The Umarid Conquest | A Conquista de Umar |
| `aqsa.tl2_text` | Umar ibn al-Khattab entered Jerusalem peacefully and gave its people the Umarid Covenant, securing them and their churches. | Umar ibn al-Khattab entrou pacificamente em Jerusalém e concedeu aos seus habitantes o Pacto de Umar, garantindo a segurança deles e das suas igrejas. |
| `aqsa.tl3_year` | 72 AH / 691 CE | 72 H / 691 d.C. |
| `aqsa.tl3_title` | Construction of the Dome of the Rock | A Construção da Cúpula da Rocha |
| `aqsa.tl3_text` | The Dome of the Rock was completed under Abd al-Malik ibn Marwan, and Al-Qibli Prayer Hall was later built in the Umayyad era. | A Cúpula da Rocha foi concluída sob Abd al-Malik ibn Marwan, e a Sala de Oração Al-Qibli foi construída mais tarde, ainda na época omíada. |
| `aqsa.tl4_year` | 492 AH / 1099 CE | 492 H / 1099 d.C. |
| `aqsa.tl4_title` | The Crusader Occupation | A Ocupação Cruzada |
| `aqsa.tl4_text` | Jerusalem was occupied and the mosque converted into a church and stable, lasting about ninety years. | Jerusalém foi ocupada e a mesquita convertida em igreja e estábulo, situação que durou cerca de noventa anos. |
| `aqsa.tl5_year` | 583 AH / 1187 CE | 583 H / 1187 d.C. |
| `aqsa.tl5_title` | The Liberation by Saladin | A Libertação por Saladino |
| `aqsa.tl5_text` | Saladin liberated Jerusalem after the Battle of Hattin, restored the mosque, and installed the minbar of Nur al-Din. | Saladino libertou Jerusalém após a Batalha de Hattin, restaurou a mesquita e instalou o minbar de Nur al-Din. |
| `aqsa.tl6_year` | 947 AH / 1541 CE | 947 H / 1541 d.C. |
| `aqsa.tl6_title` | The Ottoman Era | A Época Otomana |
| `aqsa.tl6_text` | Jerusalem's wall was renewed under Sultan Suleiman the Magnificent, and the Dome of the Rock was faced with tiles. | A muralha de Jerusalém foi renovada sob o sultão Solimão, o Magnífico, e a Cúpula da Rocha foi revestida de azulejos. |
| `aqsa.tl7_year` | 1967 CE | 1967 d.C. |
| `aqsa.tl7_title` | The Occupation of East Jerusalem | A Ocupação de Jerusalém Oriental |
| `aqsa.tl7_text` | East Jerusalem, containing Al-Aqsa Mosque, was occupied, and the Maghariba Quarter adjoining the Western Wall was demolished. | Jerusalém Oriental, onde se encontra a Mesquita de Al-Aqsa, foi ocupada, e o Bairro Magrebino, contíguo ao Muro Ocidental, foi demolido. |
| `aqsa.tl8_year` | 1969 CE | 1969 d.C. |
| `aqsa.tl8_title` | The Mosque Fire | O Incêndio da Mesquita |
| `aqsa.tl8_text` | Fire was set in Al-Qibli Prayer Hall, consuming the historic minbar of Nur al-Din Zangi, later replaced. | Foi ateado fogo à Sala de Oração Al-Qibli, que consumiu o histórico minbar de Nur al-Din Zangi, mais tarde substituído. |
| `aqsa.th1_title` | Repeated Incursions | Incursões Repetidas |
| `aqsa.th1_text` | Settler groups enter via Bab al-Maghariba under armed protection and perform rituals in our courtyards. | Grupos de colonos entram por Bab al-Maghariba sob proteção armada e realizam rituais nas nossas esplanadas. |
| `aqsa.th2_title` | Temporal and Spatial Division | Divisão Temporal e Espacial |
| `aqsa.th2_text` | Attempts to allocate times and spaces inside the mosque to non-Muslims at the expense of worshippers. | Tentativas de reservar horários e espaços dentro da mesquita a não muçulmanos, em prejuízo dos fiéis. |
| `aqsa.th3_title` | Excavations Beneath the Mosque | Escavações Sob a Mesquita |
| `aqsa.th3_text` | Tunnels and excavations around and beneath it threaten its foundations and structure. | Túneis e escavações à sua volta e por baixo dela ameaçam os seus alicerces e a sua estrutura. |
| `aqsa.th4_title` | Entry Restrictions and Expulsions | Restrições de Entrada e Expulsões |
| `aqsa.th4_text` | Barring categories of people from access, and expulsion orders against murabitun, staff and guards. | Proibição de acesso a determinadas categorias de pessoas e ordens de expulsão contra murabitun, funcionários e guardas. |
| `aqsa.th5_title` | Restricting Restoration and Maintenance | Restrições ao Restauro e à Manutenção |
| `aqsa.th5_text` | Obstruction of restoration work inside it, leaving damage in the buildings and arcades. | Obstrução das obras de restauro no seu interior, deixando danos nos edifícios e nas arcadas. |
| `aqsa.th6_title` | Emptying the surroundings of their people | Esvaziar os arredores dos seus habitantes |
| `aqsa.th6_text` | Taxes and demolition and eviction orders against Old City residents to displace them from the mosque. | Impostos e ordens de demolição e despejo contra os moradores da Cidade Velha para os afastar da mesquita. |
| `aqsa.minbarNurName` | Nur Al-Din Mahmud Zangi | Nur al-Din Mahmud Zangi |
| `aqsa.minbarSaladinName` | Salah Al-Din Yusuf | Salah al-Din Yusuf (Saladino) |
| `aqsa.mapQaytbay` | Sabil Qaytbay | Fonte de Qaytbay |
| `cart.cardOnBankPage` | You will enter your card details securely on the bank’s own payment page after you continue. | Depois de continuar, introduzirá os dados do seu cartão em segurança na própria página de pagamento do banco. |
| `cart.cardUnavailable` | Card payment is temporarily unavailable. Please use bank transfer. | O pagamento por cartão está temporariamente indisponível. Utilize a transferência bancária. |
| `certificates.rcpColItem` | Item | Artigo |
| `common.bookletTagFoundation` | Association Publication | Publicação da Associação |
| `common.bookletIsharatSummary` | A reading of the Qur'anic signs concerning the Children of Israel and the qualities of those raised against them, in a plain, foundational style. | Uma leitura dos sinais corânicos sobre os Filhos de Israel e as qualidades daqueles que são enviados contra eles, num estilo simples e fundamental. |
| `common.readBooklet` | Read the Booklet | Ler o Livreto |
| `common.bookletFormatPdf` | Booklet · PDF | Livreto · PDF |
| `common.bookletLanguageArabic` | In Arabic | Em árabe |
| `zakat.unitGram` | G | g |
| `volunteer.heroTitle` | Volunteer With Us | Seja Voluntário Connosco |
| `volunteer.heroSubtitle` | Our field team in Al-Quds and Gaza depends on trusted volunteers. Choose your area and share your time and expertise with us. | A nossa equipa no terreno em Al-Quds e em Gaza conta com voluntários de confiança. Escolha a sua área e partilhe connosco o seu tempo e a sua experiência. |
| `volunteer.formTitle` | Volunteering Form | Formulário de Voluntariado |
| `volunteer.countryLabel` | Country | País |
| `volunteer.bioLabel` | About Your Experience | Sobre a Sua Experiência |
| `volunteer.errorValidation` | Check your name and email address before sending. | Verifique o seu nome e endereço de e-mail antes de enviar. |
| `volunteer.receivedNote` | The "{field}" team will review your application and contact you by email shortly. | A equipa de "{field}" irá analisar a sua candidatura e contactá-lo por e-mail em breve. |
| `volunteer.track1Title` | Translation | Tradução |
| `volunteer.track1Text` | Translating content and reports between Arabic, Turkish and English. | Tradução de conteúdos e relatórios entre árabe, turco e inglês. |
| `volunteer.track2Title` | Media and Content | Comunicação e Conteúdos |
| `volunteer.track2Text` | Photography, writing, and running the social media accounts. | Fotografia, redação e gestão das contas nas redes sociais. |
| `volunteer.track3Title` | Technology | Tecnologia |
| `volunteer.track3Text` | Technical support and development for the website and internal systems. | Apoio técnico e desenvolvimento do site e dos sistemas internos. |
| `volunteer.track4Title` | Remote Support | Apoio Remoto |
| `volunteer.track4Text` | Administrative and technical work done from anywhere in the world. | Trabalho administrativo e técnico realizado a partir de qualquer parte do mundo. |
| `volunteer.track5Title` | Association Representative in Your Country | Representante da Associação no Seu País |
| `volunteer.track5Text` | Representing the association officially in your country and following up its activities and donors there. | Representar oficialmente a associação no seu país e acompanhar as suas atividades e os seus doadores aí. |
| `Gift.emailOpenCta` | Open your gift | Abra o seu presente |
| `CardGive.hadithSource` | Hadith · Bukhari & Muslim | Hadith · Bukhari e Muslim |
| `ramadan.dollarNotice` | To verify your card we charge only $1 now, counted as a donation to the same projects. Your scheduled donations start in Ramadan as you chose. | Para verificar o seu cartão, cobramos agora apenas 1 $, contabilizado como donativo para os mesmos projetos. Os seus donativos agendados começam no Ramadão, como escolheu. |
| `ramadan.homeBadge` | Ramadan {year} · starts in {days, plural, one {# day} other {# days}} | Ramadão {year} · começa {days, plural, one {dentro de # dia} other {dentro de # dias}} |
| `ramadan.homeBadgeNow` | Ramadan {year} | Ramadão {year} |
| `ramadan.homeBannerTitle` | Schedule your giving for all of Ramadan | Agende os seus donativos para todo o Ramadão |
| `ramadan.homeBannerAccent` | now | já |
| `ramadan.homeBannerText` | Choose the days and the amount once; your donation goes out automatically every day after Fajr or before Maghrib. | Escolha os dias e o valor uma única vez; o seu donativo é feito automaticamente todos os dias, depois do Fajr ou antes do Maghrib. |
| `ramadan.homeStart` | Start scheduling | Começar a agendar |
| `ramadan.homeHow` | How it works | Como funciona |
| `ramadan.homeSectionBadge` | New · Ramadan {year} | Novo · Ramadão {year} |
| `ramadan.homeSectionTitle` | Ramadan giving, | Donativos do Ramadão, |
| `ramadan.homeSectionAccent` | scheduled ahead | agendados com antecedência |
| `ramadan.homeSectionText` | Plan the whole month's giving in two minutes, and we make each donation on its day. | Planeie os donativos de todo o mês em dois minutos, e nós fazemos cada donativo no seu dia. |
| `ramadan.homePoint1` | Choose your days | Escolha os seus dias |
| `ramadan.homePoint1Desc` | All of Ramadan, Fridays, the last ten nights or chosen days | Todo o Ramadão, as sextas-feiras, as últimas dez noites ou dias à sua escolha |
| `ramadan.homePoint2` | Make it yours | À sua medida |
| `ramadan.homePoint2Desc` | Give more on the 27th night or on Fridays | Dê mais na 27.ª noite ou às sextas-feiras |
| `ramadan.homePoint3` | Given automatically | Feito automaticamente |
| `ramadan.homePoint3Desc` | After Fajr or before Maghrib in your city, for the projects you choose | Depois do Fajr ou antes do Maghrib na sua cidade, para os projetos que escolher |
| `ramadan.homeSectionCta` | Schedule your giving | Agende os seus donativos |
| `ramadan.homeStartsOn` | Ramadan is expected to start on {date} | Prevê-se que o Ramadão comece a {date} |
| `ramadan.hadithRef` | Bukhari and Muslim | Bukhari e Muslim |
| `ramadan.summaryTitle` | Schedule summary | Resumo do agendamento |
| `ramadan.mapTitle` | Donations across the month | Donativos ao longo do mês |
| `ramadan.firstCharge` | First donation | Primeiro donativo |
| `ramadan.lastCharge` | Last donation | Último donativo |
| `ramadan.completeCardHint` | Enter the card details and CVC and accept the terms to confirm | Introduza os dados do cartão e o CVC e aceite os termos para confirmar |
| `ramadan.metaTitle` | Schedule your Ramadan giving | Agende os seus donativos do Ramadão |
| `ramadan.metaDescription` | Set your Ramadan donations for the whole month in advance; they go out automatically on the days and at the times you choose. | Defina antecipadamente os seus donativos do Ramadão para todo o mês; são feitos automaticamente nos dias e às horas que escolher. |
| `ramadan.title` | Ramadan giving schedule | Agenda de donativos do Ramadão |
| `ramadan.previewBadge` | Team preview · not published | Pré-visualização da equipa · não publicado |
| `ramadan.back` | Back | Voltar |
| `ramadan.stepOf` | Step {step} of {total} · {name} | Passo {step} de {total} · {name} |
| `ramadan.stepsLabel` | Scheduling steps | Passos do agendamento |
| `ramadan.stepDays` | Days | Dias |
| `ramadan.stepCalendar` | Calendar | Calendário |
| `ramadan.stepProjects` | Projects | Projetos |
| `ramadan.stepReview` | Review | Revisão |
| `ramadan.introTitle` | Ramadan giving schedule | Agenda de donativos do Ramadão |
| `ramadan.introBody` | Set your donations for the whole of Ramadan in advance. They are made automatically on the days and at the times you choose, for the projects you select. | Defina antecipadamente os seus donativos para todo o Ramadão. São feitos automaticamente nos dias e às horas que escolher, para os projetos que selecionar. |
| `ramadan.daysTitle` | Giving days | Dias de donativo |
| `ramadan.daysHint` | You can combine plans, such as Fridays and the last ten nights | Pode combinar planos, como as sextas-feiras e as últimas dez noites |
| `ramadan.plan_all` | All of Ramadan | Todo o Ramadão |
| `ramadan.plan_all_desc` | A donation every day of the month | Um donativo todos os dias do mês |
| `ramadan.plan_fridays` | Ramadan Fridays | Sextas-feiras do Ramadão |
| `ramadan.plan_fridays_desc` | Every Friday of the month | Todas as sextas-feiras do mês |
| `ramadan.plan_last10` | The last ten nights | As últimas dez noites |
| `ramadan.plan_last10_desc` | From the 21st to the 30th | Do dia 21 ao dia 30 |
| `ramadan.plan_witr` | The odd nights | As noites ímpares |
| `ramadan.plan_witr_desc` | Nights 21, 23, 25, 27, 29 | Noites 21, 23, 25, 27, 29 |
| `ramadan.plan_custom` | Choose the days myself on the calendar | Escolher eu os dias no calendário |
| `ramadan.daysCount` | {count, plural, one {# day} other {# days}} | {count, plural, one {# dia} other {# dias}} |
| `ramadan.amountTitle` | Daily amount | Valor diário |
| `ramadan.otherAmount` | Other amount (USD) | Outro valor (USD) |
| `ramadan.doubleTitle` | Double it in the last ten nights | Duplicar nas últimas dez noites |
| `ramadan.doubleHint` | Twice the daily amount from 21 to 30 Ramadan | O dobro do valor diário de 21 a 30 do Ramadão |
| `ramadan.calendarTitle` | Ramadan {year} calendar | Calendário do Ramadão {year} |
| `ramadan.datesConfirmed` | Dates confirmed by the moon sighting | Datas confirmadas pelo avistamento da lua |
| `ramadan.datesEstimated` | Dates are estimated and adjust automatically when the moon is sighted | As datas são estimadas e ajustam-se automaticamente quando a lua for avistada |
| `ramadan.clearAll` | Clear all | Limpar tudo |
| `ramadan.wd0` | Sa | Sáb |
| `ramadan.wd1` | Su | Dom |
| `ramadan.wd2` | Mo | Seg |
| `ramadan.wd3` | Tu | Ter |
| `ramadan.wd4` | We | Qua |
| `ramadan.wd5` | Th | Qui |
| `ramadan.wd6` | Fr | Sex |
| `ramadan.dayAria` | Ramadan {day}, {date}, {amount} | {day} do Ramadão, {date}, {amount} |
| `ramadan.notScheduled` | not scheduled | não agendado |
| `ramadan.calendarHint` | Tap any day to add or remove it, or to set its own amount. | Toque num dia para o adicionar ou remover, ou para definir um valor próprio. |
| `ramadan.projectsTitle` | Projects and intention | Projetos e intenção |
| `ramadan.splitNote` | The daily amount is shared equally between {count} projects | O valor diário é repartido igualmente entre {count} projetos |
| `ramadan.intentTitle` | Intention | Intenção |
| `ramadan.intent_self` | For myself | Por mim |
| `ramadan.intent_parents` | For my parents | Pelos meus pais |
| `ramadan.intent_other` | For someone else | Por outra pessoa |
| `ramadan.onBehalfLabel` | Their name (shown in the confirmation messages) | O nome dela (mostrado nas mensagens de confirmação) |
| `ramadan.timeTitle` | Daily donation time | Hora do donativo diário |
| `ramadan.slot_fajr` | After Fajr | Depois do Fajr |
| `ramadan.slot_maghrib` | Before Maghrib | Antes do Maghrib |
| `ramadan.timeNote` | In your city's local time ({city}); Fajr and Maghrib are calculated each day | Na hora local da sua cidade ({city}); o Fajr e o Maghrib são calculados todos os dias |
| `ramadan.remindTitle` | WhatsApp message with each donation | Mensagem de WhatsApp a cada donativo |
| `ramadan.remindHint` | A confirmation for each donation and a final report at the end of the month | Uma confirmação de cada donativo e um relatório final no fim do mês |
| `ramadan.reviewTitle` | Review your schedule | Reveja o seu agendamento |
| `ramadan.totalLabel` | Total scheduled donations | Total dos donativos agendados |
| `ramadan.mapAria` | Donations scheduled on {count} of 30 days | Donativos agendados em {count} de 30 dias |
| `ramadan.rDays` | Days | Dias |
| `ramadan.rDaily` | Daily amount | Valor diário |
| `ramadan.rProject` | Project | Projeto |
| `ramadan.rProjects` | Projects | Projetos |
| `ramadan.edit` | Edit | Editar |
| `ramadan.signInToConfirm` | Sign in to confirm the schedule | Inicie sessão para confirmar o agendamento |
| `ramadan.cardTitle` | Donation card | Cartão do donativo |
| `ramadan.cardHint` | Your bank will confirm the card with a code by text message. Nothing is charged now; charges start on your first chosen day. | O seu banco irá confirmar o cartão com um código por SMS. Nada é cobrado agora; as cobranças começam no primeiro dia que escolheu. |
| `ramadan.consent` | I agree to a $1 charge now to verify my card, then to my scheduled donations ({count} days, {total} in total) being charged to this card on their days. | Aceito a cobrança de 1 $ agora para verificar o meu cartão e, depois, que os meus donativos agendados ({count} dias, {total} no total) sejam cobrados neste cartão nos respetivos dias. |
| `ramadan.errorGeneric` | We could not complete the schedule. Check the card details and try again. | Não foi possível concluir o agendamento. Verifique os dados do cartão e tente novamente. |
| `ramadan.errorProjects` | One of the chosen projects is no longer available. Please review your projects. | Um dos projetos escolhidos já não está disponível. Reveja os seus projetos. |
| `ramadan.barCaption` | {count, plural, one {# day} other {# days}} · total | {count, plural, one {# dia} other {# dias}} · total |
| `ramadan.next` | Next | Seguinte |
| `ramadan.confirm` | Confirm schedule | Confirmar agendamento |
| `ramadan.close` | Close | Fechar |
| `ramadan.dayTitle` | Ramadan {day} | {day} do Ramadão |
| `ramadan.friday` | Friday | Sexta-feira |
| `ramadan.witrNight` | Odd night | Noite ímpar |
| `ramadan.hint27` | Laylat al-Qadr is sought in the odd nights of the last ten; many donors give more on the 27th night. | A Laylat al-Qadr procura-se nas noites ímpares das últimas dez; muitos doadores dão mais na 27.ª noite. |
| `ramadan.removeDay` | Remove day | Remover dia |
| `ramadan.cancel` | Cancel | Cancelar |
| `ramadan.saveDay` | Save day | Guardar dia |
| `ramadan.successTitle` | Your Ramadan giving is scheduled | Os seus donativos do Ramadão estão agendados |
| `ramadan.successBody` | Your card was confirmed without any charge. Your donations will go out on their dates; you will find the schedule in your account. | O seu cartão foi confirmado sem qualquer cobrança. Os seus donativos serão feitos nas respetivas datas; encontrará o agendamento na sua conta. |
| `ramadan.successCta` | View my schedule | Ver o meu agendamento |
| `ramadan.failedTitle` | The schedule was not completed | O agendamento não foi concluído |
| `ramadan.failedBody` | The bank did not confirm the card and nothing was charged. You can try again. | O banco não confirmou o cartão e nada foi cobrado. Pode tentar novamente. |
| `ramadan.failedCta` | Try again | Tentar novamente |
| `giftPage.metaTitle` | Gift a charity to someone you love | Ofereça uma caridade a alguém que ama |
| `giftPage.metaDescription` | A donation in the name of someone you love, with the intention you choose and a designed card sent by WhatsApp or email, with a certificate in their name. | Um donativo em nome de alguém que ama, com a intenção que escolher e um cartão personalizado enviado por WhatsApp ou e-mail, com um certificado em nome dessa pessoa. |
| `giftPage.title` | Gift a charity to someone you love | Ofereça uma caridade a alguém que ama |
| `giftPage.badge` | Gifts | Presentes |
| `giftPage.heroTitle` | A donation in their name, and a card that lasts | Um donativo em nome dela, e um cartão que perdura |
| `giftPage.heroSub` | For a joy, a prayer for recovery, or an ongoing charity for a loved one who passed: choose the intention and value, we suggest the right gift, then you design its card and it reaches them with a message and a certificate in their name. | Por uma alegria, uma prece pela cura ou uma caridade contínua por um ente querido que partiu: escolha a intenção e o valor, nós sugerimos o presente certo, depois desenha o cartão e ele chega à pessoa com uma mensagem e um certificado em seu nome. |
| `giftPage.stepOf` | Step {n} of 4 · {name} | Passo {n} de 4 · {name} |
| `giftPage.stepsLabel` | Gift steps | Passos do presente |
| `giftPage.steps.intention` | Intention | Intenção |
| `giftPage.steps.gift` | Gift | Presente |
| `giftPage.steps.card` | Card | Cartão |
| `giftPage.steps.send` | Delivery | Entrega |
| `giftPage.back` | Back | Voltar |
| `giftPage.next` | Next | Seguinte |
| `giftPage.payAndSend` | Continue to payment | Continuar para o pagamento |
| `giftPage.intentionTitle` | What is your intention? | Qual é a sua intenção? |
| `giftPage.intentionSub` | Choose your intention and the gift's value; we then suggest the right gift. | Escolha a sua intenção e o valor do presente; depois sugerimos o presente certo. |
| `giftPage.occasions.ramadan.label` | Ramadan | Ramadão |
| `giftPage.occasions.ramadan.head` | Ramadan Kareem | Ramadão Kareem |
| `giftPage.occasions.ramadan.msg1` | I gave this charity for you this Ramadan. May Allah accept our good deeds. | Fiz esta caridade por si neste Ramadão. Que Allah aceite as nossas boas ações. |
| `giftPage.occasions.ramadan.msg2` | May Allah fill your Ramadan with light and accept your fasting and prayers. | Que Allah encha o seu Ramadão de luz e aceite o seu jejum e as suas orações. |
| `giftPage.occasions.eid.msg1` | Eid Mubarak! I gave a charity for you this Eid; may all your days be joyful. | Eid Mubarak! Fiz uma caridade por si neste Eid; que todos os seus dias sejam de alegria. |
| `giftPage.occasions.eid.msg2` | May Allah accept from us and from you, and bring it back with blessings. | Que Allah aceite de nós e de si, e que o traga de volta com bênçãos. |
| `giftPage.occasions.baby.label` | New baby | Novo bebé |
| `giftPage.occasions.baby.head` | Congratulations on the baby | Parabéns pelo bebé |
| `giftPage.occasions.baby.msg1` | May you be blessed in the gift you were given, thank the Giver, and see the child grow in goodness. | Que seja abençoado na dádiva que recebeu, que agradeça ao Doador e que veja a criança crescer no bem. |
| `giftPage.occasions.baby.msg2` | May Allah make the child the joy of your eyes and raise them well. | Que Allah faça da criança a alegria dos seus olhos e a eduque da melhor forma. |
| `giftPage.occasions.wedding.label` | Wedding | Casamento |
| `giftPage.occasions.wedding.msg1` | May Allah bless you both and unite you in goodness. | Que Allah vos abençoe a ambos e vos una no bem. |
| `giftPage.occasions.wedding.msg2` | May Allah fill your home with love and mercy. | Que Allah encha o vosso lar de amor e misericórdia. |
| `giftPage.occasions.recovery.label` | For recovery | Pela cura |
| `giftPage.occasions.recovery.head` | Get well soon | As melhoras |
| `giftPage.occasions.recovery.msg1` | No harm, a purification, God willing. I gave a charity for your quick recovery. | Não é nada de mal, é uma purificação, se Deus quiser. Fiz uma caridade pelas suas rápidas melhoras. |
| `giftPage.occasions.recovery.msg2` | I ask Allah the Almighty, Lord of the Mighty Throne, to cure you. | Peço a Allah, o Altíssimo, Senhor do Trono Magnífico, que o cure. |
| `giftPage.occasions.success.label` | Success | Sucesso |
| `giftPage.occasions.success.head` | Congratulations | Parabéns |
| `giftPage.occasions.success.msg1` | Congratulations on your success! I gave a charity in thanks to Allah, and to greater successes. | Parabéns pelo seu sucesso! Fiz uma caridade em agradecimento a Allah, e que venham sucessos ainda maiores. |
| `giftPage.occasions.success.msg2` | May Allah grant you success and make your knowledge of benefit to you and to others. | Que Allah lhe conceda sucesso e torne o seu conhecimento proveitoso para si e para os outros. |
| `giftPage.occasions.hajj.label` | Hajj & Umrah | Hajj e Umrah |
| `giftPage.occasions.hajj.head` | May Allah accept it | Que Allah o aceite |
| `giftPage.occasions.hajj.msg1` | May your Hajj be accepted, your efforts rewarded and your sins forgiven. | Que o seu Hajj seja aceite, o seu esforço recompensado e os seus pecados perdoados. |
| `giftPage.occasions.hajj.msg2` | May Allah accept your worship and bring you back safely. | Que Allah aceite a sua adoração e o traga de volta em segurança. |
| `giftPage.occasions.memory.label` | For a loved one who passed | Por um ente querido que partiu |
| `giftPage.occasions.memory.head` | Ongoing charity | Caridade contínua |
| `giftPage.occasions.memory.msg1` | O Allah, forgive and have mercy on them, and make this charity a light for them. | Ó Allah, perdoa-lhe e tem misericórdia dele, e faz desta caridade uma luz para ele. |
| `giftPage.occasions.memory.msg2` | O Allah, make their grave a garden of Paradise and grant them the reward of this charity. | Ó Allah, faz do seu túmulo um jardim do Paraíso e concede-lhe a recompensa desta caridade. |
| `giftPage.occasions.none.label` | With love and appreciation | Com amor e apreço |
| `giftPage.occasions.none.head` | A gift of goodness | Um presente de bem |
| `giftPage.occasions.none.msg1` | I wanted to gift you the reward of this charity; may Allah accept it from us both. | Quis oferecer-lhe a recompensa desta caridade; que Allah a aceite de nós os dois. |
| `giftPage.occasions.none.msg2` | Because you are dear to me, I gave a charity whose reward lasts. | Porque me é querido, fiz uma caridade cuja recompensa perdura. |
| `giftPage.valueTitle` | Gift value | Valor do presente |
| `giftPage.otherValue` | Other value (USD) | Outro valor (USD) |
| `giftPage.giftTitle` | Choose the gift | Escolha o presente |
| `giftPage.suggestedFor` | Best for {intention} | Ideal para {intention} |
| `giftPage.otherGifts` | Other gifts | Outros presentes |
| `giftPage.allGifts` | Gifts | Presentes |
| `giftPage.waqfShare` | Waqf share | Cota de waqf |
| `giftPage.waqfShareNote` | In the endowments of Jerusalem; its reward continues as long as the waqf | Nos waqfs de Jerusalém; a sua recompensa continua enquanto o waqf durar |
| `giftPage.waqfMeter` | Waqf metre | Metro de waqf |
| `giftPage.waqfMeterNote` | A full metre in an endowment in Jerusalem | Um metro inteiro num waqf em Jerusalém |
| `giftPage.perShare` | share | cota |
| `giftPage.perMeter` | metre | metro |
| `giftPage.badgeWaqf` | Waqf certificate | Certificado de waqf |
| `giftPage.badgeGift` | Gift certificate | Certificado de presente |
| `giftPage.openName` | A donation at the value you choose | Um donativo no valor que escolher |
| `giftPage.openNote` | Spent where the need is greatest | Aplicado onde a necessidade é maior |
| `giftPage.openShort` | A donation in their name | Um donativo em nome da pessoa |
| `giftPage.pickGift` | Choose the gift | Escolha o presente |
| `giftPage.waqfAdjusted` | Waqf comes in shares and metres: your {value} becomes {total} ({count} {unit}), and the certificate is issued for that number. | O waqf é feito em cotas e metros: os seus {value} passam a {total} ({count} {unit}), e o certificado é emitido para esse número. |
| `giftPage.cardTitle` | Design the card | Desenhe o cartão |
| `giftPage.tabsLabel` | Customisation | Personalização |
| `giftPage.tabs.text` | Text | Texto |
| `giftPage.tabs.names` | Names | Nomes |
| `giftPage.front` | Front | Frente |
| `giftPage.backSide` | Back | Verso |
| `giftPage.sidesLabel` | Card sides | Lados do cartão |
| `giftPage.themesLabel` | Card design | Design do cartão |
| `giftPage.themes.dome` | Dome | Cúpula |
| `giftPage.themes.night` | Crescent | Crescente |
| `giftPage.themes.ivory` | Ivory | Marfim |
| `giftPage.themes.arabesque` | Arabesque | Arabesco |
| `giftPage.themes.calm` | Calm | Sereno |
| `giftPage.color` | Colour | Cor |
| `giftPage.colorN` | Colour {n} | Cor {n} |
| `giftPage.layout` | Layout | Disposição |
| `giftPage.layouts.classic` | Classic | Clássica |
| `giftPage.layouts.center` | Centred | Centrada |
| `giftPage.layouts.minimal` | Simple | Simples |
| `giftPage.pattern` | Background pattern | Padrão de fundo |
| `giftPage.showLogo` | Burak Foundation logo | Logótipo da Fundação Burak |
| `giftPage.showSeal` | Burak Foundation seal | Selo da Fundação Burak |
| `giftPage.headlineTitle` | Headline | Título |
| `giftPage.headlineOwn` | My own headline | O meu próprio título |
| `giftPage.headlinePlaceholder` | e.g. To my dear mother | ex.: Para a minha querida mãe |
| `giftPage.font` | Font | Tipo de letra |
| `giftPage.fonts.modern` | Modern | Moderno |
| `giftPage.size` | Size | Tamanho |
| `giftPage.sizes.s` | Small | Pequeno |
| `giftPage.sizes.m` | Medium | Médio |
| `giftPage.sizes.l` | Large | Grande |
| `giftPage.readyMessage` | A ready message for the intention | Uma mensagem pronta para a intenção |
| `giftPage.writeMessage` | Or write your own | Ou escreva a sua |
| `giftPage.toWhom` | To whom? | Para quem? |
| `giftPage.namePlaceholder` | Name | Nome |
| `giftPage.recipientN` | Recipient {n} | Destinatário {n} |
| `giftPage.remove` | Remove | Remover |
| `giftPage.addRecipient` | + Gift another person with the same card | + Oferecer a outra pessoa com o mesmo cartão |
| `giftPage.signature` | Signature | Assinatura |
| `giftPage.signaturePlaceholder` | e.g. your son Ahmad | ex.: o seu filho Ahmad |
| `giftPage.showAmount` | Show the gift's value on the back of the card and in the message | Mostrar o valor do presente no verso do cartão e na mensagem |
| `giftPage.sendTitle` | How and when should it arrive? | Como e quando deve chegar? |
| `giftPage.chooseChannels` | Choose one way or both | Escolha uma forma ou ambas |
| `giftPage.channelsLabel` | Delivery methods | Métodos de entrega |
| `giftPage.whatsappNote` | A message with a link to the card | Uma mensagem com uma ligação para o cartão |
| `giftPage.email` | Email | E-mail |
| `giftPage.emailNote` | With the card and the certificate | Com o cartão e o certificado |
| `giftPage.whatsappNumber` | WhatsApp number with country code | Número de WhatsApp com indicativo do país |
| `giftPage.emailLabel` | Email | E-mail |
| `giftPage.whenTitle` | When should it arrive? | Quando deve chegar? |
| `giftPage.whenLabel` | Delivery time | Hora de entrega |
| `giftPage.whenNow` | As soon as I pay | Assim que eu pagar |
| `giftPage.whenDate` | On a date and time I choose | Numa data e hora à minha escolha |
| `giftPage.date` | Date | Data |
| `giftPage.time` | Time | Hora |
| `giftPage.whenNote` | In your own time ({zone}) | Na sua hora local ({zone}) |
| `giftPage.anonymous` | Gift as "A well-wisher" | Oferecer como "Um benfeitor" |
| `giftPage.anonymousNote` | Your name and signature are not shown | O seu nome e a sua assinatura não são mostrados |
| `giftPage.anonymousName` | A well-wisher | Um benfeitor |
| `giftPage.review.intention` | Intention | Intenção |
| `giftPage.review.gift` | Gift | Presente |
| `giftPage.review.to` | To | Para |
| `giftPage.review.delivery` | Delivery | Entrega |
| `giftPage.review.each` | Per person | Por pessoa |
| `giftPage.totalFor` | Total for {n} people | Total para {n} pessoas |
| `giftPage.giftValue` | Gift value | Valor do presente |
| `giftPage.cardKicker` | A gift of goodness from Burak Foundation | Um presente de bem da Fundação Burak |
| `giftPage.memoryKicker` | To Allah we belong and to Him we return | A Allah pertencemos e a Ele regressaremos |
| `giftPage.cardTo` | To: | Para: |
| `giftPage.cardFrom` | From: | De: |
| `giftPage.cardWishes` | With sincere prayers | Com sinceras preces |
| `giftPage.aboutGift` | About this gift | Sobre este presente |
| `giftPage.valueLine` | Value: {amount} | Valor: {amount} |
| `giftPage.backNote` | It reaches its purpose in full; they receive a message and a gift certificate in their name. | Chega integralmente ao seu destino; a pessoa recebe uma mensagem e um certificado de presente em seu nome. |
| `giftPage.backNoteWaqf` | A waqf in their name in Jerusalem, its reward continuing for them; they receive the waqf certificate in their name. | Um waqf em seu nome em Jerusalém, cuja recompensa continua para ela; recebe o certificado de waqf em seu nome. |
| `giftPage.backNumber` | The gift number is issued once it is complete | O número do presente é emitido quando estiver concluído |
| `giftPage.recipientFallback` | Recipient's name | Nome do destinatário |
| `giftPage.andOthers` | {name} and {n} others | {name} e mais {n} |
| `giftPage.logoAlt` | Burak Foundation | Fundação Burak |
| `giftPage.sealAlt` | Burak Foundation seal | Selo da Fundação Burak |
| `giftPage.preview` | Admin preview: the page is hidden from visitors until it is enabled in the dashboard. | Pré-visualização de administrador: a página está oculta aos visitantes até ser ativada no painel. |
| `giftPage.notConfigured` | The page's gifts are not set yet. Add them in the dashboard → Gift page settings. | Os presentes da página ainda não estão definidos. Adicione-os no painel → Definições da página de presentes. |
| `giftPage.openMetaTitle` | You have a gift \| Burak Foundation | Tem um presente \| Fundação Burak |
| `giftPage.openHello` | {name}, you have a gift | {name}, tem um presente |
| `giftPage.openFrom` | {name} gave a donation in your name through Burak Foundation | {name} fez um donativo em seu nome através da Fundação Burak |
| `giftPage.openButton` | Open the gift | Abrir o presente |
| `giftPage.openCert` | Your gift certificate | O seu certificado de presente |
| `giftPage.openCertWaqf` | Your waqf certificate | O seu certificado de waqf |
| `giftPage.openProject` | See its impact | Veja o seu impacto |
| `giftPage.openGiftBack` | Give a gift too | Ofereça também um presente |
| `giftPage.openNotYet` | Your gift is on its way and will reach you on time. | O seu presente está a caminho e chegará a tempo. |
| `giftPage.errors.amount` | Choose the gift's value | Escolha o valor do presente |
| `giftPage.errors.gift` | Choose the gift | Escolha o presente |
| `giftPage.errors.name` | Write the recipient's name | Escreva o nome do destinatário |
| `giftPage.errors.channel` | Choose WhatsApp, email or both | Escolha WhatsApp, e-mail ou ambos |
| `giftPage.errors.phone` | {name}'s WhatsApp number is not valid; include the country code | O número de WhatsApp de {name} não é válido; inclua o indicativo do país |
| `giftPage.errors.email` | {name}'s email address is not valid | O endereço de e-mail de {name} não é válido |
| `giftPage.errors.date` | Choose a time at least 5 minutes from now and within a year | Escolha uma hora com pelo menos 5 minutos de antecedência e no prazo de um ano |
| `giftPage.errors.generic` | The gift could not be added to the basket. Check the details and try again. | Não foi possível adicionar o presente ao cesto. Verifique os dados e tente novamente. |

</details>

### Indonesian (id): 556 strings

Points to check first:

- Indonesian landmark names follow the map labels already in id.json (Kubah Batu, Kubah Rantai, Masjid Al-Qibli, Mushala Al-Marwani); the Western Wall is "Tembok Buraq".
- `giftPage.anonymousName` / `anonymous`: "A well-wisher" → "Hamba Allah" (usual label for an anonymous donor).
- `giftPage.occasions.eid.label` / `head`: "Idulfitri" / "Selamat Hari Raya"; if the occasion also covers Eid al-Adha, "Hari Raya" alone is safer.
- `giftPage.occasions.eid.msg2`: "Taqabbalallahu minna wa minkum, …".
- Plurals: Indonesian uses "hari" in both plural branches; the ICU structure is unchanged.
- `ramadan.wd0`–`wd6`: Sab/Min/Sen/Sel/Rab/Kam/Jum.

<details><summary>All strings</summary>

| Key | English | id |
|---|---|---|
| `DonationFailed.reassurance` | You haven't been charged for the attempt. Let's get this fixed. | Anda tidak dikenai biaya untuk percobaan ini. Mari kita selesaikan masalahnya. |
| `DonationFailed.loading` | Looking up your donation… | Mencari donasi Anda… |
| `DonationFailed.severitySoft` | Card issue | Masalah kartu |
| `DonationFailed.severityHard` | Bank declined | Ditolak bank |
| `DonationFailed.howToFixTitle` | How to fix it | Cara mengatasinya |
| `DonationFailed.rawMessageToggle` | Technical details from the bank | Detail teknis dari bank |
| `DonationFailed.rawCodeLabel` | Code | Kode |
| `DonationFailed.retry.title` | Try this donation again | Coba lagi donasi ini |
| `DonationFailed.retry.description` | One tap retries the exact same donation through our secure checkout  no need to re-enter the details. | Cukup satu ketukan untuk mengulangi donasi yang sama persis melalui checkout aman kami  tidak perlu memasukkan data lagi. |
| `DonationFailed.retry.cta` | Retry donation now | Ulangi donasi sekarang |
| `DonationFailed.retry.ctaMonthly` | Continue to monthly checkout | Lanjut ke checkout bulanan |
| `DonationFailed.retry.amountLabel` | Amount | Jumlah |
| `DonationFailed.retry.perMonth` | / month | / bulan |
| `DonationFailed.retry.moreItems` | +{count} more project(s) | +{count} proyek lainnya |
| `DonationFailed.retry.monthly` | Monthly | Bulanan |
| `DonationFailed.retry.oneTime` | One-time | Sekali |
| `DonationFailed.retry.securedBy` | Secure checkout powered by Stripe. | Checkout aman didukung oleh Stripe. |
| `DonationFailed.retry.failed` | We couldn't restart your donation. Please try again or use the bank transfer below. | Kami tidak dapat memulai ulang donasi Anda. Silakan coba lagi atau gunakan transfer bank di bawah ini. |
| `DonationFailed.retry.payforHint` | Please re-enter your card on the campaign page to complete the donation. | Silakan masukkan kembali kartu Anda di halaman kampanye untuk menyelesaikan donasi. |
| `DonationFailed.noDonation.title` | Pick a project to support | Pilih proyek untuk didukung |
| `DonationFailed.noDonation.description` | We couldn't find the failed donation. You can start a new donation from any of our projects. | Kami tidak dapat menemukan donasi yang gagal. Anda dapat memulai donasi baru dari proyek mana pun. |
| `DonationFailed.noDonation.cta` | Browse projects | Lihat proyek |
| `DonationFailed.errors.commonTips.tipRetry` | Try the same card again  temporary errors usually clear within a few minutes. | Coba lagi dengan kartu yang sama  kesalahan sementara biasanya hilang dalam beberapa menit. |
| `DonationFailed.errors.commonTips.tipCheckBalance` | Make sure your card has enough balance for the donation amount. | Pastikan saldo kartu Anda cukup untuk jumlah donasi. |
| `DonationFailed.errors.commonTips.tipUseAnotherCard` | Try a different card or payment method. | Coba kartu atau metode pembayaran lain. |
| `DonationFailed.errors.commonTips.tipContactBank` | Call your bank to ask why the payment was blocked. | Hubungi bank Anda untuk menanyakan mengapa pembayaran diblokir. |
| `DonationFailed.errors.commonTips.tipUseTransfer` | Use the bank transfer option below  it always works. | Gunakan opsi transfer bank di bawah ini  cara ini selalu berhasil. |
| `DonationFailed.errors.insufficientFunds.title` | Insufficient funds | Saldo tidak mencukupi |
| `DonationFailed.errors.insufficientFunds.reason` | Your bank reported that the card doesn't have enough balance to complete this donation. | Bank Anda melaporkan bahwa saldo kartu tidak cukup untuk menyelesaikan donasi ini. |
| `DonationFailed.errors.insufficientFunds.fix` | Top up your card, lower the donation amount, or try a different card. | Isi ulang saldo kartu Anda, kurangi jumlah donasi, atau coba kartu lain. |
| `DonationFailed.errors.cardDeclined.title` | Your bank declined the card | Bank Anda menolak kartu |
| `DonationFailed.errors.cardDeclined.reason` | Your card issuer refused this transaction. This is the bank's call, not ours  they don't always share the exact reason. | Penerbit kartu Anda menolak transaksi ini. Ini keputusan bank, bukan kami  mereka tidak selalu memberi tahu alasan pastinya. |
| `DonationFailed.errors.cardDeclined.fix` | Try another card, or contact your bank to find out why it was blocked. | Coba kartu lain, atau hubungi bank Anda untuk mengetahui mengapa kartu diblokir. |
| `DonationFailed.errors.expiredCard.title` | The card has expired | Kartu sudah kedaluwarsa |
| `DonationFailed.errors.expiredCard.reason` | The card you used is past its expiry date. Banks won't process payments on expired cards. | Kartu yang Anda gunakan sudah melewati tanggal kedaluwarsa. Bank tidak memproses pembayaran dengan kartu kedaluwarsa. |
| `DonationFailed.errors.expiredCard.fix` | Switch to a valid card. Your bank can issue a replacement if needed. | Gunakan kartu yang masih berlaku. Bank Anda dapat menerbitkan kartu pengganti jika diperlukan. |
| `DonationFailed.errors.invalidCvc.title` | The security code (CVV) was wrong | Kode keamanan (CVV) salah |
| `DonationFailed.errors.invalidCvc.reason` | The 3- or 4-digit CVV/CVC didn't match what your bank has on file. | CVV/CVC 3 atau 4 digit tidak cocok dengan data di bank Anda. |
| `DonationFailed.errors.invalidCvc.fix` | Double-check the security code on the back of your card and try again. | Periksa kembali kode keamanan di bagian belakang kartu Anda, lalu coba lagi. |
| `DonationFailed.errors.incorrectNumber.title` | The card number looks wrong | Nomor kartu tampaknya salah |
| `DonationFailed.errors.incorrectNumber.reason` | The card number we sent didn't match a valid card at your bank. | Nomor kartu yang kami kirim tidak cocok dengan kartu yang valid di bank Anda. |
| `DonationFailed.errors.incorrectNumber.fix` | Re-enter the 16-digit card number carefully and try again. | Masukkan kembali 16 digit nomor kartu dengan teliti, lalu coba lagi. |
| `DonationFailed.errors.lostOrStolen.title` | Card reported lost or stolen | Kartu dilaporkan hilang atau dicuri |
| `DonationFailed.errors.lostOrStolen.reason` | Your bank flagged this card as lost or stolen and won't allow new payments on it. | Bank Anda menandai kartu ini sebagai hilang atau dicuri dan tidak mengizinkan pembayaran baru dengannya. |
| `DonationFailed.errors.lostOrStolen.fix` | Contact your bank for a replacement, then try a different card here. | Hubungi bank Anda untuk kartu pengganti, lalu coba kartu lain di sini. |
| `DonationFailed.errors.doNotHonor.title` | Generic decline by your bank | Penolakan umum oleh bank Anda |
| `DonationFailed.errors.doNotHonor.reason` | Your bank refused the transaction without telling us exactly why. This is often a fraud-prevention block on cross-border donations. | Bank Anda menolak transaksi tanpa memberi tahu kami alasan pastinya. Ini sering kali merupakan pemblokiran pencegahan penipuan untuk donasi lintas negara. |
| `DonationFailed.errors.doNotHonor.fix` | Call the number on the back of your card and ask them to approve this charity donation, then retry. | Hubungi nomor di bagian belakang kartu Anda dan minta mereka menyetujui donasi amal ini, lalu coba lagi. |
| `DonationFailed.errors.limitExceeded.title` | Daily or monthly limit reached | Batas harian atau bulanan tercapai |
| `DonationFailed.errors.limitExceeded.reason` | Your card's daily spend limit or transaction count for the month has been exceeded. | Batas belanja harian kartu Anda atau jumlah transaksi bulan ini telah terlampaui. |
| `DonationFailed.errors.limitExceeded.fix` | Lower the donation amount, wait until tomorrow, or try a different card. | Kurangi jumlah donasi, tunggu hingga besok, atau coba kartu lain. |
| `DonationFailed.errors.currencyNotSupported.title` | Currency not supported by your card | Mata uang tidak didukung oleh kartu Anda |
| `DonationFailed.errors.currencyNotSupported.reason` | Your card can't process payments in the donation currency. | Kartu Anda tidak dapat memproses pembayaran dalam mata uang donasi. |
| `DonationFailed.errors.currencyNotSupported.fix` | Switch the currency from the top-right of the site, or use a card that supports international payments. | Ganti mata uang dari pojok kanan atas situs, atau gunakan kartu yang mendukung pembayaran internasional. |
| `DonationFailed.errors.authenticationFailed.title` | 3-D Secure check failed | Verifikasi 3-D Secure gagal |
| `DonationFailed.errors.authenticationFailed.reason` | Your bank's 3-D Secure verification didn't go through. This usually means the SMS/app code was wrong or timed out. | Verifikasi 3-D Secure dari bank Anda tidak berhasil. Biasanya ini berarti kode SMS/aplikasi salah atau waktunya habis. |
| `DonationFailed.errors.authenticationFailed.fix` | Make sure your phone is reachable, then retry. Have the bank's 3DS app ready before you tap retry. | Pastikan ponsel Anda dapat dihubungi, lalu coba lagi. Siapkan aplikasi 3DS bank Anda sebelum mengetuk coba lagi. |
| `DonationFailed.errors.processingError.title` | Temporary processing error | Kesalahan pemrosesan sementara |
| `DonationFailed.errors.processingError.reason` | The payment didn't go through, but it's not a problem with your card  something on the bank's side glitched. | Pembayaran tidak berhasil, tetapi bukan karena masalah pada kartu Anda  ada gangguan di pihak bank. |
| `DonationFailed.errors.processingError.fix` | Wait a minute and retry. Most processing errors clear by themselves. | Tunggu sebentar lalu coba lagi. Sebagian besar kesalahan pemrosesan hilang dengan sendirinya. |
| `DonationFailed.errors.networkError.title` | Connection problem | Masalah koneksi |
| `DonationFailed.errors.networkError.reason` | We couldn't reach the bank to process the payment. This is almost always a transient network issue. | Kami tidak dapat terhubung ke bank untuk memproses pembayaran. Ini hampir selalu merupakan gangguan jaringan sementara. |
| `DonationFailed.errors.networkError.fix` | Check your internet connection, then retry. The exact same card will most likely succeed. | Periksa koneksi internet Anda, lalu coba lagi. Kemungkinan besar kartu yang sama akan berhasil. |
| `DonationFailed.errors.issuerUnavailable.title` | Your bank's system is unavailable | Sistem bank Anda tidak tersedia |
| `DonationFailed.errors.issuerUnavailable.reason` | Your card issuer's payment system is temporarily down or unreachable. | Sistem pembayaran penerbit kartu Anda sedang tidak aktif atau tidak dapat dijangkau untuk sementara. |
| `DonationFailed.errors.issuerUnavailable.fix` | Wait a few minutes and try again, or use a different card from another bank. | Tunggu beberapa menit lalu coba lagi, atau gunakan kartu dari bank lain. |
| `DonationFailed.errors.fraudSuspected.title` | Blocked as suspected fraud | Diblokir karena dicurigai penipuan |
| `DonationFailed.errors.fraudSuspected.reason` | Your bank's fraud system flagged the donation. Charity donations from a new merchant can trigger this  it's a false positive most of the time. | Sistem antipenipuan bank Anda menandai donasi ini. Donasi amal ke merchant baru dapat memicu hal ini  sebagian besar merupakan peringatan keliru. |
| `DonationFailed.errors.fraudSuspected.fix` | Call the number on the back of your card, confirm it's really you, and ask them to whitelist this merchant. | Hubungi nomor di bagian belakang kartu Anda, pastikan bahwa itu memang Anda, dan minta mereka memasukkan merchant ini ke daftar tepercaya. |
| `DonationFailed.errors.generic.title` | Payment didn't go through | Pembayaran tidak berhasil |
| `DonationFailed.errors.generic.reason` | Something stopped the payment from completing. We weren't given a specific reason. | Ada sesuatu yang menghentikan pembayaran. Kami tidak menerima alasan spesifiknya. |
| `DonationFailed.errors.generic.fix` | Try again, switch to a different card, or use the bank transfer option below. | Coba lagi, gunakan kartu lain, atau gunakan opsi transfer bank di bawah ini. |
| `CampaignsPage.minAmount` | Minimum ($) | Minimal ($) |
| `Profile.nav.settingsDesc` | Security, password and notification preferences | Keamanan, kata sandi, dan preferensi notifikasi |
| `Profile.toast.notificationsUpdated` | Notification preferences saved | Preferensi notifikasi disimpan |
| `Profile.account.namePlaceholder` | Your name | Nama Anda |
| `Profile.account.addressTitle` | Address | Alamat |
| `Profile.settings.securityTitle` | Security & password | Keamanan & kata sandi |
| `Profile.support.newTitle` | Open a support request | Ajukan permintaan bantuan |
| `Profile.support.newSubtitle` | Our team will get back to you by email. | Tim kami akan menghubungi Anda melalui email. |
| `Profile.support.subjectLabel` | Topic | Topik |
| `Profile.support.bodyLabel` | Your message | Pesan Anda |
| `Profile.support.bodyPlaceholder` | Tell us what's going on… | Ceritakan apa yang terjadi… |
| `Profile.support.bodyHint` | {remaining} characters remaining | {remaining} karakter tersisa |
| `Profile.support.submit` | Send request | Kirim permintaan |
| `Profile.support.sent` | Your message was sent | Pesan Anda telah terkirim |
| `Profile.support.failed` | Could not send your message | Pesan Anda tidak dapat dikirim |
| `Profile.support.errorMin` | Message must be at least 3 characters | Pesan minimal 3 karakter |
| `Profile.support.historyTitle` | Your previous requests | Permintaan Anda sebelumnya |
| `Profile.support.historySubtitle` | The last 50 messages you've sent through this form. | 50 pesan terakhir yang Anda kirim melalui formulir ini. |
| `Profile.support.historyEmpty` | You haven't sent any support messages yet. | Anda belum mengirim pesan bantuan apa pun. |
| `Profile.support.subjects.COMPLAINT` | Complaint | Keluhan |
| `Profile.support.subjects.DONATION_ISSUE` | Donation issue | Masalah donasi |
| `Profile.support.subjects.CAMPAIGN_SUPPORT` | Project / campaign question | Pertanyaan proyek / kampanye |
| `Profile.support.subjects.PARTNERSHIP` | Partnership | Kemitraan |
| `Profile.support.subjects.VOLUNTEERING` | Volunteering | Relawan |
| `Profile.support.subjects.GENERAL` | General | Umum |
| `Profile.avatar.change` | Change photo | Ganti foto |
| `Profile.avatar.remove` | Remove photo | Hapus foto |
| `Profile.avatar.updated` | Profile photo updated | Foto profil diperbarui |
| `Profile.avatar.removed` | Profile photo removed | Foto profil dihapus |
| `Profile.avatar.failed` | Could not update your photo | Foto Anda tidak dapat diperbarui |
| `Profile.avatar.notImage` | Please pick an image file | Silakan pilih file gambar |
| `Profile.avatar.tooLarge` | Image must be smaller than 2 MB | Ukuran gambar harus kurang dari 2 MB |
| `Profile.countryPicker.title` | Choose your country | Pilih negara Anda |
| `Profile.countryPicker.search` | Search countries… | Cari negara… |
| `Profile.countryPicker.noResults` | No countries match your search | Tidak ada negara yang cocok dengan pencarian Anda |
| `Profile.countryPicker.none` | Not specified | Tidak ditentukan |
| `Profile.password.label` | Password | Kata sandi |
| `Profile.password.descSet` | Your account is protected with a password. You can change it any time. | Akun Anda dilindungi kata sandi. Anda dapat mengubahnya kapan saja. |
| `Profile.password.descUnset` | You signed in with a social provider. Set a password to also sign in with email. | Anda masuk dengan akun media sosial. Buat kata sandi agar dapat masuk juga dengan email. |
| `Profile.password.change` | Change password | Ubah kata sandi |
| `Profile.password.set` | Set a password | Buat kata sandi |
| `Profile.password.currentLabel` | Current password | Kata sandi saat ini |
| `Profile.password.newLabel` | New password | Kata sandi baru |
| `Profile.password.confirmLabel` | Confirm new password | Konfirmasi kata sandi baru |
| `Profile.password.hint` | At least 8 characters. Mix letters, numbers and a symbol for a strong password. | Minimal 8 karakter. Gabungkan huruf, angka, dan simbol untuk kata sandi yang kuat. |
| `Profile.password.show` | Show password | Tampilkan kata sandi |
| `Profile.password.hide` | Hide password | Sembunyikan kata sandi |
| `Profile.password.save` | Save password | Simpan kata sandi |
| `Profile.password.cancel` | Cancel | Batal |
| `Profile.password.success` | Password updated | Kata sandi diperbarui |
| `Profile.password.failed` | Could not update your password | Kata sandi Anda tidak dapat diperbarui |
| `Profile.password.errorMinLength` | Password must be at least 8 characters | Kata sandi minimal 8 karakter |
| `Profile.password.errorMismatch` | New passwords do not match | Kata sandi baru tidak cocok |
| `Profile.password.strengthWeak` | Weak | Lemah |
| `Profile.password.strengthOk` | OK | Cukup |
| `Profile.password.strengthStrong` | Strong | Kuat |
| `Profile.impact.totalGiven` | Total given | Total donasi |
| `Profile.impact.monthlyMrr` | Monthly giving | Donasi bulanan |
| `Profile.impact.supportedCampaigns` | Supported projects | Proyek yang didukung |
| `Profile.impact.streak` | Streak | Beruntun |
| `Profile.impact.acrossDonations` | across {count} donation(s) | dari {count} donasi |
| `Profile.impact.acrossSubs` | across {count} subscription(s) | dari {count} langganan |
| `Profile.impact.distinctCampaigns` | Distinct projects you've supported | Proyek berbeda yang telah Anda dukung |
| `Profile.impact.monthsStreak` | {count} month(s) in a row | {count} bulan berturut-turut |
| `Profile.impact.noStreak` | Start a streak | Mulai donasi beruntun |
| `Profile.impact.lastDonation` | Last donation | Donasi terakhir |
| `Profile.impact.badgesEarned` | {count} badge(s) earned | {count} lencana diperoleh |
| `Profile.impact.badgesHint` | View your badges on the homepage donor board | Lihat lencana Anda di papan donatur halaman beranda |
| `achievements.programsKpi1` | Meals and parcels delivered | Makanan dan paket yang disalurkan |
| `achievements.programsKpi2` | Litres of water and distribution points | Liter air dan titik distribusi |
| `achievements.programsKpi3` | Families equipped | Keluarga yang dibekali |
| `achievements.programsKpi4` | Students continuing their education | Pelajar yang melanjutkan pendidikan |
| `achievements.programsKpi5` | Homes restored and families still in place | Rumah yang dipulihkan dan keluarga yang tetap bertahan |
| `achievements.programsKpi6` | Medical cases supported | Kasus medis yang dibantu |
| `aqsa.lm1_tag` | Center of the Mosque | Pusat Masjid |
| `aqsa.lm1_title` | The Dome of the Rock | Kubah Batu |
| `aqsa.lm1_slotHint` | Image of the Dome of the Rock | Gambar Kubah Batu |
| `aqsa.lm1_text` | It stands at the center of the raised Rock courtyard above the Noble Rock  an octagonal building topped with a golden dome, its walls faced with blue tiles renewed in the Ottoman era. It is among the oldest Islamic buildings still standing today. | Berdiri di tengah pelataran Batu yang ditinggikan, di atas Batu Mulia  bangunan segi delapan berkubah emas, dindingnya dilapisi ubin biru yang diperbarui pada masa Utsmaniyah. Bangunan ini termasuk bangunan Islam tertua yang masih berdiri hingga kini. |
| `aqsa.lm1_k1` | Built: | Dibangun: |
| `aqsa.lm1_v1` | Under Abd al-Malik ibn Marwan, completed 72 AH | Pada masa Abdul Malik bin Marwan, selesai tahun 72 H |
| `aqsa.lm1_k2` | Location: | Lokasi: |
| `aqsa.lm1_v2` | The Rock courtyard, at the centre of the mosque grounds | Pelataran Batu, di tengah kompleks masjid |
| `aqsa.lm2_tag` | South of the Mosque | Selatan Masjid |
| `aqsa.lm2_title` | Al-Qibli Prayer Hall | Masjid Al-Qibli |
| `aqsa.lm2_slotHint` | Image of Al-Qibli Prayer Hall | Gambar Masjid Al-Qibli |
| `aqsa.lm2_text` | The large lead-domed building at the southernmost, qibla-facing end of the mosque  the main hall for Friday and congregational prayer. Built in the Umayyad era, and rebuilt in succession by the Umayyads, Abbasids, Fatimids, Ayyubids, Mamluks and Ottomans. | Bangunan besar berkubah timah di ujung paling selatan masjid, menghadap kiblat  ruang utama untuk salat Jumat dan salat berjamaah. Dibangun pada masa Umayyah, lalu dibangun kembali secara bergantian oleh Umayyah, Abbasiyah, Fatimiyah, Ayyubiyah, Mamluk, dan Utsmaniyah. |
| `aqsa.lm2_k1` | Area: | Luas: |
| `aqsa.lm2_v1` | About 4,000 m² · 80 × 55 m, with 11 doors | Sekitar 4.000 m² · 80 × 55 m, dengan 11 pintu |
| `aqsa.lm2_k2` | Notable feature: | Ciri khas: |
| `aqsa.lm2_v2` | The mihrab, the minbar and Maqam al-Arba'in | Mihrab, mimbar, dan Maqam al-Arba'in |
| `aqsa.lm3_tag` | South-east | Tenggara |
| `aqsa.lm3_title` | Al-Marwani Prayer Hall | Mushala Al-Marwani |
| `aqsa.lm3_slotHint` | Image of Al-Marwani Prayer Hall | Gambar Mushala Al-Marwani |
| `aqsa.lm3_text` | A vast vaulted hall on massive columns beneath the south-eastern corner of the mosque, part of the levelling that raised the mosque courtyard. It was cleared and prepared for prayer in the 1990s, becoming one of its largest halls. | Ruang berkubah lengkung yang luas di atas tiang-tiang besar di bawah sudut tenggara masjid, bagian dari struktur penopang yang meninggikan pelataran masjid. Ruang ini dibersihkan dan disiapkan untuk salat pada tahun 1990-an, dan menjadi salah satu ruang salat terbesarnya. |
| `aqsa.lm3_k1` | Location: | Lokasi: |
| `aqsa.lm3_v1` | Below the level of the south-eastern courtyard | Di bawah permukaan pelataran tenggara |
| `aqsa.lm3_k2` | Character: | Karakter: |
| `aqsa.lm3_v2` | Massive Stone Arcades and Arches | Serambi dan Lengkungan Batu yang Kokoh |
| `aqsa.lm4_tag` | Beneath Al-Qibli | Di Bawah Al-Qibli |
| `aqsa.lm4_title` | The Old Aqsa Mosque | Al-Aqsa Lama |
| `aqsa.lm4_slotHint` | Image of the Old Aqsa Mosque | Gambar Al-Aqsa Lama |
| `aqsa.lm4_text` | A vaulted passage and prayer hall extending beneath Al-Qibli, ending at the Double Gate in the southern wall  once an entrance for worshippers before the southern gates were closed. | Lorong berkubah dan ruang salat yang membentang di bawah Al-Qibli, berujung di Gerbang Ganda pada tembok selatan  dahulu menjadi pintu masuk jemaah sebelum gerbang-gerbang selatan ditutup. |
| `aqsa.lm4_k1` | Connects to: | Terhubung ke: |
| `aqsa.lm4_v1` | Leads to the closed Double Gate | Menuju Gerbang Ganda yang tertutup |
| `aqsa.lm4_v2` | Opened for prayer during crowded times | Dibuka untuk salat pada saat ramai |
| `aqsa.lm5_tag` | East of the Dome | Timur Kubah |
| `aqsa.lm5_title` | The Dome of the Chain | Kubah Rantai |
| `aqsa.lm5_slotHint` | Image of the Dome of the Chain | Gambar Kubah Rantai |
| `aqsa.lm5_text` | A small open dome resting on marble columns directly east of the Dome of the Rock, among the oldest domes still standing in the mosque, used as a prayer spot and a place for sitting and teaching. | Kubah kecil terbuka yang bertumpu pada tiang-tiang marmer tepat di sebelah timur Kubah Batu, termasuk kubah tertua yang masih berdiri di masjid, digunakan sebagai tempat salat serta tempat duduk dan mengajar. |
| `aqsa.lm5_k1` | Style: | Gaya: |
| `aqsa.lm5_v1` | An open structure on columns, without walls | Bangunan terbuka di atas tiang, tanpa dinding |
| `aqsa.lm5_k2` | Location: | Lokasi: |
| `aqsa.lm5_v2` | Adjoining the Dome of the Rock to the east | Bersebelahan dengan Kubah Batu di sebelah timur |
| `aqsa.lm6_tag` | The Mosque's Walls | Dinding Masjid |
| `aqsa.lm6_title` | The Four Minarets | Empat Menara |
| `aqsa.lm6_slotHint` | Image of one of the mosque's minarets | Gambar salah satu menara masjid |
| `aqsa.lm6_text` | The mosque has four standing minarets: the Bab al-Asbat minaret to the north, the Bab al-Ghawanima minaret to the north-west, the Bab al-Silsila minaret to the west, and the Fakhriyya minaret to the south-west. Most were built in the Ayyubid and Mamluk eras. | Masjid ini memiliki empat menara yang masih berdiri: menara Bab al-Asbat di utara, menara Bab al-Ghawanima di barat laut, menara Bab al-Silsila di barat, dan menara Fakhriyya di barat daya. Sebagian besar dibangun pada masa Ayyubiyah dan Mamluk. |
| `aqsa.lm6_k1` | Number: | Jumlah: |
| `aqsa.lm6_v1` | Four minarets on the northern and western walls | Empat menara di dinding utara dan barat |
| `aqsa.lm6_k2` | Architecture: | Arsitektur: |
| `aqsa.lm6_v2` | Ayyubid and Mamluk | Ayyubiyah dan Mamluk |
| `aqsa.lm7_tag` | The Courtyards | Pelataran |
| `aqsa.lm7_title` | The Arcades and Learning Platforms | Serambi dan Mimbar Ilmu |
| `aqsa.lm7_slotHint` | Image of the mosque's arcades and learning platforms | Gambar serambi dan mimbar ilmu masjid |
| `aqsa.lm7_text` | Stone arcades and vaults surround the Rock courtyard, and learning platforms are spread across the grounds, where teaching and memorisation circles have been held for centuries and are still used for lessons and retreat. | Serambi dan lengkungan batu mengelilingi pelataran Batu, dan mimbar-mimbar ilmu tersebar di seluruh kompleks, tempat halakah pengajaran dan hafalan diadakan selama berabad-abad dan hingga kini masih digunakan untuk pelajaran dan iktikaf. |
| `aqsa.lm7_k1` | Use: | Fungsi: |
| `aqsa.lm7_v1` | Study and memorisation circles, and gatherings of the murabitun | Halakah ilmu dan hafalan, serta perkumpulan para murabithun |
| `aqsa.lm7_k2` | Extent: | Cakupan: |
| `aqsa.lm7_v2` | Around the Rock courtyard and across the grounds | Di sekitar pelataran Batu dan di seluruh kompleks |
| `aqsa.lm8_tag` | Water | Air |
| `aqsa.lm8_title` | The Wells and Fountains | Sumur dan Air Mancur |
| `aqsa.lm8_slotHint` | Image of Qaytbay's fountain or the mosque's wells | Gambar Sabil Qaytbay atau sumur-sumur masjid |
| `aqsa.lm8_text` | The mosque has thirty-seven wells collecting rainwater, and fountains for drinking and ablution, the most famous being the Mamluk-era Qaytbay Fountain west of the Rock courtyard, alongside the Cup Ablution Place between Al-Qibli and the Rock courtyard. | Masjid ini memiliki tiga puluh tujuh sumur penampung air hujan, serta air mancur untuk minum dan berwudu, yang paling terkenal adalah Sabil Qaytbay dari masa Mamluk di sebelah barat pelataran Batu, di samping Tempat Wudu Al-Kas di antara Al-Qibli dan pelataran Batu. |
| `aqsa.lm8_k1` | Wells: | Sumur: |
| `aqsa.lm8_v1` | 37 wells · managed by the Jerusalem Waqf Department | 37 sumur · dikelola oleh Dinas Wakaf Al-Quds |
| `aqsa.lm8_k2` | Most notable: | Yang paling terkenal: |
| `aqsa.lm8_v2` | Qaytbay Fountain · the Cup Ablution Place | Sabil Qaytbay · Tempat Wudu Al-Kas |
| `aqsa.lm9_tag` | The Surroundings | Sekitar Masjid |
| `aqsa.lm9_title` | The Schools and Zawiyas | Madrasah dan Zawiyah |
| `aqsa.lm9_slotHint` | Image of the schools surrounding the mosque | Gambar madrasah-madrasah di sekitar masjid |
| `aqsa.lm9_text` | Ayyubid and Mamluk-era schools, hospices and zawiyas surround the mosque to the north and west, built to serve students and residents; many today are homes for Jerusalemite families adjoining the mosque walls. | Madrasah, ribath, dan zawiyah dari masa Ayyubiyah dan Mamluk mengelilingi masjid di sebelah utara dan barat, dibangun untuk melayani para pelajar dan penduduk; banyak di antaranya kini menjadi rumah keluarga-keluarga Al-Quds yang bersebelahan dengan dinding masjid. |
| `aqsa.lm9_k1` | Era: | Masa: |
| `aqsa.lm9_v1` | Ayyubid and Mamluk | Ayyubiyah dan Mamluk |
| `aqsa.lm9_k2` | Examples: | Contoh: |
| `aqsa.lm9_v2` | Al-Ashrafiyya · Al-Tankiziyya · Al-Umariyya schools | Madrasah Al-Ashrafiyya · Al-Tankiziyya · Al-Umariyya |
| `aqsa.tl1_year` | Before Islam | Sebelum Islam |
| `aqsa.tl1_title` | The Second Mosque on Earth | Masjid Kedua di Muka Bumi |
| `aqsa.tl1_text` | Built forty years after the Sacred Mosque, its structure maintained successively by the prophets, peace be upon them. | Dibangun empat puluh tahun setelah Masjidil Haram, bangunannya dipelihara secara bergantian oleh para nabi, semoga keselamatan tercurah atas mereka. |
| `aqsa.tl2_year` | 15 AH / 637 CE | 15 H / 637 M |
| `aqsa.tl2_title` | The Umarid Conquest | Pembebasan oleh Umar |
| `aqsa.tl2_text` | Umar ibn al-Khattab entered Jerusalem peacefully and gave its people the Umarid Covenant, securing them and their churches. | Umar bin Khattab memasuki Al-Quds secara damai dan memberikan kepada penduduknya Perjanjian Umariyah, yang menjamin keamanan mereka dan gereja-gereja mereka. |
| `aqsa.tl3_year` | 72 AH / 691 CE | 72 H / 691 M |
| `aqsa.tl3_title` | Construction of the Dome of the Rock | Pembangunan Kubah Batu |
| `aqsa.tl3_text` | The Dome of the Rock was completed under Abd al-Malik ibn Marwan, and Al-Qibli Prayer Hall was later built in the Umayyad era. | Kubah Batu selesai dibangun pada masa Abdul Malik bin Marwan, dan Masjid Al-Qibli kemudian dibangun pada masa Umayyah. |
| `aqsa.tl4_year` | 492 AH / 1099 CE | 492 H / 1099 M |
| `aqsa.tl4_title` | The Crusader Occupation | Pendudukan Tentara Salib |
| `aqsa.tl4_text` | Jerusalem was occupied and the mosque converted into a church and stable, lasting about ninety years. | Al-Quds diduduki dan masjid diubah menjadi gereja dan kandang kuda, berlangsung sekitar sembilan puluh tahun. |
| `aqsa.tl5_year` | 583 AH / 1187 CE | 583 H / 1187 M |
| `aqsa.tl5_title` | The Liberation by Saladin | Pembebasan oleh Salahuddin |
| `aqsa.tl5_text` | Saladin liberated Jerusalem after the Battle of Hattin, restored the mosque, and installed the minbar of Nur al-Din. | Salahuddin membebaskan Al-Quds setelah Pertempuran Hattin, memulihkan masjid, dan memasang mimbar Nuruddin. |
| `aqsa.tl6_year` | 947 AH / 1541 CE | 947 H / 1541 M |
| `aqsa.tl6_title` | The Ottoman Era | Masa Utsmaniyah |
| `aqsa.tl6_text` | Jerusalem's wall was renewed under Sultan Suleiman the Magnificent, and the Dome of the Rock was faced with tiles. | Tembok Al-Quds diperbarui pada masa Sultan Sulaiman Al-Qanuni, dan Kubah Batu dilapisi ubin. |
| `aqsa.tl7_year` | 1967 CE | 1967 M |
| `aqsa.tl7_title` | The Occupation of East Jerusalem | Pendudukan Al-Quds Timur |
| `aqsa.tl7_text` | East Jerusalem, containing Al-Aqsa Mosque, was occupied, and the Maghariba Quarter adjoining the Western Wall was demolished. | Al-Quds Timur, tempat Masjid Al-Aqsa berada, diduduki, dan Kampung Maghariba yang bersebelahan dengan Tembok Buraq dihancurkan. |
| `aqsa.tl8_year` | 1969 CE | 1969 M |
| `aqsa.tl8_title` | The Mosque Fire | Pembakaran Masjid |
| `aqsa.tl8_text` | Fire was set in Al-Qibli Prayer Hall, consuming the historic minbar of Nur al-Din Zangi, later replaced. | Masjid Al-Qibli dibakar, dan api melalap mimbar bersejarah Nuruddin Zanki, yang kemudian diganti. |
| `aqsa.th1_title` | Repeated Incursions | Penyerbuan Berulang |
| `aqsa.th1_text` | Settler groups enter via Bab al-Maghariba under armed protection and perform rituals in our courtyards. | Kelompok pemukim masuk melalui Bab al-Maghariba di bawah perlindungan bersenjata dan melakukan ritual di pelataran kita. |
| `aqsa.th2_title` | Temporal and Spatial Division | Pembagian Waktu dan Tempat |
| `aqsa.th2_text` | Attempts to allocate times and spaces inside the mosque to non-Muslims at the expense of worshippers. | Upaya mengalokasikan waktu dan tempat di dalam masjid bagi non-Muslim dengan mengorbankan jemaah. |
| `aqsa.th3_title` | Excavations Beneath the Mosque | Penggalian di Bawah Masjid |
| `aqsa.th3_text` | Tunnels and excavations around and beneath it threaten its foundations and structure. | Terowongan dan penggalian di sekitar dan di bawahnya mengancam fondasi dan strukturnya. |
| `aqsa.th4_title` | Entry Restrictions and Expulsions | Pembatasan Akses dan Pengusiran |
| `aqsa.th4_text` | Barring categories of people from access, and expulsion orders against murabitun, staff and guards. | Pelarangan akses bagi kelompok-kelompok tertentu, serta perintah pengusiran terhadap para murabithun, pegawai, dan penjaga. |
| `aqsa.th5_title` | Restricting Restoration and Maintenance | Pembatasan Restorasi dan Pemeliharaan |
| `aqsa.th5_text` | Obstruction of restoration work inside it, leaving damage in the buildings and arcades. | Penghalangan pekerjaan restorasi di dalamnya, sehingga kerusakan pada bangunan dan serambi dibiarkan. |
| `aqsa.th6_title` | Emptying the surroundings of their people | Mengosongkan sekitarnya dari penduduknya |
| `aqsa.th6_text` | Taxes and demolition and eviction orders against Old City residents to displace them from the mosque. | Pajak serta perintah pembongkaran dan pengusiran terhadap penduduk Kota Tua untuk menjauhkan mereka dari masjid. |
| `cart.cardOnBankPage` | You will enter your card details securely on the bank’s own payment page after you continue. | Anda akan memasukkan data kartu dengan aman di halaman pembayaran milik bank setelah melanjutkan. |
| `cart.cardUnavailable` | Card payment is temporarily unavailable. Please use bank transfer. | Pembayaran kartu sedang tidak tersedia untuk sementara. Silakan gunakan transfer bank. |
| `cart.bankSubAccountLabel` | Sub No. | No. Sub |
| `common.bookletTagFoundation` | Association Publication | Publikasi Yayasan |
| `common.bookletIsharatSummary` | A reading of the Qur'anic signs concerning the Children of Israel and the qualities of those raised against them, in a plain, foundational style. | Bacaan atas isyarat-isyarat Al-Qur'an tentang Bani Israil dan sifat-sifat orang yang dibangkitkan untuk menghadapi mereka, dengan gaya yang sederhana dan mendasar. |
| `common.readBooklet` | Read the Booklet | Baca Buklet |
| `common.bookletFormatPdf` | Booklet · PDF | Buklet · PDF |
| `common.bookletLanguageArabic` | In Arabic | Dalam bahasa Arab |
| `navigation.waqf` | Waqf | Wakaf |
| `volunteer.heroTitle` | Volunteer With Us | Menjadi Relawan Bersama Kami |
| `volunteer.heroSubtitle` | Our field team in Al-Quds and Gaza depends on trusted volunteers. Choose your area and share your time and expertise with us. | Tim lapangan kami di Al-Quds dan Gaza bergantung pada relawan tepercaya. Pilih bidang Anda dan bagikan waktu serta keahlian Anda bersama kami. |
| `volunteer.formTitle` | Volunteering Form | Formulir Relawan |
| `volunteer.countryLabel` | Country | Negara |
| `volunteer.bioLabel` | About Your Experience | Tentang Pengalaman Anda |
| `volunteer.errorValidation` | Check your name and email address before sending. | Periksa nama dan alamat email Anda sebelum mengirim. |
| `volunteer.receivedNote` | The "{field}" team will review your application and contact you by email shortly. | Tim "{field}" akan meninjau lamaran Anda dan segera menghubungi Anda melalui email. |
| `volunteer.track1Title` | Translation | Penerjemahan |
| `volunteer.track1Text` | Translating content and reports between Arabic, Turkish and English. | Menerjemahkan konten dan laporan antara bahasa Arab, Turki, dan Inggris. |
| `volunteer.track2Title` | Media and Content | Media dan Konten |
| `volunteer.track2Text` | Photography, writing, and running the social media accounts. | Fotografi, penulisan, dan pengelolaan akun media sosial. |
| `volunteer.track3Title` | Technology | Teknologi |
| `volunteer.track3Text` | Technical support and development for the website and internal systems. | Dukungan teknis dan pengembangan situs web serta sistem internal. |
| `volunteer.track4Title` | Remote Support | Dukungan Jarak Jauh |
| `volunteer.track4Text` | Administrative and technical work done from anywhere in the world. | Pekerjaan administratif dan teknis yang dilakukan dari mana saja di dunia. |
| `volunteer.track5Title` | Association Representative in Your Country | Perwakilan Yayasan di Negara Anda |
| `volunteer.track5Text` | Representing the association officially in your country and following up its activities and donors there. | Mewakili yayasan secara resmi di negara Anda serta menindaklanjuti kegiatan dan donaturnya di sana. |
| `Gift.emailOpenCta` | Open your gift | Buka hadiah Anda |
| `CardGive.hadithSource` | Hadith · Bukhari & Muslim | Hadis · Bukhari & Muslim |
| `ramadan.dollarNotice` | To verify your card we charge only $1 now, counted as a donation to the same projects. Your scheduled donations start in Ramadan as you chose. | Untuk memverifikasi kartu Anda, kami hanya menagih $1 sekarang, yang dihitung sebagai donasi untuk proyek yang sama. Donasi terjadwal Anda dimulai pada bulan Ramadan sesuai pilihan Anda. |
| `ramadan.homeBadge` | Ramadan {year} · starts in {days, plural, one {# day} other {# days}} | Ramadan {year} · dimulai dalam {days, plural, one {# hari} other {# hari}} |
| `ramadan.homeBannerTitle` | Schedule your giving for all of Ramadan | Jadwalkan donasi Anda untuk sepanjang Ramadan |
| `ramadan.homeBannerAccent` | now | sekarang |
| `ramadan.homeBannerText` | Choose the days and the amount once; your donation goes out automatically every day after Fajr or before Maghrib. | Pilih hari dan jumlahnya sekali saja; donasi Anda tersalurkan otomatis setiap hari setelah Subuh atau sebelum Magrib. |
| `ramadan.homeStart` | Start scheduling | Mulai menjadwalkan |
| `ramadan.homeHow` | How it works | Cara kerjanya |
| `ramadan.homeSectionBadge` | New · Ramadan {year} | Baru · Ramadan {year} |
| `ramadan.homeSectionTitle` | Ramadan giving, | Donasi Ramadan, |
| `ramadan.homeSectionAccent` | scheduled ahead | dijadwalkan sejak awal |
| `ramadan.homeSectionText` | Plan the whole month's giving in two minutes, and we make each donation on its day. | Rencanakan donasi sebulan penuh dalam dua menit, dan kami salurkan setiap donasi pada harinya. |
| `ramadan.homePoint1` | Choose your days | Pilih hari Anda |
| `ramadan.homePoint1Desc` | All of Ramadan, Fridays, the last ten nights or chosen days | Sepanjang Ramadan, hari Jumat, sepuluh malam terakhir, atau hari pilihan |
| `ramadan.homePoint2` | Make it yours | Sesuaikan dengan keinginan Anda |
| `ramadan.homePoint2Desc` | Give more on the 27th night or on Fridays | Berdonasi lebih banyak pada malam ke-27 atau hari Jumat |
| `ramadan.homePoint3` | Given automatically | Tersalurkan otomatis |
| `ramadan.homePoint3Desc` | After Fajr or before Maghrib in your city, for the projects you choose | Setelah Subuh atau sebelum Magrib di kota Anda, untuk proyek yang Anda pilih |
| `ramadan.homeSectionCta` | Schedule your giving | Jadwalkan donasi Anda |
| `ramadan.homeStartsOn` | Ramadan is expected to start on {date} | Ramadan diperkirakan dimulai pada {date} |
| `ramadan.hadithRef` | Bukhari and Muslim | Bukhari dan Muslim |
| `ramadan.summaryTitle` | Schedule summary | Ringkasan jadwal |
| `ramadan.mapTitle` | Donations across the month | Donasi sepanjang bulan |
| `ramadan.firstCharge` | First donation | Donasi pertama |
| `ramadan.lastCharge` | Last donation | Donasi terakhir |
| `ramadan.completeCardHint` | Enter the card details and CVC and accept the terms to confirm | Masukkan data kartu dan CVC, lalu setujui ketentuan untuk mengonfirmasi |
| `ramadan.metaTitle` | Schedule your Ramadan giving | Jadwalkan donasi Ramadan Anda |
| `ramadan.metaDescription` | Set your Ramadan donations for the whole month in advance; they go out automatically on the days and at the times you choose. | Atur donasi Ramadan Anda untuk sebulan penuh sejak awal; donasi tersalurkan otomatis pada hari dan waktu yang Anda pilih. |
| `ramadan.title` | Ramadan giving schedule | Jadwal donasi Ramadan |
| `ramadan.previewBadge` | Team preview · not published | Pratinjau tim · belum dipublikasikan |
| `ramadan.back` | Back | Kembali |
| `ramadan.stepOf` | Step {step} of {total} · {name} | Langkah {step} dari {total} · {name} |
| `ramadan.stepsLabel` | Scheduling steps | Langkah penjadwalan |
| `ramadan.stepDays` | Days | Hari |
| `ramadan.stepCalendar` | Calendar | Kalender |
| `ramadan.stepProjects` | Projects | Proyek |
| `ramadan.stepReview` | Review | Tinjau |
| `ramadan.introTitle` | Ramadan giving schedule | Jadwal donasi Ramadan |
| `ramadan.introBody` | Set your donations for the whole of Ramadan in advance. They are made automatically on the days and at the times you choose, for the projects you select. | Atur donasi Anda untuk sepanjang Ramadan sejak awal. Donasi dilakukan otomatis pada hari dan waktu yang Anda pilih, untuk proyek yang Anda tentukan. |
| `ramadan.daysTitle` | Giving days | Hari donasi |
| `ramadan.daysHint` | You can combine plans, such as Fridays and the last ten nights | Anda dapat menggabungkan paket, misalnya hari Jumat dan sepuluh malam terakhir |
| `ramadan.plan_all` | All of Ramadan | Sepanjang Ramadan |
| `ramadan.plan_all_desc` | A donation every day of the month | Donasi setiap hari selama sebulan |
| `ramadan.plan_fridays` | Ramadan Fridays | Jumat-Jumat Ramadan |
| `ramadan.plan_fridays_desc` | Every Friday of the month | Setiap hari Jumat dalam bulan ini |
| `ramadan.plan_last10` | The last ten nights | Sepuluh malam terakhir |
| `ramadan.plan_last10_desc` | From the 21st to the 30th | Dari tanggal 21 hingga 30 |
| `ramadan.plan_witr` | The odd nights | Malam-malam ganjil |
| `ramadan.plan_witr_desc` | Nights 21, 23, 25, 27, 29 | Malam ke-21, 23, 25, 27, 29 |
| `ramadan.plan_custom` | Choose the days myself on the calendar | Pilih sendiri hari-harinya di kalender |
| `ramadan.daysCount` | {count, plural, one {# day} other {# days}} | {count, plural, one {# hari} other {# hari}} |
| `ramadan.amountTitle` | Daily amount | Jumlah harian |
| `ramadan.otherAmount` | Other amount (USD) | Jumlah lain (USD) |
| `ramadan.doubleTitle` | Double it in the last ten nights | Gandakan pada sepuluh malam terakhir |
| `ramadan.doubleHint` | Twice the daily amount from 21 to 30 Ramadan | Dua kali jumlah harian dari 21 hingga 30 Ramadan |
| `ramadan.calendarTitle` | Ramadan {year} calendar | Kalender Ramadan {year} |
| `ramadan.datesConfirmed` | Dates confirmed by the moon sighting | Tanggal dikonfirmasi berdasarkan rukyatul hilal |
| `ramadan.datesEstimated` | Dates are estimated and adjust automatically when the moon is sighted | Tanggal masih perkiraan dan akan disesuaikan otomatis saat hilal terlihat |
| `ramadan.clearAll` | Clear all | Hapus semua |
| `ramadan.wd0` | Sa | Sab |
| `ramadan.wd1` | Su | Min |
| `ramadan.wd2` | Mo | Sen |
| `ramadan.wd3` | Tu | Sel |
| `ramadan.wd4` | We | Rab |
| `ramadan.wd5` | Th | Kam |
| `ramadan.wd6` | Fr | Jum |
| `ramadan.notScheduled` | not scheduled | tidak dijadwalkan |
| `ramadan.calendarHint` | Tap any day to add or remove it, or to set its own amount. | Ketuk hari mana pun untuk menambah atau menghapusnya, atau untuk mengatur jumlahnya sendiri. |
| `ramadan.projectsTitle` | Projects and intention | Proyek dan niat |
| `ramadan.splitNote` | The daily amount is shared equally between {count} projects | Jumlah harian dibagi rata untuk {count} proyek |
| `ramadan.intentTitle` | Intention | Niat |
| `ramadan.intent_self` | For myself | Untuk diri sendiri |
| `ramadan.intent_parents` | For my parents | Untuk orang tua saya |
| `ramadan.intent_other` | For someone else | Untuk orang lain |
| `ramadan.onBehalfLabel` | Their name (shown in the confirmation messages) | Namanya (ditampilkan dalam pesan konfirmasi) |
| `ramadan.timeTitle` | Daily donation time | Waktu donasi harian |
| `ramadan.slot_fajr` | After Fajr | Setelah Subuh |
| `ramadan.slot_maghrib` | Before Maghrib | Sebelum Magrib |
| `ramadan.timeNote` | In your city's local time ({city}); Fajr and Maghrib are calculated each day | Menurut waktu setempat di kota Anda ({city}); waktu Subuh dan Magrib dihitung setiap hari |
| `ramadan.remindTitle` | WhatsApp message with each donation | Pesan WhatsApp untuk setiap donasi |
| `ramadan.remindHint` | A confirmation for each donation and a final report at the end of the month | Konfirmasi untuk setiap donasi dan laporan akhir di akhir bulan |
| `ramadan.reviewTitle` | Review your schedule | Tinjau jadwal Anda |
| `ramadan.totalLabel` | Total scheduled donations | Total donasi terjadwal |
| `ramadan.mapAria` | Donations scheduled on {count} of 30 days | Donasi dijadwalkan pada {count} dari 30 hari |
| `ramadan.rDays` | Days | Hari |
| `ramadan.rDaily` | Daily amount | Jumlah harian |
| `ramadan.rProject` | Project | Proyek |
| `ramadan.rProjects` | Projects | Proyek |
| `ramadan.signInToConfirm` | Sign in to confirm the schedule | Masuk untuk mengonfirmasi jadwal |
| `ramadan.cardTitle` | Donation card | Kartu donasi |
| `ramadan.cardHint` | Your bank will confirm the card with a code by text message. Nothing is charged now; charges start on your first chosen day. | Bank Anda akan mengonfirmasi kartu dengan kode melalui SMS. Tidak ada biaya yang ditagih sekarang; penagihan dimulai pada hari pertama yang Anda pilih. |
| `ramadan.consent` | I agree to a $1 charge now to verify my card, then to my scheduled donations ({count} days, {total} in total) being charged to this card on their days. | Saya setuju ditagih $1 sekarang untuk memverifikasi kartu saya, lalu donasi terjadwal saya ({count} hari, total {total}) ditagihkan ke kartu ini pada harinya masing-masing. |
| `ramadan.errorGeneric` | We could not complete the schedule. Check the card details and try again. | Kami tidak dapat menyelesaikan jadwal. Periksa data kartu, lalu coba lagi. |
| `ramadan.errorProjects` | One of the chosen projects is no longer available. Please review your projects. | Salah satu proyek yang dipilih sudah tidak tersedia. Silakan tinjau kembali proyek Anda. |
| `ramadan.barCaption` | {count, plural, one {# day} other {# days}} · total | {count, plural, one {# hari} other {# hari}} · total |
| `ramadan.next` | Next | Berikutnya |
| `ramadan.confirm` | Confirm schedule | Konfirmasi jadwal |
| `ramadan.close` | Close | Tutup |
| `ramadan.friday` | Friday | Jumat |
| `ramadan.witrNight` | Odd night | Malam ganjil |
| `ramadan.hint27` | Laylat al-Qadr is sought in the odd nights of the last ten; many donors give more on the 27th night. | Lailatul Qadar dicari pada malam-malam ganjil di sepuluh malam terakhir; banyak donatur berdonasi lebih banyak pada malam ke-27. |
| `ramadan.removeDay` | Remove day | Hapus hari |
| `ramadan.cancel` | Cancel | Batal |
| `ramadan.saveDay` | Save day | Simpan hari |
| `ramadan.successTitle` | Your Ramadan giving is scheduled | Donasi Ramadan Anda telah dijadwalkan |
| `ramadan.successBody` | Your card was confirmed without any charge. Your donations will go out on their dates; you will find the schedule in your account. | Kartu Anda telah dikonfirmasi tanpa biaya apa pun. Donasi Anda akan tersalurkan pada tanggalnya; Anda dapat melihat jadwalnya di akun Anda. |
| `ramadan.successCta` | View my schedule | Lihat jadwal saya |
| `ramadan.failedTitle` | The schedule was not completed | Jadwal belum selesai |
| `ramadan.failedBody` | The bank did not confirm the card and nothing was charged. You can try again. | Bank tidak mengonfirmasi kartu dan tidak ada biaya yang ditagih. Anda dapat mencoba lagi. |
| `ramadan.failedCta` | Try again | Coba lagi |
| `giftPage.metaTitle` | Gift a charity to someone you love | Hadiahkan sedekah untuk orang yang Anda cintai |
| `giftPage.metaDescription` | A donation in the name of someone you love, with the intention you choose and a designed card sent by WhatsApp or email, with a certificate in their name. | Donasi atas nama orang yang Anda cintai, dengan niat pilihan Anda dan kartu berdesain yang dikirim melalui WhatsApp atau email, beserta sertifikat atas namanya. |
| `giftPage.title` | Gift a charity to someone you love | Hadiahkan sedekah untuk orang yang Anda cintai |
| `giftPage.badge` | Gifts | Hadiah |
| `giftPage.heroTitle` | A donation in their name, and a card that lasts | Donasi atas namanya, dan kartu yang abadi |
| `giftPage.heroSub` | For a joy, a prayer for recovery, or an ongoing charity for a loved one who passed: choose the intention and value, we suggest the right gift, then you design its card and it reaches them with a message and a certificate in their name. | Untuk kebahagiaan, doa kesembuhan, atau sedekah jariyah bagi orang tercinta yang telah wafat: pilih niat dan nilainya, kami sarankan hadiah yang tepat, lalu Anda mendesain kartunya dan hadiah itu sampai kepadanya beserta pesan dan sertifikat atas namanya. |
| `giftPage.stepOf` | Step {n} of 4 · {name} | Langkah {n} dari 4 · {name} |
| `giftPage.stepsLabel` | Gift steps | Langkah hadiah |
| `giftPage.steps.intention` | Intention | Niat |
| `giftPage.steps.gift` | Gift | Hadiah |
| `giftPage.steps.card` | Card | Kartu |
| `giftPage.steps.send` | Delivery | Pengiriman |
| `giftPage.back` | Back | Kembali |
| `giftPage.next` | Next | Berikutnya |
| `giftPage.payAndSend` | Continue to payment | Lanjut ke pembayaran |
| `giftPage.intentionTitle` | What is your intention? | Apa niat Anda? |
| `giftPage.intentionSub` | Choose your intention and the gift's value; we then suggest the right gift. | Pilih niat dan nilai hadiah Anda; lalu kami sarankan hadiah yang tepat. |
| `giftPage.occasions.ramadan.msg1` | I gave this charity for you this Ramadan. May Allah accept our good deeds. | Aku bersedekah untukmu di bulan Ramadan ini. Semoga Allah menerima amal kebaikan kita. |
| `giftPage.occasions.ramadan.msg2` | May Allah fill your Ramadan with light and accept your fasting and prayers. | Semoga Allah memenuhi Ramadanmu dengan cahaya serta menerima puasa dan salatmu. |
| `giftPage.occasions.eid.label` | Eid | Idulfitri |
| `giftPage.occasions.eid.head` | Eid Mubarak | Selamat Hari Raya |
| `giftPage.occasions.eid.msg1` | Eid Mubarak! I gave a charity for you this Eid; may all your days be joyful. | Selamat Hari Raya! Aku bersedekah untukmu di hari raya ini; semoga seluruh harimu penuh kebahagiaan. |
| `giftPage.occasions.eid.msg2` | May Allah accept from us and from you, and bring it back with blessings. | Taqabbalallahu minna wa minkum, semoga kita dipertemukan kembali dengannya dalam keberkahan. |
| `giftPage.occasions.baby.label` | New baby | Kelahiran bayi |
| `giftPage.occasions.baby.head` | Congratulations on the baby | Selamat atas kelahiran buah hati |
| `giftPage.occasions.baby.msg1` | May you be blessed in the gift you were given, thank the Giver, and see the child grow in goodness. | Semoga engkau diberkahi dalam karunia yang diberikan kepadamu, bersyukur kepada Sang Pemberi, dan melihatnya tumbuh dalam kebaikan. |
| `giftPage.occasions.baby.msg2` | May Allah make the child the joy of your eyes and raise them well. | Semoga Allah menjadikan anak ini penyejuk mata dan membesarkannya dengan baik. |
| `giftPage.occasions.wedding.label` | Wedding | Pernikahan |
| `giftPage.occasions.wedding.msg1` | May Allah bless you both and unite you in goodness. | Semoga Allah memberkahi kalian berdua dan menghimpun kalian dalam kebaikan. |
| `giftPage.occasions.wedding.msg2` | May Allah fill your home with love and mercy. | Semoga Allah memenuhi rumah kalian dengan cinta dan kasih sayang. |
| `giftPage.occasions.recovery.label` | For recovery | Untuk kesembuhan |
| `giftPage.occasions.recovery.head` | Get well soon | Semoga lekas sembuh |
| `giftPage.occasions.recovery.msg1` | No harm, a purification, God willing. I gave a charity for your quick recovery. | Tidak mengapa, semoga menjadi penyuci, insya Allah. Aku bersedekah untuk kesembuhanmu yang segera. |
| `giftPage.occasions.recovery.msg2` | I ask Allah the Almighty, Lord of the Mighty Throne, to cure you. | Aku memohon kepada Allah Yang Mahaagung, Tuhan Arsy yang agung, agar menyembuhkanmu. |
| `giftPage.occasions.success.label` | Success | Kesuksesan |
| `giftPage.occasions.success.head` | Congratulations | Selamat |
| `giftPage.occasions.success.msg1` | Congratulations on your success! I gave a charity in thanks to Allah, and to greater successes. | Selamat atas kesuksesanmu! Aku bersedekah sebagai rasa syukur kepada Allah, semoga meraih kesuksesan yang lebih besar. |
| `giftPage.occasions.success.msg2` | May Allah grant you success and make your knowledge of benefit to you and to others. | Semoga Allah memberimu kesuksesan dan menjadikan ilmumu bermanfaat bagimu dan orang lain. |
| `giftPage.occasions.hajj.label` | Hajj & Umrah | Haji & Umrah |
| `giftPage.occasions.hajj.head` | May Allah accept it | Semoga Allah menerimanya |
| `giftPage.occasions.hajj.msg1` | May your Hajj be accepted, your efforts rewarded and your sins forgiven. | Semoga hajimu mabrur, usahamu diterima, dan dosamu diampuni. |
| `giftPage.occasions.hajj.msg2` | May Allah accept your worship and bring you back safely. | Semoga Allah menerima ibadahmu dan mengembalikanmu dengan selamat. |
| `giftPage.occasions.memory.label` | For a loved one who passed | Untuk orang tercinta yang telah wafat |
| `giftPage.occasions.memory.head` | Ongoing charity | Sedekah jariyah |
| `giftPage.occasions.memory.msg1` | O Allah, forgive and have mercy on them, and make this charity a light for them. | Ya Allah, ampunilah dan rahmatilah dia, dan jadikanlah sedekah ini cahaya baginya. |
| `giftPage.occasions.memory.msg2` | O Allah, make their grave a garden of Paradise and grant them the reward of this charity. | Ya Allah, jadikanlah kuburnya taman dari taman-taman surga dan berikanlah kepadanya pahala sedekah ini. |
| `giftPage.occasions.none.label` | With love and appreciation | Dengan cinta dan penghargaan |
| `giftPage.occasions.none.head` | A gift of goodness | Hadiah kebaikan |
| `giftPage.occasions.none.msg1` | I wanted to gift you the reward of this charity; may Allah accept it from us both. | Aku ingin menghadiahkan pahala sedekah ini untukmu; semoga Allah menerimanya dari kita berdua. |
| `giftPage.occasions.none.msg2` | Because you are dear to me, I gave a charity whose reward lasts. | Karena engkau berarti bagiku, aku bersedekah dengan pahala yang terus mengalir. |
| `giftPage.valueTitle` | Gift value | Nilai hadiah |
| `giftPage.otherValue` | Other value (USD) | Nilai lain (USD) |
| `giftPage.giftTitle` | Choose the gift | Pilih hadiah |
| `giftPage.suggestedFor` | Best for {intention} | Paling cocok untuk {intention} |
| `giftPage.otherGifts` | Other gifts | Hadiah lainnya |
| `giftPage.allGifts` | Gifts | Hadiah |
| `giftPage.waqfShare` | Waqf share | Saham wakaf |
| `giftPage.waqfShareNote` | In the endowments of Jerusalem; its reward continues as long as the waqf | Dalam wakaf-wakaf di Al-Quds; pahalanya terus mengalir selama wakaf itu ada |
| `giftPage.waqfMeter` | Waqf metre | Meter wakaf |
| `giftPage.waqfMeterNote` | A full metre in an endowment in Jerusalem | Satu meter penuh dalam wakaf di Al-Quds |
| `giftPage.perShare` | share | saham |
| `giftPage.perMeter` | metre | meter |
| `giftPage.badgeWaqf` | Waqf certificate | Sertifikat wakaf |
| `giftPage.badgeGift` | Gift certificate | Sertifikat hadiah |
| `giftPage.openName` | A donation at the value you choose | Donasi dengan nilai pilihan Anda |
| `giftPage.openNote` | Spent where the need is greatest | Disalurkan ke tempat yang paling membutuhkan |
| `giftPage.openShort` | A donation in their name | Donasi atas namanya |
| `giftPage.pickGift` | Choose the gift | Pilih hadiah |
| `giftPage.waqfAdjusted` | Waqf comes in shares and metres: your {value} becomes {total} ({count} {unit}), and the certificate is issued for that number. | Wakaf tersedia dalam satuan saham dan meter: {value} Anda menjadi {total} ({count} {unit}), dan sertifikat diterbitkan untuk jumlah tersebut. |
| `giftPage.cardTitle` | Design the card | Desain kartu |
| `giftPage.tabsLabel` | Customisation | Kustomisasi |
| `giftPage.tabs.design` | Design | Desain |
| `giftPage.tabs.text` | Text | Teks |
| `giftPage.tabs.names` | Names | Nama |
| `giftPage.front` | Front | Depan |
| `giftPage.backSide` | Back | Belakang |
| `giftPage.sidesLabel` | Card sides | Sisi kartu |
| `giftPage.themesLabel` | Card design | Desain kartu |
| `giftPage.themes.dome` | Dome | Kubah |
| `giftPage.themes.night` | Crescent | Bulan Sabit |
| `giftPage.themes.ivory` | Ivory | Gading |
| `giftPage.themes.arabesque` | Arabesque | Arabesk |
| `giftPage.themes.floral` | Floral | Bunga |
| `giftPage.themes.calm` | Calm | Tenang |
| `giftPage.color` | Colour | Warna |
| `giftPage.colorN` | Colour {n} | Warna {n} |
| `giftPage.layout` | Layout | Tata letak |
| `giftPage.layouts.classic` | Classic | Klasik |
| `giftPage.layouts.center` | Centred | Tengah |
| `giftPage.layouts.minimal` | Simple | Sederhana |
| `giftPage.pattern` | Background pattern | Pola latar |
| `giftPage.showLogo` | Burak Foundation logo | Logo Yayasan Burak |
| `giftPage.showSeal` | Burak Foundation seal | Stempel Yayasan Burak |
| `giftPage.headlineTitle` | Headline | Judul |
| `giftPage.headlineOwn` | My own headline | Judul saya sendiri |
| `giftPage.headlinePlaceholder` | e.g. To my dear mother | mis. Untuk ibuku tersayang |
| `giftPage.size` | Size | Ukuran |
| `giftPage.sizes.s` | Small | Kecil |
| `giftPage.sizes.m` | Medium | Sedang |
| `giftPage.sizes.l` | Large | Besar |
| `giftPage.readyMessage` | A ready message for the intention | Pesan siap pakai sesuai niat |
| `giftPage.writeMessage` | Or write your own | Atau tulis sendiri |
| `giftPage.toWhom` | To whom? | Untuk siapa? |
| `giftPage.namePlaceholder` | Name | Nama |
| `giftPage.recipientN` | Recipient {n} | Penerima {n} |
| `giftPage.remove` | Remove | Hapus |
| `giftPage.addRecipient` | + Gift another person with the same card | + Hadiahkan untuk orang lain dengan kartu yang sama |
| `giftPage.signature` | Signature | Tanda tangan |
| `giftPage.signaturePlaceholder` | e.g. your son Ahmad | mis. anakmu Ahmad |
| `giftPage.showAmount` | Show the gift's value on the back of the card and in the message | Tampilkan nilai hadiah di bagian belakang kartu dan dalam pesan |
| `giftPage.sendTitle` | How and when should it arrive? | Bagaimana dan kapan hadiah harus sampai? |
| `giftPage.chooseChannels` | Choose one way or both | Pilih satu cara atau keduanya |
| `giftPage.channelsLabel` | Delivery methods | Metode pengiriman |
| `giftPage.whatsappNote` | A message with a link to the card | Pesan berisi tautan ke kartu |
| `giftPage.emailNote` | With the card and the certificate | Beserta kartu dan sertifikat |
| `giftPage.whatsappNumber` | WhatsApp number with country code | Nomor WhatsApp dengan kode negara |
| `giftPage.whenTitle` | When should it arrive? | Kapan hadiah harus sampai? |
| `giftPage.whenLabel` | Delivery time | Waktu pengiriman |
| `giftPage.whenNow` | As soon as I pay | Segera setelah saya membayar |
| `giftPage.whenDate` | On a date and time I choose | Pada tanggal dan waktu pilihan saya |
| `giftPage.date` | Date | Tanggal |
| `giftPage.time` | Time | Waktu |
| `giftPage.whenNote` | In your own time ({zone}) | Menurut waktu Anda ({zone}) |
| `giftPage.anonymous` | Gift as "A well-wisher" | Hadiahkan sebagai "Hamba Allah" |
| `giftPage.anonymousNote` | Your name and signature are not shown | Nama dan tanda tangan Anda tidak ditampilkan |
| `giftPage.anonymousName` | A well-wisher | Hamba Allah |
| `giftPage.review.intention` | Intention | Niat |
| `giftPage.review.gift` | Gift | Hadiah |
| `giftPage.review.to` | To | Kepada |
| `giftPage.review.delivery` | Delivery | Pengiriman |
| `giftPage.review.each` | Per person | Per orang |
| `giftPage.totalFor` | Total for {n} people | Total untuk {n} orang |
| `giftPage.giftValue` | Gift value | Nilai hadiah |
| `giftPage.cardKicker` | A gift of goodness from Burak Foundation | Hadiah kebaikan dari Yayasan Burak |
| `giftPage.memoryKicker` | To Allah we belong and to Him we return | Sesungguhnya kami milik Allah dan kepada-Nya kami kembali |
| `giftPage.cardTo` | To: | Kepada: |
| `giftPage.cardFrom` | From: | Dari: |
| `giftPage.cardWishes` | With sincere prayers | Dengan doa yang tulus |
| `giftPage.aboutGift` | About this gift | Tentang hadiah ini |
| `giftPage.valueLine` | Value: {amount} | Nilai: {amount} |
| `giftPage.backNote` | It reaches its purpose in full; they receive a message and a gift certificate in their name. | Hadiah ini sampai ke tujuannya secara utuh; penerima mendapatkan pesan dan sertifikat hadiah atas namanya. |
| `giftPage.backNoteWaqf` | A waqf in their name in Jerusalem, its reward continuing for them; they receive the waqf certificate in their name. | Wakaf atas namanya di Al-Quds, pahalanya terus mengalir untuknya; penerima mendapatkan sertifikat wakaf atas namanya. |
| `giftPage.backNumber` | The gift number is issued once it is complete | Nomor hadiah diterbitkan setelah selesai |
| `giftPage.recipientFallback` | Recipient's name | Nama penerima |
| `giftPage.andOthers` | {name} and {n} others | {name} dan {n} lainnya |
| `giftPage.logoAlt` | Burak Foundation | Yayasan Burak |
| `giftPage.sealAlt` | Burak Foundation seal | Stempel Yayasan Burak |
| `giftPage.preview` | Admin preview: the page is hidden from visitors until it is enabled in the dashboard. | Pratinjau admin: halaman ini disembunyikan dari pengunjung hingga diaktifkan di dasbor. |
| `giftPage.notConfigured` | The page's gifts are not set yet. Add them in the dashboard → Gift page settings. | Hadiah di halaman ini belum diatur. Tambahkan di dasbor → Pengaturan halaman hadiah. |
| `giftPage.openMetaTitle` | You have a gift \| Burak Foundation | Anda mendapat hadiah \| Yayasan Burak |
| `giftPage.openHello` | {name}, you have a gift | {name}, Anda mendapat hadiah |
| `giftPage.openFrom` | {name} gave a donation in your name through Burak Foundation | {name} berdonasi atas nama Anda melalui Yayasan Burak |
| `giftPage.openButton` | Open the gift | Buka hadiah |
| `giftPage.openCert` | Your gift certificate | Sertifikat hadiah Anda |
| `giftPage.openCertWaqf` | Your waqf certificate | Sertifikat wakaf Anda |
| `giftPage.openProject` | See its impact | Lihat dampaknya |
| `giftPage.openGiftBack` | Give a gift too | Beri hadiah juga |
| `giftPage.openNotYet` | Your gift is on its way and will reach you on time. | Hadiah Anda sedang dalam perjalanan dan akan sampai tepat waktu. |
| `giftPage.errors.amount` | Choose the gift's value | Pilih nilai hadiah |
| `giftPage.errors.gift` | Choose the gift | Pilih hadiah |
| `giftPage.errors.name` | Write the recipient's name | Tulis nama penerima |
| `giftPage.errors.channel` | Choose WhatsApp, email or both | Pilih WhatsApp, email, atau keduanya |
| `giftPage.errors.phone` | {name}'s WhatsApp number is not valid; include the country code | Nomor WhatsApp {name} tidak valid; sertakan kode negara |
| `giftPage.errors.email` | {name}'s email address is not valid | Alamat email {name} tidak valid |
| `giftPage.errors.date` | Choose a time at least 5 minutes from now and within a year | Pilih waktu minimal 5 menit dari sekarang dan dalam satu tahun |
| `giftPage.errors.generic` | The gift could not be added to the basket. Check the details and try again. | Hadiah tidak dapat ditambahkan ke keranjang. Periksa detailnya, lalu coba lagi. |

</details>

## 3. Added when payments were limited to Albaraka, PayFor and Stripe

`DonationFailed.bankTransferCta` is new (the failure page button that points to bank transfer when the bank refuses the card). It was written here in all 8 languages and needs review:

| Locale | Text |
|---|---|
| ar | تبرّع بالتحويل البنكي |
| en | Donate by bank transfer |
| fr | Faire un don par virement bancaire |
| tr | Banka havalesiyle bağış yap |
| id | Berdonasi melalui transfer bank |
| pt | Doar por transferência bancária |
| es | Dona por transferencia bancaria |
| de | Per Banküberweisung spenden |

`cart.cardUnavailable` lost its "or PayPal" ending in every language.

## Common note

Several English strings contain a double space where a dash was removed in the source (e.g. `DonationFailed.retry.description`). Translations kept or smoothed the gap; fixing the English source fixes it everywhere.
