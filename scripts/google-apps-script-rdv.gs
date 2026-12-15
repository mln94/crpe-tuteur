/**
 * PassCRPE – Rendez-vous d'appel (Google Agenda → site → Klaviyo)
 *
 * À coller dans un projet Google Apps Script (script.google.com) du compte Google qui reçoit les rendez-vous
 * « Appel PassCRPE ». À chaque réservation, modification ou annulation, envoie au site l'e-mail de la personne
 * et la date du rendez-vous ; le site écrit la propriété Klaviyo copie_parfaite_12_2026_date_rdv (retirée si annulé).
 *
 * Installation : remplacer CLE ci-dessous par la clé donnée par Claude, puis exécuter une fois installer()
 * (Google demande d'autoriser l'accès à l'agenda et aux requêtes externes).
 */
const URL_SITE = 'https://www.passcrpe.fr/api/challenge/rdv';
const CLE = 'A_REMPLACER';
const TITRE = 'Appel PassCRPE'; // début du titre des rendez-vous de l'agenda de prise de rendez-vous

function synchroniserRdv() {
  const moi = Session.getEffectiveUser().getEmail().toLowerCase();
  const maintenant = new Date();
  const evenements = CalendarApp.getDefaultCalendar()
    .getEvents(new Date(maintenant.getTime() - 86400000), new Date(maintenant.getTime() + 90 * 86400000))
    .filter(e => e.getTitle().indexOf(TITRE) === 0);
  const actuels = {};
  evenements.forEach(e => e.getGuestList().forEach(g => {
    const email = g.getEmail().toLowerCase();
    if (email && email !== moi) actuels[email] = e.getStartTime().toISOString();
  }));
  const stock = PropertiesService.getScriptProperties();
  const avant = JSON.parse(stock.getProperty('rdvs') || '{}');
  const envoi = [];
  Object.keys(actuels).forEach(email => { if (avant[email] !== actuels[email]) envoi.push({ email: email, debut: actuels[email] }); });
  Object.keys(avant).forEach(email => {
    if (!actuels[email] && new Date(avant[email]) > maintenant) envoi.push({ email: email, annule: true });
  });
  if (!envoi.length) return;
  const rep = UrlFetchApp.fetch(URL_SITE, {
    method: 'post', contentType: 'application/json', headers: { 'x-cle-rdv': CLE },
    payload: JSON.stringify({ rdvs: envoi }), muteHttpExceptions: true,
  });
  if (rep.getResponseCode() === 200) stock.setProperty('rdvs', JSON.stringify(actuels));
  else console.error('Envoi refusé : ' + rep.getResponseCode() + ' ' + rep.getContentText());
}

// À exécuter une seule fois : synchronise à chaque changement de l'agenda, et toutes les heures par sécurité
function installer() {
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('synchroniserRdv').forUserCalendar(Session.getEffectiveUser().getEmail()).onEventUpdated().create();
  ScriptApp.newTrigger('synchroniserRdv').timeBased().everyHours(1).create();
  synchroniserRdv();
}
