/**
 * Odhaczone – serwer synchronizacji (Google Apps Script).
 *
 * Jak uruchomić (jednorazowo, ok. 3 minuty):
 *  1. Wejdź na https://script.google.com → „Nowy projekt”.
 *  2. Usuń przykładowy kod i wklej CAŁY ten plik. Zapisz (Ctrl+S).
 *  3. „Wdróż” → „Nowe wdrożenie” → typ: „Aplikacja internetowa”.
 *     Wykonaj jako: „Ja”, Kto ma dostęp: „Każdy”. → „Wdróż” → zezwól na dostęp.
 *  4. Skopiuj adres kończący się na /exec i wklej go w aplikacji:
 *     Ustawienia → Synchronizacja. Wymyśl też klucz (dowolne hasło).
 *     Pierwszy telefon, który się połączy, ustawia klucz na stałe.
 *  5. Na drugim telefonie otwórz link z przycisku „Link dla drugiego telefonu”.
 *
 * Dane trzymane są w pliku „odhaczone-dane.json” na Twoim Dysku Google.
 * Zmiana kodu? „Wdróż” → „Zarządzaj wdrożeniami” → ołówek → Wersja: „Nowa wersja”.
 */

function doGet() {
  return wyjscie({ ok: true, app: 'odhaczone', info: 'Serwer działa. Adres wklej w aplikacji.' });
}

function doPost(e) {
  try {
    return wyjscie(obsluz(JSON.parse(e.postData.contents)));
  } catch (err) {
    return wyjscie({ ok: false, err: String(err) });
  }
}

function obsluz(req) {
  var props = PropertiesService.getScriptProperties();
  var klucz = props.getProperty('KLUCZ');
  if (!klucz && req.k) { props.setProperty('KLUCZ', String(req.k)); klucz = String(req.k); }
  if (klucz && String(req.k || '') !== klucz) return { ok: false, err: 'klucz' };

  var since = Number(req.since) || 0;
  var zmiany = req.ch || [];
  var cache = CacheService.getScriptCache();

  // Szybka ścieżka: nic nowego od ostatniego razu
  if (!zmiany.length) {
    var cr = cache.get('rev');
    if (cr !== null && Number(cr) === since) return { ok: true, rev: since, items: [] };
  }

  var lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    var plik = plikDanych(props);
    var doc = {};
    try { doc = JSON.parse(plik.getBlob().getDataAsString() || '{}'); } catch (e) { doc = {}; }
    doc.rev = doc.rev || 0;
    doc.items = doc.items || {};

    if (since > doc.rev) return { ok: true, reset: true, rev: doc.rev, items: [] };

    if (zmiany.length) {
      var nowy = doc.rev + 1, zmieniono = false;
      for (var i = 0; i < zmiany.length; i++) {
        var it = zmiany[i];
        if (!it || !it.t || !it.id) continue;
        var id = it.t + '/' + it.id;
        var cur = doc.items[id];
        if (!cur || (Number(it.u) || 0) >= (Number(cur.u) || 0)) {
          it.r = nowy;
          doc.items[id] = it;
          zmieniono = true;
        }
      }
      if (zmieniono) {
        doc.rev = nowy;
        doc.zapis = new Date().toISOString();
        plik.setContent(JSON.stringify(doc));
      }
    }
    cache.put('rev', String(doc.rev), 21600);

    var out = [];
    for (var k in doc.items) if ((doc.items[k].r || 0) > since) out.push(doc.items[k]);
    return { ok: true, rev: doc.rev, items: out };
  } finally {
    lock.releaseLock();
  }
}

function plikDanych(props) {
  var id = props.getProperty('PLIK');
  if (id) {
    try { return DriveApp.getFileById(id); } catch (e) { /* plik usunięty – utwórz nowy */ }
  }
  var f = DriveApp.createFile('odhaczone-dane.json', JSON.stringify({ rev: 0, items: {} }), 'application/json');
  props.setProperty('PLIK', f.getId());
  return f;
}

function wyjscie(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** Uruchom ręcznie z edytora, jeśli chcesz zmienić klucz (potem połącz telefony nowym kluczem). */
function zresetujKlucz() {
  PropertiesService.getScriptProperties().deleteProperty('KLUCZ');
}
