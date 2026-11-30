/**
 * GOOGLE APPS SCRIPT PARA "MESA DE AMIGOS"
 * 
 * 🚀 INSTALACIÓN EN 1 MINUTO:
 * 1. Abre Google Sheets en blanco: https://sheets.new
 * 2. Ve a: Extensiones > Apps Script
 * 3. Borra todo el código que veas y pega TODO este archivo.
 * 4. Guarda (ícono de disquete o Ctrl + S).
 * 5. En el menú desplegable arriba selecciona la función "crearTablasIniciales" y dale a "Ejecutar" (Run).
 *    (Te pedirá aceptar permisos de tu cuenta de Google. Dale a Configuración avanzada > Ir a proyecto > Permitir).
 *    -> ¡ESTO CREARÁ AUTOMÁTICAMENTE LAS 3 PESTAÑAS (Juegos, Sesiones, Amigos) CON FORMATO Y COLORES!
 * 
 * 6. Haz clic en el botón azul "Implementar" (Deploy) arriba a la derecha > "Nueva implementación".
 * 7. Tipo: Selecciona el engranaje ⚙️ > "Aplicación web".
 * 8. Configuración:
 *    - Descripción: "API Mesa de Amigos"
 *    - Ejecutar como: "Yo" (tu cuenta)
 *    - Quién tiene acceso: "Cualquier usuario" (Anyone)
 * 9. Haz clic en "Implementar" y copia la URL que termina en "/exec".
 * 10. Pégala en tu app web en el botón "Nube / DB" y ¡listo!
 */

// Menú en la hoja de cálculo de Google
function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('🎲 Mesa de Amigos')
    .addItem('🚀 Inicializar Tablas (Sin datos falsos)', 'crearTablasIniciales')
    .addItem('🧹 Limpiar Juegos y Partidas de Prueba', 'limpiarDatosDePrueba')
    .addToUi();
}

// Crea o actualiza las 3 tablas con encabezados y diseño automáticamente
function crearTablasIniciales() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  
  // Helper para crear o expandir encabezados sin borrar datos existentes
  function asegurarEncabezados(sheet, headers, bgHex) {
    if (sheet.getLastRow() < 1) {
      sheet.getRange(1, 1, 1, headers.length).setValues([headers])
        .setBackground(bgHex).setFontColor('#ffffff').setFontWeight('bold');
      sheet.setFrozenRows(1);
      sheet.autoResizeColumns(1, headers.length);
      return;
    }
    const lastCol = Math.max(1, sheet.getLastColumn());
    const existing = sheet.getRange(1, 1, 1, lastCol).getValues()[0];
    const missing = headers.filter(h => !existing.includes(h));
    if (missing.length > 0) {
      const startCol = existing.length + 1;
      sheet.getRange(1, startCol, 1, missing.length).setValues([missing])
        .setBackground(bgHex).setFontColor('#ffffff').setFontWeight('bold');
      sheet.autoResizeColumns(1, startCol + missing.length - 1);
    }
  }

  // 1. Pestaña JUEGOS
  let sheetJuegos = ss.getSheetByName('Juegos');
  if (!sheetJuegos) sheetJuegos = ss.insertSheet('Juegos');
  const headersJuegos = ['id', 'title', 'minPlayers', 'maxPlayers', 'durationMin', 'ownerId', 'image', 'description'];
  asegurarEncabezados(sheetJuegos, headersJuegos, '#7c3aed');

  // 2. Pestaña SESIONES (con Podio completo: 1º, 2º, 3º lugar, dificultad, puntos de partida y reseña)
  let sheetSesiones = ss.getSheetByName('Sesiones');
  if (!sheetSesiones) sheetSesiones = ss.insertSheet('Sesiones');
  const headersSesiones = [
    'id', 'gameId', 'date', 'time', 'location', 'notes', 'attendees',
    'winnerId', 'secondPlaceId', 'thirdPlaceId', 'gameWeight', 'resultNotes',
    'firstPlaceScore', 'secondPlaceScore', 'thirdPlaceScore', 'coopOutcome', 'coopScore',
    'drawData', 'creatorId'
  ];
  asegurarEncabezados(sheetSesiones, headersSesiones, '#4f46e5');

  // 3. Pestaña AMIGOS (con Celular, Clave PIN y Rol de Administrador)
  let sheetAmigos = ss.getSheetByName('Amigos');
  if (!sheetAmigos) sheetAmigos = ss.insertSheet('Amigos');
  const headersAmigos = ['id', 'name', 'color', 'initials', 'phone', 'pin', 'role'];
  const esNuevaAmigos = sheetAmigos.getLastRow() < 1;
  asegurarEncabezados(sheetAmigos, headersAmigos, '#059669');

  if (esNuevaAmigos) {
    // Registrar a Elvis como Fundador / Administrador principal con clave inicial '1234'
    sheetAmigos.getRange(2, 1, 1, headersAmigos.length).setValues([
      ['u1', 'Elvis', 'bg-red-600', 'EL', '999999999', '1234', 'admin']
    ]);
  }

  // Eliminar la "Hoja 1" por defecto si existe
  const defaultSheet = ss.getSheetByName('Hoja 1') || ss.getSheetByName('Sheet1');
  if (defaultSheet && ss.getSheets().length > 3) {
    try { ss.deleteSheet(defaultSheet); } catch (e) {}
  }
}

// Limpia juegos y sesiones de prueba antiguas sin tocar los datos reales creados por el usuario
function limpiarDatosDePrueba() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  
  // Limpiar Juegos de prueba manteniendo los juegos reales (Wingspan, Brass, etc.)
  const sheetJuegos = ss.getSheetByName('Juegos');
  if (sheetJuegos && sheetJuegos.getLastRow() > 1) {
    const data = sheetJuegos.getRange(2, 1, sheetJuegos.getLastRow() - 1, sheetJuegos.getLastColumn()).getValues();
    for (let r = sheetJuegos.getLastRow(); r >= 2; r--) {
      const id = String(data[r - 2][0] || '').trim();
      const title = String(data[r - 2][1] || '').trim().toLowerCase();
      if (['g1', 'g2', 'g3', 'g4'].includes(id) || ['catan', 'carcassonne', 'dixit', 'terraforming mars'].includes(title)) {
        sheetJuegos.deleteRow(r);
      }
    }
  }

  // Limpiar Sesión de prueba antigua (s1 de Carlos)
  const sheetSesiones = ss.getSheetByName('Sesiones');
  if (sheetSesiones && sheetSesiones.getLastRow() > 1) {
    for (let r = sheetSesiones.getLastRow(); r >= 2; r--) {
      const rowId = String(sheetSesiones.getRange(r, 1).getValue()).trim();
      if (rowId === 's1' || rowId === 'g0') {
        sheetSesiones.deleteRow(r);
      }
    }
  }
}

// API GET: Lectura y guardado de datos (Soporta JSON y JSONP libre de CORS)
function doGet(e) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const action = (e && e.parameter && e.parameter.action) || 'all';
  const callback = e && e.parameter && e.parameter.callback;

  let result = {};

  try {
    if (action === 'delete_game') {
      const lock = LockService.getScriptLock();
      const hasLock = lock.tryLock(10000);
      try {
        const gameId = (e && e.parameter && e.parameter.id) || '';
        deleteSheetRowById(ss, 'Juegos', gameId);
      } finally {
        if (hasLock) try { lock.releaseLock(); } catch (err) {}
      }
      result = {
        success: true,
        message: 'Juego eliminado correctamente',
        games: getSheetData(ss, 'Juegos')
      };
    } else if (action === 'delete_session') {
      const lock = LockService.getScriptLock();
      const hasLock = lock.tryLock(10000);
      try {
        const sessionId = (e && e.parameter && e.parameter.id) || '';
        deleteSheetRowById(ss, 'Sesiones', sessionId);
      } finally {
        if (hasLock) try { lock.releaseLock(); } catch (err) {}
      }
      result = {
        success: true,
        message: 'Partida eliminada correctamente',
        sessions: getSheetData(ss, 'Sesiones')
      };
    } else if (action === 'delete_friend') {
      const lock = LockService.getScriptLock();
      const hasLock = lock.tryLock(10000);
      try {
        const friendId = (e && e.parameter && e.parameter.id) || '';
        deleteSheetRowById(ss, 'Amigos', friendId);
      } finally {
        if (hasLock) try { lock.releaseLock(); } catch (err) {}
      }
      result = {
        success: true,
        message: 'Amigo eliminado correctamente',
        friends: getSheetData(ss, 'Amigos')
      };
    } else if (action === 'search_bgg') {
      const query = (e && e.parameter && (e.parameter.query || e.parameter.q)) || '';
      result = {
        success: true,
        games: searchBggGames(query)
      };
    } else if (action === 'clean_test_data') {
      limpiarDatosDePrueba();
      result = {
        success: true,
        message: 'Datos de prueba eliminados',
        games: getSheetData(ss, 'Juegos'),
        sessions: getSheetData(ss, 'Sesiones'),
        friends: getSheetData(ss, 'Amigos')
      };
    } else if (action === 'save_all') {
      const lock = LockService.getScriptLock();
      const hasLock = lock.tryLock(10000);
      try {
        let raw = (e && e.parameter && (e.parameter.data || e.parameter.payload)) || '';
        if (raw) {
          if (raw.indexOf('data=') === 0) raw = decodeURIComponent(raw.substring(5).replace(/\+/g, ' '));
          const contents = JSON.parse(raw);
          if (contents.games !== undefined) setSheetData(ss, 'Juegos', contents.games);
          if (contents.sessions !== undefined) setSheetData(ss, 'Sesiones', contents.sessions);
          if (contents.friends !== undefined) setSheetData(ss, 'Amigos', contents.friends);
        }
      } finally {
        if (hasLock) {
          try { lock.releaseLock(); } catch (err) {}
        }
      }
      result = {
        success: true,
        message: 'Guardado correctamente en Google Sheets',
        games: getSheetData(ss, 'Juegos'),
        sessions: getSheetData(ss, 'Sesiones'),
        friends: getSheetData(ss, 'Amigos')
      };
    } else {
      // action === 'all'
      result = {
        games: getSheetData(ss, 'Juegos'),
        sessions: getSheetData(ss, 'Sesiones'),
        friends: getSheetData(ss, 'Amigos')
      };
    }
  } catch (err) {
    result = { error: err.toString() };
  }

  // Soporte JSONP para garantizar que NINGÚN navegador móvil bloquee las peticiones
  if (callback) {
    return ContentService.createTextOutput(callback + '(' + JSON.stringify(result) + ')')
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }

  return jsonResponse(result);
}

// API POST: Escritura y guardado de datos (Acepta fetch raw, form submit y beacon)
function doPost(e) {
  const lock = LockService.getScriptLock();
  const hasLock = lock.tryLock(10000);

  try {
    let raw = '';
    if (e && e.parameter && (e.parameter.data || e.parameter.payload)) {
      raw = e.parameter.data || e.parameter.payload;
    } else if (e && e.postData && e.postData.contents) {
      raw = e.postData.contents;
      if (raw.indexOf('data=') === 0) {
        raw = decodeURIComponent(raw.substring(5).replace(/\+/g, ' '));
      }
    }

    if (!raw) {
      return jsonResponse({ error: 'No se recibieron datos' });
    }

    const contents = JSON.parse(raw);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const action = contents.action;

    if (action === 'delete_game') {
      deleteSheetRowById(ss, 'Juegos', contents.id);
      return jsonResponse({ success: true, message: 'Juego eliminado' });
    }
    if (action === 'delete_session') {
      deleteSheetRowById(ss, 'Sesiones', contents.id);
      return jsonResponse({ success: true, message: 'Partida eliminada' });
    }
    if (action === 'delete_friend') {
      deleteSheetRowById(ss, 'Amigos', contents.id);
      return jsonResponse({ success: true, message: 'Amigo eliminado' });
    }
    if (action === 'clean_test_data') {
      limpiarDatosDePrueba();
      return jsonResponse({ success: true, message: 'Datos de prueba limpiados' });
    }
    if (action === 'save_all') {
      if (contents.games !== undefined) setSheetData(ss, 'Juegos', contents.games);
      if (contents.sessions !== undefined) setSheetData(ss, 'Sesiones', contents.sessions);
      if (contents.friends !== undefined) setSheetData(ss, 'Amigos', contents.friends);
      return jsonResponse({ success: true, message: 'Guardado correctamente en Google Sheets' });
    }

    return jsonResponse({ error: 'Acción no válida' });
  } catch (err) {
    return jsonResponse({ error: err.toString() });
  } finally {
    if (hasLock) {
      try { lock.releaseLock(); } catch (e) {}
    }
  }
}

function deleteSheetRowById(ss, sheetName, id) {
  if (!id) return false;
  const sheet = ss.getSheetByName(sheetName);
  if (!sheet) return false;
  const lastRow = sheet.getLastRow();
  const lastCol = sheet.getLastColumn();
  if (lastRow <= 1 || lastCol < 1) return false;

  const data = sheet.getRange(1, 1, lastRow, lastCol).getValues();
  const headers = data[0];
  const idColIdx = headers.indexOf('id');
  const titleColIdx = headers.indexOf('title') !== -1 ? headers.indexOf('title') : headers.indexOf('name');

  let deleted = false;
  const target = String(id).trim().toLowerCase();

  for (let r = lastRow; r >= 2; r--) {
    const rowId = idColIdx !== -1 ? String(data[r - 1][idColIdx]).trim().toLowerCase() : '';
    const rowTitle = titleColIdx !== -1 ? String(data[r - 1][titleColIdx]).trim().toLowerCase() : '';
    if (rowId === target || (rowTitle && rowTitle === target)) {
      sheet.deleteRow(r);
      deleted = true;
    }
  }
  return deleted;
}

function getSheetData(ss, sheetName) {
  const sheet = ss.getSheetByName(sheetName);
  if (!sheet) return [];
  const lastRow = sheet.getLastRow();
  const lastCol = sheet.getLastColumn();
  if (lastRow <= 1 || lastCol < 1) return [];

  // getDisplayValues() obtiene las celdas como texto exacto, evitando que Google altere fechas (2026-11-28) u horas (19:30)
  const displayData = sheet.getRange(1, 1, lastRow, lastCol).getDisplayValues();
  const headers = displayData[0];
  const rows = displayData.slice(1);

  return rows.map(row => {
    const obj = {};
    headers.forEach((h, idx) => {
      let val = row[idx];
      if (h === 'attendees' && typeof val === 'string' && val.trim().startsWith('[')) {
        try { val = JSON.parse(val); } catch (e) { val = []; }
      }
      obj[h] = val;
    });
    return obj;
  });
}

function setSheetData(ss, sheetName, items) {
  const sheet = ss.getSheetByName(sheetName);
  if (!sheet) return;

  // Auto-expandir columnas dinámicamente si los datos traen campos nuevos (ej. secondPlaceId, thirdPlaceId, etc.)
  if (items && items.length > 0) {
    const existingLastCol = Math.max(1, sheet.getLastColumn());
    let currentHeaders = sheet.getLastRow() >= 1 ? sheet.getRange(1, 1, 1, existingLastCol).getValues()[0] : [];
    const allKeys = new Set(currentHeaders.filter(Boolean));
    items.forEach(item => {
      if (item && typeof item === 'object') {
        Object.keys(item).forEach(k => {
          if (k && !k.startsWith('_')) allKeys.add(k);
        });
      }
    });

    const newKeys = Array.from(allKeys).filter(k => !currentHeaders.includes(k));
    if (newKeys.length > 0) {
      const startCol = currentHeaders.filter(Boolean).length + 1;
      const bgHex = sheetName === 'Sesiones' ? '#4f46e5' : sheetName === 'Amigos' ? '#059669' : '#7c3aed';
      sheet.getRange(1, startCol, 1, newKeys.length).setValues([newKeys])
        .setBackground(bgHex).setFontColor('#ffffff').setFontWeight('bold');
      sheet.autoResizeColumns(1, startCol + newKeys.length - 1);
    }
  }

  const lastCol = sheet.getLastColumn();
  if (lastCol < 1) return;
  const headers = sheet.getRange(1, 1, 1, lastCol).getValues()[0];
  if (!headers || !headers.length) return;

  // 1. Limpiar siempre las filas anteriores (manteniendo la fila 1 de encabezados)
  const lastRow = sheet.getLastRow();
  if (lastRow > 1) {
    sheet.getRange(2, 1, lastRow - 1, lastCol).clearContent();
  }

  // 2. Si la lista quedó vacía (ej. se eliminó la partida o el juego), terminamos aquí
  if (!items || !items.length) return;

  // 3. Escribir las filas actualizadas asegurando formato de texto para que Google no modifique fechas
  const rows = items.map(item => {
    return headers.map(h => {
      let val = item[h] !== undefined ? item[h] : '';
      if (typeof val === 'object' && val !== null) {
        val = JSON.stringify(val);
      }
      return String(val);
    });
  });

  const range = sheet.getRange(2, 1, rows.length, headers.length);
  range.setNumberFormat('@'); // Forzar texto plano
  range.setValues(rows);
}

function jsonResponse(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

// Búsqueda oficial en BoardGameGeek (BGG XMLAPI2) mediante UrlFetchApp de Google Cloud
function searchBggGames(query) {
  const cleanQuery = (query || '').toString().trim();
  if (!cleanQuery) return [];

  try {
    const searchUrl = 'https://boardgamegeek.com/xmlapi2/search?type=boardgame&query=' + encodeURIComponent(cleanQuery);
    const searchRes = UrlFetchApp.fetch(searchUrl, { muteHttpExceptions: true, followRedirects: true });
    if (searchRes.getResponseCode() !== 200) return [];

    const searchXml = searchRes.getContentText();
    const idRegex = /<item\s+type="boardgame"\s+id="(\d+)"/g;
    const ids = [];
    let match;
    while ((match = idRegex.exec(searchXml)) !== null && ids.length < 8) {
      if (!ids.includes(match[1])) ids.push(match[1]);
    }

    if (ids.length === 0) return [];

    const thingUrl = 'https://boardgamegeek.com/xmlapi2/thing?id=' + ids.join(',') + '&stats=1';
    const thingRes = UrlFetchApp.fetch(thingUrl, { muteHttpExceptions: true, followRedirects: true });
    if (thingRes.getResponseCode() !== 200) return [];

    const thingXml = thingRes.getContentText();
    const itemRegex = /<item\s+type="boardgame"\s+id="(\d+)"[^>]*>([\s\S]*?)<\/item>/g;
    const games = [];
    let itemMatch;

    while ((itemMatch = itemRegex.exec(thingXml)) !== null) {
      const id = itemMatch[1];
      const body = itemMatch[2];

      let name = '';
      const primaryMatch = body.match(/<name\s+type="primary"[^>]*value="([^"]*)"/i);
      if (primaryMatch) {
        name = decodeBggEntities(primaryMatch[1]);
      } else {
        const anyName = body.match(/<name[^>]*value="([^"]*)"/i);
        if (anyName) name = decodeBggEntities(anyName[1]);
      }
      if (!name) continue;

      const yearMatch = body.match(/<yearpublished[^>]*value="([^"]*)"/i);
      const year = yearMatch ? yearMatch[1] : '';

      const imgMatch = body.match(/<image>([^<]*)<\/image>/i);
      const thumbMatch = body.match(/<thumbnail>([^<]*)<\/thumbnail>/i);
      let image = imgMatch ? imgMatch[1].trim() : (thumbMatch ? thumbMatch[1].trim() : '');
      let thumbnail = thumbMatch ? thumbMatch[1].trim() : image;

      if (image.startsWith('//')) image = 'https:' + image;
      if (thumbnail.startsWith('//')) thumbnail = 'https:' + thumbnail;

      const minpMatch = body.match(/<minplayers[^>]*value="([^"]*)"/i);
      const maxpMatch = body.match(/<maxplayers[^>]*value="([^"]*)"/i);
      const minPlayers = minpMatch ? parseInt(minpMatch[1], 10) || 1 : 1;
      const maxPlayers = maxpMatch ? parseInt(maxpMatch[1], 10) || minPlayers : minPlayers;

      const playMatch = body.match(/<playingtime[^>]*value="([^"]*)"/i);
      const maxPlayMatch = body.match(/<maxplaytime[^>]*value="([^"]*)"/i);
      const durationMin = playMatch ? parseInt(playMatch[1], 10) || (maxPlayMatch ? parseInt(maxPlayMatch[1], 10) || 60 : 60) : 60;

      const descMatch = body.match(/<description>([\s\S]*?)<\/description>/i);
      let description = descMatch ? decodeBggEntities(descMatch[1]) : '';
      if (description.length > 500) {
        description = description.substring(0, 497) + '...';
      }

      const ratingMatch = body.match(/<average[^>]*value="([^"]*)"/i);
      const rating = ratingMatch ? parseFloat(ratingMatch[1]).toFixed(1) : null;

      games.push({
        id: 'bgg_' + id,
        bggId: id,
        title: name,
        year: year,
        minPlayers: minPlayers,
        maxPlayers: maxPlayers,
        durationMin: durationMin,
        image: image,
        thumbnail: thumbnail,
        description: description,
        rating: rating,
        source: 'bgg'
      });
    }

    const qLower = cleanQuery.toLowerCase();
    games.sort(function(a, b) {
      const aTitle = a.title.toLowerCase();
      const bTitle = b.title.toLowerCase();
      const aExact = aTitle === qLower ? -1 : 0;
      const bExact = bTitle === qLower ? -1 : 0;
      if (aExact !== bExact) return aExact - bExact;
      const aStarts = aTitle.indexOf(qLower) === 0 ? -1 : 0;
      const bStarts = bTitle.indexOf(qLower) === 0 ? -1 : 0;
      return aStarts - bStarts;
    });

    return games;
  } catch (err) {
    return [];
  }
}

function decodeBggEntities(str) {
  if (!str) return '';
  return str
    .replace(/&#10;/g, '\n')
    .replace(/&#(\d+);/g, function(m, dec) { return String.fromCharCode(dec); })
    .replace(/&#x([0-9a-fA-F]+);/g, function(m, hex) { return String.fromCharCode(parseInt(hex, 16)); })
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
    .replace(/&hellip;/g, '...')
    .replace(/<[^>]*>/g, '')
    .trim();
}
