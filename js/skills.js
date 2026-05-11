/* 古蜀神谕：碎片之章 - 视觉资源（SVG 图标 + 场景底） */
(function (global) {
  'use strict';

  /* ------- inline SVG helpers ------- */
  function svg(content, attrs) {
    var attr = attrs || {};
    var w = attr.w || 32, h = attr.h || 32;
    var stroke = attr.stroke || 'currentColor';
    var fill = attr.fill || 'none';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '
      + w + ' ' + h + '" width="' + w + '" height="' + h
      + '" fill="' + fill + '" stroke="' + stroke
      + '" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">'
      + content + '</svg>';
  }

  /* 13 skill glyphs — abstract bronze / oracular forms */
  var SKILL_GLYPHS = {
    /* gate — invoke foreigner */
    gate: svg(
      '<path d="M6 28 L6 12 Q6 4 16 4 Q26 4 26 12 L26 28"/>'+
      '<path d="M16 4 L16 28"/>'+
      '<circle cx="16" cy="13" r="1.6"/>'
    ),
    /* drop — water / oil */
    drop: svg(
      '<path d="M16 4 C9 14 8 19 8 22 a8 8 0 0 0 16 0 C24 19 23 14 16 4z"/>'+
      '<path d="M12 22 a4 4 0 0 0 4 4"/>'
    ),
    /* channel — water tunnel */
    channel: svg(
      '<path d="M3 8 L3 22 a13 6 0 0 0 26 0 L29 8"/>'+
      '<path d="M3 8 a13 6 0 0 1 26 0"/>'+
      '<path d="M9 14 q3 -2 7 0 q3 2 7 0"/>'+
      '<path d="M9 18 q3 -2 7 0 q3 2 7 0"/>'
    ),
    /* mask — spy */
    mask: svg(
      '<path d="M5 12 Q16 6 27 12 Q28 18 25 22 Q22 26 16 26 Q10 26 7 22 Q4 18 5 12z"/>'+
      '<circle cx="12" cy="15" r="1.2" fill="currentColor"/>'+
      '<circle cx="20" cy="15" r="1.2" fill="currentColor"/>'+
      '<path d="M12 21 q4 2 8 0"/>'
    ),
    /* scroll — court verification */
    scroll: svg(
      '<rect x="6" y="6" width="20" height="20" rx="1.5"/>'+
      '<path d="M6 12 L26 12"/>'+
      '<path d="M10 17 L22 17"/>'+
      '<path d="M10 21 L18 21"/>'
    ),
    /* eye — perfect alibi */
    eye: svg(
      '<path d="M3 16 Q10 8 16 8 Q22 8 29 16 Q22 24 16 24 Q10 24 3 16z"/>'+
      '<circle cx="16" cy="16" r="3.2"/>'+
      '<circle cx="16" cy="16" r="1" fill="currentColor"/>'
    ),
    /* dagger — bronze dagger trace */
    dagger: svg(
      '<path d="M16 3 L19 12 L17 14 L17 27 L15 27 L15 14 L13 12 z"/>'+
      '<path d="M11 14 L21 14"/>'+
      '<path d="M16 14 q-3 4 0 8 q3 -4 0 -8"/>'
    ),
    /* banner — coup */
    banner: svg(
      '<path d="M8 4 L8 28"/>'+
      '<path d="M8 6 L24 6 L20 12 L24 18 L8 18"/>'
    ),
    /* maze — drainage system */
    maze: svg(
      '<rect x="4" y="4" width="24" height="24"/>'+
      '<path d="M4 11 L17 11 L17 4"/>'+
      '<path d="M11 11 L11 21 L24 21"/>'+
      '<path d="M22 11 L22 17 L17 17"/>'+
      '<path d="M4 24 L11 24"/>'
    ),
    /* lock — secret room */
    lock: svg(
      '<rect x="6" y="14" width="20" height="14" rx="1.5"/>'+
      '<path d="M10 14 L10 10 a6 6 0 0 1 12 0 L22 14"/>'+
      '<circle cx="16" cy="20" r="1.6"/>'+
      '<path d="M16 22 L16 25"/>'
    ),
    /* tree — task mechanism */
    tree: svg(
      '<path d="M16 28 L16 16"/>'+
      '<path d="M16 16 L8 8"/>'+
      '<path d="M16 16 L24 8"/>'+
      '<path d="M16 16 L10 12"/>'+
      '<path d="M16 16 L22 12"/>'+
      '<circle cx="8" cy="8" r="1.4" fill="currentColor"/>'+
      '<circle cx="24" cy="8" r="1.4" fill="currentColor"/>'+
      '<circle cx="16" cy="6" r="1.4" fill="currentColor"/>'+
      '<path d="M12 28 L20 28"/>'
    ),
    /* spark — shenqi shows */
    spark: svg(
      '<path d="M16 4 L17.5 13 L26 14 L17.5 15 L16 24 L14.5 15 L6 14 L14.5 13z"/>'+
      '<circle cx="16" cy="14" r="1.4" fill="currentColor"/>'
    ),
    /* crown — fragment power */
    crown: svg(
      '<path d="M5 22 L7 10 L12 16 L16 8 L20 16 L25 10 L27 22 z"/>'+
      '<path d="M5 25 L27 25"/>'+
      '<circle cx="16" cy="14" r="1" fill="currentColor"/>'
    )
  };

  /* Fragment glyph — diamond with inner mark */
  function fragmentSvg(power, color) {
    var c = color || '#d4af37';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100%" height="100%">'+
      '<defs><linearGradient id="fg-grad" x1="0" y1="0" x2="0" y2="1">'+
      '<stop offset="0%" stop-color="#fff5c8"/><stop offset="60%" stop-color="'+c+'"/><stop offset="100%" stop-color="#6b521a"/>'+
      '</linearGradient></defs>'+
      '<polygon points="50,6 92,50 50,94 8,50" fill="url(#fg-grad)" stroke="'+c+'" stroke-width="1"/>'+
      '<polygon points="50,18 80,50 50,82 20,50" fill="none" stroke="rgba(7,7,15,0.55)" stroke-width="1.2"/>'+
      '<text x="50" y="58" text-anchor="middle" font-family="Cinzel, serif" font-size="22" fill="rgba(7,7,15,0.78)" font-weight="700">'+ (power || '☷') + '</text>'+
      '</svg>';
  }

  /* Tree silhouette — used at endgame */
  function shenshuSvg() {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 280" width="100%" height="100%">'+
      '<defs><linearGradient id="ts-trunk" x1="0" y1="0" x2="0" y2="1">'+
        '<stop offset="0%" stop-color="#ffd700"/><stop offset="100%" stop-color="#7a5b1b"/>'+
      '</linearGradient></defs>'+
      '<g fill="none" stroke="url(#ts-trunk)" stroke-width="2" stroke-linecap="round">'+
        '<path d="M100 270 L100 80"/>'+
        '<path d="M100 200 Q70 180 40 170"/>'+
        '<path d="M100 200 Q130 180 160 170"/>'+
        '<path d="M100 160 Q72 150 50 130"/>'+
        '<path d="M100 160 Q128 150 150 130"/>'+
        '<path d="M100 120 Q80 100 60 95"/>'+
        '<path d="M100 120 Q120 100 140 95"/>'+
        '<path d="M100 80 L80 50"/>'+
        '<path d="M100 80 L120 50"/>'+
        '<path d="M100 80 L100 40"/>'+
      '</g>'+
      '<g fill="#ffd700" stroke="#d4af37">'+
        '<polygon points="100,30 108,40 100,50 92,40"/>'+
        '<polygon points="80,42 86,50 80,58 74,50"/>'+
        '<polygon points="120,42 126,50 120,58 114,50"/>'+
        '<polygon points="40,168 46,176 40,184 34,176"/>'+
        '<polygon points="160,168 166,176 160,184 154,176"/>'+
        '<polygon points="60,93 66,101 60,109 54,101"/>'+
        '<polygon points="140,93 146,101 140,109 134,101"/>'+
      '</g>'+
      '</svg>';
  }

  /* Title corner ornament */
  function titleTreeSvg() {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 200" preserveAspectRatio="none" width="100%" height="100%">'+
      '<g fill="none" stroke="#d4af37" stroke-opacity="0.55" stroke-width="1.2">'+
      '<path d="M10 100 L120 100 L150 70 L210 70 L240 100 L360 100 L390 70 L450 70 L480 100 L590 100"/>'+
      '<path d="M150 70 L150 30 M210 70 L210 30 M390 70 L390 30 M450 70 L450 30"/>'+
      '<path d="M180 30 L180 8 M420 30 L420 8"/>'+
      '<circle cx="180" cy="8" r="3" fill="#d4af37"/>'+
      '<circle cx="420" cy="8" r="3" fill="#d4af37"/>'+
      '<path d="M10 130 L590 130" stroke-dasharray="6 6"/>'+
      '<g transform="translate(60 138)" stroke-width="1">'+
      '<path d="M0 0 L20 0 L10 12 z"/>'+
      '</g>'+
      '<g transform="translate(520 138)" stroke-width="1">'+
      '<path d="M0 0 L20 0 L10 12 z"/>'+
      '</g>'+
      '</g>'+
      '</svg>';
  }

  /* Scene backdrops — abstract geometric SVGs by id */
  var BACKDROPS = {
    'temple-gate': function () {
      return ''+
      '<defs><linearGradient id="bg-tg" x1="0" y1="0" x2="0" y2="1">'+
      '<stop offset="0%" stop-color="#1a1a2e"/><stop offset="100%" stop-color="#0a0a14"/>'+
      '</linearGradient></defs>'+
      '<rect width="100" height="100" fill="url(#bg-tg)"/>'+
      // distant temple
      '<polygon points="20,50 50,18 80,50" fill="#23234a" opacity="0.6"/>'+
      '<rect x="35" y="50" width="30" height="40" fill="#1f1f3a"/>'+
      '<rect x="45" y="55" width="10" height="35" fill="#0e0e1a"/>'+
      // bronze rims
      '<g stroke="#d4af37" stroke-opacity="0.55" fill="none" stroke-width="0.4">'+
      '<path d="M35 50 L65 50"/><path d="M45 55 L55 55"/>'+
      '<path d="M20 78 L80 78" stroke-dasharray="2 2"/>'+
      '</g>'+
      // glow
      '<circle cx="50" cy="44" r="20" fill="#d4af37" opacity="0.05"/>'+
      // floor stones
      '<g fill="#0a0a14" stroke="#1a1a2e" stroke-width="0.3">'+
      '<rect x="0" y="78" width="100" height="22"/>'+
      '<path d="M0 88 L100 88" stroke="#23234a"/>'+
      '</g>';
    },
    'sealed-room': function () {
      return ''+
      '<defs><linearGradient id="bg-sr" x1="0" y1="0" x2="0" y2="1">'+
      '<stop offset="0%" stop-color="#16162b"/><stop offset="100%" stop-color="#06060c"/>'+
      '</linearGradient></defs>'+
      '<rect width="100" height="100" fill="url(#bg-sr)"/>'+
      '<rect x="6" y="6" width="88" height="88" fill="none" stroke="#d4af37" stroke-opacity="0.18"/>'+
      // black floor stones
      '<g fill="#0a0a14" stroke="#1a1a2e" stroke-width="0.3">'+
      '<rect x="6" y="60" width="88" height="34"/>'+
      '<path d="M28 60 L28 94 M50 60 L50 94 M72 60 L72 94" stroke="#1a1a2e"/>'+
      '<path d="M6 78 L94 78" stroke="#1a1a2e"/>'+
      '</g>'+
      // body silhouette
      '<g fill="#23234a" opacity="0.62">'+
      '<ellipse cx="40" cy="78" rx="14" ry="3.5"/>'+
      '<rect x="28" y="74" width="22" height="6" rx="1"/>'+
      '<circle cx="26" cy="76" r="3"/>'+
      '</g>'+
      // candle altar
      '<g stroke="#d4af37" stroke-opacity="0.5" fill="none">'+
      '<rect x="78" y="40" width="10" height="18"/>'+
      '<circle cx="83" cy="36" r="2" fill="#ffd700" opacity="0.85"/>'+
      '<circle cx="83" cy="34" r="6" fill="#ffd700" opacity="0.10"/>'+
      '</g>'+
      // water glints
      '<g fill="#228b22" opacity="0.45">'+
      '<circle cx="32" cy="72" r="0.9"/>'+
      '<circle cx="46" cy="76" r="0.9"/>'+
      '<circle cx="60" cy="80" r="0.9"/>'+
      '</g>';
    },
    'sealed-room-deep': function () {
      return ''+
      '<defs><linearGradient id="bg-srd" x1="0" y1="0" x2="0" y2="1">'+
      '<stop offset="0%" stop-color="#0c0c1a"/><stop offset="100%" stop-color="#040408"/>'+
      '</linearGradient></defs>'+
      '<rect width="100" height="100" fill="url(#bg-srd)"/>'+
      // SE corner highlight
      '<polygon points="46,52 70,52 70,76 46,76" fill="#1a1a2e"/>'+
      '<rect x="56" y="68" width="10" height="10" fill="#0a0a14" stroke="#d4af37" stroke-opacity="0.45"/>'+
      // tunnel hint
      '<g fill="none" stroke="#228b22" stroke-opacity="0.55">'+
      '<path d="M61 73 q-3 6 -10 12"/>'+
      '<path d="M61 73 q5 6 12 12" stroke-dasharray="1.5 1.5"/>'+
      '</g>'+
      // bronze scale
      '<g transform="translate(64,66)" fill="#228b22" stroke="#d4af37" stroke-opacity="0.55">'+
      '<path d="M0 0 q3 -2 6 0 q-3 2 -6 0z"/>'+
      '</g>';
    },
    'palace-side': function () {
      return ''+
      '<defs><linearGradient id="bg-ps" x1="0" y1="0" x2="0" y2="1">'+
      '<stop offset="0%" stop-color="#1d1d36"/><stop offset="100%" stop-color="#0d0d18"/>'+
      '</linearGradient></defs>'+
      '<rect width="100" height="100" fill="url(#bg-ps)"/>'+
      // pillars
      '<g fill="#0a0a14" stroke="#d4af37" stroke-opacity="0.35">'+
      '<rect x="8" y="14" width="6" height="70"/>'+
      '<rect x="86" y="14" width="6" height="70"/>'+
      '<rect x="8" y="10" width="6" height="6"/>'+
      '<rect x="86" y="10" width="6" height="6"/>'+
      '</g>'+
      // hanging silk (red banner)
      '<g fill="#8b0000" opacity="0.5">'+
      '<rect x="44" y="10" width="12" height="36"/>'+
      '<polygon points="44,46 50,52 56,46"/>'+
      '</g>'+
      '<g stroke="#d4af37" stroke-opacity="0.7" fill="none" stroke-width="0.4">'+
      '<rect x="44" y="10" width="12" height="36"/>'+
      '</g>'+
      // floor
      '<rect x="0" y="84" width="100" height="16" fill="#08080f"/>';
    },
    'palace-court': function () {
      return ''+
      '<defs><linearGradient id="bg-pc" x1="0" y1="0" x2="0" y2="1">'+
      '<stop offset="0%" stop-color="#1d1d36"/><stop offset="100%" stop-color="#0c0c18"/>'+
      '</linearGradient></defs>'+
      '<rect width="100" height="100" fill="url(#bg-pc)"/>'+
      // arched throne
      '<path d="M30 62 Q50 26 70 62" fill="#1a1a2e" stroke="#d4af37" stroke-opacity="0.45"/>'+
      '<rect x="44" y="56" width="12" height="22" fill="#0a0a14" stroke="#d4af37" stroke-opacity="0.5"/>'+
      // floor mat
      '<rect x="0" y="80" width="100" height="20" fill="#0a0a14"/>'+
      '<g stroke="#8b0000" stroke-opacity="0.45" fill="none">'+
      '<rect x="20" y="84" width="60" height="12"/>'+
      '<path d="M20 90 L80 90" stroke-dasharray="2 2"/>'+
      '</g>';
    },
    'imperial-archive': function () {
      return ''+
      '<defs><linearGradient id="bg-ia" x1="0" y1="0" x2="0" y2="1">'+
      '<stop offset="0%" stop-color="#16162b"/><stop offset="100%" stop-color="#06060e"/>'+
      '</linearGradient></defs>'+
      '<rect width="100" height="100" fill="url(#bg-ia)"/>'+
      // shelves
      '<g fill="#0a0a14" stroke="#d4af37" stroke-opacity="0.30">'+
      '<rect x="4" y="14" width="20" height="80"/>'+
      '<path d="M4 30 L24 30 M4 50 L24 50 M4 70 L24 70"/>'+
      '<rect x="76" y="14" width="20" height="80"/>'+
      '<path d="M76 30 L96 30 M76 50 L96 50 M76 70 L96 70"/>'+
      '</g>'+
      // scrolls
      '<g fill="#d4af37" opacity="0.65">'+
      '<rect x="6" y="20" width="16" height="2"/>'+
      '<rect x="6" y="40" width="16" height="2"/>'+
      '<rect x="6" y="60" width="16" height="2"/>'+
      '<rect x="78" y="20" width="16" height="2"/>'+
      '<rect x="78" y="40" width="16" height="2"/>'+
      '<rect x="78" y="60" width="16" height="2"/>'+
      '</g>'+
      // central desk with scroll
      '<rect x="32" y="60" width="36" height="14" fill="#1a1a2e" stroke="#d4af37" stroke-opacity="0.5"/>'+
      '<rect x="40" y="58" width="20" height="10" fill="#f0e6d2" opacity="0.7"/>'+
      '<rect x="0" y="80" width="100" height="20" fill="#0a0a14"/>';
    },
    'foundry': function () {
      return ''+
      '<defs><radialGradient id="bg-fd" cx="50%" cy="40%" r="60%">'+
      '<stop offset="0%" stop-color="#3a1f0a" stop-opacity="0.9"/>'+
      '<stop offset="60%" stop-color="#16162b"/><stop offset="100%" stop-color="#06060e"/>'+
      '</radialGradient></defs>'+
      '<rect width="100" height="100" fill="url(#bg-fd)"/>'+
      // furnace
      '<g fill="#0a0a14" stroke="#d4af37" stroke-opacity="0.55">'+
      '<rect x="36" y="28" width="28" height="42"/>'+
      '<path d="M36 40 L64 40"/>'+
      '<path d="M36 56 L64 56"/>'+
      '</g>'+
      // fire
      '<g fill="#ffd700" opacity="0.8">'+
      '<polygon points="44,46 50,32 56,46"/>'+
      '<polygon points="46,52 50,42 54,52" fill="#ff9b3a"/>'+
      '</g>'+
      // anvils
      '<g fill="#1a1a2e" stroke="#228b22" stroke-opacity="0.4">'+
      '<rect x="16" y="60" width="14" height="10"/>'+
      '<rect x="70" y="60" width="14" height="10"/>'+
      '</g>'+
      '<rect x="0" y="80" width="100" height="20" fill="#0a0a14"/>';
    },
    'underground-map': function () {
      return ''+
      '<defs><linearGradient id="bg-um" x1="0" y1="0" x2="0" y2="1">'+
      '<stop offset="0%" stop-color="#1a1a2e"/><stop offset="100%" stop-color="#06060e"/>'+
      '</linearGradient></defs>'+
      '<rect width="100" height="100" fill="url(#bg-um)"/>'+
      // map grid
      '<g stroke="#d4af37" stroke-opacity="0.35" fill="none" stroke-width="0.4">'+
      '<path d="M10 14 L90 14 L90 86 L10 86 z"/>'+
      '<path d="M10 30 L90 30 M10 46 L90 46 M10 62 L90 62"/>'+
      '<path d="M30 14 L30 86 M50 14 L50 86 M70 14 L70 86"/>'+
      '</g>'+
      // tunnels (bronze)
      '<g stroke="#228b22" stroke-opacity="0.85" fill="none" stroke-width="1.2">'+
      '<path d="M28 22 L28 50 L60 50 L60 78"/>'+
      '<path d="M50 22 L50 38 L72 38 L72 70"/>'+
      '</g>'+
      // shafts
      '<g fill="#d4af37">'+
      '<rect x="26" y="20" width="4" height="4"/>'+
      '<rect x="48" y="20" width="4" height="4"/>'+
      '<rect x="58" y="76" width="4" height="4"/>'+
      '<rect x="70" y="68" width="4" height="4"/>'+
      '</g>';
    },
    'reeds-river': function () {
      return ''+
      '<defs><linearGradient id="bg-rr" x1="0" y1="0" x2="0" y2="1">'+
      '<stop offset="0%" stop-color="#142838"/><stop offset="60%" stop-color="#0a131c"/><stop offset="100%" stop-color="#040810"/>'+
      '</linearGradient></defs>'+
      '<rect width="100" height="100" fill="url(#bg-rr)"/>'+
      // river
      '<path d="M0 70 Q50 64 100 70 L100 100 L0 100z" fill="#0e1f2a" stroke="#228b22" stroke-opacity="0.4"/>'+
      // reeds
      '<g stroke="#228b22" stroke-opacity="0.7" fill="none" stroke-width="0.5">'+
      '<path d="M14 70 L18 36"/><path d="M22 70 L26 30"/><path d="M30 70 L34 38"/>'+
      '<path d="M70 70 L66 32"/><path d="M78 70 L74 36"/><path d="M86 70 L82 28"/>'+
      '</g>'+
      // moon
      '<circle cx="50" cy="22" r="6" fill="#f0e6d2" opacity="0.6"/>'+
      // bronze stone exit
      '<rect x="44" y="62" width="12" height="6" fill="#1a1a2e" stroke="#d4af37" stroke-opacity="0.55"/>';
    },
    'altar-floor': function () {
      return ''+
      '<defs><radialGradient id="bg-af" cx="50%" cy="60%" r="80%">'+
      '<stop offset="0%" stop-color="#1f1f3e"/>'+
      '<stop offset="100%" stop-color="#06060e"/>'+
      '</radialGradient></defs>'+
      '<rect width="100" height="100" fill="url(#bg-af)"/>'+
      // ritual circles
      '<g fill="none" stroke="#d4af37" stroke-opacity="0.55">'+
      '<circle cx="50" cy="60" r="34"/>'+
      '<circle cx="50" cy="60" r="22" stroke-dasharray="2 2"/>'+
      '<circle cx="50" cy="60" r="12"/>'+
      '<polygon points="50,40 60,52 50,64 40,52"/>'+
      '</g>'+
      // candles around
      '<g fill="#ffd700" opacity="0.85">'+
      '<circle cx="20" cy="60" r="1.4"/><circle cx="80" cy="60" r="1.4"/>'+
      '<circle cx="50" cy="30" r="1.4"/><circle cx="50" cy="90" r="1.4"/>'+
      '<circle cx="30" cy="40" r="1.2"/><circle cx="70" cy="40" r="1.2"/>'+
      '<circle cx="30" cy="80" r="1.2"/><circle cx="70" cy="80" r="1.2"/>'+
      '</g>';
    },
    'altar-heart': function () {
      return ''+
      '<defs><radialGradient id="bg-ah" cx="50%" cy="42%" r="80%">'+
      '<stop offset="0%" stop-color="#3d2c0a" stop-opacity="0.95"/>'+
      '<stop offset="50%" stop-color="#1f1f3e"/>'+
      '<stop offset="100%" stop-color="#06060e"/>'+
      '</radialGradient></defs>'+
      '<rect width="100" height="100" fill="url(#bg-ah)"/>'+
      // tree silhouette
      '<g fill="none" stroke="#d4af37" stroke-opacity="0.65" stroke-width="0.5">'+
      '<path d="M50 88 L50 24"/>'+
      '<path d="M50 56 Q34 50 22 46"/>'+
      '<path d="M50 56 Q66 50 78 46"/>'+
      '<path d="M50 38 Q38 32 28 28"/>'+
      '<path d="M50 38 Q62 32 72 28"/>'+
      '<path d="M50 24 L40 12"/>'+
      '<path d="M50 24 L60 12"/>'+
      '</g>'+
      // glow
      '<circle cx="50" cy="50" r="36" fill="#d4af37" opacity="0.10"/>'+
      '<circle cx="50" cy="50" r="14" fill="#ffd700" opacity="0.18"/>'+
      // 6 fragments around
      '<g fill="#d4af37">'+
      '<polygon points="22,46 25,49 22,52 19,49"/>'+
      '<polygon points="78,46 81,49 78,52 75,49"/>'+
      '<polygon points="28,28 31,31 28,34 25,31"/>'+
      '<polygon points="72,28 75,31 72,34 69,31"/>'+
      '<polygon points="40,12 43,15 40,18 37,15"/>'+
      '<polygon points="60,12 63,15 60,18 57,15"/>'+
      '</g>'+
      // empty 7th (dim)
      '<polygon points="50,72 54,76 50,80 46,76" fill="none" stroke="#d4af37" stroke-opacity="0.45"/>';
    }
  };

  /* NPC SVG renderer — abstract human silhouette by kind */
  function npcSvg(kind) {
    var palette = {
      guard:     { body: '#1a3060', accent: '#d4af37' },
      priest:    { body: '#3a2950', accent: '#d4af37' },
      apprentice:{ body: '#2a3a2a', accent: '#aac5a0' },
      noble:     { body: '#553a18', accent: '#d4af37' },
      craftsman: { body: '#3a1f0a', accent: '#d4af37' },
      engineer:  { body: '#2a3a52', accent: '#d4af37' },
      fisher:    { body: '#1f3a36', accent: '#d4af37' },
      scholar:   { body: '#1a1a4a', accent: '#d4af37' },
      elder:     { body: '#2a2a40', accent: '#ffd700' },
      spy:       { body: '#3a1a1a', accent: '#aaa' }
    };
    var c = palette[kind] || palette.guard;
    var deco = '';
    if (kind === 'priest' || kind === 'elder') {
      deco = '<polygon points="32,8 38,16 32,24 26,16" fill="'+c.accent+'" opacity="0.85"/>'+
             '<path d="M22 32 L42 32" stroke="'+c.accent+'" stroke-width="0.6"/>';
    } else if (kind === 'guard') {
      deco = '<rect x="22" y="36" width="20" height="2" fill="'+c.accent+'"/>'+
             '<rect x="44" y="20" width="2" height="42" fill="'+c.accent+'"/>';
    } else if (kind === 'noble') {
      deco = '<polygon points="32,12 36,18 32,24 28,18" fill="'+c.accent+'"/>';
    } else if (kind === 'spy') {
      deco = '<rect x="22" y="20" width="20" height="3" fill="rgba(0,0,0,0.6)"/>';
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 96" width="64" height="96">'+
      '<g>'+
      '<polygon points="32,4 42,18 22,18" fill="'+c.body+'"/>'+
      '<rect x="20" y="18" width="24" height="28" fill="'+c.body+'"/>'+
      '<polygon points="20,46 44,46 50,82 14,82" fill="'+c.body+'"/>'+
      '<rect x="22" y="82" width="8" height="10" fill="'+c.body+'"/>'+
      '<rect x="34" y="82" width="8" height="10" fill="'+c.body+'"/>'+
      deco +
      '<rect x="14" y="14" width="36" height="72" fill="none" stroke="'+c.accent+'" stroke-opacity="0.30" stroke-width="0.4"/>'+
      '</g>'+
      '</svg>';
  }

  function fragmentBigSvg(power, color) {
    return fragmentSvg(power, color);
  }

  global.GAME_VISUALS = {
    skillGlyphs: SKILL_GLYPHS,
    fragmentSvg: fragmentSvg,
    fragmentBigSvg: fragmentBigSvg,
    shenshuSvg: shenshuSvg,
    titleTreeSvg: titleTreeSvg,
    backdrops: BACKDROPS,
    npcSvg: npcSvg
  };
})(window);
