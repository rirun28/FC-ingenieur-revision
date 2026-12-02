// ── SVG Circuit Schemas (static strings) ──────────────
const SCHEMAS = {

  // Couplages triphasés étoile / triangle
  triphase: '<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:320px;display:block;margin:10px auto" font-family="system-ui,sans-serif"><text x="80" y="20" text-anchor="middle" fill="#e2e8f0" font-size="12">Étoile (Y)</text><line x1="80" y1="90" x2="80" y2="55" stroke="#60a5fa" stroke-width="2"/><line x1="80" y1="90" x2="50" y2="120" stroke="#60a5fa" stroke-width="2"/><line x1="80" y1="90" x2="110" y2="120" stroke="#60a5fa" stroke-width="2"/><circle cx="80" cy="90" r="3.5" fill="#f59e0b"/><text x="86" y="92" fill="#f59e0b" font-size="10">N</text><circle cx="80" cy="52" r="3" fill="#60a5fa"/><circle cx="47" cy="123" r="3" fill="#60a5fa"/><circle cx="113" cy="123" r="3" fill="#60a5fa"/><text x="70" y="145" text-anchor="middle" fill="#94a3b8" font-size="9">U = &#x221A;3&#xB7;V</text><text x="80" y="160" text-anchor="middle" fill="#94a3b8" font-size="9">neutre dispo.</text><text x="240" y="20" text-anchor="middle" fill="#e2e8f0" font-size="12">Triangle (&#x394;)</text><polygon points="240,55 210,120 270,120" fill="none" stroke="#22c55e" stroke-width="2"/><circle cx="240" cy="55" r="3" fill="#22c55e"/><circle cx="210" cy="120" r="3" fill="#22c55e"/><circle cx="270" cy="120" r="3" fill="#22c55e"/><text x="240" y="145" text-anchor="middle" fill="#94a3b8" font-size="9">I = &#x221A;3&#xB7;J</text><text x="240" y="160" text-anchor="middle" fill="#94a3b8" font-size="9">pas de neutre</text></svg>',

  // Boucle d'asservissement (retour unitaire)
  boucle_fermee: '<svg viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:360px;display:block;margin:10px auto" font-family="system-ui,sans-serif"><line x1="12" y1="55" x2="52" y2="55" stroke="#94a3b8" stroke-width="2"/><polygon points="46,51 56,55 46,59" fill="#94a3b8"/><text x="10" y="46" fill="#cbd5e1" font-size="11">X_c(p)</text><circle cx="66" cy="55" r="12" fill="#334155" stroke="#60a5fa" stroke-width="1.5"/><text x="66" y="60" text-anchor="middle" fill="#60a5fa" font-size="13">+</text><text x="55" y="80" fill="#ef4444" font-size="12">&#x2212;</text><line x1="78" y1="55" x2="120" y2="55" stroke="#94a3b8" stroke-width="2"/><polygon points="114,51 124,55 114,59" fill="#94a3b8"/><text x="90" y="48" fill="#22c55e" font-size="11">&#x3B5;(p)</text><rect x="124" y="38" width="56" height="34" fill="#334155" stroke="#f59e0b" stroke-width="1.5" rx="3"/><text x="152" y="59" text-anchor="middle" fill="#f59e0b" font-size="13">C(p)</text><line x1="180" y1="55" x2="212" y2="55" stroke="#94a3b8" stroke-width="2"/><polygon points="206,51 216,55 206,59" fill="#94a3b8"/><rect x="216" y="38" width="56" height="34" fill="#334155" stroke="#f59e0b" stroke-width="1.5" rx="3"/><text x="244" y="59" text-anchor="middle" fill="#f59e0b" font-size="13">H(p)</text><line x1="272" y1="55" x2="340" y2="55" stroke="#94a3b8" stroke-width="2"/><polygon points="334,51 344,55 334,59" fill="#94a3b8"/><text x="320" y="46" fill="#cbd5e1" font-size="11">X(p)</text><circle cx="306" cy="55" r="3.5" fill="#94a3b8"/><line x1="306" y1="55" x2="306" y2="120" stroke="#94a3b8" stroke-width="2"/><line x1="306" y1="120" x2="66" y2="120" stroke="#94a3b8" stroke-width="2"/><line x1="66" y1="120" x2="66" y2="67" stroke="#94a3b8" stroke-width="2"/><polygon points="62,75 66,65 70,75" fill="#94a3b8"/><text x="150" y="137" text-anchor="middle" fill="#94a3b8" font-size="10">retour (mesure de la sortie)</text></svg>',

  // Masse - ressort - amortisseur (1 ddl)
  masse_ressort_amortisseur: '<svg viewBox="0 0 220 230" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:200px;display:block;margin:10px auto" font-family="system-ui,sans-serif"><line x1="20" y1="20" x2="200" y2="20" stroke="#94a3b8" stroke-width="2.5"/><line x1="25" y1="20" x2="18" y2="12" stroke="#94a3b8" stroke-width="1"/><line x1="45" y1="20" x2="38" y2="12" stroke="#94a3b8" stroke-width="1"/><line x1="65" y1="20" x2="58" y2="12" stroke="#94a3b8" stroke-width="1"/><line x1="160" y1="20" x2="153" y2="12" stroke="#94a3b8" stroke-width="1"/><line x1="180" y1="20" x2="173" y2="12" stroke="#94a3b8" stroke-width="1"/><path d="M70 20 L70 40 L58 46 L82 54 L58 62 L82 70 L58 78 L70 84 L70 100" fill="none" stroke="#60a5fa" stroke-width="2"/><text x="40" y="65" fill="#60a5fa" font-size="13">K</text><line x1="150" y1="20" x2="150" y2="40" stroke="#22c55e" stroke-width="2"/><rect x="138" y="40" width="24" height="30" fill="none" stroke="#22c55e" stroke-width="2"/><line x1="150" y1="48" x2="150" y2="100" stroke="#22c55e" stroke-width="2"/><rect x="142" y="55" width="16" height="14" fill="#22c55e" opacity="0.5"/><text x="170" y="60" fill="#22c55e" font-size="13">C</text><rect x="55" y="100" width="110" height="50" fill="#334155" stroke="#f59e0b" stroke-width="2" rx="4"/><text x="110" y="130" text-anchor="middle" fill="#f59e0b" font-size="16">M</text><line x1="110" y1="150" x2="110" y2="185" stroke="#ef4444" stroke-width="2"/><polygon points="105,178 110,190 115,178" fill="#ef4444"/><text x="116" y="180" fill="#ef4444" font-size="12">x(t)</text><text x="110" y="215" text-anchor="middle" fill="#94a3b8" font-size="11">M&#xB7;x&#x308; + C&#xB7;x&#x307; + K&#xB7;x = F(t)</text></svg>',

  // Courbe contrainte-déformation (essai de traction)
  courbe_traction: '<svg viewBox="0 0 300 210" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:300px;display:block;margin:10px auto" font-family="system-ui,sans-serif"><line x1="40" y1="175" x2="285" y2="175" stroke="#475569" stroke-width="1.5"/><line x1="40" y1="20" x2="40" y2="175" stroke="#475569" stroke-width="1.5"/><text x="278" y="195" fill="#94a3b8" font-size="12">&#x3B5;</text><text x="20" y="28" fill="#94a3b8" font-size="12">&#x3C3;</text><line x1="40" y1="175" x2="110" y2="80" stroke="#60a5fa" stroke-width="2.5"/><path d="M110 80 Q150 45 200 48 Q230 50 255 95" fill="none" stroke="#60a5fa" stroke-width="2.5"/><circle cx="255" cy="95" r="4" fill="#ef4444"/><text x="258" y="90" fill="#ef4444" font-size="11">rupture</text><line x1="40" y1="80" x2="110" y2="80" stroke="#475569" stroke-width="0.8" stroke-dasharray="3,2"/><text x="44" y="76" fill="#22c55e" font-size="10">Re</text><line x1="40" y1="48" x2="200" y2="48" stroke="#475569" stroke-width="0.8" stroke-dasharray="3,2"/><text x="44" y="44" fill="#f59e0b" font-size="10">Rm</text><text x="62" y="135" fill="#60a5fa" font-size="10">&#xE9;lastique</text><text x="150" y="38" fill="#60a5fa" font-size="10">plastique</text><text x="150" y="130" text-anchor="middle" fill="#94a3b8" font-size="10">pente = E (Young)</text></svg>',

  // Programmation linéaire : domaine réalisable
  polygone_lp: '<svg viewBox="0 0 240 210" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:240px;display:block;margin:10px auto" font-family="system-ui,sans-serif"><line x1="35" y1="175" x2="225" y2="175" stroke="#475569" stroke-width="1.5"/><line x1="35" y1="20" x2="35" y2="175" stroke="#475569" stroke-width="1.5"/><text x="218" y="193" fill="#94a3b8" font-size="12">x&#x2081;</text><text x="18" y="28" fill="#94a3b8" font-size="12">x&#x2082;</text><polygon points="35,175 160,175 130,90 70,60 35,80" fill="#3b82f6" fill-opacity="0.22" stroke="#60a5fa" stroke-width="2"/><circle cx="130" cy="90" r="4.5" fill="#f59e0b"/><text x="136" y="86" fill="#f59e0b" font-size="11">optimum</text><line x1="150" y1="40" x2="70" y2="150" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="5,3"/><text x="150" y="150" fill="#94a3b8" font-size="10">domaine</text><text x="150" y="163" fill="#94a3b8" font-size="10">r&#xE9;alisable</text><text x="155" y="45" fill="#ef4444" font-size="10">iso-profit</text></svg>',

  // Moment d'une force : bras de levier
  moment_levier: '<svg viewBox="0 0 300 190" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:300px;display:block;margin:10px auto" font-family="system-ui,sans-serif"><circle cx="60" cy="120" r="5" fill="#f59e0b"/><text x="46" y="118" fill="#f59e0b" font-size="13">O</text><line x1="60" y1="120" x2="230" y2="60" stroke="#475569" stroke-width="1" stroke-dasharray="4,3"/><line x1="200" y1="72" x2="270" y2="47" stroke="#22c55e" stroke-width="2.5"/><polygon points="262,42 276,45 264,54" fill="#22c55e"/><text x="250" y="40" fill="#22c55e" font-size="13">F</text><text x="150" y="58" fill="#94a3b8" font-size="11">ligne d\'action</text><line x1="60" y1="120" x2="139" y2="92" stroke="#ef4444" stroke-width="1.8"/><rect x="132" y="86" width="10" height="10" fill="none" stroke="#ef4444" stroke-width="1"/><text x="90" y="118" fill="#ef4444" font-size="12">d</text><path d="M96 108 A 40 40 0 0 1 108 96" fill="none" stroke="#ef4444" stroke-width="1"/><text x="60" y="165" text-anchor="middle" fill="#94a3b8" font-size="12">M_O = F &#xD7; d</text><text x="230" y="165" text-anchor="middle" fill="#94a3b8" font-size="11">= OA &#x2227; F</text></svg>',

  // Loi des nœuds
  noeuds: '<svg viewBox="0 0 260 130" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:260px;display:block;margin:10px auto"><line x1="20" y1="65" x2="124" y2="65" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"/><polygon points="72,59 87,65 72,71" fill="#22c55e"/><text x="44" y="55" fill="#22c55e" font-size="12" font-family="system-ui,sans-serif">I&#x2081;</text><circle cx="130" cy="65" r="4" fill="#60a5fa"/><line x1="136" y1="65" x2="240" y2="65" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"/><polygon points="183,59 198,65 183,71" fill="#22c55e"/><text x="200" y="55" fill="#22c55e" font-size="12" font-family="system-ui,sans-serif">I&#x2082;</text><line x1="130" y1="69" x2="130" y2="118" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"/><polygon points="124,95 130,110 136,95" fill="#22c55e"/><text x="140" y="110" fill="#22c55e" font-size="12" font-family="system-ui,sans-serif">I&#x2083;</text><text x="130" y="18" text-anchor="middle" fill="#94a3b8" font-size="11" font-family="system-ui,sans-serif">I&#x2081; = I&#x2082; + I&#x2083;</text></svg>',

  // Loi des mailles
  mailles: '<svg viewBox="0 0 300 155" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:300px;display:block;margin:10px auto"><line x1="40" y1="30" x2="75" y2="30" stroke="#94a3b8" stroke-width="2.5"/><rect x="75" y="22" width="50" height="16" fill="#334155" stroke="#60a5fa" stroke-width="1.5" rx="3"/><text x="100" y="34" text-anchor="middle" fill="#60a5fa" font-size="11" font-family="system-ui,sans-serif">R&#x2081;</text><line x1="125" y1="30" x2="155" y2="30" stroke="#94a3b8" stroke-width="2.5"/><rect x="155" y="22" width="50" height="16" fill="#334155" stroke="#60a5fa" stroke-width="1.5" rx="3"/><text x="180" y="34" text-anchor="middle" fill="#60a5fa" font-size="11" font-family="system-ui,sans-serif">R&#x2082;</text><line x1="205" y1="30" x2="260" y2="30" stroke="#94a3b8" stroke-width="2.5"/><line x1="260" y1="30" x2="260" y2="125" stroke="#94a3b8" stroke-width="2.5"/><line x1="40" y1="125" x2="260" y2="125" stroke="#94a3b8" stroke-width="2.5"/><line x1="40" y1="30" x2="40" y2="52" stroke="#94a3b8" stroke-width="2.5"/><line x1="40" y1="98" x2="40" y2="125" stroke="#94a3b8" stroke-width="2.5"/><circle cx="40" cy="75" r="16" fill="#334155" stroke="#f59e0b" stroke-width="1.5"/><text x="40" y="71" text-anchor="middle" fill="#f59e0b" font-size="10" font-family="system-ui,sans-serif">+</text><text x="40" y="82" text-anchor="middle" fill="#f59e0b" font-size="10" font-family="system-ui,sans-serif">E</text><polygon points="230,24 245,30 230,36" fill="#22c55e"/><text x="246" y="22" fill="#22c55e" font-size="11" font-family="system-ui,sans-serif">I</text><text x="150" y="148" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="system-ui,sans-serif">E - R&#x2081;&#xB7;I - R&#x2082;&#xB7;I = 0</text></svg>',

  // Résistances série
  serie: '<svg viewBox="0 0 300 115" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:300px;display:block;margin:10px auto"><line x1="40" y1="28" x2="75" y2="28" stroke="#94a3b8" stroke-width="2.5"/><rect x="75" y="20" width="50" height="16" fill="#334155" stroke="#60a5fa" stroke-width="1.5" rx="3"/><text x="100" y="32" text-anchor="middle" fill="#60a5fa" font-size="11" font-family="system-ui,sans-serif">R&#x2081;</text><line x1="125" y1="28" x2="155" y2="28" stroke="#94a3b8" stroke-width="2.5"/><rect x="155" y="20" width="50" height="16" fill="#334155" stroke="#60a5fa" stroke-width="1.5" rx="3"/><text x="180" y="32" text-anchor="middle" fill="#60a5fa" font-size="11" font-family="system-ui,sans-serif">R&#x2082;</text><line x1="205" y1="28" x2="260" y2="28" stroke="#94a3b8" stroke-width="2.5"/><line x1="260" y1="28" x2="260" y2="90" stroke="#94a3b8" stroke-width="2.5"/><line x1="40" y1="90" x2="260" y2="90" stroke="#94a3b8" stroke-width="2.5"/><line x1="40" y1="28" x2="40" y2="50" stroke="#94a3b8" stroke-width="2.5"/><line x1="40" y1="78" x2="40" y2="90" stroke="#94a3b8" stroke-width="2.5"/><circle cx="40" cy="64" r="14" fill="#334155" stroke="#f59e0b" stroke-width="1.5"/><text x="40" y="60" text-anchor="middle" fill="#f59e0b" font-size="10" font-family="system-ui,sans-serif">+</text><text x="40" y="71" text-anchor="middle" fill="#f59e0b" font-size="10" font-family="system-ui,sans-serif">E</text><text x="150" y="108" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="system-ui,sans-serif">R&#x209A;q = R&#x2081; + R&#x2082; (m&#xEA;me courant partout)</text></svg>',

  // Résistances parallèle
  parallele: '<svg viewBox="0 0 300 160" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:300px;display:block;margin:10px auto"><line x1="40" y1="25" x2="260" y2="25" stroke="#94a3b8" stroke-width="2.5"/><line x1="40" y1="130" x2="260" y2="130" stroke="#94a3b8" stroke-width="2.5"/><line x1="40" y1="25" x2="40" y2="48" stroke="#94a3b8" stroke-width="2.5"/><line x1="40" y1="92" x2="40" y2="130" stroke="#94a3b8" stroke-width="2.5"/><circle cx="40" cy="70" r="16" fill="#334155" stroke="#f59e0b" stroke-width="1.5"/><text x="40" y="66" text-anchor="middle" fill="#f59e0b" font-size="10" font-family="system-ui,sans-serif">+</text><text x="40" y="77" text-anchor="middle" fill="#f59e0b" font-size="10" font-family="system-ui,sans-serif">E</text><line x1="155" y1="25" x2="155" y2="40" stroke="#94a3b8" stroke-width="2.5"/><rect x="147" y="40" width="16" height="40" fill="#334155" stroke="#60a5fa" stroke-width="1.5" rx="3"/><text x="172" y="65" fill="#60a5fa" font-size="11" font-family="system-ui,sans-serif">R&#x2081;</text><line x1="155" y1="80" x2="155" y2="130" stroke="#94a3b8" stroke-width="2.5"/><line x1="215" y1="25" x2="215" y2="40" stroke="#94a3b8" stroke-width="2.5"/><rect x="207" y="40" width="16" height="40" fill="#334155" stroke="#60a5fa" stroke-width="1.5" rx="3"/><text x="232" y="65" fill="#60a5fa" font-size="11" font-family="system-ui,sans-serif">R&#x2082;</text><line x1="215" y1="80" x2="215" y2="130" stroke="#94a3b8" stroke-width="2.5"/><circle cx="155" cy="25" r="4" fill="#60a5fa"/><circle cx="215" cy="25" r="4" fill="#60a5fa"/><circle cx="155" cy="130" r="4" fill="#60a5fa"/><circle cx="215" cy="130" r="4" fill="#60a5fa"/><text x="150" y="150" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="system-ui,sans-serif">1/R&#x209A;q = 1/R&#x2081; + 1/R&#x2082; (m&#xEA;me tension aux bornes)</text></svg>',

  // Pont diviseur de tension
  div_tension: '<svg viewBox="0 0 240 195" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:220px;display:block;margin:10px auto"><line x1="50" y1="18" x2="50" y2="42" stroke="#94a3b8" stroke-width="2.5"/><line x1="50" y1="86" x2="50" y2="175" stroke="#94a3b8" stroke-width="2.5"/><circle cx="50" cy="64" r="16" fill="#334155" stroke="#f59e0b" stroke-width="1.5"/><text x="50" y="60" text-anchor="middle" fill="#f59e0b" font-size="10" font-family="system-ui,sans-serif">+</text><text x="50" y="71" text-anchor="middle" fill="#f59e0b" font-size="10" font-family="system-ui,sans-serif">E</text><line x1="50" y1="18" x2="140" y2="18" stroke="#94a3b8" stroke-width="2.5"/><line x1="140" y1="18" x2="140" y2="55" stroke="#94a3b8" stroke-width="2.5"/><rect x="132" y="55" width="16" height="40" fill="#334155" stroke="#60a5fa" stroke-width="1.5" rx="3"/><text x="158" y="80" fill="#60a5fa" font-size="11" font-family="system-ui,sans-serif">R&#x2081;</text><line x1="140" y1="95" x2="140" y2="110" stroke="#94a3b8" stroke-width="2.5"/><circle cx="140" cy="110" r="4" fill="#60a5fa"/><line x1="140" y1="114" x2="140" y2="130" stroke="#94a3b8" stroke-width="2.5"/><rect x="132" y="130" width="16" height="40" fill="#334155" stroke="#60a5fa" stroke-width="1.5" rx="3"/><text x="158" y="155" fill="#60a5fa" font-size="11" font-family="system-ui,sans-serif">R&#x2082;</text><line x1="140" y1="170" x2="140" y2="175" stroke="#94a3b8" stroke-width="2.5"/><line x1="50" y1="175" x2="140" y2="175" stroke="#94a3b8" stroke-width="2.5"/><line x1="140" y1="110" x2="195" y2="110" stroke="#94a3b8" stroke-width="2.5"/><line x1="140" y1="175" x2="195" y2="175" stroke="#94a3b8" stroke-width="2.5"/><text x="200" y="114" fill="#f59e0b" font-size="13" font-family="system-ui,sans-serif">A</text><text x="200" y="179" fill="#f59e0b" font-size="13" font-family="system-ui,sans-serif">B</text><line x1="192" y1="113" x2="192" y2="173" stroke="#f59e0b" stroke-width="1" stroke-dasharray="3,2"/><text x="175" y="148" fill="#f59e0b" font-size="12" font-family="system-ui,sans-serif">U&#x2082;</text></svg>',

  // Pont diviseur de courant
  div_courant: '<svg viewBox="0 0 300 150" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:300px;display:block;margin:10px auto"><line x1="30" y1="25" x2="260" y2="25" stroke="#94a3b8" stroke-width="2.5"/><line x1="30" y1="120" x2="260" y2="120" stroke="#94a3b8" stroke-width="2.5"/><line x1="30" y1="25" x2="30" y2="54" stroke="#94a3b8" stroke-width="2.5"/><circle cx="30" cy="72" r="14" fill="#334155" stroke="#22c55e" stroke-width="1.5"/><polygon points="24,72 30,59 36,72" fill="#22c55e"/><text x="8" y="90" fill="#22c55e" font-size="10" font-family="system-ui,sans-serif">I</text><line x1="30" y1="86" x2="30" y2="120" stroke="#94a3b8" stroke-width="2.5"/><line x1="130" y1="25" x2="130" y2="42" stroke="#94a3b8" stroke-width="2.5"/><rect x="122" y="42" width="16" height="38" fill="#334155" stroke="#60a5fa" stroke-width="1.5" rx="3"/><text x="150" y="65" fill="#60a5fa" font-size="11" font-family="system-ui,sans-serif">R&#x2081;</text><line x1="130" y1="80" x2="130" y2="120" stroke="#94a3b8" stroke-width="2.5"/><polygon points="124,42 130,28 136,42" fill="#22c55e"/><text x="98" y="38" fill="#22c55e" font-size="11" font-family="system-ui,sans-serif">I&#x2081;</text><line x1="200" y1="25" x2="200" y2="42" stroke="#94a3b8" stroke-width="2.5"/><rect x="192" y="42" width="16" height="38" fill="#334155" stroke="#60a5fa" stroke-width="1.5" rx="3"/><text x="220" y="65" fill="#60a5fa" font-size="11" font-family="system-ui,sans-serif">R&#x2082;</text><line x1="200" y1="80" x2="200" y2="120" stroke="#94a3b8" stroke-width="2.5"/><polygon points="194,42 200,28 206,42" fill="#22c55e"/><text x="208" y="38" fill="#22c55e" font-size="11" font-family="system-ui,sans-serif">I&#x2082;</text><circle cx="130" cy="25" r="4" fill="#60a5fa"/><circle cx="200" cy="25" r="4" fill="#60a5fa"/><circle cx="130" cy="120" r="4" fill="#60a5fa"/><circle cx="200" cy="120" r="4" fill="#60a5fa"/><text x="150" y="143" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="system-ui,sans-serif">I&#x2081; = R&#x2082;/(R&#x2081;+R&#x2082;)&#xB7;I</text></svg>',

  // Thévenin
  thevenin: '<svg viewBox="0 0 300 140" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:300px;display:block;margin:10px auto"><text x="25" y="44" fill="#f59e0b" font-size="13" font-family="system-ui,sans-serif">A</text><line x1="40" y1="40" x2="78" y2="40" stroke="#94a3b8" stroke-width="2.5"/><rect x="78" y="32" width="56" height="16" fill="#334155" stroke="#60a5fa" stroke-width="1.5" rx="3"/><text x="106" y="44" text-anchor="middle" fill="#60a5fa" font-size="11" font-family="system-ui,sans-serif">R_th</text><line x1="134" y1="40" x2="210" y2="40" stroke="#94a3b8" stroke-width="2.5"/><line x1="210" y1="40" x2="210" y2="56" stroke="#94a3b8" stroke-width="2.5"/><circle cx="210" cy="75" r="16" fill="#334155" stroke="#f59e0b" stroke-width="1.5"/><text x="210" y="71" text-anchor="middle" fill="#f59e0b" font-size="10" font-family="system-ui,sans-serif">+</text><text x="210" y="82" text-anchor="middle" fill="#f59e0b" font-size="9" font-family="system-ui,sans-serif">E_th</text><line x1="210" y1="91" x2="210" y2="100" stroke="#94a3b8" stroke-width="2.5"/><text x="25" y="104" fill="#f59e0b" font-size="13" font-family="system-ui,sans-serif">B</text><line x1="40" y1="100" x2="210" y2="100" stroke="#94a3b8" stroke-width="2.5"/><rect x="62" y="22" width="162" height="88" fill="none" stroke="#475569" stroke-width="1" stroke-dasharray="4,3" rx="5"/><text x="143" y="15" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="system-ui,sans-serif">&#xC9;quivalent Th&#xE9;venin</text></svg>',

  // Norton
  norton: '<svg viewBox="0 0 300 140" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:300px;display:block;margin:10px auto"><text x="25" y="44" fill="#f59e0b" font-size="13" font-family="system-ui,sans-serif">A</text><line x1="40" y1="40" x2="260" y2="40" stroke="#94a3b8" stroke-width="2.5"/><text x="25" y="104" fill="#f59e0b" font-size="13" font-family="system-ui,sans-serif">B</text><line x1="40" y1="100" x2="260" y2="100" stroke="#94a3b8" stroke-width="2.5"/><line x1="130" y1="40" x2="130" y2="54" stroke="#94a3b8" stroke-width="2.5"/><circle cx="130" cy="70" r="14" fill="#334155" stroke="#22c55e" stroke-width="1.5"/><polygon points="124,70 130,57 136,70" fill="#22c55e"/><text x="112" y="90" fill="#22c55e" font-size="10" font-family="system-ui,sans-serif">I_N</text><line x1="130" y1="84" x2="130" y2="100" stroke="#94a3b8" stroke-width="2.5"/><line x1="200" y1="40" x2="200" y2="54" stroke="#94a3b8" stroke-width="2.5"/><rect x="192" y="54" width="16" height="38" fill="#334155" stroke="#60a5fa" stroke-width="1.5" rx="3"/><text x="218" y="77" fill="#60a5fa" font-size="11" font-family="system-ui,sans-serif">R_N</text><line x1="200" y1="92" x2="200" y2="100" stroke="#94a3b8" stroke-width="2.5"/><circle cx="130" cy="40" r="4" fill="#60a5fa"/><circle cx="200" cy="40" r="4" fill="#60a5fa"/><circle cx="130" cy="100" r="4" fill="#60a5fa"/><circle cx="200" cy="100" r="4" fill="#60a5fa"/><rect x="105" y="22" width="115" height="88" fill="none" stroke="#475569" stroke-width="1" stroke-dasharray="4,3" rx="5"/><text x="163" y="15" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="system-ui,sans-serif">&#xC9;quivalent Norton</text></svg>',

  // Quiz: nœud avec valeurs
  quiz_noeuds: '<svg viewBox="0 0 240 110" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:220px;display:block;margin:0 auto 12px"><line x1="20" y1="55" x2="114" y2="55" stroke="#94a3b8" stroke-width="2.5"/><polygon points="72,49 87,55 72,61" fill="#22c55e"/><text x="38" y="46" fill="#22c55e" font-size="12" font-family="system-ui,sans-serif">I&#x2081;=3A</text><circle cx="118" cy="55" r="4" fill="#60a5fa"/><line x1="122" y1="55" x2="220" y2="55" stroke="#94a3b8" stroke-width="2.5"/><polygon points="160,49 175,55 160,61" fill="#22c55e"/><text x="170" y="46" fill="#22c55e" font-size="12" font-family="system-ui,sans-serif">I&#x2082;=1A</text><line x1="118" y1="59" x2="118" y2="100" stroke="#94a3b8" stroke-width="2.5"/><text x="128" y="95" fill="#22c55e" font-size="12" font-family="system-ui,sans-serif">I&#x2083;=?</text></svg>',

  // Quiz: diviseur tension avec valeurs
  quiz_div_tension: '<svg viewBox="0 0 200 170" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:185px;display:block;margin:0 auto 12px"><line x1="40" y1="15" x2="40" y2="37" stroke="#94a3b8" stroke-width="2.5"/><line x1="40" y1="83" x2="40" y2="155" stroke="#94a3b8" stroke-width="2.5"/><circle cx="40" cy="60" r="16" fill="#334155" stroke="#f59e0b" stroke-width="1.5"/><text x="40" y="56" text-anchor="middle" fill="#f59e0b" font-size="10" font-family="system-ui,sans-serif">+</text><text x="40" y="67" text-anchor="middle" fill="#f59e0b" font-size="9" font-family="system-ui,sans-serif">20V</text><line x1="40" y1="15" x2="130" y2="15" stroke="#94a3b8" stroke-width="2.5"/><line x1="130" y1="15" x2="130" y2="35" stroke="#94a3b8" stroke-width="2.5"/><rect x="122" y="35" width="16" height="38" fill="#334155" stroke="#60a5fa" stroke-width="1.5" rx="3"/><text x="148" y="58" fill="#60a5fa" font-size="11" font-family="system-ui,sans-serif">4&#x3A9;</text><line x1="130" y1="73" x2="130" y2="85" stroke="#94a3b8" stroke-width="2.5"/><circle cx="130" cy="85" r="4" fill="#60a5fa"/><line x1="130" y1="89" x2="130" y2="105" stroke="#94a3b8" stroke-width="2.5"/><rect x="122" y="105" width="16" height="38" fill="#334155" stroke="#60a5fa" stroke-width="1.5" rx="3"/><text x="148" y="128" fill="#60a5fa" font-size="11" font-family="system-ui,sans-serif">6&#x3A9;</text><line x1="130" y1="143" x2="130" y2="155" stroke="#94a3b8" stroke-width="2.5"/><line x1="40" y1="155" x2="130" y2="155" stroke="#94a3b8" stroke-width="2.5"/><line x1="130" y1="85" x2="175" y2="85" stroke="#94a3b8" stroke-width="2.5"/><line x1="130" y1="155" x2="175" y2="155" stroke="#94a3b8" stroke-width="2.5"/><text x="178" y="89" fill="#f59e0b" font-size="12" font-family="system-ui,sans-serif">A</text><text x="178" y="159" fill="#f59e0b" font-size="12" font-family="system-ui,sans-serif">B</text><text x="160" y="125" fill="#f59e0b" font-size="12" font-family="system-ui,sans-serif">U&#x2082;=?</text></svg>',

  // Quiz: parallèle avec valeurs
  quiz_parallele: '<svg viewBox="0 0 240 130" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:220px;display:block;margin:0 auto 12px"><line x1="30" y1="20" x2="200" y2="20" stroke="#94a3b8" stroke-width="2.5"/><line x1="30" y1="110" x2="200" y2="110" stroke="#94a3b8" stroke-width="2.5"/><line x1="30" y1="20" x2="30" y2="44" stroke="#94a3b8" stroke-width="2.5"/><line x1="30" y1="86" x2="30" y2="110" stroke="#94a3b8" stroke-width="2.5"/><circle cx="30" cy="65" r="14" fill="#334155" stroke="#f59e0b" stroke-width="1.5"/><text x="30" y="61" text-anchor="middle" fill="#f59e0b" font-size="9" font-family="system-ui,sans-serif">+</text><text x="30" y="72" text-anchor="middle" fill="#f59e0b" font-size="9" font-family="system-ui,sans-serif">E</text><line x1="120" y1="20" x2="120" y2="38" stroke="#94a3b8" stroke-width="2.5"/><rect x="112" y="38" width="16" height="38" fill="#334155" stroke="#60a5fa" stroke-width="1.5" rx="3"/><text x="138" y="62" fill="#60a5fa" font-size="11" font-family="system-ui,sans-serif">3&#x3A9;</text><line x1="120" y1="76" x2="120" y2="110" stroke="#94a3b8" stroke-width="2.5"/><line x1="170" y1="20" x2="170" y2="38" stroke="#94a3b8" stroke-width="2.5"/><rect x="162" y="38" width="16" height="38" fill="#334155" stroke="#60a5fa" stroke-width="1.5" rx="3"/><text x="188" y="62" fill="#60a5fa" font-size="11" font-family="system-ui,sans-serif">6&#x3A9;</text><line x1="170" y1="76" x2="170" y2="110" stroke="#94a3b8" stroke-width="2.5"/><circle cx="120" cy="20" r="4" fill="#60a5fa"/><circle cx="170" cy="20" r="4" fill="#60a5fa"/><circle cx="120" cy="110" r="4" fill="#60a5fa"/><circle cx="170" cy="110" r="4" fill="#60a5fa"/><text x="120" y="126" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="system-ui,sans-serif">R_eq = ?</text></svg>',

  // Quiz: Thévenin avec valeurs
  quiz_thevenin: '<svg viewBox="0 0 290 110" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:270px;display:block;margin:0 auto 12px"><text x="5" y="34" fill="#f59e0b" font-size="12" font-family="system-ui,sans-serif">A</text><line x1="20" y1="30" x2="60" y2="30" stroke="#94a3b8" stroke-width="2.5"/><rect x="60" y="22" width="60" height="16" fill="#334155" stroke="#60a5fa" stroke-width="1.5" rx="3"/><text x="90" y="34" text-anchor="middle" fill="#60a5fa" font-size="10" font-family="system-ui,sans-serif">R_th=3&#x3A9;</text><line x1="120" y1="30" x2="180" y2="30" stroke="#94a3b8" stroke-width="2.5"/><line x1="180" y1="30" x2="180" y2="44" stroke="#94a3b8" stroke-width="2.5"/><circle cx="180" cy="62" r="14" fill="#334155" stroke="#f59e0b" stroke-width="1.5"/><text x="180" y="58" text-anchor="middle" fill="#f59e0b" font-size="9" font-family="system-ui,sans-serif">+</text><text x="180" y="69" text-anchor="middle" fill="#f59e0b" font-size="8" font-family="system-ui,sans-serif">12V</text><line x1="180" y1="76" x2="180" y2="90" stroke="#94a3b8" stroke-width="2.5"/><text x="5" y="94" fill="#f59e0b" font-size="12" font-family="system-ui,sans-serif">B</text><line x1="20" y1="90" x2="180" y2="90" stroke="#94a3b8" stroke-width="2.5"/><line x1="20" y1="30" x2="20" y2="44" stroke="#94a3b8" stroke-width="2.5"/><line x1="20" y1="76" x2="20" y2="90" stroke="#94a3b8" stroke-width="2.5"/><rect x="12" y="44" width="16" height="32" fill="#334155" stroke="#60a5fa" stroke-width="1.5" rx="3"/><text x="-2" y="66" fill="#60a5fa" font-size="9" font-family="system-ui,sans-serif">9&#x3A9;</text><text x="220" y="65" fill="#22c55e" font-size="11" font-family="system-ui,sans-serif">I = ?</text></svg>',

  // Quiz: diviseur courant avec valeurs
  quiz_div_courant: '<svg viewBox="0 0 260 130" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:240px;display:block;margin:0 auto 12px"><line x1="20" y1="25" x2="230" y2="25" stroke="#94a3b8" stroke-width="2.5"/><line x1="20" y1="105" x2="230" y2="105" stroke="#94a3b8" stroke-width="2.5"/><line x1="20" y1="25" x2="20" y2="44" stroke="#94a3b8" stroke-width="2.5"/><circle cx="20" cy="62" r="14" fill="#334155" stroke="#22c55e" stroke-width="1.5"/><polygon points="14,62 20,49 26,62" fill="#22c55e"/><text x="2" y="80" fill="#22c55e" font-size="10" font-family="system-ui,sans-serif">6A</text><line x1="20" y1="76" x2="20" y2="105" stroke="#94a3b8" stroke-width="2.5"/><line x1="110" y1="25" x2="110" y2="42" stroke="#94a3b8" stroke-width="2.5"/><rect x="102" y="42" width="16" height="38" fill="#334155" stroke="#60a5fa" stroke-width="1.5" rx="3"/><text x="128" y="66" fill="#60a5fa" font-size="11" font-family="system-ui,sans-serif">2&#x3A9;</text><line x1="110" y1="80" x2="110" y2="105" stroke="#94a3b8" stroke-width="2.5"/><polygon points="104,42 110,28 116,42" fill="#22c55e"/><text x="75" y="36" fill="#22c55e" font-size="11" font-family="system-ui,sans-serif">I&#x2081;=?</text><line x1="180" y1="25" x2="180" y2="42" stroke="#94a3b8" stroke-width="2.5"/><rect x="172" y="42" width="16" height="38" fill="#334155" stroke="#60a5fa" stroke-width="1.5" rx="3"/><text x="198" y="66" fill="#60a5fa" font-size="11" font-family="system-ui,sans-serif">4&#x3A9;</text><line x1="180" y1="80" x2="180" y2="105" stroke="#94a3b8" stroke-width="2.5"/><circle cx="110" cy="25" r="4" fill="#60a5fa"/><circle cx="180" cy="25" r="4" fill="#60a5fa"/><circle cx="110" cy="105" r="4" fill="#60a5fa"/><circle cx="180" cy="105" r="4" fill="#60a5fa"/></svg>',

  // Dérivée : tangente à la courbe
  tangente: '<svg viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:280px;display:block;margin:10px auto"><line x1="30" y1="155" x2="265" y2="155" stroke="#475569" stroke-width="1.5"/><line x1="45" y1="20" x2="45" y2="165" stroke="#475569" stroke-width="1.5"/><text x="258" y="170" fill="#94a3b8" font-size="11" font-family="system-ui,sans-serif">x</text><text x="30" y="28" fill="#94a3b8" font-size="11" font-family="system-ui,sans-serif">y</text><path d="M55 145 Q140 145 180 60 T255 30" fill="none" stroke="#60a5fa" stroke-width="2.5"/><line x1="120" y1="135" x2="220" y2="55" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5,3"/><circle cx="170" cy="95" r="4.5" fill="#22c55e"/><text x="176" y="92" fill="#22c55e" font-size="11" font-family="system-ui,sans-serif">(x&#x2080;, f(x&#x2080;))</text><text x="150" y="50" fill="#f59e0b" font-size="11" font-family="system-ui,sans-serif">pente = f\'(x&#x2080;)</text><text x="60" y="135" fill="#60a5fa" font-size="11" font-family="system-ui,sans-serif">C_f</text></svg>',

  // Intégrale : aire sous la courbe
  aire: '<svg viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:280px;display:block;margin:10px auto"><line x1="30" y1="150" x2="265" y2="150" stroke="#475569" stroke-width="1.5"/><line x1="45" y1="20" x2="45" y2="160" stroke="#475569" stroke-width="1.5"/><text x="258" y="166" fill="#94a3b8" font-size="11" font-family="system-ui,sans-serif">x</text><path d="M90 150 L90 95 Q140 55 200 80 L200 150 Z" fill="#3b82f6" fill-opacity="0.25" stroke="none"/><path d="M55 120 Q120 50 200 80 T255 60" fill="none" stroke="#60a5fa" stroke-width="2.5"/><line x1="90" y1="150" x2="90" y2="95" stroke="#22c55e" stroke-width="1.5"/><line x1="200" y1="150" x2="200" y2="80" stroke="#22c55e" stroke-width="1.5"/><text x="84" y="165" fill="#22c55e" font-size="12" font-family="system-ui,sans-serif">a</text><text x="195" y="165" fill="#22c55e" font-size="12" font-family="system-ui,sans-serif">b</text><text x="120" y="125" fill="#dbeafe" font-size="12" font-family="system-ui,sans-serif">aire</text><text x="120" y="140" fill="#dbeafe" font-size="11" font-family="system-ui,sans-serif">= &#x222B; f</text></svg>',

  // Règle de Sarrus (déterminant 3x3)
  sarrus: '<svg viewBox="0 0 300 160" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:300px;display:block;margin:10px auto"><text x="150" y="16" text-anchor="middle" fill="#94a3b8" font-size="11" font-family="system-ui,sans-serif">Recopier les 2 premi&#xE8;res colonnes</text><g font-family="system-ui,sans-serif" font-size="14" fill="#e2e8f0" text-anchor="middle"><text x="50" y="55">a</text><text x="90" y="55">b</text><text x="130" y="55">c</text><text x="180" y="55">a</text><text x="220" y="55">b</text><text x="50" y="90">d</text><text x="90" y="90">e</text><text x="130" y="90">f</text><text x="180" y="90">d</text><text x="220" y="90">e</text><text x="50" y="125">g</text><text x="90" y="125">h</text><text x="130" y="125">i</text><text x="180" y="125">g</text><text x="220" y="125">h</text></g><line x1="42" y1="44" x2="138" y2="132" stroke="#22c55e" stroke-width="1.5" opacity="0.7"/><line x1="82" y1="44" x2="228" y2="132" stroke="#22c55e" stroke-width="1.5" opacity="0.7"/><line x1="122" y1="44" x2="228" y2="92" stroke="#22c55e" stroke-width="1.5" opacity="0.7"/><line x1="42" y1="132" x2="138" y2="44" stroke="#ef4444" stroke-width="1.5" opacity="0.7"/><line x1="82" y1="132" x2="228" y2="44" stroke="#ef4444" stroke-width="1.5" opacity="0.7"/><line x1="122" y1="92" x2="228" y2="44" stroke="#ef4444" stroke-width="1.5" opacity="0.7"/><text x="80" y="152" fill="#22c55e" font-size="10" font-family="system-ui,sans-serif">+ descendantes</text><text x="200" y="152" fill="#ef4444" font-size="10" font-family="system-ui,sans-serif">&#x2212; montantes</text></svg>',

  // Cercle trigonométrique avec valeurs cos/sin
  cercle_trigo: '<svg viewBox="0 0 460 440" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:460px;display:block;margin:10px auto" font-family="system-ui,sans-serif"><line x1="40" y1="215" x2="420" y2="215" stroke="#475569" stroke-width="1"/><line x1="230" y1="25" x2="230" y2="405" stroke="#475569" stroke-width="1"/><text x="425" y="219" fill="#94a3b8" font-size="12">cos</text><text x="218" y="22" fill="#94a3b8" font-size="12">sin</text><circle cx="230" cy="215" r="165" fill="none" stroke="#60a5fa" stroke-width="2"/><line x1="230" y1="215" x2="395.0" y2="215.0" stroke="#334155" stroke-width="1"/><circle cx="395.0" cy="215.0" r="3.5" fill="#f59e0b"/><text x="417.0" y="219.0" fill="#22c55e" font-size="11" text-anchor="start">0</text><text x="365.0" y="218.0" fill="#cbd5e1" font-size="8.5" text-anchor="middle">(1; 0)</text><line x1="230" y1="215" x2="372.9" y2="132.5" stroke="#334155" stroke-width="1"/><circle cx="372.9" cy="132.5" r="3.5" fill="#f59e0b"/><text x="391.9" y="125.5" fill="#22c55e" font-size="11" text-anchor="start">&#x3C0;/6</text><text x="346.9" y="150.5" fill="#cbd5e1" font-size="8.5" text-anchor="middle">(&#x221A;3/2; 1/2)</text><line x1="230" y1="215" x2="346.7" y2="98.3" stroke="#334155" stroke-width="1"/><circle cx="346.7" cy="98.3" r="3.5" fill="#f59e0b"/><text x="362.2" y="86.8" fill="#22c55e" font-size="11" text-anchor="start">&#x3C0;/4</text><text x="325.5" y="122.5" fill="#cbd5e1" font-size="8.5" text-anchor="middle">(&#x221A;2/2; &#x221A;2/2)</text><line x1="230" y1="215" x2="312.5" y2="72.1" stroke="#334155" stroke-width="1"/><circle cx="312.5" cy="72.1" r="3.5" fill="#f59e0b"/><text x="323.5" y="57.1" fill="#22c55e" font-size="11" text-anchor="start">&#x3C0;/3</text><text x="297.5" y="101.1" fill="#cbd5e1" font-size="8.5" text-anchor="middle">(1/2; &#x221A;3/2)</text><line x1="230" y1="215" x2="230.0" y2="50.0" stroke="#334155" stroke-width="1"/><circle cx="230.0" cy="50.0" r="3.5" fill="#f59e0b"/><text x="230.0" y="32.0" fill="#22c55e" font-size="11" text-anchor="middle">&#x3C0;/2</text><text x="230.0" y="83.0" fill="#cbd5e1" font-size="8.5" text-anchor="middle">(0; 1)</text><line x1="230" y1="215" x2="147.5" y2="72.1" stroke="#334155" stroke-width="1"/><circle cx="147.5" cy="72.1" r="3.5" fill="#f59e0b"/><text x="136.5" y="57.1" fill="#22c55e" font-size="11" text-anchor="end">2&#x3C0;/3</text><text x="162.5" y="101.1" fill="#cbd5e1" font-size="8.5" text-anchor="middle">(-1/2; &#x221A;3/2)</text><line x1="230" y1="215" x2="113.3" y2="98.3" stroke="#334155" stroke-width="1"/><circle cx="113.3" cy="98.3" r="3.5" fill="#f59e0b"/><text x="97.8" y="86.8" fill="#22c55e" font-size="11" text-anchor="end">3&#x3C0;/4</text><text x="134.5" y="122.5" fill="#cbd5e1" font-size="8.5" text-anchor="middle">(-&#x221A;2/2; &#x221A;2/2)</text><line x1="230" y1="215" x2="87.1" y2="132.5" stroke="#334155" stroke-width="1"/><circle cx="87.1" cy="132.5" r="3.5" fill="#f59e0b"/><text x="68.1" y="125.5" fill="#22c55e" font-size="11" text-anchor="end">5&#x3C0;/6</text><text x="113.1" y="150.5" fill="#cbd5e1" font-size="8.5" text-anchor="middle">(-&#x221A;3/2; 1/2)</text><line x1="230" y1="215" x2="65.0" y2="215.0" stroke="#334155" stroke-width="1"/><circle cx="65.0" cy="215.0" r="3.5" fill="#f59e0b"/><text x="43.0" y="219.0" fill="#22c55e" font-size="11" text-anchor="end">&#x3C0;</text><text x="95.0" y="218.0" fill="#cbd5e1" font-size="8.5" text-anchor="middle">(-1; 0)</text><line x1="230" y1="215" x2="87.1" y2="297.5" stroke="#334155" stroke-width="1"/><circle cx="87.1" cy="297.5" r="3.5" fill="#f59e0b"/><text x="68.1" y="312.5" fill="#22c55e" font-size="11" text-anchor="end">7&#x3C0;/6</text><text x="113.1" y="285.5" fill="#cbd5e1" font-size="8.5" text-anchor="middle">(-&#x221A;3/2; -1/2)</text><line x1="230" y1="215" x2="113.3" y2="331.7" stroke="#334155" stroke-width="1"/><circle cx="113.3" cy="331.7" r="3.5" fill="#f59e0b"/><text x="97.8" y="351.2" fill="#22c55e" font-size="11" text-anchor="end">5&#x3C0;/4</text><text x="134.5" y="313.5" fill="#cbd5e1" font-size="8.5" text-anchor="middle">(-&#x221A;2/2; -&#x221A;2/2)</text><line x1="230" y1="215" x2="147.5" y2="357.9" stroke="#334155" stroke-width="1"/><circle cx="147.5" cy="357.9" r="3.5" fill="#f59e0b"/><text x="136.5" y="380.9" fill="#22c55e" font-size="11" text-anchor="end">4&#x3C0;/3</text><text x="162.5" y="334.9" fill="#cbd5e1" font-size="8.5" text-anchor="middle">(-1/2; -&#x221A;3/2)</text><line x1="230" y1="215" x2="230.0" y2="380.0" stroke="#334155" stroke-width="1"/><circle cx="230.0" cy="380.0" r="3.5" fill="#f59e0b"/><text x="230.0" y="406.0" fill="#22c55e" font-size="11" text-anchor="middle">3&#x3C0;/2</text><text x="230.0" y="353.0" fill="#cbd5e1" font-size="8.5" text-anchor="middle">(0; -1)</text><line x1="230" y1="215" x2="312.5" y2="357.9" stroke="#334155" stroke-width="1"/><circle cx="312.5" cy="357.9" r="3.5" fill="#f59e0b"/><text x="323.5" y="380.9" fill="#22c55e" font-size="11" text-anchor="start">5&#x3C0;/3</text><text x="297.5" y="334.9" fill="#cbd5e1" font-size="8.5" text-anchor="middle">(1/2; -&#x221A;3/2)</text><line x1="230" y1="215" x2="346.7" y2="331.7" stroke="#334155" stroke-width="1"/><circle cx="346.7" cy="331.7" r="3.5" fill="#f59e0b"/><text x="362.2" y="351.2" fill="#22c55e" font-size="11" text-anchor="start">7&#x3C0;/4</text><text x="325.5" y="313.5" fill="#cbd5e1" font-size="8.5" text-anchor="middle">(&#x221A;2/2; -&#x221A;2/2)</text><line x1="230" y1="215" x2="372.9" y2="297.5" stroke="#334155" stroke-width="1"/><circle cx="372.9" cy="297.5" r="3.5" fill="#f59e0b"/><text x="391.9" y="312.5" fill="#22c55e" font-size="11" text-anchor="start">11&#x3C0;/6</text><text x="346.9" y="285.5" fill="#cbd5e1" font-size="8.5" text-anchor="middle">(&#x221A;3/2; -1/2)</text><text x="230" y="232" fill="#64748b" font-size="9" text-anchor="middle">(cos; sin)</text></svg>',

  // Mailles cubiques CC et CFC
  mailles_cubiques: '<svg viewBox="0 0 320 190" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:320px;display:block;margin:10px auto" font-family="system-ui,sans-serif"><g><text x="70" y="20" text-anchor="middle" fill="#e2e8f0" font-size="12">Cubique Centrée (CC)</text><polygon points="30,60 100,60 100,130 30,130" fill="none" stroke="#475569" stroke-width="1.2"/><polygon points="50,45 120,45 120,115 50,115" fill="none" stroke="#475569" stroke-width="1.2"/><line x1="30" y1="60" x2="50" y2="45" stroke="#475569" stroke-width="1.2"/><line x1="100" y1="60" x2="120" y2="45" stroke="#475569" stroke-width="1.2"/><line x1="30" y1="130" x2="50" y2="115" stroke="#475569" stroke-width="1.2"/><line x1="100" y1="130" x2="120" y2="115" stroke="#475569" stroke-width="1.2"/><circle cx="30" cy="60" r="5" fill="#60a5fa"/><circle cx="100" cy="60" r="5" fill="#60a5fa"/><circle cx="30" cy="130" r="5" fill="#60a5fa"/><circle cx="100" cy="130" r="5" fill="#60a5fa"/><circle cx="50" cy="45" r="5" fill="#60a5fa"/><circle cx="120" cy="45" r="5" fill="#60a5fa"/><circle cx="50" cy="115" r="5" fill="#60a5fa"/><circle cx="120" cy="115" r="5" fill="#60a5fa"/><circle cx="75" cy="87" r="5.5" fill="#f59e0b"/><text x="75" y="155" text-anchor="middle" fill="#94a3b8" font-size="9">2 motifs · C=0,68</text><text x="75" y="167" text-anchor="middle" fill="#94a3b8" font-size="9">coordinence 8</text></g><g><text x="245" y="20" text-anchor="middle" fill="#e2e8f0" font-size="12">Faces Centrées (CFC)</text><polygon points="205,60 275,60 275,130 205,130" fill="none" stroke="#475569" stroke-width="1.2"/><polygon points="225,45 295,45 295,115 225,115" fill="none" stroke="#475569" stroke-width="1.2"/><line x1="205" y1="60" x2="225" y2="45" stroke="#475569" stroke-width="1.2"/><line x1="275" y1="60" x2="295" y2="45" stroke="#475569" stroke-width="1.2"/><line x1="205" y1="130" x2="225" y2="115" stroke="#475569" stroke-width="1.2"/><line x1="275" y1="130" x2="295" y2="115" stroke="#475569" stroke-width="1.2"/><circle cx="205" cy="60" r="5" fill="#60a5fa"/><circle cx="275" cy="60" r="5" fill="#60a5fa"/><circle cx="205" cy="130" r="5" fill="#60a5fa"/><circle cx="275" cy="130" r="5" fill="#60a5fa"/><circle cx="225" cy="45" r="5" fill="#60a5fa"/><circle cx="295" cy="45" r="5" fill="#60a5fa"/><circle cx="225" cy="115" r="5" fill="#60a5fa"/><circle cx="295" cy="115" r="5" fill="#60a5fa"/><circle cx="240" cy="95" r="5.5" fill="#22c55e"/><circle cx="260" cy="72" r="5.5" fill="#22c55e"/><circle cx="240" cy="130" r="5.5" fill="#22c55e"/><circle cx="205" cy="95" r="5.5" fill="#22c55e"/><text x="250" y="155" text-anchor="middle" fill="#94a3b8" font-size="9">4 motifs · C=0,74</text><text x="250" y="167" text-anchor="middle" fill="#94a3b8" font-size="9">coordinence 12</text></g></svg>',

  // Dôme de vapeur (diagramme T-v)
  dome_vapeur: '<svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:320px;display:block;margin:10px auto" font-family="system-ui,sans-serif"><line x1="35" y1="185" x2="305" y2="185" stroke="#475569" stroke-width="1.5"/><line x1="35" y1="20" x2="35" y2="185" stroke="#475569" stroke-width="1.5"/><text x="298" y="200" fill="#94a3b8" font-size="11">v</text><text x="20" y="28" fill="#94a3b8" font-size="11">T</text><path d="M70 185 Q90 60 165 45 Q240 60 280 185" fill="none" stroke="#60a5fa" stroke-width="2.5"/><circle cx="165" cy="45" r="4" fill="#f59e0b"/><text x="150" y="40" fill="#f59e0b" font-size="10">point critique</text><path d="M95 120 L240 120" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4,3"/><circle cx="110" cy="120" r="3.5" fill="#ef4444"/><circle cx="225" cy="120" r="3.5" fill="#22c55e"/><text x="92" y="113" fill="#ef4444" font-size="9">A</text><text x="228" y="113" fill="#22c55e" font-size="9">B</text><text x="55" y="150" fill="#ef4444" font-size="9">liquide</text><text x="52" y="162" fill="#ef4444" font-size="9">s-refroidi</text><text x="150" y="150" text-anchor="middle" fill="#cbd5e1" font-size="9">L + V</text><text x="262" y="150" fill="#22c55e" font-size="9">vapeur</text><text x="258" y="162" fill="#22c55e" font-size="9">surchauf.</text></svg>',

  // Conduite : continuité et Bernoulli
  conduite_bernoulli: '<svg viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:320px;display:block;margin:10px auto" font-family="system-ui,sans-serif"><path d="M20 35 L160 35 L300 65 L300 95 L160 105 L20 105 Z" fill="#1e293b" stroke="#60a5fa" stroke-width="1.5"/><line x1="90" y1="35" x2="90" y2="105" stroke="#475569" stroke-width="1" stroke-dasharray="3,3"/><line x1="230" y1="65" x2="230" y2="95" stroke="#475569" stroke-width="1" stroke-dasharray="3,3"/><text x="90" y="28" text-anchor="middle" fill="#cbd5e1" font-size="10">S&#x2081;</text><text x="230" y="58" text-anchor="middle" fill="#cbd5e1" font-size="10">S&#x2082;</text><line x1="60" y1="70" x2="105" y2="70" stroke="#22c55e" stroke-width="2"/><polygon points="100,65 112,70 100,75" fill="#22c55e"/><text x="62" y="63" fill="#22c55e" font-size="10">v&#x2081;</text><line x1="200" y1="80" x2="265" y2="80" stroke="#22c55e" stroke-width="2"/><polygon points="260,75 272,80 260,85" fill="#22c55e"/><text x="225" y="73" fill="#22c55e" font-size="10">v&#x2082;</text><text x="160" y="140" text-anchor="middle" fill="#94a3b8" font-size="10">S&#x2081;v&#x2081; = S&#x2082;v&#x2082;  (section &#x2193; &#x21D2; vitesse &#x2191;)</text></svg>',

  // Conduction à travers un mur (loi de Fourier)
  mur_fourier: '<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:320px;display:block;margin:10px auto" font-family="system-ui,sans-serif"><rect x="120" y="30" width="70" height="120" fill="#334155" stroke="#60a5fa" stroke-width="1.5"/><rect x="40" y="30" width="80" height="120" fill="#7f1d1d" fill-opacity="0.35"/><rect x="190" y="30" width="90" height="120" fill="#1e3a8a" fill-opacity="0.35"/><text x="80" y="25" text-anchor="middle" fill="#ef4444" font-size="11">chaud T&#x2081;</text><text x="235" y="25" text-anchor="middle" fill="#60a5fa" font-size="11">froid T&#x2082;</text><text x="155" y="170" text-anchor="middle" fill="#94a3b8" font-size="11">mur, &#xE9;paisseur e</text><line x1="130" y1="90" x2="265" y2="90" stroke="#f59e0b" stroke-width="2.5"/><polygon points="258,84 272,90 258,96" fill="#f59e0b"/><text x="200" y="82" fill="#f59e0b" font-size="11">&#x3C6; (flux)</text><text x="130" y="135" fill="#cbd5e1" font-size="10">k</text><text x="35" y="100" text-anchor="end" fill="#ef4444" font-size="13">&#x1D6D7;</text></svg>',

  // Trois modes de transfert
  modes_transfert: '<svg viewBox="0 0 360 170" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:360px;display:block;margin:10px auto" font-family="system-ui,sans-serif"><g><rect x="20" y="40" width="90" height="50" fill="#334155" stroke="#60a5fa" stroke-width="1.5"/><line x1="25" y1="65" x2="105" y2="65" stroke="#f59e0b" stroke-width="2"/><polygon points="99,60 109,65 99,70" fill="#f59e0b"/><text x="65" y="32" text-anchor="middle" fill="#e2e8f0" font-size="12">Conduction</text><text x="65" y="108" text-anchor="middle" fill="#94a3b8" font-size="9">solide, contact</text><text x="65" y="121" text-anchor="middle" fill="#94a3b8" font-size="9">&#x3C6;=kS&#x394;T/e</text></g><g><rect x="135" y="65" width="90" height="25" fill="#475569"/><path d="M150 60 q8 -14 16 0 t16 0" fill="none" stroke="#22c55e" stroke-width="2"/><path d="M150 50 q8 -14 16 0 t16 0" fill="none" stroke="#22c55e" stroke-width="2"/><text x="180" y="32" text-anchor="middle" fill="#e2e8f0" font-size="12">Convection</text><text x="180" y="108" text-anchor="middle" fill="#94a3b8" font-size="9">fluide en mvt</text><text x="180" y="121" text-anchor="middle" fill="#94a3b8" font-size="9">&#x3C6;=hS(Tp-Tf)</text></g><g><circle cx="290" cy="62" r="16" fill="#f59e0b" fill-opacity="0.4" stroke="#f59e0b" stroke-width="1.5"/><line x1="290" y1="62" x2="320" y2="42" stroke="#f59e0b" stroke-width="1.5"/><line x1="290" y1="62" x2="322" y2="62" stroke="#f59e0b" stroke-width="1.5"/><line x1="290" y1="62" x2="320" y2="82" stroke="#f59e0b" stroke-width="1.5"/><text x="295" y="32" text-anchor="middle" fill="#e2e8f0" font-size="12">Rayonnement</text><text x="290" y="108" text-anchor="middle" fill="#94a3b8" font-size="9">photons, sans support</text><text x="290" y="121" text-anchor="middle" fill="#94a3b8" font-size="9">&#x3C6;=&#x3B5;&#x3C3;ST&#x2074;</text></g></svg>',

  // Plan incliné : bilan des forces
  plan_incline: '<svg viewBox="0 0 320 220" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:320px;display:block;margin:10px auto" font-family="system-ui,sans-serif"><polygon points="30,190 290,190 30,70" fill="#1e293b" stroke="#475569" stroke-width="1.5"/><path d="M70 190 A 40 40 0 0 0 56 161" fill="none" stroke="#94a3b8" stroke-width="1"/><text x="74" y="178" fill="#94a3b8" font-size="12">&#x3B8;</text><g transform="translate(150,120) rotate(-22.6)"><rect x="-22" y="-16" width="44" height="32" fill="#334155" stroke="#60a5fa" stroke-width="1.5" rx="3"/><text x="0" y="5" text-anchor="middle" fill="#cbd5e1" font-size="12">m</text><line x1="0" y1="0" x2="0" y2="55" stroke="#22c55e" stroke-width="2"/><polygon points="-4,50 0,60 4,50" fill="#22c55e"/><text x="6" y="50" fill="#22c55e" font-size="11">P</text><line x1="0" y1="0" x2="0" y2="-45" stroke="#f59e0b" stroke-width="2"/><polygon points="-4,-40 0,-50 4,-40" fill="#f59e0b"/><text x="5" y="-38" fill="#f59e0b" font-size="11">N</text><line x1="0" y1="0" x2="48" y2="0" stroke="#ef4444" stroke-width="2"/><polygon points="43,-4 53,0 43,4" fill="#ef4444"/><text x="34" y="-6" fill="#ef4444" font-size="11">f</text></g><text x="160" y="212" text-anchor="middle" fill="#94a3b8" font-size="10">P_x = mg&#xB7;sin&#x3B8; , P_y = mg&#xB7;cos&#x3B8;</text></svg>',

  // Trajectoire parabolique d\'un projectile
  projectile: '<svg viewBox="0 0 340 200" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:340px;display:block;margin:10px auto" font-family="system-ui,sans-serif"><line x1="30" y1="175" x2="325" y2="175" stroke="#475569" stroke-width="1.5"/><line x1="30" y1="20" x2="30" y2="175" stroke="#475569" stroke-width="1.5"/><text x="318" y="190" fill="#94a3b8" font-size="11">x</text><text x="14" y="28" fill="#94a3b8" font-size="11">y</text><path d="M30 90 Q165 -10 300 175" fill="none" stroke="#60a5fa" stroke-width="2.5"/><circle cx="30" cy="90" r="3.5" fill="#22c55e"/><line x1="30" y1="90" x2="72" y2="62" stroke="#22c55e" stroke-width="2"/><polygon points="64,58 76,59 67,68" fill="#22c55e"/><text x="58" y="56" fill="#22c55e" font-size="11">v&#x2080;</text><path d="M30 90 A 28 28 0 0 0 50 80" fill="none" stroke="#94a3b8" stroke-width="1"/><text x="52" y="84" fill="#94a3b8" font-size="11">&#x3B8;</text><line x1="165" y1="40" x2="165" y2="175" stroke="#475569" stroke-width="0.8" stroke-dasharray="3,3"/><text x="170" y="36" fill="#f59e0b" font-size="10">h_max</text><circle cx="165" cy="40" r="3" fill="#f59e0b"/><text x="120" y="100" fill="#cbd5e1" font-size="10">parabole</text></svg>',

  // Systèmes linéaires : 3 cas géométriques
  sl_droites: '<svg viewBox="0 0 300 130" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:300px;display:block;margin:10px auto"><g><line x1="15" y1="100" x2="95" y2="100" stroke="#475569" stroke-width="1"/><line x1="20" y1="20" x2="20" y2="105" stroke="#475569" stroke-width="1"/><line x1="20" y1="95" x2="90" y2="30" stroke="#60a5fa" stroke-width="2"/><line x1="20" y1="35" x2="90" y2="95" stroke="#22c55e" stroke-width="2"/><circle cx="55" cy="64" r="3.5" fill="#f59e0b"/><text x="55" y="125" text-anchor="middle" fill="#94a3b8" font-size="9" font-family="system-ui,sans-serif">D&#x2260;0 : 1 solution</text></g><g><line x1="115" y1="100" x2="195" y2="100" stroke="#475569" stroke-width="1"/><line x1="120" y1="20" x2="120" y2="105" stroke="#475569" stroke-width="1"/><line x1="120" y1="90" x2="190" y2="35" stroke="#60a5fa" stroke-width="2"/><line x1="120" y1="100" x2="190" y2="45" stroke="#22c55e" stroke-width="2"/><text x="155" y="118" text-anchor="middle" fill="#94a3b8" font-size="9" font-family="system-ui,sans-serif">D=0, Dx&#x2260;0 :</text><text x="155" y="128" text-anchor="middle" fill="#94a3b8" font-size="9" font-family="system-ui,sans-serif">parall&#xE8;les, 0 sol.</text></g><g><line x1="215" y1="100" x2="295" y2="100" stroke="#475569" stroke-width="1"/><line x1="220" y1="20" x2="220" y2="105" stroke="#475569" stroke-width="1"/><line x1="220" y1="90" x2="290" y2="35" stroke="#22c55e" stroke-width="3.5"/><line x1="220" y1="90" x2="290" y2="35" stroke="#60a5fa" stroke-width="1.5" stroke-dasharray="4,3"/><text x="255" y="118" text-anchor="middle" fill="#94a3b8" font-size="9" font-family="system-ui,sans-serif">D=Dx=0 :</text><text x="255" y="128" text-anchor="middle" fill="#94a3b8" font-size="9" font-family="system-ui,sans-serif">confondues, &#x221E;</text></g></svg>',

};

// ── Content (embedded) ─────────────────────────────────
const CONTENT_DB = {
  'physique-electronique': {
    id: 'physique-electronique',
    matiere: 'Physique',
    chapitre: 'Électronique Analogique — Bases',
    description: 'Lois fondamentales des circuits électriques en régime stationnaire',
    resume: {
      sections: [
        {
          titre: 'Grandeurs fondamentales',
          contenu: 'Intensité I (Ampères) : charge transportée par unité de temps. Tension U (Volts) : différence de potentiel entre deux points.\n\nPuissance : \\(P = U \\cdot I\\) (Watts) · Énergie : \\(E = P \\cdot t\\) (Joules)\n\nConvention : le courant sort par la borne + du générateur et entre par la borne + du récepteur.'
        },
        {
          titre: 'Loi d\'Ohm',
          formule: 'U = R \\cdot I',
          contenu: 'La tension aux bornes d\'une résistance est proportionnelle au courant. R s\'exprime en Ohms (Ω).\n\nAutres formes : \\(I = U/R\\) et \\(R = U/I\\)'
        },
        {
          titre: 'Loi des nœuds (Kirchhoff 1)',
          formule: '\\sum I_{\\text{entrants}} = \\sum I_{\\text{sortants}}',
          schema: 'noeuds',
          contenu: 'La somme algébrique des courants en un nœud est nulle. Utile pour trouver un courant inconnu dans une branche quand on connaît les autres.'
        },
        {
          titre: 'Loi des mailles (Kirchhoff 2)',
          formule: '\\sum U_k = 0 \\quad \\text{(maille fermée)}',
          schema: 'mailles',
          contenu: 'La somme algébrique des tensions dans une maille fermée est nulle.\n\nRègle de signe : choisir un sens de parcours. Tension dans le sens → +, contre le sens → −.'
        },
        {
          titre: 'Résistances équivalentes — Série',
          formule: 'R_{\\text{série}} = R_1 + R_2 + \\cdots',
          schema: 'serie',
          contenu: 'Même courant dans tous les composants. Les tensions s\'additionnent.'
        },
        {
          titre: 'Résistances équivalentes — Parallèle',
          formule: '\\dfrac{1}{R_{//}} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2} + \\cdots',
          schema: 'parallele',
          contenu: 'Même tension aux bornes de tous les composants. Les courants s\'additionnent.\n\nCas 2 résistances : \\(R_{eq} = \\dfrac{R_1 R_2}{R_1 + R_2}\\)'
        },
        {
          titre: 'Pont diviseur de tension',
          formule: 'U_2 = \\dfrac{R_2}{R_1 + R_2} \\cdot E',
          schema: 'div_tension',
          contenu: '⚠️ Valable uniquement à vide (aucun courant ne sort de la prise).\n\nSi une charge R_L est connectée : remplacer R₂ par R₂//R_L.'
        },
        {
          titre: 'Pont diviseur de courant',
          formule: 'I_1 = \\dfrac{R_2}{R_1 + R_2} \\cdot I',
          schema: 'div_courant',
          contenu: '⚠️ La formule croise les résistances : I₁ dépend de R₂.\n\nLa plus petite résistance reçoit le plus grand courant.'
        },
        {
          titre: 'Théorème de superposition',
          contenu: 'Dans un circuit linéaire à plusieurs sources : réponse totale = somme des contributions de chaque source prise seule.\n\n• Source de tension éteinte → court-circuit\n• Source de courant éteinte → circuit ouvert'
        },
        {
          titre: 'Théorème de Millman',
          formule: 'V_{AB} = \\dfrac{\\displaystyle\\sum_k \\dfrac{E_k}{R_k}}{\\displaystyle\\sum_k \\dfrac{1}{R_k}}',
          contenu: 'Calcule directement la tension aux bornes de plusieurs branches en parallèle (chacune contenant un générateur + résistance). Idéal pour les réseaux en étoile.'
        },
        {
          titre: 'Théorème de Thévenin',
          schema: 'thevenin',
          contenu: 'Tout circuit linéaire vu depuis A-B est équivalent à :\n• E_th : tension à vide entre A et B\n• R_th : résistance vue de A-B, toutes sources éteintes\n\nUsage : \\(I_{R_L} = \\dfrac{E_{th}}{R_{th} + R_L}\\)'
        },
        {
          titre: 'Théorème de Norton',
          schema: 'norton',
          contenu: 'Dual de Thévenin :\n• I_N : courant de court-circuit entre A et B\n• R_N = R_th (même résistance)\n\nConversion : \\(E_{th} = R_{th} \\cdot I_N\\)'
        }
      ]
    },
    methodes: [
      {
        titre: 'Quand utiliser la loi des nœuds ?',
        contenu: '→ Quand on cherche un courant inconnu dans une branche et qu\'on connaît les autres courants qui convergent au même point.\n\nSignal visuel : plusieurs fils qui se rejoignent en un point.'
      },
      {
        titre: 'Quand utiliser la loi des mailles ?',
        contenu: '→ Quand on cherche une tension inconnue et qu\'on peut tracer une boucle fermée contenant ce dipôle.\n\nSignal visuel : circuit avec des boucles, générateurs en série avec des résistances.'
      },
      {
        titre: 'Méthode de résolution d\'un circuit complexe',
        contenu: '1. Identifier les nœuds et les mailles\n2. Orienter les courants (sens arbitraire — un résultat négatif indique juste que le sens est inversé)\n3. Écrire les équations de nœuds (nb nœuds − 1 équations)\n4. Écrire les équations de mailles indépendantes\n5. Résoudre le système linéaire'
      },
      {
        titre: '⚠️ Piège : pont diviseur avec charge',
        contenu: 'La formule U₂ = R₂/(R₁+R₂)×E n\'est valide qu\'à vide.\n\nSi une résistance de charge R_L est branchée en parallèle de R₂ :\n→ Calculer R₂\' = R₂ // R_L = R₂·R_L/(R₂+R_L)\n→ Utiliser R₂\' dans la formule'
      },
      {
        titre: '⚠️ Piège : signe des tensions dans une maille',
        contenu: 'Pour une résistance R avec courant I dans le sens de parcours : tension = +RI\nPour un générateur E parcouru de − vers + : tension = +E\nPour un générateur E parcouru de + vers − : tension = −E'
      },
      {
        titre: 'Quand utiliser Thévenin ?',
        contenu: '→ Quand on veut étudier le comportement d\'un circuit pour différentes valeurs de R_L.\n\nCalculer E_th et R_th une fois, puis :\n• U = E_th × R_L / (R_th + R_L)\n• Puissance max transmise quand R_L = R_th'
      },
      {
        titre: 'Quand utiliser Millman ?',
        contenu: '→ Quand le circuit présente plusieurs générateurs en parallèle (chacun avec sa résistance interne).\n\nPlus rapide que d\'écrire toutes les lois de Kirchhoff.'
      }
    ],
    quiz: [
      {
        id: 'q1',
        question: 'Dans le circuit ci-dessous, que vaut I₃ ?',
        schema: 'quiz_noeuds',
        options: ['2A', '4A', '−2A', '1A'],
        reponse: 0,
        explication: 'Loi des nœuds : I₁ = I₂ + I₃ → 3 = 1 + I₃ → I₃ = 2A'
      },
      {
        id: 'q2',
        question: 'Dans le diviseur ci-dessous (E=20V, R₁=4Ω, R₂=6Ω), quelle est la tension U₂ ?',
        schema: 'quiz_div_tension',
        options: ['12V', '8V', '10V', '6V'],
        reponse: 0,
        explication: 'Pont diviseur : U₂ = R₂/(R₁+R₂) × E = 6/10 × 20 = 12V'
      },
      {
        id: 'q3',
        question: 'Dans le circuit ci-dessous, quelle est la résistance équivalente ?',
        schema: 'quiz_parallele',
        options: ['2Ω', '9Ω', '4,5Ω', '18Ω'],
        reponse: 0,
        explication: 'R_eq = R₁×R₂/(R₁+R₂) = 3×6/(3+6) = 18/9 = 2Ω'
      },
      {
        id: 'q4',
        question: 'Dans le théorème de superposition, on remplace une source de tension éteinte par :',
        options: ['Un court-circuit', 'Un circuit ouvert', 'Une résistance nulle', 'La source reste active'],
        reponse: 0,
        explication: 'Source de tension éteinte = court-circuit (U=0). Source de courant éteinte = circuit ouvert (I=0).'
      },
      {
        id: 'q5',
        question: 'Dans le circuit Thévenin ci-dessous, quel courant circule dans R_L = 9Ω ?',
        schema: 'quiz_thevenin',
        options: ['1A', '4A', '1,33A', '0,75A'],
        reponse: 0,
        explication: 'I = E_th / (R_th + R_L) = 12 / (3 + 9) = 12/12 = 1A'
      },
      {
        id: 'q6',
        question: 'La 2ème loi de Kirchhoff (loi des mailles) énonce que :',
        options: [
          'La somme algébrique des tensions dans une maille = 0',
          'La somme des courants à un nœud = 0',
          'Les tensions aux bornes de résistances en série sont égales',
          'Le courant est le même dans chaque branche'
        ],
        reponse: 0,
        explication: '2ème loi de Kirchhoff : ΣUk = 0 sur toute maille fermée.'
      },
      {
        id: 'q7',
        question: 'Dans le diviseur de courant ci-dessous, quel courant traverse R₁ = 2Ω ?',
        schema: 'quiz_div_courant',
        options: ['4A', '2A', '3A', '1A'],
        reponse: 0,
        explication: 'Pont diviseur de courant : I₁ = R₂/(R₁+R₂) × I = 4/6 × 6 = 4A. La résistance la plus petite reçoit le plus de courant.'
      },
      {
        id: 'q8',
        question: 'Comment calcule-t-on R_th dans le modèle de Thévenin ?',
        options: [
          'Éteindre toutes les sources et mesurer la résistance vue de A-B',
          'Mesurer la tension à vide entre A et B',
          'Court-circuiter A-B et mesurer le courant',
          'Additionner toutes les résistances du circuit'
        ],
        reponse: 0,
        explication: 'R_th = résistance équivalente vue de A-B, toutes sources éteintes (tensions → CC, courants → CO).'
      },
      {
        id: 'q9',
        question: 'Puissance dissipée dans R = 10Ω traversée par I = 2A ?',
        options: ['40W', '20W', '200W', '5W'],
        reponse: 0,
        explication: 'P = R × I² = 10 × 4 = 40W. Ou : U = RI = 20V → P = UI = 40W.'
      },
      {
        id: 'q10',
        question: 'Dans le théorème de Millman, V_AB = Σ(Ek/Rk) / Σ(1/Rk). Que représente 1/Rk ?',
        options: [
          "L'admittance de la branche k",
          'La résistance de la branche k',
          'La conductance totale',
          'Le courant dans la branche k'
        ],
        reponse: 0,
        explication: '1/Rk est l\'admittance (= conductance) de la branche k. Millman pondère chaque fém par l\'admittance de sa branche.'
      }
    ]
  },

  'maths-fondamentaux': {
    id: 'maths-fondamentaux',
    matiere: 'Maths',
    chapitre: 'Fondamentaux algèbre',
    description: 'Identités remarquables, complexes, polynômes, inégalités, sommes, fractions partielles, systèmes 2×2',
    resume: {
      sections: [
        {
          titre: 'Identités algébriques remarquables',
          formule: '(a+b)^2 = a^2+2ab+b^2 \\quad (a-b)^2 = a^2-2ab+b^2',
          contenu: '\\((a+b)(a-b) = a^2-b^2\\) (différence de carrés)\n\n\\((a+b)^3 = a^3+3a^2b+3ab^2+b^3\\)\n\\((a-b)^3 = a^3-3a^2b+3ab^2-b^3\\)\n\n\\(a^3+b^3 = (a+b)(a^2-ab+b^2)\\)\n\\(a^3-b^3 = (a-b)(a^2+ab+b^2)\\)'
        },
        {
          titre: 'Puissances et racines — règles',
          formule: 'a^m \\cdot a^n = a^{m+n} \\qquad (a^m)^n = a^{mn}',
          contenu: '\\(\\dfrac{a^m}{a^n} = a^{m-n}\\) · \\((ab)^n = a^n b^n\\) · \\(a^0 = 1\\) · \\(a^{-n} = \\dfrac{1}{a^n}\\)\n\n\\(a^{1/n} = \\sqrt[n]{a}\\) · \\(a^{p/q} = (\\sqrt[q]{a})^p\\)\n\n⚠️ \\(\\sqrt{a^2} = |a|\\) (pas \\(a\\) en général !)'
        },
        {
          titre: 'Binôme de Newton',
          formule: '(a+b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^k',
          contenu: '\\(\\dbinom{n}{k} = \\dfrac{n!}{k!(n-k)!}\\) — Triangle de Pascal :\n\n\\(\\binom{n}{0}=1,\\; \\binom{n}{1}=n,\\; \\binom{n}{2}=\\frac{n(n-1)}{2}\\)\n\n\\(\\binom{n}{k}+\\binom{n}{k+1}=\\binom{n+1}{k+1}\\) (relation de Pascal)'
        },
        {
          titre: 'Valeur absolue',
          formule: '|x| = \\begin{cases} x & \\text{si } x\\geq 0 \\\\ -x & \\text{si } x<0 \\end{cases}',
          contenu: 'Propriétés : \\(|ab| = |a||b|\\) · \\(|a+b| \\leq |a|+|b|\\) (inégalité triangulaire)\n\nRésoudre \\(|x-a| < r\\) : \\(a-r < x < a+r\\) (intervalle centré en \\(a\\))\nRésoudre \\(|x-a| > r\\) : \\(x < a-r\\) ou \\(x > a+r\\)'
        },
        {
          titre: 'Nombres complexes',
          formule: 'z = a + ib \\quad (i^2 = -1)',
          contenu: 'Module : \\(|z| = \\sqrt{a^2+b^2}\\) · Conjugué : \\(\\bar{z} = a-ib\\) · \\(z\\bar{z} = |z|^2\\)\n\nForme trigonométrique : \\(z = r(\\cos\\theta + i\\sin\\theta) = re^{i\\theta}\\)\n\nFormule d\'Euler : \\(e^{i\\theta} = \\cos\\theta + i\\sin\\theta\\)\n\nFormules utiles : \\(\\cos\\theta = \\dfrac{e^{i\\theta}+e^{-i\\theta}}{2}\\) · \\(\\sin\\theta = \\dfrac{e^{i\\theta}-e^{-i\\theta}}{2i}\\)\n\nRacines \\(n\\)-ièmes de l\'unité : \\(\\omega_k = e^{2ik\\pi/n}\\), \\(k=0,\\ldots,n-1\\)'
        },
        {
          titre: 'Trinôme du second degré',
          formule: '\\Delta = b^2 - 4ac',
          contenu: '\\(ax^2+bx+c = 0\\) avec \\(a\\neq 0\\)\n\n• \\(\\Delta > 0\\) : deux racines réelles \\(x_{1,2} = \\dfrac{-b\\pm\\sqrt{\\Delta}}{2a}\\)\n• \\(\\Delta = 0\\) : racine double \\(x_0 = -b/(2a)\\)\n• \\(\\Delta < 0\\) : pas de racine réelle (deux racines complexes conjuguées)\n\nFactorisation : \\(ax^2+bx+c = a(x-x_1)(x-x_2)\\)\nSomme et produit : \\(x_1+x_2 = -b/a\\) · \\(x_1 x_2 = c/a\\)'
        },
        {
          titre: 'Polynômes — Horner et factorisation',
          formule: 'P(a) = 0 \\implies (x-a) \\mid P(x)',
          contenu: 'Schéma de Horner : divise \\(P\\) par \\((x-a)\\) en \\(O(n)\\) opérations (tableau de coefficients).\n\nRacines rationnelles : si \\(P \\in \\mathbb{Z}[x]\\) unitaire, les racines entières divisent le terme constant.\n\nStratégie de factorisation :\n1. Chercher une racine évidente (diviseurs du terme constant)\n2. Appliquer Horner pour obtenir le quotient\n3. Factoriser le quotient (répéter si nécessaire)\n\nOrdre de multiplicité \\(k\\) : \\(P(a)=P\'(a)=\\cdots=P^{(k-1)}(a)=0\\) et \\(P^{(k)}(a)\\neq 0\\)'
        },
        {
          titre: 'Tableau de signes — Inégalités',
          formule: 'a > 0 : \\; ax^2+bx+c > 0 \\iff x < x_1 \\text{ ou } x > x_2',
          contenu: 'Méthode pour \\(P(x) \\gtrless 0\\) :\n1. Factoriser \\(P\\)\n2. Identifier les racines réelles (zéros)\n3. Dresser le tableau de signes facteur par facteur\n4. Multiplier les signes\n\n⚠️ Diviser par un nombre négatif inverse le sens de l\'inégalité.'
        },
        {
          titre: 'Sommes usuelles',
          formule: '\\sum_{k=1}^{n} k = \\dfrac{n(n+1)}{2}',
          contenu: '\\(\\displaystyle\\sum_{k=1}^{n} k^2 = \\dfrac{n(n+1)(2n+1)}{6}\\)\n\n\\(\\displaystyle\\sum_{k=1}^{n} k^3 = \\left(\\dfrac{n(n+1)}{2}\\right)^2\\)\n\nSomme géométrique : \\(\\displaystyle\\sum_{k=0}^{n} r^k = \\dfrac{1-r^{n+1}}{1-r}\\) (\\(r\\neq 1\\))\n\nLinéarité : \\(\\sum(\\lambda x_k + y_k) = \\lambda\\sum x_k + \\sum y_k\\)'
        },
        {
          titre: 'Décomposition en fractions partielles',
          formule: '\\frac{P(x)}{Q(x)} = S(x) + \\frac{R(x)}{Q(x)} \\quad (\\deg R < \\deg Q)',
          contenu: 'Si \\(\\deg P \\geq \\deg Q\\) : effectuer la division euclidienne d\'abord.\n\nForme selon les facteurs de \\(Q\\) :\n• \\((x-a)\\) simple : terme \\(\\dfrac{A}{x-a}\\)\n• \\((x-a)^k\\) : termes \\(\\dfrac{A_1}{x-a}+\\cdots+\\dfrac{A_k}{(x-a)^k}\\)\n• \\(x^2+bx+c\\) irréductible (\\(\\Delta<0\\)) : terme \\(\\dfrac{Ax+B}{x^2+bx+c}\\)\n\nPour trouver les coefficients : réduire au même dénominateur, puis substituer les racines de \\(Q\\) ou identifier les coefficients de chaque puissance.'
        },
        {
          titre: 'Systèmes 2×2 — Règle de Cramer',
          formule: 'D = \\begin{vmatrix} a_1 & b_1 \\\\ a_2 & b_2 \\end{vmatrix} = a_1 b_2 - a_2 b_1',
          contenu: 'Système \\(\\begin{cases} a_1 x_1 + b_1 x_2 = c_1 \\\\ a_2 x_1 + b_2 x_2 = c_2 \\end{cases}\\)\n\n\\(D_{x_1} = \\begin{vmatrix} c_1 & b_1 \\\\ c_2 & b_2 \\end{vmatrix}\\) · \\(D_{x_2} = \\begin{vmatrix} a_1 & c_1 \\\\ a_2 & c_2 \\end{vmatrix}\\)\n\n• \\(D \\neq 0\\) : solution unique \\(x_1 = D_{x_1}/D\\), \\(x_2 = D_{x_2}/D\\)\n• \\(D = 0\\) et \\(D_{x_i} = 0\\) : infinité de solutions\n• \\(D = 0\\) et un \\(D_{x_i} \\neq 0\\) : aucune solution\n\nInterprétation géom. : intersection de deux droites dans le plan.'
        }
      ]
    },
    methodes: [
      {
        titre: 'Factoriser avec une identité remarquable',
        contenu: 'Avant de résoudre une équation, on cherche toujours à factoriser. Les formes à reconnaître :\n\n\\[ a^2 - b^2 = (a-b)(a+b) \\]\n\nExemple concret :\n\\[ x^2 - 9 = x^2 - 3^2 = (x-3)(x+3) \\]\n\nDonc \\(x^2 - 9 = 0\\) donne directement \\(x = 3\\) ou \\(x = -3\\).\n\nPour les cubes :\n\\[ a^3 - b^3 = (a-b)(a^2+ab+b^2) \\]'
      },
      {
        titre: 'Résoudre une inégalité avec un quotient',
        contenu: 'Règle d\'or : ne jamais multiplier les deux côtés par une expression dont on ignore le signe.\n\nMéthode pour \\(\\dfrac{1}{x} > 2\\) :\n\n1) Tout passer d\'un côté :\n\\[ \\frac{1}{x} - 2 > 0 \\]\n\n2) Réduire au même dénominateur :\n\\[ \\frac{1 - 2x}{x} > 0 \\]\n\n3) Tableau de signes de \\(1-2x\\) (s\'annule en \\(x=\\tfrac12\\)) et de \\(x\\) (s\'annule en \\(0\\)).\n\nLe quotient est positif quand numérateur et dénominateur ont le même signe :\n\\[ 0 < x < \\tfrac{1}{2} \\]'
      },
      {
        titre: 'Mettre un complexe sous forme exponentielle',
        contenu: 'Objectif : passer de \\(z = a + ib\\) à \\(z = r\\,e^{i\\theta}\\).\n\nÉtape 1 — le module :\n\\[ r = |z| = \\sqrt{a^2 + b^2} \\]\n\nÉtape 2 — l\'argument \\(\\theta\\) (attention au quadrant) :\n\\[ \\cos\\theta = \\frac{a}{r}, \\qquad \\sin\\theta = \\frac{b}{r} \\]\n\nExemple avec \\(z = 1 + i\\) :\n\\[ r = \\sqrt{1+1} = \\sqrt{2}, \\qquad \\theta = \\frac{\\pi}{4} \\]\n\\[ z = \\sqrt{2}\\,e^{i\\pi/4} \\]\n\nUne fois en exponentielle, les puissances deviennent faciles :\n\\[ z^n = r^n\\,e^{in\\theta} \\quad\\text{(De Moivre)} \\]'
      },
      {
        titre: 'Diviser un polynôme avec Horner',
        contenu: 'On divise \\(P(x) = x^3 - x^2 - 8x + 12\\) par \\((x-2)\\).\n\nÉtape 1 — vérifier que 2 est bien racine :\n\\[ P(2) = 8 - 4 - 16 + 12 = 0 \\;\\checkmark \\]\n\nÉtape 2 — abaisser et multiplier (coefficients de P : 1, −1, −8, 12) :\n\\[ \\begin{array}{c|cccc} & 1 & -1 & -8 & 12 \\\\ 2 & & 2 & 2 & -12 \\\\ \\hline & 1 & 1 & -6 & 0 \\end{array} \\]\n\nLa dernière ligne donne le quotient \\(x^2 + x - 6\\) et un reste de \\(0\\).\n\nÉtape 3 — factoriser le quotient :\n\\[ P(x) = (x-2)(x^2+x-6) = (x-2)^2(x+3) \\]'
      },
      {
        titre: 'Décomposer une fraction (2 racines simples)',
        contenu: 'On décompose \\(\\dfrac{3x+1}{(x-1)(x+2)}\\).\n\nÉtape 1 — poser la forme :\n\\[ \\frac{3x+1}{(x-1)(x+2)} = \\frac{A}{x-1} + \\frac{B}{x+2} \\]\n\nÉtape 2 — multiplier par le dénominateur :\n\\[ 3x+1 = A(x+2) + B(x-1) \\]\n\nÉtape 3 — substituer les racines pour isoler chaque coefficient.\n\nPour \\(x = 1\\) :\n\\[ 3(1)+1 = A(3) \\;\\Rightarrow\\; A = \\frac{4}{3} \\]\n\nPour \\(x = -2\\) :\n\\[ 3(-2)+1 = B(-3) \\;\\Rightarrow\\; B = \\frac{5}{3} \\]\n\nRésultat :\n\\[ \\frac{3x+1}{(x-1)(x+2)} = \\frac{4}{3(x-1)} + \\frac{5}{3(x+2)} \\]'
      },
      {
        titre: '⚠️ Pièges de calcul classiques',
        contenu: 'Erreur n°1 — développer un carré :\n\\[ (a+b)^2 = a^2 + 2ab + b^2 \\quad (\\neq a^2+b^2) \\]\nOublier le terme \\(2ab\\) est l\'erreur la plus fréquente.\n\nErreur n°2 — racine d\'une somme :\n\\[ \\sqrt{a+b} \\neq \\sqrt{a} + \\sqrt{b} \\]\n\nErreur n°3 — racine d\'un carré :\n\\[ \\sqrt{x^2} = |x| \\quad (\\text{pas } x) \\]\n\nErreur n°4 — multiplier une inégalité par une quantité de signe inconnu : le sens peut s\'inverser. Passer plutôt tout d\'un côté et faire un tableau de signes.'
      }
    ],
    quiz: [
      {
        id: 'mf-q1',
        question: 'Que vaut \\((x+3)(x-3)\\) ?',
        options: ['\\(x^2-9\\)', '\\(x^2+9\\)', '\\(x^2+6x-9\\)', '\\(x^2-6x-9\\)'],
        reponse: 0,
        explication: 'Identité différence de carrés : \\((a+b)(a-b) = a^2-b^2\\). Ici \\(a=x, b=3\\) → \\(x^2-9\\).'
      },
      {
        id: 'mf-q2',
        question: 'Le discriminant de \\(2x^2 - 5x + 2 = 0\\) est :',
        options: ['9', '\\(-11\\)', '41', '25'],
        reponse: 0,
        explication: '\\(\\Delta = b^2-4ac = (-5)^2-4(2)(2) = 25-16 = 9\\)'
      },
      {
        id: 'mf-q3',
        question: 'Quelles sont les racines de \\(2x^2-5x+2=0\\) ?',
        options: ['\\(x=2\\) et \\(x=\\frac{1}{2}\\)', '\\(x=1\\) et \\(x=2\\)', '\\(x=-2\\) et \\(x=-\\frac{1}{2}\\)', 'Pas de racine réelle'],
        reponse: 0,
        explication: '\\(\\Delta=9\\), \\(x_{1,2}=\\frac{5\\pm 3}{4}\\) → \\(x_1=2\\) et \\(x_2=\\frac{1}{2}\\).'
      },
      {
        id: 'mf-q4',
        question: 'Que vaut \\(|{-7}|+ |3-10|\\) ?',
        options: ['14', '0', '\\(-14\\)', '4'],
        reponse: 0,
        explication: '\\(|-7|=7\\) et \\(|3-10|=|-7|=7\\), donc \\(7+7=14\\).'
      },
      {
        id: 'mf-q5',
        question: 'Résoudre \\(|x-2| < 3\\) :',
        options: ['\\(-1 < x < 5\\)', '\\(x < -1\\) ou \\(x > 5\\)', '\\(x > -1\\)', '\\(-3 < x < 3\\)'],
        reponse: 0,
        explication: '\\(|x-2|<3 \\iff -3<x-2<3 \\iff -1<x<5\\).'
      },
      {
        id: 'mf-q6',
        question: 'Le module du nombre complexe \\(z = 3+4i\\) est :',
        options: ['5', '7', '\\(\\sqrt{7}\\)', '25'],
        reponse: 0,
        explication: '\\(|z|=\\sqrt{3^2+4^2}=\\sqrt{9+16}=\\sqrt{25}=5\\).'
      },
      {
        id: 'mf-q7',
        question: '\\(e^{i\\pi}\\) est égal à :',
        options: ['\\(-1\\)', '\\(1\\)', '\\(i\\)', '\\(0\\)'],
        reponse: 0,
        explication: 'Formule d\'Euler : \\(e^{i\\theta}=\\cos\\theta+i\\sin\\theta\\). Pour \\(\\theta=\\pi\\) : \\(\\cos\\pi=-1\\), \\(\\sin\\pi=0\\), donc \\(e^{i\\pi}=-1\\).'
      },
      {
        id: 'mf-q8',
        question: 'Que vaut \\(\\displaystyle\\sum_{k=1}^{100} k\\) ?',
        options: ['5050', '10100', '100', '4950'],
        reponse: 0,
        explication: '\\(\\sum_{k=1}^{n}k = n(n+1)/2 = 100\\times 101/2 = 5050\\).'
      },
      {
        id: 'mf-q9',
        question: '\\(x=1\\) est-il racine de \\(P(x)=x^3-3x^2+3x-1\\) ?',
        options: ['Oui, racine triple', 'Oui, racine simple', 'Non', 'Oui, racine double'],
        reponse: 0,
        explication: '\\(P(1)=1-3+3-1=0\\). De plus \\(P\'(1)=0\\) et \\(P\'\'(1)=0\\), \\(P\'\'\'=6\\neq 0\\). Donc racine d\'ordre 3. On reconnaît \\(P=(x-1)^3\\).'
      },
      {
        id: 'mf-q10',
        question: 'Résoudre \\(\\begin{cases}2x+y=5\\\\x-y=1\\end{cases}\\) par Cramer. Que vaut \\(x\\) ?',
        options: ['2', '1', '3', '\\(-1\\)'],
        reponse: 0,
        explication: '\\(D=\\begin{vmatrix}2&1\\\\1&-1\\end{vmatrix}=-2-1=-3\\). \\(D_x=\\begin{vmatrix}5&1\\\\1&-1\\end{vmatrix}=-5-1=-6\\). \\(x=D_x/D=(-6)/(-3)=2\\).'
      }
    ]
  },

  'maths-analyse': {
    id: 'maths-analyse',
    matiere: 'Maths',
    chapitre: 'Analyse',
    description: 'Fonctions, dérivées, primitives, intégrales et équations différentielles',
    resume: {
      sections: [
        {
          titre: 'Domaine de définition',
          formule: '\\mathcal{D}_f = \\{ x \\in \\mathbb{R} \\mid f(x) \\text{ existe} \\}',
          contenu: 'Contraintes usuelles à respecter :\n• \\(\\sqrt{u}\\) défini \\(\\iff u \\geq 0\\)\n• \\(\\ln(u)\\) défini \\(\\iff u > 0\\)\n• \\(\\dfrac{1}{u}\\) défini \\(\\iff u \\neq 0\\)\n\nLe domaine est l\'intersection de toutes les contraintes.'
        },
        {
          titre: 'Injection, surjection, bijection',
          contenu: '• Injective : \\(x \\neq z \\Rightarrow f(x) \\neq f(z)\\) (au plus un antécédent)\n• Surjective : tout \\(y\\) de l\'arrivée a au moins un antécédent\n• Bijective : injective ET surjective (exactement un antécédent)\n\nSeule une bijection admet une réciproque \\(f^{-1}\\) : \\(f^{-1}(y) = x \\iff f(x) = y\\).\n\nExemples : \\(\\arcsin, \\arccos, \\arctan\\), et \\(\\ln\\) réciproque de \\(\\exp\\).'
        },
        {
          titre: 'Parité et périodicité',
          formule: 'f \\text{ paire} : f(-x)=f(x) \\quad f \\text{ impaire} : f(-x)=-f(x)',
          contenu: 'Paire → courbe symétrique par rapport à l\'axe \\(Oy\\) (ex : \\(x^2\\), \\(\\cos\\)).\nImpaire → symétrique par rapport à l\'origine (ex : \\(x^3\\), \\(\\sin\\)).\n\nPériodique de période \\(p\\) : \\(f(x+p) = f(x)\\). La fonction \\(x \\mapsto f(ax+b)\\) a pour période \\(\\dfrac{T}{|a|}\\). Un signal de pulsation \\(\\omega\\) a pour période \\(T = \\dfrac{2\\pi}{\\omega}\\).'
        },
        {
          titre: 'Nombre dérivé et tangente',
          formule: 'f\'(x_0) = \\lim_{h \\to 0} \\frac{f(x_0+h) - f(x_0)}{h}',
          schema: 'tangente',
          contenu: 'Le nombre dérivé \\(f\'(x_0)\\) est la pente de la tangente à la courbe au point d\'abscisse \\(x_0\\).\n\nÉquation de la tangente :\n\\[ y = f(x_0) + f\'(x_0)(x - x_0) \\]\n\nDérivable en \\(x_0\\) \\(\\Rightarrow\\) continue en \\(x_0\\) (la réciproque est fausse : \\(|x|\\) est continue mais non dérivable en 0).'
        },
        {
          titre: 'Dérivées usuelles',
          formule: '\\begin{array}{c|c} f(x) & f\'(x) \\\\ \\hline \\\\[-9pt] k\\ (\\text{constante}) & 0 \\\\[4pt] x & 1 \\\\[4pt] x^n & n\\,x^{n-1} \\\\[4pt] \\dfrac{1}{x} & -\\dfrac{1}{x^2} \\\\[6pt] \\dfrac{1}{x^n} & -\\dfrac{n}{x^{n+1}} \\\\[6pt] \\sqrt{x} & \\dfrac{1}{2\\sqrt{x}} \\\\[6pt] x^{\\alpha} & \\alpha\\,x^{\\alpha-1} \\\\[4pt] e^x & e^x \\\\[4pt] a^x & a^x \\ln a \\\\[4pt] \\ln x & \\dfrac{1}{x} \\\\[6pt] \\ln|x| & \\dfrac{1}{x} \\\\[6pt] \\log_a x & \\dfrac{1}{x \\ln a} \\end{array}',
          contenu: 'Et pour les fonctions trigonométriques et leurs réciproques :',
          formule2: '\\begin{array}{c|c} f(x) & f\'(x) \\\\ \\hline \\\\[-9pt] \\sin x & \\cos x \\\\[4pt] \\cos x & -\\sin x \\\\[4pt] \\tan x & 1 + \\tan^2 x = \\dfrac{1}{\\cos^2 x} \\\\[6pt] \\arcsin x & \\dfrac{1}{\\sqrt{1-x^2}} \\\\[6pt] \\arccos x & -\\dfrac{1}{\\sqrt{1-x^2}} \\\\[6pt] \\arctan x & \\dfrac{1}{1+x^2} \\end{array}'
        },
        {
          titre: 'Opérations sur les dérivées',
          formule: '(fg)\' = f\'g + fg\' \\qquad \\left(\\frac{f}{g}\\right)\' = \\frac{f\'g - fg\'}{g^2}',
          contenu: 'Règle de la chaîne (dérivée d\'une composée) :\n\\[ \\big(f(g(x))\\big)\' = f\'(g(x)) \\cdot g\'(x) \\]\n\nCas fréquents :\n\\[ (e^u)\' = u\' e^u, \\qquad (\\ln u)\' = \\frac{u\'}{u} \\]'
        },
        {
          titre: 'Variations et extremums',
          formule: 'f\'(x) > 0 \\Rightarrow f \\nearrow \\qquad f\'(x) < 0 \\Rightarrow f \\searrow',
          contenu: 'Pour trouver les extremums : chercher où \\(f\'(x) = 0\\).\n\n• Test de la dérivée 1ère : \\(f\'\\) change de \\(+\\) à \\(-\\) → maximum local ; de \\(-\\) à \\(+\\) → minimum local.\n• Test de la dérivée 2nde : si \\(f\'(x_0)=0\\) et \\(f\'\'(x_0) < 0\\) → max ; \\(f\'\'(x_0) > 0\\) → min.\n\nConvexité : \\(f\'\' > 0\\) → convexe (au-dessus des tangentes) ; \\(f\'\' < 0\\) → concave. Changement = point d\'inflexion.'
        },
        {
          titre: 'Primitives',
          formule: 'F \\text{ primitive de } f \\iff F\'(x) = f(x)',
          contenu: 'Toutes les primitives diffèrent d\'une constante : \\(G = F + c\\).\n\nPrimitives usuelles :\n\\[ \\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + c \\;(n \\neq -1) \\]\n\\[ \\int \\frac{1}{x}\\,dx = \\ln|x| + c, \\quad \\int e^x\\,dx = e^x + c \\]'
        },
        {
          titre: 'Théorème fondamental de l\'analyse',
          formule: '\\int_a^b f(t)\\,dt = G(b) - G(a)',
          schema: 'aire',
          contenu: 'Si \\(G\\) est une primitive de \\(f\\) continue sur \\([a,b]\\), l\'intégrale se calcule par différence des valeurs de \\(G\\).\n\nGéométriquement, \\(\\int_a^b f\\) est l\'aire algébrique entre la courbe et l\'axe des abscisses.\n\nLinéarité, Chasles : \\(\\int_a^b = \\int_a^c + \\int_c^b\\).'
        },
        {
          titre: 'Intégration par parties',
          formule: '\\int_a^b u\\,v\' \\,dx = \\big[uv\\big]_a^b - \\int_a^b u\'\\,v\\,dx',
          contenu: 'Utile quand l\'intégrande est un produit (ex : \\(x e^x\\), \\(\\ln x\\), \\(x \\sin x\\)).\n\nExemple — primitive de \\(\\ln x\\) : on pose \\(v = \\ln x\\), \\(u\' = 1\\) :\n\\[ \\int \\ln x \\, dx = x\\ln x - \\int x \\cdot \\frac{1}{x}\\,dx = x\\ln x - x + c \\]'
        },
        {
          titre: 'Changement de variable',
          formule: '\\int_{a}^{b} f(\\varphi(t))\\,\\varphi\'(t)\\,dt = \\int_{\\varphi(a)}^{\\varphi(b)} f(x)\\,dx',
          contenu: 'On pose \\(x = \\varphi(t)\\) et \\(dx = \\varphi\'(t)\\,dt\\), sans oublier de changer les bornes.\n\nExemple : \\(\\int \\tan x\\,dx\\) avec \\(u = \\cos x\\), \\(du = -\\sin x\\,dx\\) :\n\\[ \\int \\tan x\\,dx = -\\int \\frac{du}{u} = -\\ln|\\cos x| + c \\]'
        },
        {
          titre: 'Équations différentielles linéaires d\'ordre 2',
          formule: 'ay\'\' + by\' + cy = 0 \\;\\Rightarrow\\; ar^2 + br + c = 0',
          contenu: 'On résout l\'équation caractéristique \\((\\Delta = b^2 - 4ac)\\) :\n\n• \\(\\Delta > 0\\), racines \\(r_1, r_2\\) : \\(y = \\lambda_1 e^{r_1 x} + \\lambda_2 e^{r_2 x}\\)\n• \\(\\Delta = 0\\), racine double \\(r_0\\) : \\(y = (\\lambda_1 + \\lambda_2 x)e^{r_0 x}\\)\n• \\(\\Delta < 0\\), racines \\(\\alpha \\pm i\\beta\\) : \\(y = e^{\\alpha x}(\\lambda_1 \\cos\\beta x + \\lambda_2 \\sin\\beta x)\\)\n\nSéparation des variables (ordre 1) : \\(\\dfrac{dy}{dt} = ky \\Rightarrow y = Ce^{kt}\\).'
        }
      ]
    },
    methodes: [
      {
        titre: 'Déterminer un domaine de définition',
        contenu: 'On liste chaque contrainte puis on intersecte.\n\nExemple : \\(f(x) = \\dfrac{\\sqrt{1-x^2}}{\\ln|x|}\\)\n\nContrainte 1 (racine) :\n\\[ 1 - x^2 \\geq 0 \\iff x \\in [-1, 1] \\]\n\nContrainte 2 (log défini et non nul) :\n\\[ |x| > 0 \\text{ et } |x| \\neq 1 \\iff x \\neq 0, \\pm 1 \\]\n\nIntersection :\n\\[ \\mathcal{D}_f = \\;]{-1}, 0[\\, \\cup\\, ]0, 1[ \\]'
      },
      {
        titre: 'Étudier les variations d\'une fonction',
        contenu: '1) Calculer \\(f\'(x)\\).\n2) Résoudre \\(f\'(x) = 0\\) et étudier le signe de \\(f\'\\).\n3) Dresser le tableau de variations.\n\nLe signe de \\(f\'\\) donne le sens de variation :\n\\[ f\'(x) > 0 \\Rightarrow f \\text{ croissante} \\]\n\\[ f\'(x) < 0 \\Rightarrow f \\text{ décroissante} \\]\n\nUn changement de signe de \\(f\'\\) en \\(x_0\\) signale un extremum local.'
      },
      {
        titre: 'Choisir la bonne méthode d\'intégration',
        contenu: 'Réflexe selon la forme de l\'intégrande :\n\n• Primitive connue directement → table des primitives.\n• Produit \\(u \\cdot v\'\\) (ex : \\(x e^x\\), \\(x\\ln x\\)) → intégration par parties.\n• Forme \\(f(\\varphi(x))\\varphi\'(x)\\) (une fonction et sa dérivée) → changement de variable.\n• Fraction rationnelle \\(\\dfrac{P}{Q}\\) → décomposition en éléments simples puis intégration terme à terme.'
      },
      {
        titre: 'Intégration par parties — exemple guidé',
        contenu: 'Calculons \\(\\int x e^x \\, dx\\).\n\nÉtape 1 — choisir \\(u\\) et \\(v\'\\) (dériver le polynôme) :\n\\[ u = x,\\; u\' = 1 ; \\qquad v\' = e^x,\\; v = e^x \\]\n\nÉtape 2 — appliquer la formule :\n\\[ \\int x e^x dx = x e^x - \\int 1 \\cdot e^x\\,dx \\]\n\nÉtape 3 — conclure :\n\\[ = x e^x - e^x + c = (x-1)e^x + c \\]'
      },
      {
        titre: 'Résoudre une équation différentielle d\'ordre 2',
        contenu: 'Exemple : \\(y\'\' + 4y\' + 3y = 0\\).\n\nÉtape 1 — équation caractéristique :\n\\[ r^2 + 4r + 3 = 0 \\]\n\nÉtape 2 — discriminant et racines :\n\\[ \\Delta = 16 - 12 = 4 > 0,\\quad r = \\frac{-4 \\pm 2}{2} \\]\n\\[ r_1 = -1, \\quad r_2 = -3 \\]\n\nÉtape 3 — solution générale (\\(\\Delta > 0\\)) :\n\\[ y(t) = C_1 e^{-t} + C_2 e^{-3t} \\]'
      },
      {
        titre: '⚠️ Pièges en analyse',
        contenu: '• Ne pas oublier la constante \\(+c\\) dans une primitive (intégrale indéfinie).\n• Changement de variable : toujours convertir les bornes ET le \\(dx\\).\n• Dérivable \\(\\Rightarrow\\) continue, mais continue \\(\\not\\Rightarrow\\) dérivable (ex : \\(|x|\\) en 0).\n• \\(\\sup/\\inf\\) ne sont pas toujours atteints : sur \\([0,1[\\), \\(\\sup = 1\\) mais il n\'y a pas de maximum.'
      }
    ],
    quiz: [
      {
        id: 'an-q1',
        question: 'Quel est le domaine de définition de \\(f(x) = \\ln(x-2)\\) ?',
        options: ['\\(]2, +\\infty[\\)', '\\([2, +\\infty[\\)', '\\(\\mathbb{R} \\setminus \\{2\\}\\)', '\\(]-\\infty, 2[\\)'],
        reponse: 0,
        explication: '\\(\\ln(u)\\) est défini ssi \\(u > 0\\), donc \\(x - 2 > 0 \\iff x > 2\\).'
      },
      {
        id: 'an-q2',
        question: 'La dérivée de \\(f(x) = x^3\\) est :',
        options: ['\\(3x^2\\)', '\\(x^2\\)', '\\(3x\\)', '\\(\\frac{x^4}{4}\\)'],
        reponse: 0,
        explication: '\\((x^n)\' = n x^{n-1}\\), donc \\((x^3)\' = 3x^2\\).'
      },
      {
        id: 'an-q3',
        question: 'La dérivée de \\(f(x) = e^{2x}\\) est :',
        options: ['\\(2e^{2x}\\)', '\\(e^{2x}\\)', '\\(2x\\,e^{2x}\\)', '\\(e^{2}\\)'],
        reponse: 0,
        explication: 'Règle de la chaîne : \\((e^u)\' = u\' e^u\\) avec \\(u = 2x\\), \\(u\' = 2\\). Donc \\(2e^{2x}\\).'
      },
      {
        id: 'an-q4',
        question: 'L\'équation de la tangente à \\(C_f\\) en \\(x_0\\) est :',
        options: [
          '\\(y = f(x_0) + f\'(x_0)(x - x_0)\\)',
          '\\(y = f\'(x_0) + f(x_0)(x - x_0)\\)',
          '\\(y = f(x_0)(x - x_0)\\)',
          '\\(y = f\'(x_0) \\cdot x\\)'
        ],
        reponse: 0,
        explication: 'La tangente passe par \\((x_0, f(x_0))\\) avec une pente \\(f\'(x_0)\\).'
      },
      {
        id: 'an-q5',
        question: 'Une primitive de \\(f(x) = \\dfrac{1}{x}\\) sur \\(]0,+\\infty[\\) est :',
        options: ['\\(\\ln x\\)', '\\(-\\frac{1}{x^2}\\)', '\\(\\frac{1}{x^2}\\)', '\\(x \\ln x\\)'],
        reponse: 0,
        explication: '\\(\\int \\frac{1}{x}\\,dx = \\ln|x| + c\\). Sur \\(]0,+\\infty[\\), c\'est \\(\\ln x\\).'
      },
      {
        id: 'an-q6',
        question: 'Que vaut \\(\\displaystyle\\int_0^1 x \\, dx\\) ?',
        options: ['\\(\\frac{1}{2}\\)', '\\(1\\)', '\\(\\frac{1}{3}\\)', '\\(2\\)'],
        reponse: 0,
        explication: 'Primitive \\(\\frac{x^2}{2}\\) : \\(\\left[\\frac{x^2}{2}\\right]_0^1 = \\frac{1}{2} - 0 = \\frac{1}{2}\\).'
      },
      {
        id: 'an-q7',
        question: 'Pour calculer \\(\\int \\ln x \\, dx\\), quelle méthode utilise-t-on ?',
        options: ['Intégration par parties', 'Changement de variable', 'Primitive directe', 'Décomposition en éléments simples'],
        reponse: 0,
        explication: 'On pose \\(v = \\ln x\\), \\(u\' = 1\\) : \\(\\int \\ln x\\,dx = x\\ln x - x + c\\).'
      },
      {
        id: 'an-q8',
        question: 'La fonction \\(f(x) = x^3\\) est :',
        options: ['Impaire', 'Paire', 'Périodique', 'Ni paire ni impaire'],
        reponse: 0,
        explication: '\\(f(-x) = (-x)^3 = -x^3 = -f(x)\\) : fonction impaire (symétrie par rapport à l\'origine).'
      },
      {
        id: 'an-q9',
        question: 'L\'équation caractéristique de \\(y\'\' + 4y\' + 4y = 0\\) a pour solution :',
        options: ['Racine double \\(r = -2\\)', 'Deux racines \\(-1\\) et \\(-3\\)', 'Racines complexes', 'Racine simple \\(r = 2\\)'],
        reponse: 0,
        explication: '\\(r^2 + 4r + 4 = (r+2)^2 = 0\\), racine double \\(r = -2\\). Solution : \\(y = (C_1 + C_2 t)e^{-2t}\\).'
      },
      {
        id: 'an-q10',
        question: 'Si \\(f\'(x_0) = 0\\) et \\(f\'\'(x_0) > 0\\), alors \\(x_0\\) est :',
        options: ['Un minimum local', 'Un maximum local', 'Un point d\'inflexion', 'Indéterminé'],
        reponse: 0,
        explication: 'Test de la dérivée seconde : \\(f\'\'(x_0) > 0\\) → la courbe est convexe localement → minimum local.'
      }
    ]
  },

  'maths-matrices': {
    id: 'maths-matrices',
    matiere: 'Maths',
    chapitre: 'Calcul matriciel',
    description: 'Opérations matricielles, déterminant, inverse et résolution par Gauss-Jordan',
    resume: {
      sections: [
        {
          titre: 'Opérations de base',
          formule: '(A+B)_{ij} = a_{ij} + b_{ij} \\qquad (\\lambda A)_{ij} = \\lambda a_{ij}',
          contenu: 'L\'addition se fait terme à terme (mêmes dimensions requises).\n\nLa transposée \\(A^\\top\\) échange lignes et colonnes : \\((A^\\top)_{ij} = a_{ji}\\).\n\nMatrice identité \\(I_n\\) : des 1 sur la diagonale, 0 ailleurs. \\(AI = IA = A\\).'
        },
        {
          titre: 'Produit matriciel',
          formule: '(AB)_{ij} = \\sum_{k=1}^{n} a_{ik}\\, b_{kj}',
          contenu: 'Règle de compatibilité : \\((m \\times \\underline{n})(\\underline{n} \\times p) = (m \\times p)\\). Le nombre de colonnes de \\(A\\) doit égaler le nombre de lignes de \\(B\\).\n\n⚠️ Le produit n\'est pas commutatif : en général \\(AB \\neq BA\\).\n\n⚠️ \\(AB = 0\\) n\'implique pas \\(A = 0\\) ou \\(B = 0\\) (diviseurs de zéro).'
        },
        {
          titre: 'Déterminant 2×2',
          formule: '\\det \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc',
          contenu: 'Produit de la diagonale principale moins produit de l\'autre diagonale.\n\nUne matrice est inversible \\(\\iff \\det A \\neq 0\\).'
        },
        {
          titre: 'Déterminant 3×3 — Règle de Sarrus',
          formule: '\\det A = aei + bfg + cdh - ceg - afh - bdi',
          schema: 'sarrus',
          contenu: 'On recopie les deux premières colonnes à droite, puis :\n• on additionne les 3 diagonales descendantes,\n• on soustrait les 3 diagonales montantes.\n\n⚠️ La règle de Sarrus ne fonctionne QUE pour les matrices 3×3.'
        },
        {
          titre: 'Inverse d\'une matrice 2×2',
          formule: 'A^{-1} = \\frac{1}{ad-bc} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}',
          contenu: 'Valable si \\(\\det A = ad - bc \\neq 0\\).\n\nOn échange les termes de la diagonale, on change le signe de l\'anti-diagonale, et on divise par le déterminant.\n\nPropriétés : \\((AB)^{-1} = B^{-1}A^{-1}\\) et \\((A^{-1})^{-1} = A\\).'
        },
        {
          titre: 'Inverse par Gauss-Jordan',
          formule: '[\\,A \\mid I\\,] \\xrightarrow{\\text{pivot}} [\\,I \\mid A^{-1}\\,]',
          contenu: 'On accole l\'identité à droite de \\(A\\), puis on applique le pivot de Gauss-Jordan jusqu\'à transformer la partie gauche en \\(I\\). La partie droite devient alors \\(A^{-1}\\).\n\nSi une ligne nulle apparaît à gauche, \\(A\\) n\'est pas inversible.'
        },
        {
          titre: 'Critères d\'inversibilité',
          formule: 'A \\in GL_n(\\mathbb{K}) \\iff \\det A \\neq 0',
          contenu: 'Conditions équivalentes :\n• \\(\\det A \\neq 0\\)\n• \\(Ax = b\\) a une solution unique pour tout \\(b\\)\n• \\(Ax = 0\\) n\'a que la solution triviale \\(x = 0\\)\n• la forme échelonnée réduite de \\(A\\) est \\(I_n\\)'
        },
        {
          titre: 'Forme échelonnée réduite (RREF)',
          contenu: 'Une matrice est en RREF si :\n(R1) les lignes nulles sont en bas\n(R2) le premier coefficient non nul de chaque ligne est 1 (le pivot)\n(R3) chaque pivot est strictement à droite du précédent\n(R4) un pivot est le seul élément non nul de sa colonne\n\nLes 3 opérations élémentaires : \\(R_i \\leftrightarrow R_j\\), \\(R_i \\leftarrow \\lambda R_i\\), \\(R_i \\leftarrow R_i + \\lambda R_j\\).'
        },
        {
          titre: 'Résolution par Cramer (3×3)',
          formule: 'x = \\frac{D_x}{D},\\; y = \\frac{D_y}{D},\\; z = \\frac{D_z}{D}',
          contenu: '\\(D\\) est le déterminant principal du système. \\(D_x\\) (resp. \\(D_y\\), \\(D_z\\)) s\'obtient en remplaçant la colonne de \\(x\\) (resp. \\(y\\), \\(z\\)) par le second membre.\n\n• \\(D \\neq 0\\) : solution unique.\n• \\(D = 0\\) : Cramer ne s\'applique pas → utiliser Gauss-Jordan.'
        }
      ]
    },
    methodes: [
      {
        titre: 'Calculer un produit matriciel',
        contenu: 'Le coefficient \\((i,j)\\) du produit = ligne \\(i\\) de \\(A\\) « fois » colonne \\(j\\) de \\(B\\).\n\nExemple :\n\\[ \\begin{pmatrix} 2 & 1 \\\\ 5 & 3 \\end{pmatrix}\\begin{pmatrix} 2 & 1 \\\\ 5 & 3 \\end{pmatrix} \\]\n\nCoefficient (1,1) :\n\\[ 2\\times 2 + 1\\times 5 = 9 \\]\n\nCoefficient (1,2) :\n\\[ 2\\times 1 + 1\\times 3 = 5 \\]\n\nEn continuant :\n\\[ = \\begin{pmatrix} 9 & 5 \\\\ 25 & 14 \\end{pmatrix} \\]'
      },
      {
        titre: 'Inverser une matrice 2×2',
        contenu: 'Exemple avec \\(A = \\begin{pmatrix} 2 & 1 \\\\ 5 & 3 \\end{pmatrix}\\).\n\nÉtape 1 — déterminant :\n\\[ \\det A = 2\\times 3 - 1\\times 5 = 1 \\]\n\nÉtape 2 — comme \\(\\det A \\neq 0\\), \\(A\\) est inversible. Appliquer la formule :\n\\[ A^{-1} = \\frac{1}{1}\\begin{pmatrix} 3 & -1 \\\\ -5 & 2 \\end{pmatrix} \\]\n\nÉtape 3 — vérifier : \\(A A^{-1} = I\\).'
      },
      {
        titre: 'Calculer un déterminant 3×3 (Sarrus)',
        contenu: 'Pour \\(\\det\\begin{pmatrix} 1 & 2 & 1 \\\\ 2 & 1 & 1 \\\\ 1 & 1 & 2 \\end{pmatrix}\\) :\n\nDiagonales descendantes (\\(+\\)) :\n\\[ 1{\\cdot}1{\\cdot}2 + 2{\\cdot}1{\\cdot}1 + 1{\\cdot}2{\\cdot}1 = 6 \\]\n\nDiagonales montantes (\\(-\\)) :\n\\[ 1{\\cdot}1{\\cdot}1 + 1{\\cdot}1{\\cdot}1 + 2{\\cdot}2{\\cdot}2 = 10 \\]\n\nRésultat :\n\\[ \\det A = 6 - 10 = -4 \\]'
      },
      {
        titre: 'Résoudre un système 3×3 par Cramer',
        contenu: 'Système \\(\\begin{cases} x+2y+z=8 \\\\ 2x+y+z=9 \\\\ x+y+2z=7 \\end{cases}\\)\n\nDéterminant principal :\n\\[ D = -4 \\quad (\\neq 0 \\Rightarrow \\text{solution unique}) \\]\n\nEn remplaçant chaque colonne par \\((8,9,7)\\) :\n\\[ D_x = -12,\\; D_y = -8,\\; D_z = -4 \\]\n\nSolution :\n\\[ x = \\frac{-12}{-4}=3,\\; y = \\frac{-8}{-4}=2,\\; z = \\frac{-4}{-4}=1 \\]'
      },
      {
        titre: 'Algorithme du pivot de Gauss-Jordan',
        contenu: '1) Repérer le 1er pivot non nul de la colonne courante.\n2) Normaliser la ligne pour avoir un pivot égal à 1 :\n\\[ R_i \\leftarrow \\tfrac{1}{a_{ii}} R_i \\]\n3) Annuler tous les autres coefficients de la colonne :\n\\[ R_j \\leftarrow R_j - a_{ji} R_i \\]\n4) Passer à la colonne suivante jusqu\'à la RREF.\n\nLecture finale : pas de variable libre → solution unique ; \\(k\\) variables libres → infinité ; ligne \\([0\\cdots 0 \\mid c\\neq 0]\\) → aucune solution.'
      },
      {
        titre: '⚠️ Pièges en calcul matriciel',
        contenu: '• \\(AB \\neq BA\\) en général : ne jamais « simplifier » l\'ordre.\n• \\((A+B)^2 = A^2 + AB + BA + B^2\\), pas \\(A^2 + 2AB + B^2\\) (car \\(AB \\neq BA\\)).\n• \\(AB = AC\\) n\'implique PAS \\(B = C\\) (sauf si \\(A\\) inversible).\n• Sarrus uniquement en 3×3.\n• Vérifier la compatibilité des dimensions avant tout produit.'
      }
    ],
    quiz: [
      {
        id: 'mat-q1',
        question: 'Le produit \\(AB\\) est défini si :',
        options: [
          'Le nb de colonnes de \\(A\\) = le nb de lignes de \\(B\\)',
          'Le nb de lignes de \\(A\\) = le nb de colonnes de \\(B\\)',
          '\\(A\\) et \\(B\\) sont carrées',
          '\\(A\\) et \\(B\\) ont la même taille'
        ],
        reponse: 0,
        explication: 'Règle de compatibilité : \\((m\\times n)(n\\times p)\\) → les dimensions internes doivent coïncider.'
      },
      {
        id: 'mat-q2',
        question: 'Que vaut \\(\\det\\begin{pmatrix} 3 & 1 \\\\ 2 & 4 \\end{pmatrix}\\) ?',
        options: ['10', '14', '2', '12'],
        reponse: 0,
        explication: '\\(\\det = ad - bc = 3\\times 4 - 1\\times 2 = 12 - 2 = 10\\).'
      },
      {
        id: 'mat-q3',
        question: 'Une matrice carrée est inversible si et seulement si :',
        options: ['\\(\\det A \\neq 0\\)', '\\(\\det A = 0\\)', '\\(A\\) est symétrique', '\\(A = A^\\top\\)'],
        reponse: 0,
        explication: '\\(A\\) inversible \\(\\iff \\det A \\neq 0\\) (équivalent à : RREF \\(= I_n\\)).'
      },
      {
        id: 'mat-q4',
        question: 'L\'inverse de \\(A = \\begin{pmatrix} 2 & 1 \\\\ 5 & 3 \\end{pmatrix}\\) (avec \\(\\det = 1\\)) est :',
        options: [
          '\\(\\begin{pmatrix} 3 & -1 \\\\ -5 & 2 \\end{pmatrix}\\)',
          '\\(\\begin{pmatrix} 2 & 5 \\\\ 1 & 3 \\end{pmatrix}\\)',
          '\\(\\begin{pmatrix} 3 & 1 \\\\ 5 & 2 \\end{pmatrix}\\)',
          '\\(\\begin{pmatrix} -3 & 1 \\\\ 5 & -2 \\end{pmatrix}\\)'
        ],
        reponse: 0,
        explication: 'On échange la diagonale (2↔3), on change le signe de l\'anti-diagonale, on divise par \\(\\det = 1\\).'
      },
      {
        id: 'mat-q5',
        question: 'En général, pour deux matrices carrées, \\(AB\\) est :',
        options: ['Différent de \\(BA\\)', 'Égal à \\(BA\\)', 'Toujours nul', 'Toujours égal à \\(I\\)'],
        reponse: 0,
        explication: 'Le produit matriciel n\'est pas commutatif : \\(AB \\neq BA\\) en général.'
      },
      {
        id: 'mat-q6',
        question: 'La règle de Sarrus s\'applique aux matrices :',
        options: ['3×3 uniquement', 'De toute taille', '2×2 uniquement', 'Carrées de taille paire'],
        reponse: 0,
        explication: 'Sarrus n\'est valable que pour les déterminants 3×3, jamais au-delà.'
      },
      {
        id: 'mat-q7',
        question: 'Si \\(\\det A \\neq 0\\), le système \\(Ax = b\\) admet :',
        options: ['Une solution unique', 'Aucune solution', 'Une infinité de solutions', 'Exactement deux solutions'],
        reponse: 0,
        explication: '\\(A\\) inversible → \\(x = A^{-1}b\\), solution unique pour tout \\(b\\).'
      },
      {
        id: 'mat-q8',
        question: 'Que vaut \\((AB)^{-1}\\) ?',
        options: ['\\(B^{-1}A^{-1}\\)', '\\(A^{-1}B^{-1}\\)', '\\(A^{-1}B\\)', '\\((BA)^{-1}\\)'],
        reponse: 0,
        explication: 'L\'inverse d\'un produit renverse l\'ordre : \\((AB)^{-1} = B^{-1}A^{-1}\\).'
      },
      {
        id: 'mat-q9',
        question: 'Dans la méthode de Gauss-Jordan pour inverser \\(A\\), on part de :',
        options: ['\\([A \\mid I]\\)', '\\([I \\mid A]\\)', '\\([A \\mid 0]\\)', '\\([A \\mid A]\\)'],
        reponse: 0,
        explication: 'On forme \\([A \\mid I]\\) et on réduit jusqu\'à \\([I \\mid A^{-1}]\\).'
      },
      {
        id: 'mat-q10',
        question: 'Le coefficient (1,1) du produit \\(\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}\\begin{pmatrix} 5 & 6 \\\\ 7 & 8 \\end{pmatrix}\\) vaut :',
        options: ['19', '23', '17', '11'],
        reponse: 0,
        explication: 'Ligne 1 × colonne 1 : \\(1\\times 5 + 2\\times 7 = 5 + 14 = 19\\).'
      }
    ]
  },

  'maths-sl': {
    id: 'maths-sl',
    matiere: 'Maths',
    chapitre: 'Systèmes linéaires',
    description: 'Résolution par le pivot de Gauss-Jordan, RREF et analyse des solutions',
    resume: {
      sections: [
        {
          titre: 'Écriture matricielle',
          formule: 'A\\,x = b',
          contenu: 'Un système de \\(m\\) équations à \\(n\\) inconnues s\'écrit sous forme compacte \\(Ax = b\\), où \\(A\\) est la matrice des coefficients, \\(x\\) le vecteur des inconnues et \\(b\\) le second membre.\n\nMatrice augmentée : \\([A \\mid b]\\), obtenue en accolant \\(b\\) à droite de \\(A\\). C\'est sur elle qu\'on travaille.'
        },
        {
          titre: 'Trichotomie des solutions',
          contenu: 'Tout système linéaire est dans exactement un de ces 3 cas :\n\n• Aucune solution → système incompatible\n• Solution unique → compatible déterminé\n• Infinité de solutions → compatible indéterminé\n\n⚠️ Un système linéaire ne peut JAMAIS avoir exactement 2 (ou un nombre fini > 1) de solutions.'
        },
        {
          titre: 'Opérations élémentaires',
          formule: 'R_i \\leftrightarrow R_j \\quad R_i \\leftarrow \\lambda R_i \\quad R_i \\leftarrow R_i + \\lambda R_j',
          contenu: 'Les 3 opérations sur les lignes qui ne changent pas l\'ensemble des solutions :\n• échanger deux lignes\n• multiplier une ligne par \\(\\lambda \\neq 0\\)\n• ajouter à une ligne un multiple d\'une autre\n\nCe sont les seuls outils du pivot de Gauss-Jordan.'
        },
        {
          titre: 'Forme échelonnée réduite (RREF)',
          contenu: 'Objectif du pivot : amener \\([A \\mid b]\\) en RREF.\n(R1) lignes nulles en bas\n(R2) premier coefficient non nul de chaque ligne = 1 (pivot)\n(R3) chaque pivot strictement à droite du précédent\n(R4) un pivot est seul non nul dans sa colonne\n\nLa solution se lit alors directement dans le tableau.'
        },
        {
          titre: 'Algorithme du pivot',
          formule: '\\text{Système} \\Rightarrow [A\\mid b] \\xrightarrow{\\text{Gauss-Jordan}} \\text{RREF} \\Rightarrow \\text{solutions}',
          contenu: '1. Repérer le 1er pivot non nul de la colonne courante.\n2. Normaliser la ligne pour un pivot = 1.\n3. Annuler tous les autres coefficients de la colonne (au-dessus et au-dessous).\n4. Passer à la colonne suivante, répéter jusqu\'à la RREF.\n\nAstuce : échanger les lignes pour avoir un pivot égal à 1 en haut simplifie les calculs.'
        },
        {
          titre: 'Critère de compatibilité',
          formule: '[\\,0 \\cdots 0 \\mid c\\,],\\; c \\neq 0 \\;\\Rightarrow\\; \\text{incompatible}',
          contenu: 'Après réduction en RREF :\n• une ligne \\([0 \\cdots 0 \\mid c]\\) avec \\(c \\neq 0\\) traduit \\(0 = c\\) : ABSURDE → aucune solution.\n• sinon le système est compatible.\n\nNombre de variables libres :\n\\[ = n - \\text{rang}(A) \\]'
        },
        {
          titre: 'Lecture de la solution',
          contenu: 'Variables pivots : leur colonne contient un pivot.\nVariables libres : les autres.\n\n• Aucune variable libre → solution unique.\n• \\(k\\) variables libres → on leur donne \\(k\\) paramètres réels \\(\\lambda_1, \\ldots, \\lambda_k\\), et on exprime les variables pivots en fonction d\'eux → infinité de solutions.'
        },
        {
          titre: 'Interprétation géométrique (2×2)',
          schema: 'sl_droites',
          contenu: 'Un système 2×2 représente l\'intersection de deux droites dans le plan :\n• \\(D \\neq 0\\) : droites sécantes → 1 solution\n• \\(D = 0\\), \\(D_x \\neq 0\\) : droites parallèles distinctes → 0 solution\n• \\(D = D_x = D_y = 0\\) : droites confondues → infinité de solutions'
        }
      ]
    },
    methodes: [
      {
        titre: 'Résoudre un système par Gauss-Jordan',
        contenu: 'Exemple : \\(\\begin{cases} x - y + z = 1 \\\\ 2x + y + 8z = 0 \\\\ y + 2z = 3 \\end{cases}\\)\n\nÉtape 1 — matrice augmentée et on annule sous le 1er pivot :\n\\[ R_2 \\leftarrow R_2 - 2R_1 \\]\n\nÉtape 2 — on continue colonne par colonne, en normalisant chaque pivot à 1 et en annulant le reste de sa colonne.\n\nÉtape 3 — à la RREF, chaque inconnue a un pivot unique : on lit directement \\(x, y, z\\).'
      },
      {
        titre: 'Repérer un système sans solution',
        contenu: 'Pendant la réduction, surveiller l\'apparition d\'une ligne du type :\n\\[ [\\,0 \\;\\; 0 \\;\\; 0 \\mid c\\,], \\quad c \\neq 0 \\]\n\nElle traduit l\'équation impossible \\(0 = c\\).\n\nExemple : si la dernière ligne donne \\(0 = -11\\), le système est incompatible — inutile de continuer, il n\'y a aucune solution.'
      },
      {
        titre: 'Gérer les variables libres',
        contenu: 'Quand le nombre de pivots < nombre d\'inconnues, il reste des variables libres.\n\nNombre de variables libres :\n\\[ n - \\text{rang}(A) \\]\n\nExemple : 4 inconnues, 3 pivots → 1 variable libre. On pose \\(z = \\lambda\\), puis on exprime les autres :\n\\[ x = \\tfrac{17}{5} - z,\\; y = -\\tfrac{16}{5} + z,\\; t = -\\tfrac{13}{5} \\]\n\nLa solution est une droite paramétrée par \\(\\lambda \\in \\mathbb{R}\\).'
      },
      {
        titre: 'Discuter selon un paramètre',
        contenu: 'Pour un système dépendant de \\(k\\), réduire normalement puis examiner la dernière ligne.\n\nExemple : \\(\\begin{cases} kx_1 + x_2 = 1 \\\\ x_1 + kx_2 = 1 \\end{cases}\\)\n\nDéterminant :\n\\[ D = k^2 - 1 = (k-1)(k+1) \\]\n\n• \\(k \\neq \\pm 1\\) : \\(D \\neq 0\\) → solution unique.\n• \\(k = 1\\) : droites confondues → infinité.\n• \\(k = -1\\) : droites parallèles → aucune solution.'
      },
      {
        titre: '⚠️ Pièges sur les systèmes',
        contenu: '• Un système linéaire a 0, 1 ou une infinité de solutions — jamais exactement 2.\n• Bien gérer les fractions : échanger les lignes pour obtenir un pivot 1 évite de diviser trop tôt.\n• Ne pas oublier d\'appliquer chaque opération sur TOUTE la ligne (y compris la colonne du second membre).\n• Une ligne entièrement nulle \\([0\\cdots 0 \\mid 0]\\) est OK (redondante) ; c\'est \\([0\\cdots 0 \\mid c\\neq 0]\\) qui rend le système impossible.'
      }
    ],
    quiz: [
      {
        id: 'sl-q1',
        question: 'Un système linéaire peut avoir :',
        options: [
          '0, 1 ou une infinité de solutions',
          'N\'importe quel nombre de solutions',
          'Exactement 0 ou 1 solution',
          'Toujours une solution unique'
        ],
        reponse: 0,
        explication: 'Trichotomie : aucune, une seule, ou une infinité. Jamais un nombre fini > 1.'
      },
      {
        id: 'sl-q2',
        question: 'La matrice augmentée d\'un système \\(Ax = b\\) est :',
        options: ['\\([A \\mid b]\\)', '\\([A \\mid I]\\)', '\\([b \\mid A]\\)', '\\([A \\mid 0]\\)'],
        reponse: 0,
        explication: 'On accole le second membre \\(b\\) à droite de la matrice des coefficients \\(A\\).'
      },
      {
        id: 'sl-q3',
        question: 'Laquelle N\'EST PAS une opération élémentaire valide ?',
        options: [
          'Multiplier une ligne par 0',
          'Échanger deux lignes',
          'Multiplier une ligne par \\(\\lambda \\neq 0\\)',
          'Ajouter un multiple d\'une ligne à une autre'
        ],
        reponse: 0,
        explication: 'Multiplier par 0 détruit l\'information de la ligne ; le scalaire doit être non nul.'
      },
      {
        id: 'sl-q4',
        question: 'Une ligne \\([0\\;0\\;0 \\mid 5]\\) en RREF signifie :',
        options: ['Système incompatible (0 = 5)', 'Une variable libre', 'Solution unique', 'Ligne redondante'],
        reponse: 0,
        explication: 'Elle traduit \\(0 = 5\\), équation impossible → aucune solution.'
      },
      {
        id: 'sl-q5',
        question: 'Le nombre de variables libres d\'un système compatible vaut :',
        options: ['\\(n - \\text{rang}(A)\\)', '\\(\\text{rang}(A)\\)', '\\(n\\)', '\\(m - n\\)'],
        reponse: 0,
        explication: 'Variables libres = nombre d\'inconnues moins nombre de pivots (= rang).'
      },
      {
        id: 'sl-q6',
        question: 'Si après réduction il n\'y a aucune variable libre, le système a :',
        options: ['Une solution unique', 'Aucune solution', 'Une infinité', 'Deux solutions'],
        reponse: 0,
        explication: 'Chaque inconnue est déterminée par son pivot → solution unique.'
      },
      {
        id: 'sl-q7',
        question: 'Géométriquement, deux droites parallèles distinctes correspondent à :',
        options: ['Aucune solution', 'Une solution', 'Une infinité', 'Un pivot nul'],
        reponse: 0,
        explication: 'Droites parallèles distinctes ne se croisent jamais → système incompatible.'
      },
      {
        id: 'sl-q8',
        question: 'Pour le système \\(2\\times 2\\), la condition \\(D = D_x = D_y = 0\\) donne :',
        options: ['Une infinité (droites confondues)', 'Aucune solution', 'Une solution unique', 'Un système carré'],
        reponse: 0,
        explication: 'Tous les déterminants nuls → les deux droites sont confondues → infinité de solutions.'
      },
      {
        id: 'sl-q9',
        question: 'Dans la RREF, un pivot est :',
        options: [
          'Le seul élément non nul de sa colonne, égal à 1',
          'Le plus grand coefficient de la ligne',
          'Toujours sur la diagonale',
          'Un coefficient quelconque'
        ],
        reponse: 0,
        explication: 'En RREF, chaque pivot vaut 1 et est l\'unique élément non nul de sa colonne (R2 et R4).'
      },
      {
        id: 'sl-q10',
        question: 'Le système \\(\\begin{cases} x+y=3 \\\\ x-y=1 \\end{cases}\\) a pour solution :',
        options: ['\\(x=2,\\;y=1\\)', '\\(x=1,\\;y=2\\)', 'Aucune solution', 'Une infinité'],
        reponse: 0,
        explication: 'En additionnant : \\(2x = 4 \\Rightarrow x = 2\\), puis \\(y = 3 - 2 = 1\\).'
      }
    ]
  },

  'maths-edo': {
    id: 'maths-edo',
    matiere: 'Maths',
    chapitre: 'Équations différentielles & Laplace',
    description: 'EDO du 1er et 2nd ordre, et résolution par la transformée de Laplace',
    resume: {
      sections: [
        {
          titre: 'Vocabulaire des EDO',
          formule: 'a_n\\,y^{(n)} + \\cdots + a_1\\,y\' + a_0\\,y = f(t)',
          contenu: 'Une équation différentielle relie une fonction inconnue \\(y(t)\\) à ses dérivées. L\'ordre = celui de la dérivée la plus élevée.\n\n• Homogène (sans second membre) : \\(f(t) = 0\\).\n• Complète : \\(f(t) \\neq 0\\).\n\nProblème de Cauchy = EDO + conditions initiales. Une EDO d\'ordre \\(n\\) a une solution générale à \\(n\\) constantes, fixées par \\(n\\) conditions.'
        },
        {
          titre: 'Structure de la solution',
          formule: 'y(t) = y_h(t) + y_p(t)',
          contenu: 'La solution générale d\'une EDO linéaire complète est la somme de :\n• \\(y_h\\) : solution de l\'équation homogène (solution générale sans second membre)\n• \\(y_p\\) : une solution particulière de l\'équation complète\n\nOn résout donc toujours en deux temps : d\'abord l\'homogène, puis une particulière.'
        },
        {
          titre: 'EDO d\'ordre 1 — variables séparables',
          formule: 'y\' = g(t)\\,h(y) \\;\\Rightarrow\\; \\frac{dy}{h(y)} = g(t)\\,dt',
          contenu: 'On sépare ce qui dépend de \\(t\\) de ce qui dépend de \\(y\\), puis on intègre des deux côtés.\n\nExemple : \\(y\' = ty\\) → \\(\\dfrac{dy}{y} = t\\,dt\\) → \\(\\ln|y| = \\dfrac{t^2}{2} + C\\) → \\(y = C e^{t^2/2}\\).'
        },
        {
          titre: 'EDO d\'ordre 1 — linéaire (facteur intégrant)',
          formule: 'y\' + a(t)\\,y = b(t) \\qquad \\mu(t) = e^{\\int a(t)\\,dt}',
          contenu: 'On multiplie par le facteur intégrant \\(\\mu(t)\\), ce qui fait apparaître une dérivée de produit :\n\\[ \\big(\\mu(t)\\,y\\big)\' = \\mu(t)\\,b(t) \\]\npuis on intègre.\n\nCas \\(a\\) constant : \\(\\mu = e^{at}\\) et \\(y_h = C e^{-at}\\).'
        },
        {
          titre: 'EDO d\'ordre 2 — équation caractéristique',
          formule: 'a y\'\' + b y\' + c y = 0 \\;\\Rightarrow\\; a r^2 + b r + c = 0',
          contenu: 'On cherche \\(y_h\\) sous la forme \\(e^{rt}\\). Selon \\(\\Delta = b^2 - 4ac\\) :\n\n• \\(\\Delta > 0\\), racines \\(r_1 \\neq r_2\\) : \\(y_h = C_1 e^{r_1 t} + C_2 e^{r_2 t}\\)\n• \\(\\Delta = 0\\), racine double \\(r_0\\) : \\(y_h = (C_1 + C_2 t)e^{r_0 t}\\)\n• \\(\\Delta < 0\\), \\(r = \\alpha \\pm i\\beta\\) : \\(y_h = e^{\\alpha t}(C_1 \\cos\\beta t + C_2 \\sin\\beta t)\\)'
        },
        {
          titre: 'Solution particulière (coefficients indéterminés)',
          formule: '\\begin{array}{c|c} f(t) & \\text{forme de } y_p \\\\ \\hline \\\\[-9pt] K & A \\\\[3pt] t^n & A_n t^n + \\cdots + A_0 \\\\[3pt] K e^{\\lambda t}\\ (\\lambda \\text{ non racine}) & A e^{\\lambda t} \\\\[3pt] K e^{\\lambda t}\\ (\\lambda \\text{ racine simple}) & A t\\,e^{\\lambda t} \\\\[3pt] K\\cos\\omega t \\text{ ou } K\\sin\\omega t & A\\cos\\omega t + B\\sin\\omega t \\end{array}',
          contenu: 'Quand \\(f(t)\\) a une forme simple, on cherche \\(y_p\\) de la même forme, on la substitue dans l\'EDO et on identifie les coefficients.\n\n⚠️ Si \\(\\lambda\\) est racine de l\'équation caractéristique, multiplier la forme par \\(t\\) (ou \\(t^2\\) si racine double).'
        },
        {
          titre: 'Transformée de Laplace — définition',
          formule: 'F(s) = \\mathcal{L}\\{f\\}(s) = \\int_0^{+\\infty} f(t)\\,e^{-st}\\,dt',
          contenu: 'La transformée convertit une fonction du temps \\(t\\) en une fonction de la variable \\(s\\). Elle transforme une EDO en équation algébrique.\n\nDeux fonctions clés :\n• Échelon unité (Heaviside) \\(u(t)\\) : 0 si \\(t<0\\), 1 si \\(t \\geq 0\\).\n• Impulsion de Dirac \\(\\delta(t)\\) : avec \\(\\mathcal{L}\\{\\delta\\} = 1\\).'
        },
        {
          titre: 'Transformées usuelles',
          formule: '\\begin{array}{c|c} f(t) & F(s) \\\\ \\hline \\\\[-9pt] 1\\ (\\text{échelon}) & 1/s \\\\[3pt] t^n & n!/s^{n+1} \\\\[3pt] e^{at} & 1/(s-a) \\\\[4pt] \\sin\\omega t & \\omega/(s^2+\\omega^2) \\\\[4pt] \\cos\\omega t & s/(s^2+\\omega^2) \\\\[3pt] \\delta(t) & 1 \\end{array}',
          contenu: 'Table de référence à connaître. On lit dans les deux sens : \\(\\mathcal{L}\\) (temps → \\(s\\)) et \\(\\mathcal{L}^{-1}\\) (\\(s\\) → temps).\n\nDécalage en \\(s\\) : \\(\\mathcal{L}\\{e^{at}f(t)\\} = F(s-a)\\).'
        },
        {
          titre: 'Propriété clé : la dérivée',
          formule: '\\mathcal{L}\\{f\'\\} = sF(s) - f(0)',
          contenu: 'C\'est le cœur de la méthode :\n\\[ \\mathcal{L}\\{f\'\'\\} = s^2 F(s) - s f(0) - f\'(0) \\]\n\nDériver (opération difficile) devient une multiplication par \\(s\\) (algébrique), et les conditions initiales apparaissent naturellement.\n\nLinéarité : \\(\\mathcal{L}\\{\\alpha f + \\beta g\\} = \\alpha F + \\beta G\\).'
        },
        {
          titre: 'Résolution d\'une EDO par Laplace',
          formule: 'y(t) \\xrightarrow{\\mathcal{L}} Y(s) \\;\\to\\; \\text{isoler } Y(s) \\;\\xrightarrow{\\mathcal{L}^{-1}} y(t)',
          contenu: '1. Transformer : appliquer \\(\\mathcal{L}\\) aux deux membres (les dérivées deviennent des produits par \\(s\\), les C.I. apparaissent).\n2. Isoler \\(Y(s)\\) : simple équation algébrique.\n3. Inverser : \\(y(t) = \\mathcal{L}^{-1}\\{Y(s)\\}\\) par décomposition en éléments simples, puis lecture de la table.\n\nAvantage : les conditions initiales sont intégrées d\'emblée.'
        }
      ]
    },
    methodes: [
      {
        titre: 'Résoudre une EDO séparable',
        contenu: 'Exemple : \\(y\' = -2y\\), \\(y(0) = 3\\).\n\nÉtape 1 — séparer :\n\\[ \\frac{dy}{y} = -2\\,dt \\]\n\nÉtape 2 — intégrer :\n\\[ \\ln|y| = -2t + C_1 \\;\\Rightarrow\\; y = C e^{-2t} \\]\n\nÉtape 3 — condition initiale :\n\\[ y(0) = C = 3 \\;\\Rightarrow\\; y(t) = 3e^{-2t} \\]'
      },
      {
        titre: 'EDO linéaire d\'ordre 1 (homogène + particulière)',
        contenu: 'Exemple : \\(y\' + 2y = 4\\), \\(y(0) = 1\\).\n\nHomogène : \\(y\' + 2y = 0 \\Rightarrow y_h = C e^{-2t}\\).\n\nParticulière (second membre constant → \\(y_p\\) constante) :\n\\[ 2 y_p = 4 \\Rightarrow y_p = 2 \\]\n\nGénérale : \\(y = C e^{-2t} + 2\\). Condition : \\(y(0) = C + 2 = 1 \\Rightarrow C = -1\\).\n\\[ y(t) = 2 - e^{-2t} \\]'
      },
      {
        titre: 'EDO d\'ordre 2 par l\'équation caractéristique',
        contenu: 'Exemple : \\(y\'\' + 2y\' + 5y = 0\\).\n\nÉquation caractéristique :\n\\[ r^2 + 2r + 5 = 0, \\quad \\Delta = 4 - 20 = -16 < 0 \\]\n\nRacines complexes \\(r = -1 \\pm 2i\\) (donc \\(\\alpha = -1\\), \\(\\beta = 2\\)) :\n\\[ y_h = e^{-t}(C_1 \\cos 2t + C_2 \\sin 2t) \\]'
      },
      {
        titre: 'Trouver une solution particulière',
        contenu: 'Exemple : \\(y\'\' - 3y\' + 2y = 4e^{3t}\\).\n\nIci \\(\\lambda = 3\\) n\'est pas racine de \\(r^2 - 3r + 2\\) → on cherche \\(y_p = A e^{3t}\\).\n\nEn substituant (\\(y_p\'\' = 9Ae^{3t}\\), etc.) :\n\\[ 9A - 9A + 2A = 4 \\Rightarrow A = 2 \\]\n\\[ y_p = 2e^{3t} \\]\n\n⚠️ Si \\(\\lambda\\) avait été racine, on aurait pris \\(y_p = A t\\,e^{3t}\\).'
      },
      {
        titre: 'Résoudre une EDO par Laplace',
        contenu: 'Exemple : \\(y\' + 2y = 4\\), \\(y(0) = 1\\).\n\nÉtape 1 — transformer (\\(\\mathcal{L}\\{y\'\\} = sY - y(0)\\)) :\n\\[ sY - 1 + 2Y = \\frac{4}{s} \\Rightarrow (s+2)Y = 1 + \\frac{4}{s} \\]\n\nÉtape 2 — isoler et décomposer :\n\\[ Y(s) = \\frac{1}{s+2} + \\frac{4}{s(s+2)} = \\frac{2}{s} - \\frac{1}{s+2} \\]\n\nÉtape 3 — inverser (table) :\n\\[ y(t) = 2 - e^{-2t} \\]'
      },
      {
        titre: '⚠️ Pièges sur les EDO',
        contenu: '• Ne pas oublier la constante d\'intégration, fixée par les conditions initiales.\n• Si \\(\\lambda\\) (du second membre \\(e^{\\lambda t}\\)) est racine caractéristique, multiplier \\(y_p\\) par \\(t\\).\n• Solution complète = homogène + particulière (ne pas oublier \\(y_h\\)).\n• En Laplace, bien faire apparaître \\(f(0)\\) et \\(f\'(0)\\) via la formule de la dérivée.\n• \\(\\mathcal{L}\\{f\'\'\\} = s^2 F(s) - s f(0) - f\'(0)\\) : attention aux deux termes de C.I.'
      }
    ],
    quiz: [
      {
        id: 'edo-q1',
        question: 'L\'ordre d\'une EDO est :',
        options: [
          'L\'ordre de la dérivée la plus élevée',
          'Le nombre de termes',
          'Le degré du polynôme',
          'Le nombre de conditions initiales'
        ],
        reponse: 0,
        explication: 'L\'ordre = celui de la dérivée la plus élevée qui figure dans l\'équation.'
      },
      {
        id: 'edo-q2',
        question: 'La solution générale d\'une EDO linéaire complète est :',
        options: ['\\(y_h + y_p\\)', '\\(y_h \\times y_p\\)', '\\(y_h - y_p\\)', '\\(y_p\\) seule'],
        reponse: 0,
        explication: 'Somme de la solution homogène et d\'une solution particulière.'
      },
      {
        id: 'edo-q3',
        question: 'Pour \\(y\' = -2y\\), \\(y(0)=3\\), la solution est :',
        options: ['\\(3e^{-2t}\\)', '\\(3e^{2t}\\)', '\\(-2e^{3t}\\)', '\\(3 - 2t\\)'],
        reponse: 0,
        explication: 'Séparable : \\(y = Ce^{-2t}\\), et \\(y(0)=C=3\\) → \\(y = 3e^{-2t}\\).'
      },
      {
        id: 'edo-q4',
        question: 'Le facteur intégrant de \\(y\' + a(t)y = b(t)\\) est :',
        options: ['\\(e^{\\int a\\,dt}\\)', '\\(e^{-\\int a\\,dt}\\)', '\\(\\int a\\,dt\\)', '\\(e^{at^2}\\)'],
        reponse: 0,
        explication: '\\(\\mu(t) = e^{\\int a(t)\\,dt}\\) transforme le membre de gauche en \\((\\mu y)\'\\).'
      },
      {
        id: 'edo-q5',
        question: 'Pour \\(y\'\' + 2y\' + 5y = 0\\), les racines caractéristiques sont :',
        options: ['\\(-1 \\pm 2i\\)', '\\(1 \\pm 2i\\)', '\\(-1, -5\\)', '\\(2, 5\\)'],
        reponse: 0,
        explication: '\\(r^2+2r+5=0\\), \\(\\Delta=-16\\), \\(r = \\frac{-2 \\pm 4i}{2} = -1 \\pm 2i\\).'
      },
      {
        id: 'edo-q6',
        question: 'Si l\'équation caractéristique a une racine double \\(r_0\\), \\(y_h\\) vaut :',
        options: [
          '\\((C_1 + C_2 t)e^{r_0 t}\\)',
          '\\(C_1 e^{r_0 t} + C_2 e^{r_0 t}\\)',
          '\\(C_1 \\cos r_0 t\\)',
          '\\(C_1 e^{r_0 t}\\)'
        ],
        reponse: 0,
        explication: 'Racine double → \\(y_h = (C_1 + C_2 t)e^{r_0 t}\\).'
      },
      {
        id: 'edo-q7',
        question: 'La transformée de Laplace de \\(f\'\\) est :',
        options: ['\\(sF(s) - f(0)\\)', '\\(sF(s)\\)', '\\(F(s)/s\\)', '\\(F(s) - f(0)\\)'],
        reponse: 0,
        explication: 'C\'est la propriété clé : \\(\\mathcal{L}\\{f\'\\} = sF(s) - f(0)\\).'
      },
      {
        id: 'edo-q8',
        question: 'La transformée de Laplace de \\(e^{at}\\) est :',
        options: ['\\(\\dfrac{1}{s-a}\\)', '\\(\\dfrac{1}{s+a}\\)', '\\(\\dfrac{a}{s}\\)', '\\(\\dfrac{s}{s^2+a^2}\\)'],
        reponse: 0,
        explication: '\\(\\mathcal{L}\\{e^{at}\\} = \\dfrac{1}{s-a}\\) (pour \\(s>a\\)).'
      },
      {
        id: 'edo-q9',
        question: 'Pourquoi Laplace est-elle utile pour les EDO ?',
        options: [
          'Elle transforme l\'EDO en équation algébrique',
          'Elle supprime les conditions initiales',
          'Elle évite toute intégration',
          'Elle élimine la variable s'
        ],
        reponse: 0,
        explication: 'La dérivation devient une multiplication par \\(s\\) : on résout une simple équation en \\(s\\).'
      },
      {
        id: 'edo-q10',
        question: 'Pour \\(y\'\' - 3y\' + 2y = 4e^{3t}\\), quelle forme d\'essai pour \\(y_p\\) ?',
        options: [
          '\\(A e^{3t}\\) (car 3 n\'est pas racine)',
          '\\(A t\\,e^{3t}\\)',
          '\\(A\\cos 3t\\)',
          '\\(A t^2\\)'
        ],
        reponse: 0,
        explication: '\\(r^2-3r+2\\) a pour racines 1 et 2 ; 3 n\'est pas racine → \\(y_p = A e^{3t}\\).'
      }
    ]
  },

  'maths-trigo': {
    id: 'maths-trigo',
    matiere: 'Maths',
    chapitre: 'Trigonométrie',
    description: 'Rappel : cercle trigonométrique, valeurs remarquables et formules usuelles',
    resume: {
      sections: [
        {
          titre: 'Le cercle trigonométrique',
          schema: 'cercle_trigo',
          contenu: 'Sur le cercle de rayon 1, un angle \\(x\\) (mesuré depuis l\'axe des abscisses, sens direct) repère un point de coordonnées \\((\\cos x,\\ \\sin x)\\).\n\n• L\'abscisse donne \\(\\cos x\\) (axe horizontal).\n• L\'ordonnée donne \\(\\sin x\\) (axe vertical).\n\nUn tour complet = \\(2\\pi\\) rad = \\(360°\\). Les fonctions \\(\\cos\\) et \\(\\sin\\) sont \\(2\\pi\\)-périodiques.'
        },
        {
          titre: 'Tableau des valeurs remarquables',
          formule: '\\begin{array}{c|ccccc} x & 0 & \\dfrac{\\pi}{6} & \\dfrac{\\pi}{4} & \\dfrac{\\pi}{3} & \\dfrac{\\pi}{2} \\\\[4pt] \\hline \\\\[-8pt] \\cos x & 1 & \\dfrac{\\sqrt{3}}{2} & \\dfrac{\\sqrt{2}}{2} & \\dfrac{1}{2} & 0 \\\\[6pt] \\sin x & 0 & \\dfrac{1}{2} & \\dfrac{\\sqrt{2}}{2} & \\dfrac{\\sqrt{3}}{2} & 1 \\\\[6pt] \\tan x & 0 & \\dfrac{1}{\\sqrt{3}} & 1 & \\sqrt{3} & \\text{n.d.} \\end{array}',
          contenu: 'Équivalences en degrés : \\(0,\\ 30°,\\ 45°,\\ 60°,\\ 90°\\).\n\nAstuce mémo : pour \\(\\cos\\) sur \\(0,\\frac{\\pi}{6},\\frac{\\pi}{4},\\frac{\\pi}{3},\\frac{\\pi}{2}\\), écrire \\(\\dfrac{\\sqrt{4}}{2},\\dfrac{\\sqrt{3}}{2},\\dfrac{\\sqrt{2}}{2},\\dfrac{\\sqrt{1}}{2},\\dfrac{\\sqrt{0}}{2}\\). Pour \\(\\sin\\), c\'est l\'ordre inverse.\n\n(\\(\\tan \\frac{\\pi}{2}\\) n\'est pas définie car \\(\\cos\\frac{\\pi}{2}=0\\).)'
        },
        {
          titre: 'Définitions et tangente',
          formule: '\\tan x = \\dfrac{\\sin x}{\\cos x} \\quad (\\cos x \\neq 0)',
          contenu: '• \\(\\cos x\\) : abscisse sur le cercle, \\(\\cos x \\in [-1, 1]\\).\n• \\(\\sin x\\) : ordonnée sur le cercle, \\(\\sin x \\in [-1, 1]\\).\n• \\(\\tan x\\) : pente de la droite \\((OM)\\).\n\n\\(\\cos\\) est paire : \\(\\cos(-x) = \\cos x\\).\n\\(\\sin\\) est impaire : \\(\\sin(-x) = -\\sin x\\).'
        },
        {
          titre: 'Identité fondamentale',
          formule: '\\cos^2 x + \\sin^2 x = 1',
          contenu: 'Conséquences directes (en divisant par \\(\\cos^2 x\\) ou \\(\\sin^2 x\\)) :\n\\[ 1 + \\tan^2 x = \\frac{1}{\\cos^2 x} \\]\n\nElle traduit le théorème de Pythagore appliqué au point du cercle de rayon 1.'
        },
        {
          titre: 'Formules d\'addition',
          formule: '\\cos(a \\pm b) = \\cos a \\cos b \\mp \\sin a \\sin b',
          contenu: '\\[ \\sin(a \\pm b) = \\sin a \\cos b \\pm \\cos a \\sin b \\]\n\\[ \\tan(a \\pm b) = \\frac{\\tan a \\pm \\tan b}{1 \\mp \\tan a \\tan b} \\]\n\n⚠️ Attention aux signes : pour \\(\\cos\\), le signe s\'inverse (\\(\\mp\\)) ; pour \\(\\sin\\), il se conserve (\\(\\pm\\)).'
        },
        {
          titre: 'Formules de duplication',
          formule: '\\sin(2x) = 2\\sin x \\cos x',
          contenu: '\\[ \\cos(2x) = \\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x \\]\n\nFormules de linéarisation (utiles pour intégrer) :\n\\[ \\cos^2 x = \\frac{1 + \\cos 2x}{2}, \\qquad \\sin^2 x = \\frac{1 - \\cos 2x}{2} \\]'
        },
        {
          titre: 'Angles associés (symétries)',
          contenu: 'À lire directement sur le cercle :\n\n• Opposé : \\(\\cos(-x)=\\cos x\\), \\(\\sin(-x)=-\\sin x\\)\n• Supplémentaire : \\(\\cos(\\pi-x)=-\\cos x\\), \\(\\sin(\\pi-x)=\\sin x\\)\n• \\(\\pi+x\\) : \\(\\cos(\\pi+x)=-\\cos x\\), \\(\\sin(\\pi+x)=-\\sin x\\)\n• Complémentaire : \\(\\cos\\!\\left(\\frac{\\pi}{2}-x\\right)=\\sin x\\), \\(\\sin\\!\\left(\\frac{\\pi}{2}-x\\right)=\\cos x\\)\n• \\(\\frac{\\pi}{2}+x\\) : \\(\\cos\\!\\left(\\frac{\\pi}{2}+x\\right)=-\\sin x\\), \\(\\sin\\!\\left(\\frac{\\pi}{2}+x\\right)=\\cos x\\)'
        },
        {
          titre: 'Dérivées et primitives',
          formule: '(\\sin x)\' = \\cos x \\qquad (\\cos x)\' = -\\sin x',
          contenu: '\\[ (\\tan x)\' = 1 + \\tan^2 x = \\frac{1}{\\cos^2 x} \\]\n\nPrimitives :\n\\[ \\int \\cos x\\,dx = \\sin x + c, \\qquad \\int \\sin x\\,dx = -\\cos x + c \\]'
        }
      ]
    },
    methodes: [
      {
        titre: 'Lire une valeur sur le cercle',
        contenu: 'Pour un angle \\(x\\) donné :\n1. Placer le point sur le cercle (sens direct depuis l\'axe horizontal).\n2. Projeter sur l\'axe horizontal → \\(\\cos x\\).\n3. Projeter sur l\'axe vertical → \\(\\sin x\\).\n\nExemple \\(x = \\frac{2\\pi}{3}\\) (120°) : point dans le 2e quadrant.\n\\[ \\cos\\frac{2\\pi}{3} = -\\frac{1}{2}, \\qquad \\sin\\frac{2\\pi}{3} = \\frac{\\sqrt{3}}{2} \\]'
      },
      {
        titre: 'Retrouver une valeur hors du 1er quadrant',
        contenu: 'On ramène l\'angle au 1er quadrant via les angles associés, puis on ajuste le signe selon le quadrant.\n\nSignes par quadrant :\n• Q1 (0 à \\(\\frac{\\pi}{2}\\)) : \\(\\cos +\\), \\(\\sin +\\)\n• Q2 (\\(\\frac{\\pi}{2}\\) à \\(\\pi\\)) : \\(\\cos -\\), \\(\\sin +\\)\n• Q3 (\\(\\pi\\) à \\(\\frac{3\\pi}{2}\\)) : \\(\\cos -\\), \\(\\sin -\\)\n• Q4 (\\(\\frac{3\\pi}{2}\\) à \\(2\\pi\\)) : \\(\\cos +\\), \\(\\sin -\\)'
      },
      {
        titre: 'Résoudre cos x = a ou sin x = a',
        contenu: 'Équation \\(\\cos x = \\cos \\alpha\\) :\n\\[ x = \\alpha + 2k\\pi \\quad \\text{ou} \\quad x = -\\alpha + 2k\\pi,\\; k \\in \\mathbb{Z} \\]\n\nÉquation \\(\\sin x = \\sin \\alpha\\) :\n\\[ x = \\alpha + 2k\\pi \\quad \\text{ou} \\quad x = \\pi - \\alpha + 2k\\pi,\\; k \\in \\mathbb{Z} \\]\n\nExemple : \\(\\cos x = \\frac{1}{2} = \\cos\\frac{\\pi}{3}\\) donne \\(x = \\pm\\frac{\\pi}{3} + 2k\\pi\\).'
      },
      {
        titre: 'Mémoriser le tableau (méthode des racines)',
        contenu: 'Pour les angles \\(0, \\frac{\\pi}{6}, \\frac{\\pi}{4}, \\frac{\\pi}{3}, \\frac{\\pi}{2}\\), écrire \\(\\cos\\) comme :\n\\[ \\frac{\\sqrt{4}}{2},\\ \\frac{\\sqrt{3}}{2},\\ \\frac{\\sqrt{2}}{2},\\ \\frac{\\sqrt{1}}{2},\\ \\frac{\\sqrt{0}}{2} \\]\nce qui donne \\(1, \\frac{\\sqrt3}{2}, \\frac{\\sqrt2}{2}, \\frac12, 0\\).\n\nPour \\(\\sin\\), c\'est exactement l\'inverse (de \\(\\frac{\\sqrt0}{2}\\) à \\(\\frac{\\sqrt4}{2}\\)). Simple et infaillible.'
      }
    ]
  },

  'meca-vecteurs': {
    id: 'meca-vecteurs',
    matiere: 'Mécanique',
    chapitre: 'Vecteurs',
    description: 'Composantes, norme, produits scalaire, vectoriel et mixte',
    resume: {
      sections: [
        {
          titre: 'Composantes et norme',
          formule: '\\vec{v} = v_x\\,\\vec{i} + v_y\\,\\vec{j} + v_z\\,\\vec{k}',
          contenu: 'Un vecteur a une direction, un sens et une norme (longueur).\n\nNorme :\n\\[ \\|\\vec{v}\\| = \\sqrt{v_x^2 + v_y^2 + v_z^2} \\]\n\nVecteur unitaire (norme 1) : \\(\\hat{v} = \\dfrac{\\vec{v}}{\\|\\vec{v}\\|}\\).\n\nEn 2D, à partir d\'une norme et d\'un angle : \\(v_x = v\\cos\\theta\\), \\(v_y = v\\sin\\theta\\).'
        },
        {
          titre: 'Opérations de base',
          formule: '\\vec{a} + \\vec{b} = (a_x+b_x,\\; a_y+b_y,\\; a_z+b_z)',
          contenu: 'Addition et multiplication par un scalaire se font composante par composante :\n\\[ \\lambda\\vec{a} = (\\lambda a_x,\\; \\lambda a_y,\\; \\lambda a_z) \\]\n\nGéométriquement, l\'addition suit la règle du parallélogramme (on enchaîne les vecteurs queue-tête).'
        },
        {
          titre: 'Produit scalaire',
          formule: '\\vec{u}\\cdot\\vec{v} = u_x v_x + u_y v_y + u_z v_z = \\|\\vec{u}\\|\\,\\|\\vec{v}\\|\\cos\\theta',
          contenu: 'Le résultat est un SCALAIRE (un nombre).\n\n• Commutatif : \\(\\vec{u}\\cdot\\vec{v} = \\vec{v}\\cdot\\vec{u}\\)\n• \\(\\vec{u}\\cdot\\vec{u} = \\|\\vec{u}\\|^2\\)\n• Orthogonalité : \\(\\vec{u}\\cdot\\vec{v} = 0 \\iff \\vec{u}\\perp\\vec{v}\\)\n\nSert à calculer un angle : \\(\\cos\\theta = \\dfrac{\\vec{u}\\cdot\\vec{v}}{\\|\\vec{u}\\|\\,\\|\\vec{v}\\|}\\)'
        },
        {
          titre: 'Projection',
          formule: '\\text{proj}_{\\vec{v}}\\,\\vec{u} = \\frac{\\vec{u}\\cdot\\vec{v}}{\\|\\vec{v}\\|^2}\\,\\vec{v}',
          contenu: 'La projection de \\(\\vec{u}\\) sur \\(\\vec{v}\\) donne la « part » de \\(\\vec{u}\\) dans la direction de \\(\\vec{v}\\).\n\nCosinus directeurs (orientation dans l\'espace) :\n\\[ \\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1 \\]'
        },
        {
          titre: 'Produit vectoriel',
          formule: '\\vec{u}\\wedge\\vec{v} = \\begin{vmatrix} \\vec{i} & \\vec{j} & \\vec{k} \\\\ u_x & u_y & u_z \\\\ v_x & v_y & v_z \\end{vmatrix}',
          contenu: 'Le résultat est un VECTEUR, perpendiculaire à \\(\\vec{u}\\) et \\(\\vec{v}\\) (règle de la main droite).\n\n• Norme : \\(\\|\\vec{u}\\wedge\\vec{v}\\| = \\|\\vec{u}\\|\\,\\|\\vec{v}\\|\\,|\\sin\\theta|\\) = aire du parallélogramme.\n• Anti-commutatif : \\(\\vec{u}\\wedge\\vec{v} = -\\,\\vec{v}\\wedge\\vec{u}\\)\n• Colinéarité : \\(\\vec{u}\\wedge\\vec{v} = \\vec{0} \\iff \\vec{u}\\parallel\\vec{v}\\)\n\nBase : \\(\\vec{i}\\wedge\\vec{j} = \\vec{k}\\), \\(\\vec{j}\\wedge\\vec{k} = \\vec{i}\\), \\(\\vec{k}\\wedge\\vec{i} = \\vec{j}\\).'
        },
        {
          titre: 'Produit mixte',
          formule: '\\vec{u}\\cdot(\\vec{v}\\wedge\\vec{w}) = \\begin{vmatrix} u_x & u_y & u_z \\\\ v_x & v_y & v_z \\\\ w_x & w_y & w_z \\end{vmatrix}',
          contenu: 'Le résultat est un scalaire = volume (signé) du parallélépipède formé par les trois vecteurs.\n\nInvariant par permutation circulaire :\n\\[ \\vec{u}\\cdot(\\vec{v}\\wedge\\vec{w}) = \\vec{v}\\cdot(\\vec{w}\\wedge\\vec{u}) = \\vec{w}\\cdot(\\vec{u}\\wedge\\vec{v}) \\]\n\nSi le produit mixte est nul, les trois vecteurs sont coplanaires.'
        }
      ]
    },
    methodes: [
      {
        titre: 'Calculer l\'angle entre deux vecteurs',
        contenu: 'On passe par le produit scalaire.\n\nExemple : \\(\\vec{a} = (1,2,2)\\), \\(\\vec{b} = (3,0,4)\\).\n\nProduit scalaire :\n\\[ \\vec{a}\\cdot\\vec{b} = 1{\\cdot}3 + 2{\\cdot}0 + 2{\\cdot}4 = 11 \\]\n\nNormes : \\(\\|\\vec{a}\\| = 3\\), \\(\\|\\vec{b}\\| = 5\\).\n\nAngle :\n\\[ \\cos\\theta = \\frac{11}{3\\times 5} = 0{,}733 \\Rightarrow \\theta \\approx 42{,}8° \\]'
      },
      {
        titre: 'Trouver un vecteur normal à un plan',
        contenu: 'Le produit vectoriel de deux vecteurs du plan donne un vecteur normal.\n\nExemple : \\(\\vec{a} = (1,2,0)\\), \\(\\vec{b} = (0,1,1)\\).\n\\[ \\vec{n} = \\vec{a}\\wedge\\vec{b} = \\begin{vmatrix} \\vec{i} & \\vec{j} & \\vec{k} \\\\ 1 & 2 & 0 \\\\ 0 & 1 & 1 \\end{vmatrix} \\]\n\\[ \\vec{n} = (2{\\cdot}1 - 0{\\cdot}1,\\; 0{\\cdot}0 - 1{\\cdot}1,\\; 1{\\cdot}1 - 2{\\cdot}0) = (2,-1,1) \\]\n\nVérifier : \\(\\vec{n}\\cdot\\vec{a} = 0\\) et \\(\\vec{n}\\cdot\\vec{b} = 0\\).'
      },
      {
        titre: 'Mémo : scalaire vs vectoriel',
        contenu: 'Ne pas confondre les deux produits :\n\n• Produit scalaire \\(\\vec{u}\\cdot\\vec{v}\\) → un NOMBRE, avec \\(\\cos\\theta\\). Sert aux angles, au travail d\'une force, à l\'orthogonalité.\n• Produit vectoriel \\(\\vec{u}\\wedge\\vec{v}\\) → un VECTEUR, avec \\(\\sin\\theta\\). Sert aux normales, aux moments, aux aires.\n\nMoyen mnémo : sCalaire = Cos, veCtoriel ⟂ (perpendiculaire, sin).'
      },
      {
        titre: '⚠️ Pièges sur les vecteurs',
        contenu: '• Le produit vectoriel n\'est PAS commutatif : \\(\\vec{u}\\wedge\\vec{v} = -\\vec{v}\\wedge\\vec{u}\\).\n• \\(\\vec{u}\\cdot\\vec{v}\\) donne un scalaire, \\(\\vec{u}\\wedge\\vec{v}\\) un vecteur : ne pas mélanger.\n• La règle de Sarrus pour le produit mixte ne marche qu\'en 3×3.\n• Toujours normaliser (\\(\\hat{v} = \\vec{v}/\\|\\vec{v}\\|\\)) quand on a besoin d\'une direction unitaire.'
      }
    ],
    quiz: [
      {
        id: 'vec-q1',
        question: 'La norme de \\(\\vec{v} = (3, 4, 0)\\) vaut :',
        options: ['5', '7', '\\(\\sqrt{7}\\)', '12'],
        reponse: 0,
        explication: '\\(\\|\\vec{v}\\| = \\sqrt{3^2+4^2+0^2} = \\sqrt{25} = 5\\).'
      },
      {
        id: 'vec-q2',
        question: 'Le produit scalaire \\((1,2,2)\\cdot(3,0,4)\\) vaut :',
        options: ['11', '14', '9', '0'],
        reponse: 0,
        explication: '\\(1{\\cdot}3 + 2{\\cdot}0 + 2{\\cdot}4 = 3 + 0 + 8 = 11\\).'
      },
      {
        id: 'vec-q3',
        question: 'Deux vecteurs sont orthogonaux si et seulement si :',
        options: ['\\(\\vec{u}\\cdot\\vec{v} = 0\\)', '\\(\\vec{u}\\wedge\\vec{v} = 0\\)', '\\(\\|\\vec{u}\\| = \\|\\vec{v}\\|\\)', '\\(\\vec{u} = \\vec{v}\\)'],
        reponse: 0,
        explication: 'Produit scalaire nul ⟺ \\(\\cos\\theta = 0\\) ⟺ angle de 90°.'
      },
      {
        id: 'vec-q4',
        question: 'Le résultat d\'un produit vectoriel est :',
        options: ['Un vecteur', 'Un scalaire', 'Un angle', 'Une matrice'],
        reponse: 0,
        explication: '\\(\\vec{u}\\wedge\\vec{v}\\) est un vecteur perpendiculaire au plan de \\(\\vec{u}\\) et \\(\\vec{v}\\).'
      },
      {
        id: 'vec-q5',
        question: 'Que vaut \\(\\vec{i}\\wedge\\vec{j}\\) ?',
        options: ['\\(\\vec{k}\\)', '\\(-\\vec{k}\\)', '\\(\\vec{i}\\)', '\\(0\\)'],
        reponse: 0,
        explication: 'Base directe : \\(\\vec{i}\\wedge\\vec{j} = \\vec{k}\\) (règle de la main droite).'
      },
      {
        id: 'vec-q6',
        question: 'La norme \\(\\|\\vec{u}\\wedge\\vec{v}\\|\\) représente :',
        options: [
          'L\'aire du parallélogramme formé par \\(\\vec{u}\\) et \\(\\vec{v}\\)',
          'Le volume du parallélépipède',
          'La projection de \\(\\vec{u}\\) sur \\(\\vec{v}\\)',
          'L\'angle entre les vecteurs'
        ],
        reponse: 0,
        explication: '\\(\\|\\vec{u}\\wedge\\vec{v}\\| = \\|\\vec{u}\\|\\,\\|\\vec{v}\\|\\,|\\sin\\theta|\\) = aire du parallélogramme.'
      },
      {
        id: 'vec-q7',
        question: 'Si \\(\\vec{u}\\wedge\\vec{v} = \\vec{0}\\) (vecteurs non nuls), alors ils sont :',
        options: ['Colinéaires', 'Orthogonaux', 'Unitaires', 'Égaux'],
        reponse: 0,
        explication: 'Produit vectoriel nul ⟺ \\(\\sin\\theta = 0\\) ⟺ vecteurs parallèles (colinéaires).'
      },
      {
        id: 'vec-q8',
        question: 'Le produit mixte \\(\\vec{u}\\cdot(\\vec{v}\\wedge\\vec{w})\\) donne :',
        options: ['Le volume du parallélépipède', 'Un vecteur normal', 'L\'aire d\'un triangle', 'Un angle'],
        reponse: 0,
        explication: 'C\'est un scalaire égal au volume (signé) du parallélépipède formé par les 3 vecteurs.'
      },
      {
        id: 'vec-q9',
        question: 'Un vecteur unitaire dans la direction de \\(\\vec{v}\\) s\'obtient par :',
        options: ['\\(\\vec{v}/\\|\\vec{v}\\|\\)', '\\(\\vec{v}\\cdot\\|\\vec{v}\\|\\)', '\\(\\|\\vec{v}\\|/\\vec{v}\\)', '\\(\\vec{v}^2\\)'],
        reponse: 0,
        explication: 'On divise le vecteur par sa norme : \\(\\hat{v} = \\vec{v}/\\|\\vec{v}\\|\\), de norme 1.'
      },
      {
        id: 'vec-q10',
        question: 'Le produit vectoriel est :',
        options: ['Anti-commutatif', 'Commutatif', 'Toujours nul', 'Un scalaire'],
        reponse: 0,
        explication: '\\(\\vec{u}\\wedge\\vec{v} = -\\,\\vec{v}\\wedge\\vec{u}\\) : inverser l\'ordre change le signe.'
      }
    ]
  },

  'meca-cinematique': {
    id: 'meca-cinematique',
    matiere: 'Mécanique',
    chapitre: 'Cinématique du point',
    description: 'Position, vitesse, accélération et mouvement des projectiles',
    resume: {
      sections: [
        {
          titre: 'Position, vitesse, accélération',
          formule: '\\vec{v}(t) = \\frac{d\\vec{r}}{dt} \\qquad \\vec{a}(t) = \\frac{d\\vec{v}}{dt} = \\frac{d^2\\vec{r}}{dt^2}',
          contenu: 'La vitesse est la dérivée de la position ; l\'accélération est la dérivée de la vitesse.\n\nInversement, on intègre pour remonter :\n\\[ \\vec{a} \\xrightarrow{\\int dt} \\vec{v} \\xrightarrow{\\int dt} \\vec{r} \\]\n\nLe vecteur vitesse est toujours tangent à la trajectoire.'
        },
        {
          titre: 'Décomposition de l\'accélération',
          formule: '\\vec{a} = \\vec{a}_t + \\vec{a}_n',
          contenu: 'Le long d\'une trajectoire courbe :\n• Composante tangentielle (change la norme de la vitesse) :\n\\[ a_t = \\frac{dv}{dt} \\]\n• Composante normale / centripète (change la direction) :\n\\[ a_n = \\frac{v^2}{R} \\]\noù \\(R\\) est le rayon de courbure.\n\n⚠️ Vitesse constante ≠ accélération nulle (mouvement circulaire uniforme : \\(a_t = 0\\) mais \\(a_n \\neq 0\\)).'
        },
        {
          titre: 'Équations du mouvement uniformément accéléré',
          formule: '\\vec{r}(t) = \\vec{r}_0 + \\vec{v}_0\\,t + \\tfrac{1}{2}\\vec{a}\\,t^2',
          contenu: 'Quand \\(\\vec{a}\\) est constante :\n\\[ \\vec{v}(t) = \\vec{v}_0 + \\vec{a}\\,t \\]\n\nC\'est le résultat de l\'intégration de \\(\\vec{a} = \\text{cste}\\) avec les conditions initiales \\(\\vec{r}_0\\) et \\(\\vec{v}_0\\).'
        },
        {
          titre: 'Mouvement d\'un projectile',
          schema: 'projectile',
          formule: '\\begin{cases} x(t) = v_0\\cos\\theta\\cdot t \\\\ y(t) = -\\tfrac{1}{2}g\\,t^2 + v_0\\sin\\theta\\cdot t + h \\end{cases}',
          contenu: 'Seul le poids agit → \\(a_x = 0\\), \\(a_y = -g\\).\n\nLe mouvement = MRU horizontal + mouvement uniformément accéléré vertical.\n\nConditions initiales : \\(v_x(0) = v_0\\cos\\theta\\), \\(v_y(0) = v_0\\sin\\theta\\).'
        },
        {
          titre: 'Trajectoire et hauteur max',
          formule: 'y = -\\frac{g}{2v_0^2\\cos^2\\theta}\\,x^2 + \\tan\\theta\\cdot x + h',
          contenu: 'En éliminant \\(t\\) entre \\(x(t)\\) et \\(y(t)\\), on obtient une parabole (\\(y = ax^2+bx+c\\) avec \\(a<0\\)).\n\nLa hauteur maximale est atteinte quand \\(v_y = 0\\), soit à \\(t_1 = \\dfrac{v_0\\sin\\theta}{g}\\) :\n\\[ y_{\\max} = \\frac{v_0^2\\sin^2\\theta}{2g} + h \\]'
        },
        {
          titre: 'Vitesse finale (théorème de l\'énergie)',
          formule: 'v^2 = v_0^2 + 2g(h - y)',
          contenu: 'À l\'impact (\\(y = 0\\)) : \\(v = \\sqrt{v_0^2 + 2gh}\\).\n\nCette relation lie directement la vitesse à l\'altitude, sans passer par le temps — pratique quand on ne cherche pas la durée.'
        }
      ]
    },
    methodes: [
      {
        titre: 'Passer de a(t) à v(t) puis r(t)',
        contenu: 'On intègre successivement, en fixant chaque constante avec les conditions initiales.\n\nExemple : chute libre \\(\\vec{a} = -g\\,\\vec{j}\\).\n\\[ \\vec{v}(t) = \\vec{v}_0 - g t\\,\\vec{j} \\]\n\\[ \\vec{r}(t) = \\vec{r}_0 + \\vec{v}_0 t - \\tfrac{1}{2}g t^2\\,\\vec{j} \\]\n\nNe jamais oublier la constante d\'intégration = valeur initiale.'
      },
      {
        titre: 'Méthode complète d\'un tir de projectile',
        contenu: '1. Projeter la 2e loi de Newton : \\(a_x = 0\\), \\(a_y = -g\\).\n2. Intégrer pour \\(v_x, v_y\\) avec \\(v_0\\cos\\theta\\), \\(v_0\\sin\\theta\\).\n3. Intégrer pour \\(x(t), y(t)\\) avec la position initiale.\n4. Éliminer \\(t\\) pour la trajectoire \\(y(x)\\).\n5. \\(v_y = 0\\) → hauteur max ; \\(y = 0\\) → portée.'
      },
      {
        titre: 'Trouver la portée',
        contenu: 'La portée correspond à \\(y(t) = 0\\) (retour au sol). On résout l\'équation du 2nd degré :\n\\[ -\\tfrac{1}{2}g t^2 + v_0\\sin\\theta\\cdot t + h = 0 \\]\n\nOn garde la racine positive \\(t_2\\), puis :\n\\[ \\text{portée} = v_0\\cos\\theta \\cdot t_2 \\]'
      },
      {
        titre: '⚠️ Pièges en cinématique',
        contenu: '• Vitesse constante en direction qui change (cercle) ⟹ accélération non nulle (centripète \\(v^2/R\\)).\n• Bien séparer les axes : le mouvement horizontal et vertical sont indépendants.\n• Tenir compte de la hauteur initiale \\(h\\) si le tir part d\'une hauteur.\n• Le vecteur vitesse est tangent à la trajectoire, l\'accélération pointe « vers l\'intérieur » de la courbe.'
      }
    ],
    quiz: [
      {
        id: 'cin-q1',
        question: 'La vitesse est la dérivée de :',
        options: ['La position', 'L\'accélération', 'La force', 'Le temps'],
        reponse: 0,
        explication: '\\(\\vec{v} = d\\vec{r}/dt\\). L\'accélération est elle la dérivée de la vitesse.'
      },
      {
        id: 'cin-q2',
        question: 'En mouvement circulaire uniforme (vitesse constante en norme) :',
        options: [
          'L\'accélération est non nulle (centripète)',
          'L\'accélération est nulle',
          'La vitesse est nulle',
          'Il n\'y a pas de force'
        ],
        reponse: 0,
        explication: 'La direction change donc \\(a_n = v^2/R \\neq 0\\), même si la norme de \\(v\\) est constante.'
      },
      {
        id: 'cin-q3',
        question: 'L\'accélération centripète vaut :',
        options: ['\\(v^2/R\\)', '\\(v/R\\)', '\\(vR\\)', '\\(v^2 R\\)'],
        reponse: 0,
        explication: 'Composante normale : \\(a_n = v^2/R\\), dirigée vers le centre de courbure.'
      },
      {
        id: 'cin-q4',
        question: 'Pour un projectile (sans frottement), l\'accélération horizontale \\(a_x\\) vaut :',
        options: ['0', '\\(-g\\)', '\\(g\\)', '\\(v_0\\)'],
        reponse: 0,
        explication: 'Seul le poids agit (vertical) → \\(a_x = 0\\), le mouvement horizontal est uniforme.'
      },
      {
        id: 'cin-q5',
        question: 'La hauteur maximale d\'un projectile est atteinte quand :',
        options: ['\\(v_y = 0\\)', '\\(v_x = 0\\)', '\\(t = 0\\)', '\\(y = 0\\)'],
        reponse: 0,
        explication: 'Au sommet, la composante verticale de la vitesse s\'annule : \\(v_y = 0\\).'
      },
      {
        id: 'cin-q6',
        question: 'La trajectoire d\'un projectile est :',
        options: ['Une parabole', 'Une droite', 'Un cercle', 'Une hyperbole'],
        reponse: 0,
        explication: 'En éliminant \\(t\\), on obtient \\(y = ax^2+bx+c\\) avec \\(a<0\\) : une parabole.'
      },
      {
        id: 'cin-q7',
        question: 'Un objet lâché sans vitesse depuis une hauteur \\(h\\) arrive au sol à la vitesse :',
        options: ['\\(\\sqrt{2gh}\\)', '\\(2gh\\)', '\\(gh\\)', '\\(\\sqrt{gh}\\)'],
        reponse: 0,
        explication: '\\(v^2 = v_0^2 + 2gh\\) avec \\(v_0 = 0\\) donne \\(v = \\sqrt{2gh}\\).'
      },
      {
        id: 'cin-q8',
        question: 'Pour passer de l\'accélération à la vitesse, on :',
        options: ['Intègre par rapport au temps', 'Dérive par rapport au temps', 'Multiplie par t', 'Divise par la masse'],
        reponse: 0,
        explication: '\\(\\vec{v} = \\int \\vec{a}\\,dt\\) (+ constante = vitesse initiale).'
      },
      {
        id: 'cin-q9',
        question: 'La composante tangentielle de l\'accélération \\(a_t = dv/dt\\) traduit :',
        options: [
          'Le changement de norme de la vitesse',
          'Le changement de direction',
          'La force centripète',
          'Le rayon de courbure'
        ],
        reponse: 0,
        explication: '\\(a_t\\) accélère/ralentit le mobile ; \\(a_n\\) change sa direction.'
      },
      {
        id: 'cin-q10',
        question: 'Le vecteur vitesse est toujours :',
        options: ['Tangent à la trajectoire', 'Normal à la trajectoire', 'Vertical', 'Constant'],
        reponse: 0,
        explication: 'Par définition \\(\\vec{v} = d\\vec{r}/dt\\) est tangent au chemin parcouru.'
      }
    ]
  },

  'meca-dynamique': {
    id: 'meca-dynamique',
    matiere: 'Mécanique',
    chapitre: 'Dynamique du point',
    description: 'Forces, lois de Newton et frottement',
    resume: {
      sections: [
        {
          titre: 'Les forces classiques',
          contenu: 'Une force est un vecteur (en Newtons, N).\n\n• Poids : \\(\\vec{P} = m\\vec{g}\\) (vertical, vers le bas, \\(g \\approx 9{,}81\\) m/s²)\n• Force de rappel d\'un ressort (Hooke) : \\(\\vec{F}_s = -k\\vec{x}\\)\n• Force normale \\(\\vec{N}\\) : perpendiculaire à la surface de contact\n• Tension \\(\\vec{T}\\) : le long d\'un fil, une corde ne fait que tirer\n• Frottement \\(\\vec{f}\\) : opposé au mouvement relatif'
        },
        {
          titre: '1re loi de Newton (inertie)',
          formule: '\\sum \\vec{F} = \\vec{0} \\;\\Rightarrow\\; \\vec{a} = \\vec{0}',
          contenu: 'Si la somme des forces est nulle, l\'objet est au repos ou en mouvement rectiligne uniforme (vitesse constante).\n\nC\'est le cas de l\'équilibre statique.'
        },
        {
          titre: '2e loi de Newton (PFD)',
          formule: '\\sum \\vec{F} = m\\,\\vec{a}',
          contenu: 'Le principe fondamental de la dynamique : la somme des forces égale masse × accélération.\n\nOn la projette sur les axes :\n\\[ \\sum F_x = m a_x, \\qquad \\sum F_y = m a_y \\]'
        },
        {
          titre: '3e loi de Newton (action-réaction)',
          formule: '\\vec{F}_{A\\to B} = -\\,\\vec{F}_{B\\to A}',
          contenu: 'Toute action entraîne une réaction égale et opposée.\n\n⚠️ Les deux forces s\'exercent sur des objets DIFFÉRENTS (elles ne se compensent donc pas sur un même objet).'
        },
        {
          titre: 'Frottement (Coulomb-Morin)',
          formule: 'f_s \\leq \\mu_s N \\qquad f_k = \\mu_k N',
          contenu: '• Frottement statique : \\(f_s \\leq \\mu_s N\\). S\'ajuste pour empêcher le mouvement, jusqu\'à un maximum \\(\\mu_s N\\) (glissement imminent).\n• Frottement cinétique : \\(f_k = \\mu_k N\\), quand l\'objet glisse.\n\nEn général \\(\\mu_k < \\mu_s\\). Le frottement est proportionnel à \\(N\\), indépendant de la surface apparente et de la vitesse.'
        },
        {
          titre: 'Bloc sur plan incliné',
          schema: 'plan_incline',
          formule: 'a = g(\\sin\\theta - \\mu_k\\cos\\theta)',
          contenu: 'En projetant le poids sur le plan incliné d\'angle \\(\\theta\\) :\n• selon le plan : \\(P_x = mg\\sin\\theta\\)\n• perpendiculaire : \\(P_y = mg\\cos\\theta\\), d\'où \\(N = mg\\cos\\theta\\)\n\nLe glissement débute quand \\(\\tan\\theta = \\mu_s\\), soit \\(\\theta = \\arctan(\\mu_s)\\).'
        }
      ]
    },
    methodes: [
      {
        titre: 'Méthode de résolution (PFD)',
        contenu: '1. Faire un schéma centré sur l\'objet (diagramme des forces).\n2. Identifier TOUTES les forces (poids, normale, frottement, tension, ressort...).\n3. Choisir un repère adapté (souvent incliné selon le mouvement).\n4. Décomposer chaque force selon les axes.\n5. Appliquer \\(\\sum F_x = m a_x\\) et \\(\\sum F_y = m a_y\\).\n6. Résoudre pour les inconnues.'
      },
      {
        titre: 'Bloc qui glisse sur un plan incliné',
        contenu: 'Repère : axe x le long du plan, axe y perpendiculaire.\n\nÉquilibre selon y :\n\\[ N - mg\\cos\\theta = 0 \\Rightarrow N = mg\\cos\\theta \\]\n\n2e loi selon x (avec frottement \\(f_k = \\mu_k N\\)) :\n\\[ mg\\sin\\theta - \\mu_k mg\\cos\\theta = ma \\]\n\nD\'où, en simplifiant par \\(m\\) :\n\\[ a = g(\\sin\\theta - \\mu_k\\cos\\theta) \\]'
      },
      {
        titre: 'Trouver l\'angle de glissement (statique)',
        contenu: 'Au glissement imminent, le frottement statique atteint son maximum \\(f_s = \\mu_s N\\).\n\nÀ l\'équilibre sur le plan incliné :\n\\[ f_s = mg\\sin\\theta, \\qquad N = mg\\cos\\theta \\]\n\nEn divisant :\n\\[ \\frac{f_s}{N} = \\tan\\theta = \\mu_s \\Rightarrow \\theta = \\arctan(\\mu_s) \\]'
      },
      {
        titre: '⚠️ Pièges en dynamique',
        contenu: '• Action et réaction s\'appliquent sur des objets différents → ne se compensent jamais sur le même corps.\n• Le frottement statique n\'est PAS toujours \\(\\mu_s N\\) : c\'est une inégalité (\\(\\leq\\)) sauf au glissement imminent.\n• Choisir un repère incliné simplifie énormément les calculs sur un plan incliné.\n• La force normale n\'est pas toujours égale à \\(mg\\) (sur un plan incliné, \\(N = mg\\cos\\theta\\)).'
      }
    ],
    quiz: [
      {
        id: 'dyn-q1',
        question: 'Le principe fondamental de la dynamique s\'écrit :',
        options: ['\\(\\sum\\vec{F} = m\\vec{a}\\)', '\\(\\sum\\vec{F} = \\vec{0}\\)', '\\(\\vec{F} = -k\\vec{x}\\)', '\\(\\vec{P} = m\\vec{g}\\)'],
        reponse: 0,
        explication: '2e loi de Newton : la somme des forces = masse × accélération.'
      },
      {
        id: 'dyn-q2',
        question: 'Si \\(\\sum\\vec{F} = \\vec{0}\\), alors l\'objet :',
        options: [
          'Est au repos ou en MRU',
          'Accélère',
          'S\'arrête forcément',
          'Tourne en rond'
        ],
        reponse: 0,
        explication: '1re loi (inertie) : force nette nulle ⟹ vitesse constante (repos ou rectiligne uniforme).'
      },
      {
        id: 'dyn-q3',
        question: 'La force normale est toujours :',
        options: [
          'Perpendiculaire à la surface',
          'Égale au poids',
          'Verticale',
          'Opposée au mouvement'
        ],
        reponse: 0,
        explication: '\\(\\vec{N}\\) est perpendiculaire à la surface de contact (pas forcément verticale ni égale à \\(mg\\)).'
      },
      {
        id: 'dyn-q4',
        question: 'Le frottement cinétique vaut :',
        options: ['\\(f_k = \\mu_k N\\)', '\\(f_k \\leq \\mu_k N\\)', '\\(f_k = \\mu_k mg\\)', '\\(f_k = \\mu_k / N\\)'],
        reponse: 0,
        explication: 'Quand l\'objet glisse : \\(f_k = \\mu_k N\\), proportionnel à la force normale.'
      },
      {
        id: 'dyn-q5',
        question: 'Sur un plan incliné d\'angle \\(\\theta\\), la force normale vaut :',
        options: ['\\(mg\\cos\\theta\\)', '\\(mg\\sin\\theta\\)', '\\(mg\\)', '\\(mg\\tan\\theta\\)'],
        reponse: 0,
        explication: 'L\'équilibre perpendiculaire au plan donne \\(N = mg\\cos\\theta\\).'
      },
      {
        id: 'dyn-q6',
        question: 'L\'accélération d\'un bloc glissant sur un plan incliné (frottement \\(\\mu_k\\)) est :',
        options: [
          '\\(g(\\sin\\theta - \\mu_k\\cos\\theta)\\)',
          '\\(g\\sin\\theta\\)',
          '\\(g\\cos\\theta\\)',
          '\\(\\mu_k g\\)'
        ],
        reponse: 0,
        explication: 'PFD selon le plan : \\(a = g(\\sin\\theta - \\mu_k\\cos\\theta)\\).'
      },
      {
        id: 'dyn-q7',
        question: 'Les forces d\'action-réaction (3e loi) :',
        options: [
          's\'exercent sur deux objets différents',
          's\'exercent sur le même objet',
          'sont dans le même sens',
          's\'annulent mutuellement sur un corps'
        ],
        reponse: 0,
        explication: 'Égales et opposées, mais sur des objets DIFFÉRENTS — elles ne se compensent donc pas.'
      },
      {
        id: 'dyn-q8',
        question: 'L\'angle de glissement imminent sur un plan incliné vérifie :',
        options: ['\\(\\tan\\theta = \\mu_s\\)', '\\(\\sin\\theta = \\mu_s\\)', '\\(\\cos\\theta = \\mu_s\\)', '\\(\\theta = \\mu_s\\)'],
        reponse: 0,
        explication: 'À l\'équilibre limite : \\(f_s/N = \\tan\\theta = \\mu_s\\), donc \\(\\theta = \\arctan(\\mu_s)\\).'
      },
      {
        id: 'dyn-q9',
        question: 'La force de rappel d\'un ressort (loi de Hooke) est :',
        options: ['\\(\\vec{F} = -k\\vec{x}\\)', '\\(\\vec{F} = k\\vec{x}\\)', '\\(\\vec{F} = -kx^2\\)', '\\(\\vec{F} = m\\vec{a}\\)'],
        reponse: 0,
        explication: 'Le signe \\(-\\) indique que la force s\'oppose au déplacement par rapport à l\'équilibre.'
      },
      {
        id: 'dyn-q10',
        question: 'En général, les coefficients de frottement vérifient :',
        options: ['\\(\\mu_k < \\mu_s\\)', '\\(\\mu_k > \\mu_s\\)', '\\(\\mu_k = \\mu_s\\)', '\\(\\mu_k = 0\\)'],
        reponse: 0,
        explication: 'Le frottement en mouvement est plus faible qu\'au repos : \\(\\mu_k < \\mu_s\\).'
      }
    ]
  },

  'thermo-bases': {
    id: 'thermo-bases',
    matiere: 'Thermique',
    chapitre: 'Bases de la thermique',
    description: 'Température, chaleur, unités, énergie interne et premier principe',
    resume: {
      sections: [
        {
          titre: 'Température et chaleur',
          contenu: 'La thermique étudie comment la chaleur se déplace d\'un endroit à un autre.\n\n• Température : image ponctuelle de l\'énergie cinétique d\'agitation des particules.\n• Chaleur : énergie liée à cette agitation microscopique. Elle peut être produite, transportée, transférée ou utilisée.\n\nUn transfert thermique a lieu dès qu\'il existe une différence de température, toujours du chaud vers le froid.'
        },
        {
          titre: 'Échelles de température',
          formule: 'T_K = T_C + 273{,}15 \\qquad T_F = 1{,}8\\,T_C + 32',
          contenu: 'Trois échelles :\n• Celsius (°C) · Kelvin (K) · Fahrenheit (°F)\n\nPoints de repère : fusion de l\'eau 0 °C = 273,15 K ; ébullition 100 °C = 373,15 K ; zéro absolu = 0 K = −273,15 °C.\n\n⚠️ Une hausse de 1 °C = une hausse de 1 K (même amplitude), mais ≠ 1 °F.'
        },
        {
          titre: 'Énergie et puissance',
          formule: 'E = P \\times t',
          contenu: 'L\'énergie (Joules) = puissance (Watts) × temps (secondes).\n\nUnités équivalentes :\n• \\(1\\ \\text{J} = 1\\ \\text{W·s} = \\frac{1}{3600}\\ \\text{Wh}\\)\n• \\(1\\ \\text{BTU} = 1055{,}06\\ \\text{J}\\)'
        },
        {
          titre: 'Flux thermique',
          formule: '\\varphi = \\frac{Q}{t} \\quad (\\text{W}) \\qquad \\phi = \\frac{\\varphi}{S} \\quad (\\text{W/m}^2)',
          contenu: 'Le flux de chaleur \\(\\varphi\\) est la quantité de chaleur transférée par unité de temps (en Watts).\n\nLe flux surfacique (densité de flux) est la quantité de chaleur transférée à travers une unité de surface par unité de temps (W/m²).'
        },
        {
          titre: 'Chaleur sensible (énergie interne)',
          formule: '\\Delta U = m\\,C\\,\\Delta T',
          contenu: 'Pour un corps de masse \\(m\\), la variation d\'énergie interne lors d\'un changement de température :\n\\[ \\Delta U = m\\,C\\,\\Delta T \\]\n\n\\(C\\) est la chaleur massique (capacité thermique massique) en J/(kg·K) : quantité de chaleur pour élever 1 kg de 1 °C.\n\nExemple : eau \\(C = 4180\\) J/(kg·°C), huile \\(C = 2000\\) J/(kg·°C). À chauffage égal, l\'huile monte plus vite (C plus faible).'
        },
        {
          titre: 'Principes de la thermodynamique',
          formule: '\\Delta E_{tot} = Q + W',
          contenu: 'Principe 0 : deux systèmes en équilibre thermique avec un troisième le sont entre eux (base de la notion de température).\n\n1er principe (système fermé) : la variation d\'énergie totale est la somme de la chaleur \\(Q\\) et du travail \\(W\\) échangés.\n\nÉnergie totale d\'un corps : \\(E_{tot} = E_c + E_p + U\\) avec \\(E_c = \\tfrac{1}{2}mv^2\\), \\(E_p = mgz\\), \\(U\\) l\'énergie interne.'
        }
      ]
    },
    methodes: [
      {
        titre: 'Convertir une température',
        contenu: 'De Celsius vers Kelvin (le plus fréquent en thermique) :\n\\[ T_K = T_C + 273{,}15 \\]\n\nExemple : 80 °C = 80 + 273,15 = 353,15 K.\n\nVers Fahrenheit :\n\\[ T_F = 1{,}8\\,T_C + 32 \\]\n\n⚠️ Pour les FLUX et lois (Stefan-Boltzmann), toujours travailler en Kelvin.'
      },
      {
        titre: 'Calculer une quantité de chaleur sensible',
        contenu: 'On utilise \\(\\Delta U = m\\,C\\,\\Delta T\\).\n\nExemple : chauffer 1 kg d\'eau de 20 °C à 80 °C.\n\\[ \\Delta T = 80 - 20 = 60\\ \\text{°C (= 60 K)} \\]\n\\[ Q = 1 \\times 4180 \\times 60 = 250\\,800\\ \\text{J} \\approx 251\\ \\text{kJ} \\]\n\nNote : \\(\\Delta T\\) est identique en °C et en K, donc pas besoin de convertir ici.'
      },
      {
        titre: 'Comparer deux échauffements',
        contenu: 'À puissance de chauffe et masse égales, le temps pour atteindre une température dépend de \\(C\\).\n\nDe \\(Q = mC\\Delta T = P\\,t\\), on tire :\n\\[ t = \\frac{mC\\Delta T}{P} \\]\n\nPlus \\(C\\) est petit, plus l\'échauffement est rapide. L\'huile (\\(C=2000\\)) chauffe donc plus vite que l\'eau (\\(C=4180\\)).'
      },
      {
        titre: '⚠️ Pièges en thermique de base',
        contenu: '• Pour les lois de rayonnement, les températures DOIVENT être en Kelvin.\n• \\(\\Delta T\\) est le même en °C et en K (écart), mais une température absolue non.\n• Ne pas confondre énergie (J) et puissance/flux (W). \\(E = P \\times t\\).\n• La chaleur va toujours du chaud vers le froid spontanément.'
      }
    ],
    quiz: [
      {
        id: 'th-q1',
        question: '80 °C correspond à combien de Kelvin ?',
        options: ['353,15 K', '273,15 K', '80 K', '176 K'],
        reponse: 0,
        explication: '\\(T_K = T_C + 273{,}15 = 80 + 273{,}15 = 353{,}15\\) K.'
      },
      {
        id: 'th-q2',
        question: 'La chaleur se transfère spontanément :',
        options: ['Du chaud vers le froid', 'Du froid vers le chaud', 'Dans les deux sens', 'Seulement par contact'],
        reponse: 0,
        explication: 'Le transfert thermique se fait naturellement de la source chaude vers la source froide.'
      },
      {
        id: 'th-q3',
        question: 'La relation entre énergie, puissance et temps est :',
        options: ['\\(E = P \\times t\\)', '\\(E = P / t\\)', '\\(P = E \\times t\\)', '\\(E = P + t\\)'],
        reponse: 0,
        explication: 'Énergie (J) = Puissance (W) × temps (s).'
      },
      {
        id: 'th-q4',
        question: 'La chaleur sensible pour chauffer un corps est donnée par :',
        options: ['\\(\\Delta U = m\\,C\\,\\Delta T\\)', '\\(\\Delta U = m\\,g\\,z\\)', '\\(\\Delta U = \\tfrac{1}{2}mv^2\\)', '\\(\\Delta U = P\\,t\\)'],
        reponse: 0,
        explication: 'C\'est \\(\\Delta U = m\\,C\\,\\Delta T\\), avec \\(C\\) la chaleur massique.'
      },
      {
        id: 'th-q5',
        question: 'Quelle énergie pour chauffer 1 kg d\'eau (C=4180) de 20 à 80 °C ?',
        options: ['≈ 251 kJ', '≈ 84 kJ', '≈ 4,18 kJ', '≈ 1 200 kJ'],
        reponse: 0,
        explication: '\\(Q = 1 \\times 4180 \\times 60 = 250\\,800\\) J ≈ 251 kJ.'
      },
      {
        id: 'th-q6',
        question: 'Une hausse de 1 °C équivaut à une hausse de :',
        options: ['1 K', '273 K', '1,8 K', '32 K'],
        reponse: 0,
        explication: 'Celsius et Kelvin ont la même amplitude : +1 °C = +1 K (mais ≠ 1 °F).'
      },
      {
        id: 'th-q7',
        question: 'Le flux surfacique de chaleur s\'exprime en :',
        options: ['W/m²', 'W', 'J', 'K'],
        reponse: 0,
        explication: 'C\'est une quantité de chaleur par unité de surface et de temps : W/m².'
      },
      {
        id: 'th-q8',
        question: 'Le 1er principe (système fermé) s\'écrit :',
        options: ['\\(\\Delta E = Q + W\\)', '\\(\\Delta E = Q - W\\)', '\\(Q = m C \\Delta T\\)', '\\(E = Pt\\)'],
        reponse: 0,
        explication: 'La variation d\'énergie totale est la somme de la chaleur et du travail échangés.'
      },
      {
        id: 'th-q9',
        question: 'À chauffage et masse égaux, quel fluide monte le plus vite en température ?',
        options: [
          'Celui qui a la plus petite chaleur massique C',
          'Celui qui a la plus grande C',
          'Cela ne dépend pas de C',
          'Toujours l\'eau'
        ],
        reponse: 0,
        explication: '\\(t = mC\\Delta T / P\\) : plus \\(C\\) est petit, plus l\'échauffement est rapide.'
      },
      {
        id: 'th-q10',
        question: 'Le principe 0 de la thermodynamique concerne :',
        options: [
          'L\'équilibre thermique (transitivité)',
          'La conservation de l\'énergie',
          'L\'entropie',
          'Le rendement maximal'
        ],
        reponse: 0,
        explication: 'Deux systèmes en équilibre thermique avec un troisième le sont entre eux.'
      }
    ]
  },

  'thermo-modes': {
    id: 'thermo-modes',
    matiere: 'Thermique',
    chapitre: 'Modes de transfert',
    description: 'Conduction (Fourier), convection (Newton) et rayonnement (Stefan-Boltzmann)',
    resume: {
      sections: [
        {
          titre: 'Les trois modes',
          schema: 'modes_transfert',
          contenu: 'La chaleur se transfère selon trois mécanismes :\n\n• Conduction : de proche en proche dans un milieu matériel (chocs entre particules, électrons libres dans les métaux).\n• Convection : entre un fluide en mouvement et une surface (conduction + transport).\n• Rayonnement : par ondes électromagnétiques (photons), sans support matériel.'
        },
        {
          titre: 'Conduction — loi de Fourier',
          schema: 'mur_fourier',
          formule: '\\vec{\\varphi} = -k\\,S\\,\\vec{\\nabla} T \\quad\\Rightarrow\\quad \\varphi = k\\,S\\,\\frac{T_1 - T_2}{e}',
          contenu: 'Pour un mur plan d\'épaisseur \\(e\\) et de surface \\(S\\) :\n\\[ \\varphi = k\\,S\\,\\frac{T_1 - T_2}{e} \\]\n\n\\(k\\) : conductivité thermique du matériau (W·m⁻¹·K⁻¹).\n\nLe signe \\(-\\) (forme vectorielle) traduit que la chaleur va vers les températures décroissantes. Plus \\(k\\) est grand, plus le flux conductif est important.'
        },
        {
          titre: 'Convection — loi de Newton',
          formule: '\\varphi = h\\,S\\,(T_p - T_f)',
          contenu: '\\(\\varphi\\) : flux convectif (W) · \\(S\\) : surface d\'échange (m²)\n\\(T_p\\) : température de la paroi · \\(T_f\\) : température du fluide\n\\(h\\) : coefficient de convection (W·m⁻²·K⁻¹).\n\nLe coefficient \\(h\\) dépend de la nature du fluide, sa température, sa vitesse, et la géométrie de la surface.'
        },
        {
          titre: 'Convection naturelle vs forcée',
          contenu: '• Convection naturelle : le mouvement du fluide est dû à une différence de densité créée par l\'écart de température (fluide « calme »).\n\n• Convection forcée : le mouvement est imposé mécaniquement (ventilateur, pompe, compresseur...).\n\nLa convection forcée donne en général un coefficient \\(h\\) bien plus élevé.'
        },
        {
          titre: 'Rayonnement — Stefan-Boltzmann',
          formule: 'M = \\varepsilon\\,\\sigma\\,T^4',
          contenu: 'Tout corps à \\(T > 0\\) K émet un rayonnement thermique.\n\nÉmittance d\'une surface : \\(M = \\varepsilon\\,\\sigma\\,T^4\\)\n• \\(\\sigma = 5{,}67\\times10^{-8}\\) W·m⁻²·K⁻⁴ (constante de Stefan-Boltzmann)\n• \\(\\varepsilon\\) : émissivité (0 à 1 ; 1 pour un corps noir)\n• \\(T\\) en Kelvin (impératif !)\n\nThéorie de Planck-Einstein : \\(h\\nu = \\Delta E\\), \\(h = 6{,}6\\times10^{-34}\\) J·s.'
        },
        {
          titre: 'Flux radiatif net',
          formule: '\\varphi = \\varepsilon\\,\\sigma\\,S\\,(T_1^4 - T_2^4)',
          contenu: 'Flux net échangé entre une surface (\\(T_1\\)) et son environnement (\\(T_2\\)).\n\nOn l\'écrit souvent sous forme « linéarisée » avec un coefficient d\'échange radiatif \\(h_r\\) :\n\\[ \\varphi = h_r\\,S\\,(T_1 - T_2) \\]\nce qui permet de le traiter comme une convection.'
        }
      ]
    },
    methodes: [
      {
        titre: 'Calculer un flux de conduction (mur)',
        contenu: 'On applique Fourier en régime 1D.\n\nExemple : mur de four, \\(e = 0{,}15\\) m, \\(k = 1{,}7\\) W/m·K, \\(S = 1\\) m², \\(T_1 = 1400\\) K, \\(T_2 = 1150\\) K.\n\\[ \\varphi = k\\,S\\,\\frac{T_1 - T_2}{e} = 1{,}7 \\times 1 \\times \\frac{1400 - 1150}{0{,}15} \\]\n\\[ \\varphi = 1{,}7 \\times \\frac{250}{0{,}15} \\approx 2833\\ \\text{W} \\]'
      },
      {
        titre: 'Calculer un flux de convection',
        contenu: 'On applique la loi de Newton \\(\\varphi = h\\,S\\,(T_p - T_f)\\).\n\nExemple : paroi à \\(T_p = 60\\) °C, air à \\(T_f = 20\\) °C, \\(h = 10\\) W/m²·K, \\(S = 2\\) m².\n\\[ \\varphi = 10 \\times 2 \\times (60 - 20) = 800\\ \\text{W} \\]\n\nIci \\(\\Delta T\\) en °C = \\(\\Delta T\\) en K, donc pas de conversion nécessaire.'
      },
      {
        titre: 'Calculer un flux de rayonnement',
        contenu: 'On applique Stefan-Boltzmann avec les températures en KELVIN.\n\n\\[ \\varphi = \\varepsilon\\,\\sigma\\,S\\,(T_1^4 - T_2^4) \\]\n\n⚠️ Erreur classique : oublier de convertir en Kelvin. Comme les températures sont à la puissance 4, l\'écart °C/K change tout le résultat.\n\nPenser à \\(\\sigma = 5{,}67\\times10^{-8}\\).'
      },
      {
        titre: 'Identifier le mode dominant',
        contenu: 'Réflexes :\n• Transfert dans un solide / à travers un mur → conduction (Fourier).\n• Échange paroi ↔ fluide en mouvement (air, eau) → convection (Newton).\n• Échange à distance, dans le vide, ou très haute température → rayonnement (Stefan-Boltzmann).\n\nDans la réalité (ex : une maison), les trois coexistent souvent : convection + rayonnement entre une paroi et l\'air.'
      }
    ],
    quiz: [
      {
        id: 'tm-q1',
        question: 'La conduction se fait :',
        options: [
          'De proche en proche dans un milieu matériel',
          'Par un fluide en mouvement',
          'Par ondes électromagnétiques',
          'Uniquement dans le vide'
        ],
        reponse: 0,
        explication: 'Conduction = transmission par chocs entre particules (ou électrons libres dans les métaux).'
      },
      {
        id: 'tm-q2',
        question: 'La loi de Fourier (mur plan) s\'écrit :',
        options: [
          '\\(\\varphi = kS\\,\\dfrac{T_1-T_2}{e}\\)',
          '\\(\\varphi = hS(T_p-T_f)\\)',
          '\\(\\varphi = \\varepsilon\\sigma S T^4\\)',
          '\\(\\varphi = mC\\Delta T\\)'
        ],
        reponse: 0,
        explication: 'Conduction : le flux est proportionnel à \\(k\\), \\(S\\) et au gradient \\((T_1-T_2)/e\\).'
      },
      {
        id: 'tm-q3',
        question: 'Le coefficient \\(k\\) de la loi de Fourier représente :',
        options: ['La conductivité thermique', 'Le coefficient de convection', 'L\'émissivité', 'La chaleur massique'],
        reponse: 0,
        explication: '\\(k\\) est la conductivité thermique du matériau (W·m⁻¹·K⁻¹).'
      },
      {
        id: 'tm-q4',
        question: 'La convection est décrite par la loi de :',
        options: ['Newton', 'Fourier', 'Stefan-Boltzmann', 'Planck'],
        reponse: 0,
        explication: 'Loi de Newton : \\(\\varphi = hS(T_p - T_f)\\).'
      },
      {
        id: 'tm-q5',
        question: 'Quel est le flux conductif d\'un mur (k=1,7 ; S=1 ; e=0,15 ; ΔT=250 K) ?',
        options: ['≈ 2833 W', '≈ 425 W', '≈ 250 W', '≈ 1133 W'],
        reponse: 0,
        explication: '\\(\\varphi = 1{,}7 \\times 1 \\times 250/0{,}15 \\approx 2833\\) W.'
      },
      {
        id: 'tm-q6',
        question: 'Le rayonnement thermique :',
        options: [
          'Ne nécessite pas de support matériel',
          'Nécessite un solide',
          'Nécessite un fluide',
          'N\'existe qu\'au-dessus de 100 °C'
        ],
        reponse: 0,
        explication: 'Le rayonnement se propage par photons (ondes EM), même dans le vide.'
      },
      {
        id: 'tm-q7',
        question: 'La loi de Stefan-Boltzmann (émittance) est :',
        options: ['\\(M = \\varepsilon\\sigma T^4\\)', '\\(M = \\varepsilon\\sigma T\\)', '\\(M = hS\\Delta T\\)', '\\(M = kS\\Delta T/e\\)'],
        reponse: 0,
        explication: 'L\'émittance varie comme la puissance 4 de la température absolue.'
      },
      {
        id: 'tm-q8',
        question: 'Pour la loi de Stefan-Boltzmann, la température doit être en :',
        options: ['Kelvin', 'Celsius', 'Fahrenheit', 'Peu importe'],
        reponse: 0,
        explication: 'Toujours en Kelvin (température à la puissance 4 : l\'écart d\'échelle change tout).'
      },
      {
        id: 'tm-q9',
        question: 'En convection forcée, le mouvement du fluide est dû :',
        options: [
          'À un dispositif mécanique (ventilateur, pompe)',
          'À une différence de densité',
          'À la gravité seule',
          'Au rayonnement'
        ],
        reponse: 0,
        explication: 'Convection forcée = mouvement imposé mécaniquement ; naturelle = dû aux écarts de densité.'
      },
      {
        id: 'tm-q10',
        question: 'L\'émissivité \\(\\varepsilon\\) d\'un corps noir vaut :',
        options: ['1', '0', '5,67', '0,5'],
        reponse: 0,
        explication: 'Le corps noir est l\'émetteur parfait : \\(\\varepsilon = 1\\) (entre 0 et 1 pour un corps gris).'
      }
    ]
  },

  'thermo-confort': {
    id: 'thermo-confort',
    matiere: 'Thermique',
    chapitre: 'Confort thermique',
    description: 'Rappel : définition, facteurs et indicateurs du confort thermique',
    resume: {
      sections: [
        {
          titre: 'Définition',
          contenu: 'Le confort thermique est défini par la norme BS EN ISO 7730 comme « l\'état d\'esprit qui exprime la satisfaction d\'une personne vis-à-vis de l\'environnement thermique ».\n\nC\'est un état psychologique : la sensation d\'avoir trop chaud ou trop froid. Il ne dépend donc pas que de la température de l\'air.'
        },
        {
          titre: 'Facteurs environnementaux',
          contenu: 'Quatre paramètres physiques de l\'ambiance :\n\n• Température de l\'air\n• Température rayonnante moyenne : moyenne pondérée des températures des surfaces autour de l\'individu (murs, plafond, sol, vitrages), selon leur influence radiative\n• Humidité relative\n• Vitesse de l\'air'
        },
        {
          titre: 'Facteurs humains',
          contenu: 'Deux paramètres liés à la personne :\n\n• Métabolisme : production de chaleur du corps (≈ 100 W au repos pour 1 personne)\n• Vêtements : leur isolation thermique (le « clo »)\n\nLe confort résulte de l\'équilibre entre la chaleur produite par le corps et celle échangée avec l\'environnement.'
        },
        {
          titre: 'Indicateurs analytiques (ISO 7730)',
          contenu: '• PMV (Predicted Mean Vote) : indice prévisionnel de sensation thermique, sur une échelle de −3 (très froid) à 0 (neutre) à +3 (très chaud).\n\n• PPD (Predicted Percentage of Dissatisfied) : pourcentage de personnes insatisfaites en fonction du PMV.\n\nMême à la neutralité (PMV = 0), il reste un minimum d\'environ 5 % d\'insatisfaits.'
        },
        {
          titre: 'Indicateur réglementaire (RE 2020)',
          formule: 'DH = \\sum (T_i - T_{ref}) \\quad (\\text{°C·h})',
          contenu: 'Confort d\'été évalué par les Degrés-Heures (DH) d\'inconfort :\n\n\\(T_i\\) : température opérative intérieure\n\\(T_{ref}\\) : température de confort adaptatif (26 °C la nuit, 28 °C le jour)\n\nOn cumule, sur les heures où \\(T_i > T_{ref}\\), l\'écart de température. Plus le DH est élevé, plus le bâtiment est inconfortable en été.'
        }
      ]
    },
    methodes: [
      {
        titre: 'Distinguer les 6 facteurs du confort',
        contenu: 'Pour analyser une ambiance, lister systématiquement :\n\n4 facteurs d\'ambiance : température de l\'air, température rayonnante, humidité, vitesse de l\'air.\n2 facteurs humains : métabolisme (activité), habillement.\n\nUne même température d\'air peut être confortable ou non selon les 5 autres paramètres (ex : parois froides → inconfort malgré un air à 20 °C).'
      },
      {
        titre: 'Lire les indicateurs PMV / PPD',
        contenu: 'PMV : viser 0 (neutralité). Acceptable typiquement entre −0,5 et +0,5.\n\nPPD : découle du PMV ; le minimum est ~5 % (on ne satisfait jamais 100 % des personnes).\n\nEn été (RE 2020), surveiller les Degrés-Heures : ils quantifient la durée ET l\'intensité des dépassements de la température de confort.'
      }
    ]
  },

  'thermo-thermodynamique': {
    id: 'thermo-thermodynamique',
    matiere: 'Thermique',
    chapitre: 'Thermodynamique',
    description: 'Systèmes, variables d\'état, transformations, 1er principe, enthalpie et gaz parfait',
    resume: {
      sections: [
        {
          titre: 'Qu\'est-ce que la thermodynamique ?',
          contenu: 'Branche de la physique qui étudie les systèmes macroscopiques par une approche énergétique : relations entre chaleur, travail et énergie.\n\nDifférence avec les transferts de chaleur :\n• La thermodynamique ne s\'intéresse qu\'à l\'état initial et l\'état final (équilibre), pas au temps.\n• Les transferts thermiques décrivent comment et à quelle vitesse l\'énergie est échangée.'
        },
        {
          titre: 'Types de systèmes',
          contenu: 'On classe les systèmes selon leurs échanges avec l\'extérieur :\n\n• Système ouvert : échange matière ET énergie (ex : turbine). Aussi appelé « volume de contrôle ».\n• Système fermé : échange seulement de l\'énergie, masse constante (ex : piston scellé).\n• Système isolé : aucun échange (ni matière ni énergie), frontières étanches et adiabatiques (ex : thermos parfait).'
        },
        {
          titre: 'Variables d\'état',
          contenu: 'Un système est décrit par ses variables d\'état (T, P, V, ρ…), qui ont une valeur déterminée à l\'équilibre.\n\n• Extensives : proportionnelles à la quantité de matière, additives (masse, volume, énergie).\n• Intensives : indépendantes de la quantité (température, pression, masse volumique).\n• Spécifiques : extensive divisée par la masse (\\(X_{spé} = X/m\\)).\n\n⚠️ Le travail n\'est PAS une variable d\'état : il décrit une transformation, pas un état.'
        },
        {
          titre: 'Pression et température',
          formule: 'P = \\frac{F_n}{S} \\qquad T_K = T_C + 273{,}15',
          contenu: 'Pression = composante normale de la force par unité de surface.\nUnités : Pa (N/m²) ; \\(1\\ \\text{bar} = 10^5\\) Pa ; \\(1\\ \\text{atm} = 101\\,325\\) Pa.\n\nBaromètre : \\(P_{atm} = \\rho g H\\) · Manomètre : \\(P_{gaz} = \\rho g|H| + P_{atm}\\).\n\nTempérature : agitation des molécules. Échelles : \\(T_F = 1{,}8\\,T_C + 32\\), \\(T_R = 1{,}8\\,T_K\\).'
        },
        {
          titre: 'Transformations',
          contenu: 'Passage d\'un état d\'équilibre initial à un état final (au moins une variable varie).\n\nVocabulaire :\n• isobare : \\(P\\) constante\n• isochore : \\(V\\) constant\n• isotherme : \\(T\\) constante\n• adiabatique : aucun échange de chaleur (\\(Q = 0\\))\n\n• quasi-statique : suite continue d\'états d\'équilibre (très lente).\n• réversible : peut être parcourue en sens inverse. Adiabatique réversible = isentropique.'
        },
        {
          titre: 'Fonction d\'état',
          formule: '\\Delta X = X_f - X_i \\quad (\\text{indépendant du chemin})',
          contenu: 'La variation d\'une fonction d\'état ne dépend que des états initial et final, pas du chemin suivi.\n\n\\(U\\) (énergie interne) et \\(H\\) (enthalpie) sont des fonctions d\'état. Sur un cycle (état final = initial), leur variation est nulle.\n\n⚠️ \\(Q\\) et \\(W\\) ne sont PAS des fonctions d\'état (ils dépendent du chemin).'
        },
        {
          titre: '1er principe (système fermé)',
          formule: '\\Delta U = W + Q',
          contenu: 'L\'énergie totale \\(E = \\tfrac{1}{2}mv^2 + mgz + U\\). En négligeant \\(E_c\\) et \\(E_p\\) :\n\\[ \\Delta U = W + Q \\]\n\nConvention de signe : \\(+\\) si le système REÇOIT (chaleur ou travail), \\(-\\) s\'il CÈDE.\n\nTravail des pressions : \\(W = -\\int P\\,dV\\).\n\nSur un cycle : \\(\\Delta U_{cycle} = W_{cycle} + Q_{cycle} = 0\\).'
        },
        {
          titre: 'Enthalpie',
          formule: 'H = U + PV',
          contenu: 'À pression constante, le 1er principe donne \\(Q_P = \\Delta H\\).\n\nL\'enthalpie est une variable d\'état (en Joules) représentant l\'énergie d\'un fluide en circulation. Enthalpie spécifique : \\(h = H/m\\) (J/kg), lue dans les tables thermodynamiques.\n\n⚠️ La relation \\(Q_P = \\Delta H\\) n\'est valable qu\'à pression constante.'
        },
        {
          titre: 'Changement de phase (corps pur)',
          schema: 'dome_vapeur',
          contenu: 'Pour une substance pure (eau) :\n• Chaleur sensible : élévation de température (sans changement d\'état).\n• Chaleur latente : changement d\'état à température constante.\n\nDans le diagramme (T, v), les points de saturation forment le « dôme de vapeur ». À gauche : liquide sous-refroidi ; sous le dôme : mélange liquide+vapeur ; à droite : vapeur surchauffée. Le sommet est le point critique.'
        },
        {
          titre: 'Gaz parfait',
          formule: 'PV = nRT \\qquad Pv = rT',
          contenu: 'Modèle idéal : interactions négligées, volume des molécules nul. Valable à faible pression et haute température.\n\n• \\(R = 8{,}314\\) J·mol⁻¹·K⁻¹ (constante des gaz parfaits)\n• \\(r = R/M\\) : constante spécifique (J·kg⁻¹·K⁻¹), forme massique \\(Pv = rT\\)\n\nLoi de Boyle-Mariotte (T cste) : \\(PV = \\text{cste}\\).\nLoi de Gay-Lussac (P cste) : \\(V \\propto T\\).\nLoi de Joule : \\(U = f(T)\\) seulement (dépend de la seule température).'
        }
      ]
    },
    methodes: [
      {
        titre: 'Identifier le type de système',
        contenu: 'Se demander ce qui traverse la frontière :\n\n• De la matière entre/sort (fluide en circulation) → système OUVERT (turbine, échangeur).\n• Masse fixe mais chaleur/travail échangés → système FERMÉ (gaz dans un piston).\n• Rien ne traverse → système ISOLÉ (thermos idéal, univers).\n\nLe bon choix conditionne la forme du 1er principe à appliquer.'
      },
      {
        titre: 'Appliquer le 1er principe',
        contenu: 'Système fermé : \\(\\Delta U = W + Q\\).\n\nMéthode :\n1. Choisir le système et repérer ses échanges.\n2. Appliquer la convention de signe (reçu \\(+\\), cédé \\(-\\)).\n3. Utiliser les cas particuliers :\n\\[ \\text{isochore } (V \\text{ cste}) : W = 0 \\Rightarrow \\Delta U = Q \\]\n\\[ \\text{isobare } (P \\text{ cste}) : Q_P = \\Delta H \\]\n\\[ \\text{adiabatique} : Q = 0 \\Rightarrow \\Delta U = W \\]\n\\[ \\text{cycle} : \\Delta U = 0 \\Rightarrow W = -Q \\]'
      },
      {
        titre: 'Utiliser l\'équation des gaz parfaits',
        contenu: 'Équation : \\(PV = nRT\\) (penser à \\(T\\) en KELVIN, \\(P\\) en Pa).\n\nPour une transformation entre deux états du même gaz :\n\\[ \\frac{P_1 V_1}{T_1} = \\frac{P_2 V_2}{T_2} \\]\n\nCas particuliers :\n• Isotherme : \\(P_1 V_1 = P_2 V_2\\) (Boyle-Mariotte)\n• Isobare : \\(V_1/T_1 = V_2/T_2\\) (Gay-Lussac)'
      },
      {
        titre: '⚠️ Pièges en thermodynamique',
        contenu: '• \\(Q\\) et \\(W\\) ne sont PAS des fonctions d\'état : leur valeur dépend du chemin.\n• Bien respecter la convention de signe (ce que reçoit le système est positif).\n• \\(Q_P = \\Delta H\\) seulement à pression constante.\n• Toujours convertir en Kelvin pour la loi des gaz parfaits.\n• Une transformation réelle est généralement irréversible.'
      }
    ],
    quiz: [
      {
        id: 'thd-q1',
        question: 'Un système qui n\'échange QUE de l\'énergie (pas de matière) est :',
        options: ['Fermé', 'Ouvert', 'Isolé', 'Adiabatique'],
        reponse: 0,
        explication: 'Système fermé : masse constante, mais échanges d\'énergie (chaleur, travail) possibles.'
      },
      {
        id: 'thd-q2',
        question: 'Laquelle de ces grandeurs n\'est PAS une variable d\'état ?',
        options: ['Le travail', 'La température', 'La pression', 'Le volume'],
        reponse: 0,
        explication: 'Le travail décrit une transformation (un chemin), pas un état. \\(Q\\) non plus.'
      },
      {
        id: 'thd-q3',
        question: 'Une transformation isochore se fait à :',
        options: ['Volume constant', 'Pression constante', 'Température constante', 'Sans échange de chaleur'],
        reponse: 0,
        explication: 'Isochore = \\(V\\) constant (isobare = \\(P\\), isotherme = \\(T\\), adiabatique = \\(Q=0\\)).'
      },
      {
        id: 'thd-q4',
        question: 'Le 1er principe pour un système fermé s\'écrit :',
        options: ['\\(\\Delta U = W + Q\\)', '\\(\\Delta U = W - Q\\)', '\\(H = U + PV\\)', '\\(PV = nRT\\)'],
        reponse: 0,
        explication: 'La variation d\'énergie interne = travail + chaleur reçus.'
      },
      {
        id: 'thd-q5',
        question: 'Pour une transformation adiabatique :',
        options: ['\\(Q = 0\\)', '\\(W = 0\\)', '\\(\\Delta U = 0\\)', '\\(\\Delta T = 0\\)'],
        reponse: 0,
        explication: 'Adiabatique = aucun échange de chaleur, donc \\(\\Delta U = W\\).'
      },
      {
        id: 'thd-q6',
        question: 'L\'enthalpie est définie par :',
        options: ['\\(H = U + PV\\)', '\\(H = U - PV\\)', '\\(H = U + W\\)', '\\(H = mC\\Delta T\\)'],
        reponse: 0,
        explication: 'À pression constante, \\(Q_P = \\Delta H\\) avec \\(H = U + PV\\).'
      },
      {
        id: 'thd-q7',
        question: 'Sur un cycle thermodynamique, \\(\\Delta U\\) vaut :',
        options: ['0', 'Q', 'W', 'H'],
        reponse: 0,
        explication: 'L\'état final = état initial, donc \\(\\Delta U = 0\\) (d\'où \\(W = -Q\\) sur le cycle).'
      },
      {
        id: 'thd-q8',
        question: 'L\'équation d\'état des gaz parfaits est :',
        options: ['\\(PV = nRT\\)', '\\(PV = mRT\\)', '\\(P/V = nRT\\)', '\\(PV = RT/n\\)'],
        reponse: 0,
        explication: '\\(PV = nRT\\) avec \\(R = 8{,}314\\) J·mol⁻¹·K⁻¹ et \\(T\\) en Kelvin.'
      },
      {
        id: 'thd-q9',
        question: 'La chaleur latente correspond à :',
        options: [
          'Un changement d\'état à température constante',
          'Une élévation de température',
          'Une compression',
          'Un travail mécanique'
        ],
        reponse: 0,
        explication: 'Chaleur latente = changement de phase à T constante ; chaleur sensible = variation de T.'
      },
      {
        id: 'thd-q10',
        question: 'La loi de Boyle-Mariotte (T constante) énonce :',
        options: ['\\(PV = \\text{cste}\\)', '\\(V/T = \\text{cste}\\)', '\\(P/T = \\text{cste}\\)', '\\(U = f(T)\\)'],
        reponse: 0,
        explication: 'À température constante, \\(P\\) est inversement proportionnelle à \\(V\\) : \\(PV = \\text{cste}\\).'
      }
    ]
  },

  'fluides-statique': {
    id: 'fluides-statique',
    matiere: 'Mécanique des fluides',
    chapitre: 'Statique des fluides',
    description: 'Propriétés des fluides, hydrostatique, théorème de Pascal et poussée d\'Archimède',
    resume: {
      sections: [
        {
          titre: 'Types de fluides',
          contenu: 'La mécanique des fluides étudie les lois de l\'écoulement et de l\'équilibre des fluides.\n\n• Fluide parfait : on néglige les frottements internes (un fluide au repos est toujours considéré comme parfait).\n• Fluide réel : les forces de frottement interne (viscosité) sont prises en compte.\n\n• Incompressible : le volume ne varie pas avec la pression (liquides, eau, huile).\n• Compressible : le volume varie avec la pression (gaz, air).'
        },
        {
          titre: 'Masse volumique et densité',
          formule: '\\rho = \\frac{m}{V} \\qquad d = \\frac{\\rho}{\\rho_{ref}}',
          contenu: 'Masse volumique \\(\\rho\\) en kg/m³ (eau : 1000 ; air : 1,2 ; mercure : 13 546).\n\nDensité \\(d\\) : rapport sans unité par rapport à un fluide de référence (eau pour les liquides, air pour les gaz). Densité de l\'eau = 1.'
        },
        {
          titre: 'Viscosité',
          formule: '\\nu = \\frac{\\mu}{\\rho}',
          contenu: 'La viscosité caractérise les frottements internes du fluide (sa résistance à l\'écoulement).\n\n• Viscosité dynamique \\(\\mu\\) : en Pa·s (= kg·m⁻¹·s⁻¹).\n• Viscosité cinématique \\(\\nu = \\mu/\\rho\\) : en m²/s.\n\nFluide newtonien : viscosité constante (eau, air). Non-newtonien : viscosité variable (sang, gels).\n\n⚠️ Quand la température augmente, la viscosité d\'un liquide diminue.'
        },
        {
          titre: 'Pression dans un fluide',
          formule: 'P = \\frac{F_n}{S}',
          contenu: 'La pression est la force normale exercée par unité de surface. Unité : le Pascal (Pa = N/m²).\n\n• \\(1\\ \\text{bar} = 10^5\\) Pa\n• \\(1\\ \\text{atm} = 101\\,325\\) Pa\n\nDans un fluide au repos, la pression est la même en tout point d\'un même plan horizontal.'
        },
        {
          titre: 'Relation fondamentale de l\'hydrostatique',
          formule: 'P_1 - P_2 = \\rho g\\,(z_2 - z_1)',
          contenu: 'La différence de pression entre deux points d\'un même fluide au repos est proportionnelle à leur différence de profondeur.\n\nConséquence : la pression augmente avec la profondeur (\\(P = P_0 + \\rho g h\\)).\n\nElle ne dépend que de la hauteur de fluide, pas de la forme du récipient (paradoxe hydrostatique).'
        },
        {
          titre: 'Théorème de Pascal',
          contenu: 'Dans un fluide incompressible en équilibre, toute variation de pression en un point se transmet intégralement en tout autre point du fluide.\n\nApplication : la presse hydraulique. Une petite force sur un petit piston crée une grande force sur un grand piston :\n\\[ \\frac{F_1}{S_1} = \\frac{F_2}{S_2} \\]\n\nC\'est le principe des vérins et freins hydrauliques.'
        },
        {
          titre: 'Poussée d\'Archimède',
          formule: 'P_{Arch} = \\rho_{fluide}\\, V_{imm}\\, g',
          contenu: 'Tout corps plongé dans un fluide subit une force verticale, dirigée vers le haut, égale au poids du volume de fluide déplacé.\n\n\\(V_{imm}\\) = volume immergé du corps.\n\nUn corps flotte si la poussée équilibre son poids. Pour un solide hétérogène, le centre de poussée (point d\'application) n\'est pas confondu avec le centre de gravité.'
        }
      ]
    },
    methodes: [
      {
        titre: 'Calculer une pression hydrostatique',
        contenu: 'La pression augmente avec la profondeur :\n\\[ P = P_0 + \\rho g h \\]\n\nExemple : pression à 10 m sous l\'eau (\\(\\rho = 1000\\), \\(g = 9{,}81\\)) par rapport à la surface :\n\\[ \\Delta P = 1000 \\times 9{,}81 \\times 10 \\approx 98\\,100\\ \\text{Pa} \\approx 0{,}98\\ \\text{bar} \\]\n\nÀ 10 m, on a donc environ 1 bar de plus qu\'en surface.'
      },
      {
        titre: 'Appliquer le théorème de Pascal (presse hydraulique)',
        contenu: 'La pression se transmet intégralement :\n\\[ \\frac{F_1}{S_1} = \\frac{F_2}{S_2} \\Rightarrow F_2 = F_1\\,\\frac{S_2}{S_1} \\]\n\nExemple : \\(F_1 = 100\\) N sur un piston de \\(S_1 = 2\\) cm², grand piston \\(S_2 = 50\\) cm² :\n\\[ F_2 = 100 \\times \\frac{50}{2} = 2500\\ \\text{N} \\]\n\nLe rapport des surfaces multiplie la force.'
      },
      {
        titre: 'Déterminer si un corps flotte',
        contenu: 'On compare la poussée d\'Archimède au poids du corps.\n\nUn corps flotte si sa masse volumique moyenne est inférieure à celle du fluide : \\(\\rho_{corps} < \\rho_{fluide}\\).\n\nÀ l\'équilibre de flottaison :\n\\[ \\rho_{fluide}\\, V_{imm}\\, g = \\rho_{corps}\\, V_{tot}\\, g \\]\nce qui donne la fraction immergée \\(V_{imm}/V_{tot} = \\rho_{corps}/\\rho_{fluide}\\).'
      },
      {
        titre: '⚠️ Pièges en statique des fluides',
        contenu: '• La pression hydrostatique ne dépend que de la profondeur, pas de la forme du récipient.\n• La poussée d\'Archimède dépend du volume IMMERGÉ, pas du volume total.\n• Pascal : la variation de pression se transmet intégralement (base de l\'hydraulique).\n• Bien distinguer masse volumique \\(\\rho\\) (kg/m³) et densité \\(d\\) (sans unité).'
      }
    ],
    quiz: [
      {
        id: 'fst-q1',
        question: 'Un fluide incompressible est un fluide dont :',
        options: [
          'Le volume ne varie pas avec la pression',
          'La viscosité est nulle',
          'La masse volumique est nulle',
          'Le volume varie avec la pression'
        ],
        reponse: 0,
        explication: 'Incompressible = volume constant sous l\'effet de la pression (liquides, eau, huile).'
      },
      {
        id: 'fst-q2',
        question: 'La densité d\'un fluide est :',
        options: ['Un nombre sans unité', 'En kg/m³', 'En Pa·s', 'En m²/s'],
        reponse: 0,
        explication: 'C\'est un rapport de deux masses volumiques → adimensionnel (densité de l\'eau = 1).'
      },
      {
        id: 'fst-q3',
        question: 'La viscosité cinématique vaut :',
        options: ['\\(\\nu = \\mu/\\rho\\)', '\\(\\nu = \\mu\\rho\\)', '\\(\\nu = \\rho/\\mu\\)', '\\(\\nu = \\mu + \\rho\\)'],
        reponse: 0,
        explication: '\\(\\nu = \\mu/\\rho\\), en m²/s (\\(\\mu\\) = viscosité dynamique en Pa·s).'
      },
      {
        id: 'fst-q4',
        question: 'La pression s\'exprime en :',
        options: ['Pascal (N/m²)', 'Newton', 'Joule', 'kg/m³'],
        reponse: 0,
        explication: 'Pression = force normale / surface, en Pa (1 bar = 10⁵ Pa).'
      },
      {
        id: 'fst-q5',
        question: 'La pression hydrostatique dépend :',
        options: [
          'De la profondeur (pas de la forme du récipient)',
          'De la forme du récipient',
          'Du volume total',
          'De la couleur du fluide'
        ],
        reponse: 0,
        explication: '\\(P = P_0 + \\rho g h\\) : seule la hauteur de fluide compte (paradoxe hydrostatique).'
      },
      {
        id: 'fst-q6',
        question: 'Le théorème de Pascal énonce que dans un fluide incompressible :',
        options: [
          'Une variation de pression se transmet intégralement',
          'La pression diminue avec la profondeur',
          'La viscosité est nulle',
          'Le débit se conserve'
        ],
        reponse: 0,
        explication: 'Toute variation de pression en un point se transmet en tout autre point (presse hydraulique).'
      },
      {
        id: 'fst-q7',
        question: 'Dans une presse hydraulique, \\(F_1/S_1 = F_2/S_2\\). Si \\(S_2 = 25\\,S_1\\), alors \\(F_2\\) vaut :',
        options: ['\\(25\\,F_1\\)', '\\(F_1/25\\)', '\\(F_1\\)', '\\(5\\,F_1\\)'],
        reponse: 0,
        explication: '\\(F_2 = F_1\\,S_2/S_1 = 25\\,F_1\\) : la force est multipliée par le rapport des surfaces.'
      },
      {
        id: 'fst-q8',
        question: 'La poussée d\'Archimède vaut :',
        options: [
          '\\(\\rho_{fluide}\\, V_{imm}\\, g\\)',
          '\\(\\rho_{solide}\\, V\\, g\\)',
          '\\(\\rho g h\\)',
          '\\(\\tfrac{1}{2}\\rho v^2\\)'
        ],
        reponse: 0,
        explication: 'Poids du volume de fluide déplacé : \\(P_{Arch} = \\rho_{fluide}\\, V_{imm}\\, g\\).'
      },
      {
        id: 'fst-q9',
        question: 'La poussée d\'Archimède dépend du :',
        options: ['Volume immergé', 'Volume total du corps', 'Poids du corps', 'Matériau du corps'],
        reponse: 0,
        explication: 'Seul le volume IMMERGÉ (= volume de fluide déplacé) intervient.'
      },
      {
        id: 'fst-q10',
        question: 'Un corps flotte si :',
        options: [
          '\\(\\rho_{corps} < \\rho_{fluide}\\)',
          '\\(\\rho_{corps} > \\rho_{fluide}\\)',
          '\\(\\rho_{corps} = 0\\)',
          'Le corps est métallique'
        ],
        reponse: 0,
        explication: 'Si la masse volumique moyenne du corps est inférieure à celle du fluide, il flotte.'
      }
    ]
  },

  'mat-structure': {
    id: 'mat-structure',
    matiere: 'Matériaux',
    chapitre: 'Structure atomique & Liaisons',
    description: 'Atome, modèle quantique, liaisons chimiques et classification des matériaux',
    resume: {
      sections: [
        {
          titre: 'L\'atome',
          formule: '^{A}_{Z}X',
          contenu: 'Un atome = noyau (protons + neutrons) entouré d\'un nuage d\'électrons (autant que de protons si neutre).\n\n• Numéro atomique \\(Z\\) = nombre de protons\n• Nombre de masse \\(A\\) = protons + neutrons\n\nIon : excès d\'électrons → anion (−) ; défaut → cation (+).\nIsotopes = même \\(Z\\), \\(A\\) différent. Mole : \\(N_A = 6{,}02\\times10^{23}\\) particules.'
        },
        {
          titre: 'Le modèle quantique',
          contenu: 'Un électron est décrit par 4 nombres quantiques :\n• \\(n\\) : couche (K, L, M, N…), \\(n \\geq 1\\)\n• \\(\\ell\\) : sous-couche (s, p, d, f), \\(0 \\leq \\ell \\leq n-1\\)\n• \\(m_\\ell\\) : orientation, \\(-\\ell \\leq m_\\ell \\leq \\ell\\)\n• \\(m_s\\) : spin, \\(\\pm\\tfrac{1}{2}\\)\n\nNombre max d\'électrons par couche : \\(2n^2\\). Par sous-couche : s²=2, p⁶=6, d¹⁰=10, f¹⁴=14.'
        },
        {
          titre: 'Remplissage électronique',
          contenu: 'Trois règles :\n• Principe de Pauli : pas deux électrons avec les mêmes 4 nombres quantiques.\n• Règle de Hund : on remplit un maximum de cases avant d\'apparier.\n• Règle de Klechkowski : remplissage par \\(n + \\ell\\) croissant (à \\(n+\\ell\\) égal, \\(n\\) le plus petit d\'abord).\n\nExemple (Fer, Z=26) : \\(1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^6\\,4s^2\\,3d^6\\).'
        },
        {
          titre: 'Électronégativité',
          formule: '\\% \\text{ covalent} = e^{-0{,}25\\,\\Delta X^2}',
          contenu: 'L\'électronégativité \\(X\\) mesure la capacité d\'un atome à attirer les électrons d\'une liaison.\n\nLe type de liaison dépend de l\'écart \\(\\Delta X\\) :\n• \\(\\Delta X\\) faible → liaison covalente (électronégativités voisines)\n• \\(\\Delta X\\) élevé → liaison ionique (électronégativités très différentes)\n• métaux (\\(\\Delta X \\approx 0\\)) → liaison métallique'
        },
        {
          titre: 'Les liaisons fortes',
          contenu: '• Métallique : les électrons de valence forment un « nuage » libre entre les cations. Non directionnelle → conductivité, ductilité.\n• Covalente : partage d\'un doublet d\'électrons entre atomes d\'électronégativités proches. Directionnelle → rigidité, fragilité (ex : diamant).\n• Ionique : attraction entre cation (+) et anion (−), fort \\(\\Delta X\\). Non directionnelle (ex : NaCl).\n\nÉnergies (kcal/mol) : métallique 25–200 · ionique 150–370 · covalente 125–300.'
        },
        {
          titre: 'Les liaisons faibles',
          contenu: 'Énergie de 0,5 à 50 kJ/mol (~10 % d\'une covalente), agissant à plus longue distance.\n\n• Van der Waals : Keesom (dipôle permanent/permanent), Debye (permanent/induit), London (induit/induit).\n• Liaison hydrogène : entre un groupe A–H et un atome très électronégatif (O, N, halogène). Plus forte (~50 kJ/mol).\n\nElles expliquent p. ex. les températures d\'ébullition croissantes des hydrocarbures.'
        },
        {
          titre: 'Classification des matériaux',
          contenu: '4 grandes familles selon le type de liaison :\n\n• Métaux (liaison métallique) : denses, conducteurs, ductiles, E moyen à élevé.\n• Céramiques (ionique + covalente) : isolants, fragiles, E élevé, Tf élevée.\n• Polymères (covalente + Van der Waals) : légers, isolants, visco-élastiques, E faible, Tf faible.\n• Composites : matrice (cohésion) + renfort (résistance), ex. fibre de verre/carbone.\n\nAussi : semi-conducteurs, biomatériaux, nanomatériaux.'
        },
        {
          titre: 'États de la matière & allotropie',
          contenu: 'La stabilité du solide vient de l\'équilibre entre forces attractives et répulsives (distance interatomique d\'équilibre).\n\n• Cristallin : arrangement régulier, symétrie à courte ET longue portée (ex : quartz).\n• Amorphe : ordre à courte portée seulement (ex : verre).\n\nMême composition, structures différentes → propriétés différentes : graphite (feuillets, liaisons faibles interfeuillets → friable) vs diamant (covalent 3D → dur). C\'est l\'allotropie.'
        }
      ]
    },
    methodes: [
      {
        titre: 'Établir une configuration électronique',
        contenu: 'On remplit les sous-couches par \\(n+\\ell\\) croissant (Klechkowski).\n\nOrdre : 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, 5s…\n\nExemple pour le Fer (Z=26), on place 26 électrons :\n\\[ 1s^2\\,2s^2\\,2p^6\\,3s^2\\,3p^6\\,4s^2\\,3d^6 \\]\n\nVérification : \\(2+2+6+2+6+2+6 = 26\\) ✓'
      },
      {
        titre: 'Déterminer le type de liaison',
        contenu: 'On calcule l\'écart d\'électronégativité \\(\\Delta X\\) entre les deux éléments.\n\nExemple SiO₂ : \\(X_{Si}=1{,}8\\), \\(X_O=3{,}5\\) → \\(\\Delta X = 1{,}7\\).\n\nCaractère covalent :\n\\[ \\% = e^{-0{,}25 \\times 1{,}7^2} \\approx 0{,}49 \\Rightarrow 49\\% \\text{ covalent} \\]\ndonc ~51 % ionique. La liaison est mixte, à dominante ionique.'
      },
      {
        titre: 'Relier liaison et propriétés',
        contenu: 'Le type de liaison explique les propriétés macroscopiques (intrinsèques) :\n\n• Conductivité élevée des métaux → électrons libres (nuage).\n• Fragilité des céramiques → liaisons ionique/covalente rigides.\n• Tf basse des polymères → liaisons faibles (Van der Waals) entre chaînes.\n\nRègle générale : plus l\'énergie de liaison est élevée, plus \\(T_f\\) et le module de Young \\(E\\) sont élevés.'
      },
      {
        titre: '⚠️ Pièges en structure atomique',
        contenu: '• Liaison covalente = électronégativités PROCHES ; ionique = très DIFFÉRENTES (ne pas inverser).\n• Amorphe = ordre à courte portée seulement (pas de longue portée).\n• Les liaisons faibles ne sont pas « négligeables » : elles gouvernent les Tf des polymères.\n• Klechkowski : le 4s se remplit AVANT le 3d (car \\(n+\\ell\\) plus petit).'
      }
    ],
    quiz: [
      {
        id: 'mat-q1',
        question: 'Le numéro atomique Z d\'un atome correspond au nombre de :',
        options: ['Protons', 'Neutrons', 'Protons + neutrons', 'Électrons de valence'],
        reponse: 0,
        explication: '\\(Z\\) = nombre de protons ; \\(A\\) = protons + neutrons.'
      },
      {
        id: 'mat-q2',
        question: 'Le nombre maximum d\'électrons sur une couche n est :',
        options: ['\\(2n^2\\)', '\\(n^2\\)', '\\(2n\\)', '\\(n+2\\)'],
        reponse: 0,
        explication: 'Couche K (n=1) : 2 ; L (n=2) : 8 ; M (n=3) : 18… soit \\(2n^2\\).'
      },
      {
        id: 'mat-q3',
        question: 'La règle de Klechkowski remplit les orbitales par :',
        options: ['\\(n + \\ell\\) croissant', '\\(n\\) croissant seulement', '\\(\\ell\\) croissant seulement', 'ordre alphabétique'],
        reponse: 0,
        explication: 'Par \\(n+\\ell\\) croissant ; à valeur égale, le \\(n\\) le plus petit d\'abord (ex : 4s avant 3d).'
      },
      {
        id: 'mat-q4',
        question: 'Une liaison covalente se forme entre atomes d\'électronégativités :',
        options: ['Voisines', 'Très différentes', 'Nulles', 'Toujours identiques'],
        reponse: 0,
        explication: 'Covalente = électronégativités proches (partage d\'électrons). Ionique = très différentes.'
      },
      {
        id: 'mat-q5',
        question: 'La conductivité électrique élevée des métaux s\'explique par :',
        options: [
          'Les électrons libres (nuage électronique)',
          'Les liaisons ioniques',
          'Les liaisons hydrogène',
          'L\'état amorphe'
        ],
        reponse: 0,
        explication: 'La liaison métallique délocalise les électrons de valence → nuage libre conducteur.'
      },
      {
        id: 'mat-q6',
        question: 'Quelle famille a typiquement une température de fusion faible ?',
        options: ['Les polymères', 'Les céramiques', 'Les métaux réfractaires', 'Les alliages'],
        reponse: 0,
        explication: 'Les polymères : liaisons faibles (Van der Waals) entre chaînes → Tf et E faibles.'
      },
      {
        id: 'mat-q7',
        question: 'Un matériau amorphe présente une symétrie :',
        options: [
          'À courte portée uniquement',
          'À courte et longue portée',
          'À longue portée uniquement',
          'Parfaitement périodique'
        ],
        reponse: 0,
        explication: 'Amorphe (ex : verre) = ordre local seulement ; cristallin = courte ET longue portée.'
      },
      {
        id: 'mat-q8',
        question: 'La liaison hydrogène est une liaison :',
        options: [
          'Faible mais plus forte que Van der Waals',
          'Forte de type covalent',
          'Métallique',
          'Ionique'
        ],
        reponse: 0,
        explication: 'C\'est une liaison faible (~50 kJ/mol), plus énergétique que les autres Van der Waals.'
      },
      {
        id: 'mat-q9',
        question: 'Diamant et graphite diffèrent par :',
        options: [
          'Leur structure cristalline (allotropie)',
          'Leur composition chimique',
          'Leur numéro atomique',
          'Leur nombre de neutrons'
        ],
        reponse: 0,
        explication: 'Même carbone, structures différentes (allotropie) : diamant 3D covalent dur, graphite feuillets friable.'
      },
      {
        id: 'mat-q10',
        question: 'Un composite est constitué de :',
        options: [
          'Une matrice + un renfort',
          'Un seul métal pur',
          'Uniquement des céramiques',
          'Un gaz et un liquide'
        ],
        reponse: 0,
        explication: 'Matrice (cohésion, transmet les efforts) + renfort (résistance/rigidité), ex. fibre de carbone/époxy.'
      }
    ]
  },

  'mat-cristallo': {
    id: 'mat-cristallo',
    matiere: 'Matériaux',
    chapitre: 'Cristallographie',
    description: 'Réseau, mailles CC/CFC/HC, compacité, masse volumique et défauts',
    resume: {
      sections: [
        {
          titre: 'Réseau, motif et maille',
          formule: '\\vec{T} = n_1\\vec{a} + n_2\\vec{b} + n_3\\vec{c}',
          contenu: 'La cristallographie étudie l\'organisation régulière des atomes.\n\n• Motif : entité chimique placée aux nœuds du réseau.\n• Réseau : ensemble des positions des nœuds.\n• Maille : plus petite entité dont la répétition (translations \\(\\vec{T}\\)) engendre le cristal.\n\nHypothèse de travail : atomes = sphères rigides. La structure résulte de la minimisation de l\'énergie.'
        },
        {
          titre: 'Les trois structures métalliques',
          schema: 'mailles_cubiques',
          contenu: 'Empilements compacts de sphères :\n• CC (cubique centrée) : empilement moins compact.\n• CFC (cubique à faces centrées) : empilement ABCABC…\n• HC (hexagonale compacte) : empilement ABAB…\n\nCFC et HC sont les plus compacts (coordinence 12).'
        },
        {
          titre: 'Caractéristiques des mailles',
          formule: '\\begin{array}{c|c|c|c} & \\text{motifs} & \\text{coord.} & \\text{compacité} \\\\ \\hline \\\\[-9pt] \\text{CC} & 2 & 8 & 0{,}68 \\\\[3pt] \\text{CFC} & 4 & 12 & 0{,}74 \\\\[3pt] \\text{HC} & 6 & 12 & 0{,}74 \\end{array}',
          contenu: 'Motifs par maille :\n• CC : \\(8\\times\\tfrac{1}{8} + 1 = 2\\)\n• CFC : \\(8\\times\\tfrac{1}{8} + 6\\times\\tfrac{1}{2} = 4\\)\n\nCoordinence = nombre de plus proches voisins équidistants.\n\nRelation rayon-arête : CFC \\(4R = a\\sqrt{2}\\) ; CC \\(4R = a\\sqrt{3}\\).'
        },
        {
          titre: 'Compacité',
          formule: 'C = \\frac{V_{motifs}}{V_{maille}} = \\frac{N \\cdot \\tfrac{4}{3}\\pi R^3}{a^3}',
          contenu: 'La compacité = fraction du volume réellement occupée par les sphères.\n\n• CFC : \\(C \\approx 0{,}74\\) (74 % rempli — maximum pour des sphères identiques)\n• HC : \\(C \\approx 0{,}74\\)\n• CC : \\(C \\approx 0{,}68\\)\n\nLe reste (~26 %) est constitué de vides : les sites interstitiels.'
        },
        {
          titre: 'Masse volumique théorique',
          formule: '\\rho = \\frac{N \\cdot M}{N_A \\cdot a^3}',
          contenu: 'Pour une maille de côté \\(a\\) contenant \\(N\\) motifs de masse molaire \\(M\\) :\n\\[ \\rho = \\frac{N\\,M}{N_A\\,a^3} \\]\navec \\(N_A = 6{,}02\\times10^{23}\\) mol⁻¹.\n\nComparer \\(\\rho\\) calculée aux valeurs mesurées permet d\'identifier le type de maille (CC, CFC…).'
        },
        {
          titre: 'Sites interstitiels',
          formule: '\\frac{R_{octa}}{R} = \\sqrt{2} - 1 \\approx 0{,}414 \\;(\\text{CFC})',
          contenu: 'Les vides entre atomes peuvent accueillir de petits atomes :\n• Sites octaédriques (SO) et tétraédriques (ST).\n• CFC : 4 SO + 8 ST. Habitabilité octa \\(\\approx 0{,}414\\,R\\).\n\nExemple (fer) : l\'hydrogène (petit) s\'insère sans déformer → fragilisation ; le carbone/azote (plus gros) déforment → acier/fonte carburé ou nitruré.'
        },
        {
          titre: 'Défauts des cristaux',
          contenu: 'Un cristal réel n\'est jamais parfait :\n\n• Lacunes (dim. 0) : atomes manquants.\n• Solution solide (dim. 1) : atomes étrangers, par substitution ou insertion → alliages.\n• Dislocations (dim. 1) : responsables de la déformation plastique et du durcissement.\n• Joints de grains (dim. 2) : frontières entre cristaux → influencent la fragilité.\n\nLes défauts gouvernent une grande part des propriétés mécaniques.'
        }
      ]
    },
    methodes: [
      {
        titre: 'Compter les motifs d\'une maille',
        contenu: 'On pondère chaque atome selon sa position (partagé entre mailles) :\n• sommet : compte \\(\\tfrac{1}{8}\\)\n• arête : \\(\\tfrac{1}{4}\\)\n• face : \\(\\tfrac{1}{2}\\)\n• intérieur : \\(1\\)\n\nCFC : \\(8\\times\\tfrac{1}{8}\\) (sommets) \\(+\\ 6\\times\\tfrac{1}{2}\\) (faces) \\(= 1 + 3 = 4\\) motifs.\nCC : \\(8\\times\\tfrac{1}{8} + 1 = 2\\) motifs.'
      },
      {
        titre: 'Calculer une compacité (CFC)',
        contenu: 'Relation rayon-arête (diagonale de face) : \\(4R = a\\sqrt{2}\\), donc \\(R = \\dfrac{a\\sqrt{2}}{4}\\).\n\nCompacité :\n\\[ C = \\frac{4 \\cdot \\tfrac{4}{3}\\pi R^3}{a^3} \\]\n\nEn remplaçant \\(R\\) :\n\\[ C = \\frac{\\pi\\sqrt{2}}{6} \\approx 0{,}74 \\]'
      },
      {
        titre: 'Identifier une maille par la masse volumique',
        contenu: 'On inverse la formule \\(\\rho = \\dfrac{N M}{N_A a^3}\\) pour trouver \\(N\\) :\n\\[ N = \\frac{\\rho\\,N_A\\,a^3}{M} \\]\n\nExemple : \\(\\rho = 2{,}6\\) g/cm³, \\(M = 87{,}62\\) g/mol, \\(a = 6{,}085\\times10^{-8}\\) cm.\n\nOn calcule \\(N\\) : si \\(N \\approx 4\\) → CFC ; \\(N \\approx 2\\) → CC.'
      },
      {
        titre: '⚠️ Pièges en cristallographie',
        contenu: '• Compacité CFC = 0,74, CC = 0,68 (ne pas confondre).\n• Bien pondérer les atomes partagés (sommet ⅛, face ½).\n• Relation rayon-arête différente selon la maille : CFC \\(4R=a\\sqrt2\\), CC \\(4R=a\\sqrt3\\).\n• Travailler en unités cohérentes (a en cm, \\(N_A\\) en mol⁻¹) pour \\(\\rho\\) en g/cm³.\n• Les dislocations, pas les lacunes, gouvernent la déformation plastique.'
      }
    ],
    quiz: [
      {
        id: 'cri-q1',
        question: 'Combien de motifs contient une maille CFC ?',
        options: ['4', '2', '6', '8'],
        reponse: 0,
        explication: '\\(8\\times\\tfrac18\\) (sommets) \\(+ 6\\times\\tfrac12\\) (faces) \\(= 1+3 = 4\\).'
      },
      {
        id: 'cri-q2',
        question: 'La compacité de la structure CFC vaut :',
        options: ['0,74', '0,68', '0,52', '1,00'],
        reponse: 0,
        explication: 'CFC : \\(C \\approx 0{,}74\\) (comme HC) ; CC : 0,68.'
      },
      {
        id: 'cri-q3',
        question: 'La coordinence d\'une structure CFC est :',
        options: ['12', '8', '6', '4'],
        reponse: 0,
        explication: '12 plus proches voisins équidistants (comme HC). CC : 8.'
      },
      {
        id: 'cri-q4',
        question: 'Combien de motifs dans une maille cubique centrée (CC) ?',
        options: ['2', '1', '4', '8'],
        reponse: 0,
        explication: '\\(8\\times\\tfrac18\\) (sommets) \\(+ 1\\) (centre) \\(= 2\\).'
      },
      {
        id: 'cri-q5',
        question: 'La masse volumique théorique d\'un cristal est :',
        options: [
          '\\(\\rho = \\dfrac{N M}{N_A a^3}\\)',
          '\\(\\rho = \\dfrac{M a^3}{N_A}\\)',
          '\\(\\rho = \\dfrac{N_A M}{N a^3}\\)',
          '\\(\\rho = N M a^3\\)'
        ],
        reponse: 0,
        explication: 'Masse des motifs (\\(N M/N_A\\)) divisée par le volume de maille (\\(a^3\\)).'
      },
      {
        id: 'cri-q6',
        question: 'Dans une maille CFC, un atome situé sur une face compte pour :',
        options: ['1/2', '1/8', '1/4', '1'],
        reponse: 0,
        explication: 'Un atome de face est partagé entre 2 mailles → compte 1/2. Sommet : 1/8.'
      },
      {
        id: 'cri-q7',
        question: 'La relation rayon-arête d\'une maille CFC est :',
        options: ['\\(4R = a\\sqrt{2}\\)', '\\(4R = a\\sqrt{3}\\)', '\\(2R = a\\)', '\\(R = a\\)'],
        reponse: 0,
        explication: 'Les atomes se touchent le long de la diagonale d\'une face : \\(4R = a\\sqrt2\\). (CC : \\(a\\sqrt3\\).)'
      },
      {
        id: 'cri-q8',
        question: 'Les dislocations sont responsables de :',
        options: [
          'La déformation plastique',
          'La conductivité électrique',
          'La couleur du métal',
          'La masse volumique'
        ],
        reponse: 0,
        explication: 'Les dislocations (défauts de dim. 1) permettent la déformation plastique et le durcissement.'
      },
      {
        id: 'cri-q9',
        question: 'Un atome de carbone inséré dans les sites interstitiels du fer crée :',
        options: [
          'Une solution solide d\'insertion',
          'Une lacune',
          'Un joint de grain',
          'Un amorphe'
        ],
        reponse: 0,
        explication: 'Le carbone se loge dans les interstices → solution solide d\'insertion (aciers, fontes).'
      },
      {
        id: 'cri-q10',
        question: 'Quel empilement correspond à la structure HC ?',
        options: ['ABAB…', 'ABCABC…', 'AAAA…', 'ABBA…'],
        reponse: 0,
        explication: 'HC = empilement ABAB… ; CFC = ABCABC…'
      }
    ]
  },

  'rds-outils': {
    id: 'rds-outils',
    matiere: 'RDS',
    chapitre: 'Outils mathématiques',
    description: 'Repères, vecteurs, produits scalaire et vectoriel, changement de base et dérivation',
    resume: {
      sections: [
        {
          titre: 'Trigonométrie de base',
          formule: 'H^2 = A^2 + B^2 \\qquad \\cos\\theta = \\frac{A}{H},\\ \\sin\\theta = \\frac{B}{H},\\ \\tan\\theta = \\frac{B}{A}',
          contenu: 'Dans un triangle rectangle (H = hypoténuse, A = côté adjacent, B = opposé).\n\nTriangle quelconque :\n• Loi des sinus : \\(\\dfrac{a}{\\sin\\alpha} = \\dfrac{b}{\\sin\\beta} = \\dfrac{c}{\\sin\\gamma}\\)\n• Loi des cosinus : \\(a^2 = b^2 + c^2 - 2bc\\cos\\alpha\\)\n\n⚠️ Vérifier le mode (degrés/radians) de la calculatrice.'
        },
        {
          titre: 'Systèmes de coordonnées',
          formule: '\\begin{cases} x = r\\cos\\theta \\\\ y = r\\sin\\theta \\\\ z = z \\end{cases}',
          contenu: 'Un repère = une origine O + une base orthonormée directe \\((\\vec{x}, \\vec{y}, \\vec{z})\\).\n\n• Cartésien : \\(\\vec{OM} = x\\vec{x} + y\\vec{y} + z\\vec{z}\\)\n• Cylindrique \\((r,\\theta,z)\\) : \\(\\vec{OM} = r\\vec{e_r} + z\\vec{e_z}\\) — utile en symétrie de révolution\n• Sphérique \\((\\rho,\\theta,\\psi)\\) : \\(\\vec{OM} = \\rho\\vec{u_r}\\) — utile en symétrie sphérique'
        },
        {
          titre: 'Vecteurs et norme',
          formule: '\\vec{u} = u_x\\vec{x} + u_y\\vec{y} + u_z\\vec{z} \\qquad \\|\\vec{u}\\| = \\sqrt{u_x^2 + u_y^2 + u_z^2}',
          contenu: 'Un vecteur a une direction, un sens et une norme ; il est indépendant de son origine.\n\n⚠️ Ne pas confondre le vecteur \\(\\vec{u}\\) et sa valeur algébrique \\(u\\). La norme est un réel positif.\n\nLes projections d\'un vecteur sur la base s\'obtiennent par produit scalaire : \\(u_x = \\vec{u}\\cdot\\vec{x}\\), etc.'
        },
        {
          titre: 'Produit scalaire',
          formule: '\\vec{u}_1 \\cdot \\vec{u}_2 = \\|\\vec{u}_1\\|\\,\\|\\vec{u}_2\\|\\cos\\theta = x_1 x_2 + y_1 y_2 + z_1 z_2',
          contenu: 'Le résultat est un SCALAIRE (nombre réel).\n\n• Commutatif : \\(\\vec{u}_1\\cdot\\vec{u}_2 = \\vec{u}_2\\cdot\\vec{u}_1\\)\n• Distributif : \\(\\vec{u}\\cdot(\\vec{v}+\\vec{w}) = \\vec{u}\\cdot\\vec{v} + \\vec{u}\\cdot\\vec{w}\\)\n• \\(\\vec{u}_1\\cdot\\vec{u}_2 = 0\\) si \\(\\vec{u}_1 = \\vec{0}\\), \\(\\vec{u}_2 = \\vec{0}\\), ou \\(\\vec{u}_1 \\perp \\vec{u}_2\\)\n\nBase orthonormée : \\(\\vec{x}\\cdot\\vec{x}=1\\), \\(\\vec{x}\\cdot\\vec{y}=0\\).'
        },
        {
          titre: 'Produit vectoriel',
          formule: '\\vec{w} = \\vec{u}\\wedge\\vec{v},\\quad \\|\\vec{w}\\| = \\|\\vec{u}\\|\\,\\|\\vec{v}\\|\\,\\sin\\theta',
          contenu: 'Le résultat est un VECTEUR, orthogonal à \\(\\vec{u}\\) et \\(\\vec{v}\\) (sens : règle de la main droite).\n\nEn composantes :\n\\[ \\vec{u}\\wedge\\vec{v} = \\begin{pmatrix} y_1 z_2 - z_1 y_2 \\\\ z_1 x_2 - x_1 z_2 \\\\ x_1 y_2 - y_1 x_2 \\end{pmatrix} \\]\n\n• Antisymétrique : \\(\\vec{u}\\wedge\\vec{v} = -\\,\\vec{v}\\wedge\\vec{u}\\)\n• Base : \\(\\vec{x}\\wedge\\vec{y}=\\vec{z}\\), \\(\\vec{y}\\wedge\\vec{z}=\\vec{x}\\), \\(\\vec{z}\\wedge\\vec{x}=\\vec{y}\\)\n• Nul si les vecteurs sont colinéaires.'
        },
        {
          titre: 'Changement de base (rotation)',
          formule: '\\begin{cases} \\vec{x}_j = \\cos\\theta\\,\\vec{x}_i + \\sin\\theta\\,\\vec{y}_i \\\\ \\vec{y}_j = -\\sin\\theta\\,\\vec{x}_i + \\cos\\theta\\,\\vec{y}_i \\end{cases}',
          contenu: 'Pour deux bases en rotation d\'angle \\(\\theta\\) autour de \\(\\vec{z}\\) commun (l\'angle va de \\(\\vec{x}_i\\) vers \\(\\vec{x}_j\\)).\n\n⚠️ Le SENS de l\'angle orienté est primordial : une orientation négative donne \\(\\sin\\theta < 0\\). Les erreurs de signe dans les projections sont la source d\'erreur n°1 en mécanique.\n\nMaîtriser cette projection est indispensable pour obtenir des résultats justes.'
        },
        {
          titre: 'Dérivation d\'un vecteur',
          formule: '\\left.\\frac{d\\vec{v}}{dt}\\right|_i = \\left.\\frac{d\\vec{v}}{dt}\\right|_j + \\vec{\\Omega}_{j/i} \\wedge \\vec{v}',
          contenu: 'Formule de dérivation vectorielle entre deux bases en mouvement relatif.\n\n\\(\\vec{\\Omega}_{j/i}\\) = vecteur rotation de la base \\(j\\) par rapport à \\(i\\) :\n• Nul si les bases sont en translation.\n• Sinon dirigé selon l\'axe de rotation, de norme \\(\\dot{\\theta}\\) (rd/s).\n\nDériver un scalaire ne dépend pas de la base : \\(\\dfrac{df}{dt}\\big|_i = f\'(t)\\) pour toute base.'
        }
      ]
    },
    methodes: [
      {
        titre: 'Projeter un vecteur (composantes)',
        contenu: 'On projette sur chaque axe par produit scalaire.\n\nPour un vecteur de norme \\(u\\) faisant un angle \\(\\theta\\) avec \\(\\vec{x}\\) :\n\\[ u_x = u\\cos\\theta, \\qquad u_y = u\\sin\\theta \\]\n\nInversement, à partir des composantes :\n\\[ u = \\sqrt{u_x^2 + u_y^2}, \\qquad \\tan\\theta = \\frac{u_y}{u_x} \\]\n\n⚠️ Bien surveiller les signes selon le quadrant.'
      },
      {
        titre: 'Calculer un produit vectoriel',
        contenu: 'Exemple : \\(\\vec{u}=(1,0,0)\\), \\(\\vec{v}=(0,1,0)\\).\n\nPar la formule des composantes :\n\\[ \\vec{u}\\wedge\\vec{v} = \\begin{pmatrix} 0{\\cdot}0 - 0{\\cdot}1 \\\\ 0{\\cdot}0 - 1{\\cdot}0 \\\\ 1{\\cdot}1 - 0{\\cdot}0 \\end{pmatrix} = \\begin{pmatrix} 0 \\\\ 0 \\\\ 1 \\end{pmatrix} = \\vec{z} \\]\n\nCohérent avec \\(\\vec{x}\\wedge\\vec{y} = \\vec{z}\\). Vérifier ensuite l\'orthogonalité par produit scalaire (\\(=0\\)).'
      },
      {
        titre: 'Réussir un changement de base',
        contenu: 'Méthode fiable :\n1. Repérer l\'axe commun (souvent \\(\\vec{z}\\)) et l\'angle orienté \\(\\theta\\) (de \\(\\vec{x}_i\\) vers \\(\\vec{x}_j\\)).\n2. Écrire les relations :\n\\[ \\vec{x}_j = \\cos\\theta\\,\\vec{x}_i + \\sin\\theta\\,\\vec{y}_i \\]\n\\[ \\vec{y}_j = -\\sin\\theta\\,\\vec{x}_i + \\cos\\theta\\,\\vec{y}_i \\]\n3. Le \\(\\sin\\) et le \\(\\cos\\) portent automatiquement les changements de signe : ne pas ré-ajouter de signe « à la main ».'
      },
      {
        titre: '⚠️ Pièges sur les outils maths',
        contenu: '• Produit scalaire → nombre (\\(\\cos\\)) ; produit vectoriel → vecteur (\\(\\sin\\)). Ne pas confondre.\n• Le produit vectoriel n\'est pas commutatif : \\(\\vec{u}\\wedge\\vec{v} = -\\vec{v}\\wedge\\vec{u}\\).\n• Signe de l\'angle orienté : une rotation négative change le signe des \\(\\sin\\).\n• Dériver un vecteur dans une base en rotation : ne pas oublier le terme \\(\\vec{\\Omega}\\wedge\\vec{v}\\).'
      }
    ],
    quiz: [
      {
        id: 'rdo-q1',
        question: 'Dans un triangle rectangle, \\(\\cos\\theta\\) vaut :',
        options: ['adjacent / hypoténuse', 'opposé / hypoténuse', 'opposé / adjacent', 'hypoténuse / adjacent'],
        reponse: 0,
        explication: '\\(\\cos\\theta = A/H\\) (adjacent sur hypoténuse) ; \\(\\sin = B/H\\) ; \\(\\tan = B/A\\).'
      },
      {
        id: 'rdo-q2',
        question: 'La loi des cosinus s\'écrit :',
        options: [
          '\\(a^2 = b^2 + c^2 - 2bc\\cos\\alpha\\)',
          '\\(a^2 = b^2 + c^2\\)',
          '\\(a = b\\cos\\alpha\\)',
          '\\(\\frac{a}{\\sin\\alpha} = b\\)'
        ],
        reponse: 0,
        explication: 'Généralisation de Pythagore au triangle quelconque.'
      },
      {
        id: 'rdo-q3',
        question: 'Les coordonnées cylindriques sont adaptées à une symétrie :',
        options: ['De révolution (autour d\'un axe)', 'Sphérique', 'Plane uniquement', 'Aucune'],
        reponse: 0,
        explication: 'Cylindriques \\((r,\\theta,z)\\) : idéales quand un axe de révolution existe.'
      },
      {
        id: 'rdo-q4',
        question: 'Le résultat d\'un produit scalaire est :',
        options: ['Un scalaire', 'Un vecteur', 'Une matrice', 'Un angle'],
        reponse: 0,
        explication: '\\(\\vec{u}\\cdot\\vec{v}\\) est un nombre réel (avec \\(\\cos\\theta\\)).'
      },
      {
        id: 'rdo-q5',
        question: 'Le produit scalaire \\((2,3)\\cdot(4,-1)\\) vaut :',
        options: ['5', '11', '8', '−3'],
        reponse: 0,
        explication: '\\(2\\times4 + 3\\times(-1) = 8 - 3 = 5\\).'
      },
      {
        id: 'rdo-q6',
        question: 'Le résultat d\'un produit vectoriel est :',
        options: [
          'Un vecteur orthogonal aux deux',
          'Un scalaire',
          'Toujours nul',
          'Un vecteur colinéaire'
        ],
        reponse: 0,
        explication: '\\(\\vec{u}\\wedge\\vec{v}\\) est orthogonal à \\(\\vec{u}\\) et \\(\\vec{v}\\) (main droite).'
      },
      {
        id: 'rdo-q7',
        question: 'Que vaut \\(\\vec{x}\\wedge\\vec{y}\\) dans une base directe ?',
        options: ['\\(\\vec{z}\\)', '\\(-\\vec{z}\\)', '\\(\\vec{x}\\)', '\\(\\vec{0}\\)'],
        reponse: 0,
        explication: 'Base orthonormée directe : \\(\\vec{x}\\wedge\\vec{y}=\\vec{z}\\).'
      },
      {
        id: 'rdo-q8',
        question: 'Le produit vectoriel est :',
        options: ['Antisymétrique', 'Commutatif', 'Un scalaire', 'Toujours nul'],
        reponse: 0,
        explication: '\\(\\vec{u}\\wedge\\vec{v} = -\\,\\vec{v}\\wedge\\vec{u}\\).'
      },
      {
        id: 'rdo-q9',
        question: 'Dans un changement de base par rotation \\(\\theta\\), \\(\\vec{x}_j\\) vaut :',
        options: [
          '\\(\\cos\\theta\\,\\vec{x}_i + \\sin\\theta\\,\\vec{y}_i\\)',
          '\\(\\sin\\theta\\,\\vec{x}_i - \\cos\\theta\\,\\vec{y}_i\\)',
          '\\(\\cos\\theta\\,\\vec{x}_i\\)',
          '\\(-\\sin\\theta\\,\\vec{x}_i + \\cos\\theta\\,\\vec{y}_i\\)'
        ],
        reponse: 0,
        explication: '\\(\\vec{x}_j = \\cos\\theta\\,\\vec{x}_i + \\sin\\theta\\,\\vec{y}_i\\) ; \\(\\vec{y}_j = -\\sin\\theta\\,\\vec{x}_i + \\cos\\theta\\,\\vec{y}_i\\).'
      },
      {
        id: 'rdo-q10',
        question: 'Le vecteur rotation \\(\\vec{\\Omega}_{j/i}\\) est nul quand les bases sont :',
        options: ['En translation', 'En rotation', 'Orthogonales', 'Identiques en norme'],
        reponse: 0,
        explication: '\\(\\vec{\\Omega} = \\vec{0}\\) en translation ; non nul (selon l\'axe, norme \\(\\dot\\theta\\)) en rotation.'
      }
    ]
  },

  'rds-forces': {
    id: 'rds-forces',
    matiere: 'RDS',
    chapitre: 'Forces, moments & couples',
    description: 'Résultante, moment d\'une force, couple, centre de gravité et moments quadratiques',
    resume: {
      sections: [
        {
          titre: 'Forces concourantes & résultante',
          formule: '\\vec{R} = \\vec{F}_1 + \\vec{F}_2 + \\cdots',
          contenu: 'Des forces concourantes coplanaires ont le même point d\'application et sont dans un même plan.\n\nLa résultante \\(\\vec{R}\\) est la force unique équivalente au système. Graphiquement : forces bout à bout (dyname). Analytiquement : on somme les composantes.\n\\[ R = \\sqrt{R_x^2 + R_y^2}, \\qquad \\alpha_R = \\arctan\\frac{R_y}{R_x} \\]'
        },
        {
          titre: 'Décomposition & action-réaction',
          contenu: 'Une force peut être décomposée en plusieurs composantes de directions choisies (utile pour les problèmes d\'équilibre).\n\nPrincipe d\'action-réaction (Newton) : si A exerce une force sur B, B exerce sur A une force de même support, même grandeur, sens opposé. Les forces vont toujours par paires.\n\nUn corps en équilibre (immobile) ⟺ dyname fermé (\\(\\vec{R} = \\vec{0}\\)).'
        },
        {
          titre: 'Moment d\'une force',
          schema: 'moment_levier',
          formule: 'M_O = F \\times d',
          contenu: 'Le moment d\'une force \\(\\vec{F}\\) par rapport à un point O = produit de \\(F\\) par le bras de levier \\(d\\) (distance perpendiculaire de O à la ligne d\'action).\n\nUnité : N·m. Sens : positif dans le sens trigonométrique (anti-horaire).\n\nForme vectorielle : \\(\\vec{M}_O(\\vec{F}) = \\vec{OA}\\wedge\\vec{F}\\). En problème plan, \\(\\vec{M} = M_z\\,\\vec{z}\\).'
        },
        {
          titre: 'Théorème de Varignon',
          formule: 'M_O = F_x\\,d_y + F_y\\,d_x',
          contenu: 'Le moment d\'une force par rapport à un point = somme des moments de ses composantes \\(F_x\\), \\(F_y\\) par rapport à ce point.\n\nPour plusieurs forces, le moment résultant = somme algébrique des moments de chaque force. Les moments s\'additionnent algébriquement.'
        },
        {
          titre: 'Transport de moment',
          formule: '\\vec{M}_B(\\vec{R}) = \\vec{M}_A(\\vec{R}) + \\vec{BA}\\wedge\\vec{R}',
          contenu: 'Pour changer le point de calcul d\'un moment (« BABAR ») : le moment en B = moment en A + \\(\\vec{BA}\\wedge\\vec{R}\\).\n\nRappel produit vectoriel : \\(\\vec{x}\\wedge\\vec{y}=\\vec{z}\\), etc.\n\nLa résultante \\(\\vec{R}\\), elle, ne dépend pas du point.'
        },
        {
          titre: 'Couple et réduction',
          formule: 'M = F \\times d \\quad (\\vec{R} = \\vec{0})',
          contenu: 'Un couple = deux forces égales, opposées, à lignes d\'action parallèles. Sa résultante est nulle mais son moment \\(M = F\\,d\\) est constant (indépendant du point) → le couple peut être déplacé librement.\n\nRéduction : toute force appliquée en un point peut être transportée en un autre point A à condition d\'ajouter un couple de moment \\(\\pm F\\,d\\). On obtient un système « couple-force » équivalent.'
        },
        {
          titre: 'Centre de gravité',
          formule: 'Y_G = \\frac{\\displaystyle\\iint y\\,dS}{S} \\qquad X_G = \\frac{\\displaystyle\\iint x\\,dS}{S}',
          contenu: 'Le centre de gravité (barycentre) d\'une section est la moyenne pondérée des positions.\n\nPour une section décomposable en sous-sections d\'aires \\(S_i\\) et centres \\((X_{Gi}, Y_{Gi})\\) :\n\\[ X_G = \\frac{\\sum S_i X_{Gi}}{\\sum S_i} \\]\n\nSi la section a un axe de symétrie, G est forcément sur cet axe.'
        },
        {
          titre: 'Théorèmes de Guldin',
          formule: 'S = L\\cdot 2\\pi r_G \\qquad V = S\\cdot 2\\pi r_G',
          contenu: '• 1er (surface) : l\'aire engendrée par une courbe tournant autour d\'un axe (ne la traversant pas) = longueur de la courbe × circonférence décrite par son barycentre.\n• 2e (volume) : le volume engendré par une surface tournant autour d\'un axe = aire × circonférence décrite par son barycentre.\n\nPratique pour trouver un centre de gravité ou une aire/volume de révolution.'
        },
        {
          titre: 'Moment quadratique (inertie)',
          formule: 'I_{Ox} = \\iint y^2\\,dS \\qquad I_{rect/GZ} = \\frac{b\\,h^3}{12}',
          contenu: 'Le moment quadratique caractérise la répartition géométrique de la matière autour d\'un axe (toujours positif). Il est d\'autant plus grand que la matière est éloignée de l\'axe.\n\n• Rectangle (base b, hauteur h) : \\(I_{GZ} = \\dfrac{b h^3}{12}\\)\n• Moment polaire : \\(I_O = \\iint r^2\\,dS = I_{Ox} + I_{Oy}\\) (car \\(r^2 = x^2 + y^2\\))\n\nÀ ne pas confondre avec le moment statique \\(\\iint y\\,dS\\).'
        },
        {
          titre: 'Théorème de Huygens',
          formule: 'I_{\\Delta} = I_{G} + S\\,d^2',
          contenu: 'Le moment quadratique par rapport à un axe \\(\\Delta\\) = moment par rapport à l\'axe parallèle passant par G, augmenté de \\(S\\,d^2\\) (\\(d\\) = distance entre les deux axes).\n\nPour une section composée : \\(I_\\Delta = \\sum (I_{Gi} + S_i d_i^2)\\).\n\nLes moments quadratiques s\'ajoutent et se retranchent → pratique pour les sections composées (ex : profilé en I).'
        }
      ]
    },
    methodes: [
      {
        titre: 'Calculer une résultante (méthode analytique)',
        contenu: 'On projette chaque force sur x et y, on somme, puis on recompose.\n\n1. Pour chaque force : \\(F_{ix} = F_i\\cos\\alpha_i\\), \\(F_{iy} = F_i\\sin\\alpha_i\\).\n2. Sommer : \\(R_x = \\sum F_{ix}\\), \\(R_y = \\sum F_{iy}\\).\n3. Recomposer :\n\\[ R = \\sqrt{R_x^2 + R_y^2}, \\qquad \\alpha_R = \\arctan\\frac{R_y}{R_x} \\]\n\n⚠️ Attention au quadrant pour l\'angle final.'
      },
      {
        titre: 'Calculer un moment (bras de levier ou vectoriel)',
        contenu: 'Deux méthodes équivalentes :\n\n• Bras de levier : \\(M_O = F \\times d\\), avec \\(d\\) la distance perpendiculaire de O à la ligne d\'action. Signe : + si anti-horaire.\n\n• Vectorielle : \\(\\vec{M}_O = \\vec{OA}\\wedge\\vec{F}\\) où A est un point quelconque de la ligne d\'action.\n\nEn plan : \\(M_z = x F_y - y F_x\\) (Varignon).'
      },
      {
        titre: 'Transporter un moment en un autre point',
        contenu: 'On utilise la relation « BABAR » :\n\\[ \\vec{M}_B = \\vec{M}_A + \\vec{BA}\\wedge\\vec{R} \\]\n\nÉtapes :\n1. Connaître le moment en A et la résultante \\(\\vec{R}\\).\n2. Calculer le vecteur \\(\\vec{BA}\\).\n3. Faire le produit vectoriel et l\'ajouter.\n\nUtile pour réduire un système de forces en un point choisi.'
      },
      {
        titre: 'Appliquer Huygens à une section composée',
        contenu: 'Pour le moment quadratique d\'une section en I, T… décomposée en rectangles :\n\n1. Trouver le centre de gravité G global.\n2. Pour chaque sous-section : \\(I_{Gi} = \\dfrac{b_i h_i^3}{12}\\).\n3. Transporter à G global :\n\\[ I_i = I_{Gi} + S_i d_i^2 \\]\n4. Sommer : \\(I_G = \\sum I_i\\).\n\nLes aires évidées (trous) se retranchent.'
      },
      {
        titre: '⚠️ Pièges en statique',
        contenu: '• Le bras de levier \\(d\\) est la distance PERPENDICULAIRE à la ligne d\'action, pas la distance au point d\'application.\n• Un couple a une résultante nulle mais un moment non nul.\n• Moment statique (\\(\\iint y\\,dS\\), peut être nul/négatif) ≠ moment quadratique (\\(\\iint y^2\\,dS\\), toujours positif).\n• Huygens : le terme \\(S d^2\\) s\'AJOUTE toujours (on s\'éloigne de G).\n• Toujours travailler par rapport au bon axe (celui passant par G pour les contraintes).'
      }
    ],
    quiz: [
      {
        id: 'rdf-q1',
        question: 'La résultante d\'un système de forces concourantes est :',
        options: [
          'La force unique équivalente au système',
          'La plus grande des forces',
          'Toujours nulle',
          'La moyenne des forces'
        ],
        reponse: 0,
        explication: 'C\'est la force unique dont l\'effet équivaut à celui de tout le système.'
      },
      {
        id: 'rdf-q2',
        question: 'Un corps est en équilibre (immobile) lorsque :',
        options: [
          'Le dyname est fermé (R = 0)',
          'Une seule force agit',
          'La résultante est maximale',
          'Les moments sont maximaux'
        ],
        reponse: 0,
        explication: 'Dyname fermé ⟺ \\(\\vec{R} = \\vec{0}\\) ⟺ corps en équilibre.'
      },
      {
        id: 'rdf-q3',
        question: 'Le moment d\'une force par rapport à un point vaut :',
        options: ['\\(M = F \\times d\\)', '\\(M = F / d\\)', '\\(M = F + d\\)', '\\(M = F \\times F\\)'],
        reponse: 0,
        explication: '\\(M_O = F \\times d\\), où \\(d\\) est le bras de levier (distance perpendiculaire). Unité : N·m.'
      },
      {
        id: 'rdf-q4',
        question: 'Le bras de levier d est :',
        options: [
          'La distance perpendiculaire de O à la ligne d\'action',
          'La distance de O au point d\'application',
          'La longueur de la force',
          'L\'angle de la force'
        ],
        reponse: 0,
        explication: 'C\'est la distance perpendiculaire abaissée de O sur la ligne d\'action de F.'
      },
      {
        id: 'rdf-q5',
        question: 'La forme vectorielle du moment est :',
        options: ['\\(\\vec{M}_O = \\vec{OA}\\wedge\\vec{F}\\)', '\\(\\vec{M}_O = \\vec{OA}\\cdot\\vec{F}\\)', '\\(\\vec{M}_O = \\vec{OA}+\\vec{F}\\)', '\\(\\vec{M}_O = \\vec{F}/\\vec{OA}\\)'],
        reponse: 0,
        explication: 'Produit vectoriel : \\(\\vec{M}_O(\\vec{F}) = \\vec{OA}\\wedge\\vec{F}\\).'
      },
      {
        id: 'rdf-q6',
        question: 'Un couple de forces se caractérise par :',
        options: [
          'Résultante nulle, moment non nul',
          'Résultante non nulle, moment nul',
          'Résultante et moment nuls',
          'Une seule force'
        ],
        reponse: 0,
        explication: 'Deux forces égales opposées parallèles : \\(\\vec{R}=\\vec{0}\\) mais \\(M = F d \\neq 0\\).'
      },
      {
        id: 'rdf-q7',
        question: 'Le théorème de Varignon dit que le moment résultant est :',
        options: [
          'La somme des moments de chaque force',
          'Le produit des moments',
          'Le moment de la plus grande force',
          'Toujours nul'
        ],
        reponse: 0,
        explication: 'Les moments s\'additionnent algébriquement.'
      },
      {
        id: 'rdf-q8',
        question: 'Si une section a un axe de symétrie, son centre de gravité :',
        options: [
          'Est situé sur cet axe',
          'Est au coin de la section',
          'N\'existe pas',
          'Est hors de la section'
        ],
        reponse: 0,
        explication: 'Le barycentre appartient nécessairement à tout axe de symétrie.'
      },
      {
        id: 'rdf-q9',
        question: 'Le moment quadratique d\'une section rectangulaire (base b, hauteur h) par rapport à GZ est :',
        options: ['\\(\\dfrac{b h^3}{12}\\)', '\\(\\dfrac{b h^3}{3}\\)', '\\(\\dfrac{b h^2}{6}\\)', '\\(b h\\)'],
        reponse: 0,
        explication: '\\(I_{GZ} = \\dfrac{b h^3}{12}\\) (axe passant par le centre de gravité).'
      },
      {
        id: 'rdf-q10',
        question: 'Le théorème de Huygens s\'écrit :',
        options: ['\\(I_\\Delta = I_G + S d^2\\)', '\\(I_\\Delta = I_G - S d^2\\)', '\\(I_\\Delta = I_G \\times d\\)', '\\(I_\\Delta = S d^2\\)'],
        reponse: 0,
        explication: 'On ajoute \\(S d^2\\) au moment par rapport à l\'axe passant par G (d = distance entre axes).'
      }
    ]
  },

  'mat-proprietes': {
    id: 'mat-proprietes',
    matiere: 'Matériaux',
    chapitre: 'Propriétés mécaniques',
    description: 'Contrainte, déformation, essai de traction, dureté, résilience et fatigue',
    resume: {
      sections: [
        {
          titre: 'Contrainte et déformation',
          formule: '\\sigma = \\frac{F}{S} \\qquad \\varepsilon = \\frac{\\Delta L}{L_0}',
          contenu: 'Deux grandeurs fondamentales :\n• Contrainte \\(\\sigma\\) : force rapportée à la surface, en Pa (souvent MPa ou GPa). Intensité de la sollicitation.\n• Déformation \\(\\varepsilon\\) : variation relative de longueur, sans unité (souvent en %).\n\nDeux types de déformation :\n• Élastique : réversible (le matériau reprend sa forme).\n• Plastique : irréversible (déformation permanente).'
        },
        {
          titre: 'Essai de traction',
          schema: 'courbe_traction',
          contenu: 'On tire sur une éprouvette et on trace la courbe \\(\\sigma\\)–\\(\\varepsilon\\). Elle révèle les propriétés mécaniques :\n\n• Domaine élastique (linéaire) : pente = module de Young.\n• Limite d\'élasticité \\(R_e\\) : fin du domaine réversible.\n• Résistance à la traction \\(R_m\\) : contrainte maximale.\n• Striction puis rupture.\n\nLa striction (réduction de section) apparaît après \\(R_m\\).'
        },
        {
          titre: 'Loi de Hooke & module de Young',
          formule: '\\sigma = E\\,\\varepsilon',
          contenu: 'Dans le domaine élastique, contrainte et déformation sont proportionnelles (loi de Hooke).\n\nLe module de Young \\(E\\) (en GPa) mesure la RIGIDITÉ : un \\(E\\) élevé = peu de déformation sous charge.\n\nExemples : acier \\(E \\approx 210\\) GPa, aluminium \\(E \\approx 70\\) GPa. L\'aluminium se déforme donc ~3× plus que l\'acier à contrainte égale.'
        },
        {
          titre: 'Limite élastique, résistance, ductilité',
          formule: 'R_e,\\ R_m\\ (\\text{MPa}) \\qquad A\\% = \\frac{L_f - L_0}{L_0}\\times 100',
          contenu: '• \\(R_e\\) (ou \\(R_{e0{,}2}\\)) : limite d\'élasticité — au-delà, déformation permanente.\n• \\(R_m\\) : résistance maximale à la traction.\n• Allongement à la rupture \\(A\\%\\) : mesure la ductilité.\n\nMatériau ductile : grande déformation plastique avant rupture (métaux). Matériau fragile : rupture sans déformation plastique (céramiques, verre).'
        },
        {
          titre: 'Dureté',
          contenu: 'La dureté = résistance à une déformation plastique localisée (pénétration d\'un indenteur). Sans unité (indice).\n\nTrois essais principaux :\n• Brinell (HBW) : bille\n• Vickers (HV) : pyramide diamant\n• Rockwell (HRC, HRB) : cône ou bille, lecture directe\n\nLa dureté est corrélée à la résistance \\(R_m\\).'
        },
        {
          titre: 'Résilience et ténacité',
          contenu: '• Résilience : énergie absorbée à la rupture lors d\'un choc (essai de flexion par choc — mouton pendule Charpy), en Joules.\n• Ténacité : capacité à absorber de l\'énergie et à s\'opposer à la propagation des fissures (aire sous la courbe \\(\\sigma\\)–\\(\\varepsilon\\), ou \\(K_{IC}\\)).\n\nUn matériau tenace résiste à la fissuration ; un matériau fragile non.\n\nPour les plastiques, la température de transition vitreuse \\(T_g\\) sépare les comportements fragile / ductile.'
        },
        {
          titre: 'Fatigue',
          formule: '\\sigma_D \\text{ : limite de fatigue}',
          contenu: 'La fatigue est la rupture sous des contraintes répétées (cycliques), même inférieures à la limite d\'élasticité, après un grand nombre de cycles.\n\nLa limite de fatigue \\(\\sigma_D\\) est la contrainte en dessous de laquelle la pièce ne rompt jamais (courbe de Wöhler).\n\n⚠️ Les défauts géométriques (angles vifs, entailles) concentrent les contraintes et réduisent fortement la tenue en fatigue.'
        },
        {
          titre: 'Écrouissage',
          contenu: 'L\'écrouissage = durcissement d\'un métal par déformation plastique (ex : laminage, emboutissage). La multiplication des dislocations gêne leur mouvement.\n\nEffet : \\(R_e\\), \\(R_m\\) et la dureté AUGMENTENT, mais la ductilité DIMINUE.\n\nUn recuit (traitement thermique) permet ensuite de restaurer la ductilité. La relation de Hall-Petch lie la limite élastique à la taille de grain (grain plus fin → plus dur).'
        }
      ]
    },
    methodes: [
      {
        titre: 'Calculer une contrainte de traction',
        contenu: 'Exemple : fil d\'aluminium de diamètre 2 mm soutenant 15 kg.\n\nSection :\n\\[ S = \\pi r^2 = \\pi (10^{-3})^2 \\approx 3{,}14\\times10^{-6}\\ \\text{m}^2 \\]\n\nForce (poids) : \\(F = mg = 15\\times 9{,}81 \\approx 147\\ \\text{N}\\).\n\nContrainte :\n\\[ \\sigma = \\frac{F}{S} = \\frac{147}{3{,}14\\times10^{-6}} \\approx 47\\ \\text{MPa} \\]\n\nÀ comparer à \\(R_e = 60\\) MPa : \\(47 < 60\\) → le fil reste dans le domaine élastique (pas de rupture).'
      },
      {
        titre: 'Exploiter la loi de Hooke',
        contenu: 'Dans le domaine élastique, \\(\\sigma = E\\varepsilon\\) donne la déformation :\n\\[ \\varepsilon = \\frac{\\sigma}{E} \\]\n\nÀ contrainte égale, le rapport des déformations de deux matériaux est l\'inverse du rapport des modules :\n\\[ \\frac{\\varepsilon_{alu}}{\\varepsilon_{acier}} = \\frac{E_{acier}}{E_{alu}} = \\frac{210}{70} = 3 \\]\n\nL\'aluminium se déforme 3× plus que l\'acier.'
      },
      {
        titre: 'Lire une courbe de traction',
        contenu: 'Dans l\'ordre, sur la courbe \\(\\sigma\\)–\\(\\varepsilon\\) :\n1. Partie linéaire (élastique) → pente = \\(E\\).\n2. Fin de la linéarité → limite élastique \\(R_e\\).\n3. Sommet de la courbe → résistance \\(R_m\\).\n4. Striction (la section diminue localement).\n5. Point final → rupture, donne \\(A\\%\\).\n\nL\'aire sous la courbe représente la ténacité (énergie absorbée).'
      },
      {
        titre: '⚠️ Pièges sur les propriétés mécaniques',
        contenu: '• La loi de Hooke \\(\\sigma = E\\varepsilon\\) ne vaut que dans le domaine ÉLASTIQUE.\n• La striction apparaît APRÈS \\(R_m\\), pas entre \\(R_e\\) et \\(R_m\\).\n• Écrouissage : augmente \\(R_e\\)/\\(R_m\\)/dureté mais DIMINUE la ductilité.\n• Ductile ≠ élastique : la ductilité est une capacité de déformation PLASTIQUE.\n• La fatigue peut rompre une pièce sous une contrainte pourtant inférieure à \\(R_e\\).'
      }
    ],
    quiz: [
      {
        id: 'mpr-q1',
        question: 'La contrainte \\(\\sigma\\) est définie par :',
        options: ['\\(F/S\\)', '\\(\\Delta L/L_0\\)', '\\(F \\times S\\)', '\\(E \\times S\\)'],
        reponse: 0,
        explication: 'Contrainte = force / surface (en Pa, souvent MPa).'
      },
      {
        id: 'mpr-q2',
        question: 'La déformation \\(\\varepsilon\\) est :',
        options: ['\\(\\Delta L/L_0\\) (sans unité)', '\\(F/S\\) en MPa', 'une force', 'en Newton'],
        reponse: 0,
        explication: 'Variation relative de longueur, sans unité (souvent en %).'
      },
      {
        id: 'mpr-q3',
        question: 'La loi de Hooke (domaine élastique) s\'écrit :',
        options: ['\\(\\sigma = E\\,\\varepsilon\\)', '\\(\\sigma = E/\\varepsilon\\)', '\\(\\varepsilon = E\\,\\sigma\\)', '\\(\\sigma = F\\,\\varepsilon\\)'],
        reponse: 0,
        explication: 'Contrainte proportionnelle à la déformation, coefficient = module de Young E.'
      },
      {
        id: 'mpr-q4',
        question: 'Le module de Young E caractérise :',
        options: ['La rigidité', 'La dureté', 'La ductilité', 'La densité'],
        reponse: 0,
        explication: 'E = rigidité : un E élevé signifie peu de déformation sous charge.'
      },
      {
        id: 'mpr-q5',
        question: 'Un matériau fragile se caractérise par :',
        options: [
          'Une rupture sans déformation plastique',
          'Une grande déformation plastique',
          'Un module de Young nul',
          'Une forte ductilité'
        ],
        reponse: 0,
        explication: 'Fragile = casse net, sans se déformer plastiquement (ex : verre, céramique).'
      },
      {
        id: 'mpr-q6',
        question: 'La limite d\'élasticité \\(R_e\\) marque :',
        options: [
          'Le début de la déformation permanente',
          'La rupture du matériau',
          'Le début de l\'essai',
          'La fin de la striction'
        ],
        reponse: 0,
        explication: 'Au-delà de \\(R_e\\), la déformation devient irréversible (plastique).'
      },
      {
        id: 'mpr-q7',
        question: 'Quel essai mesure la dureté ?',
        options: ['Vickers / Brinell / Rockwell', 'Charpy', 'Traction', 'Wöhler'],
        reponse: 0,
        explication: 'Vickers (HV), Brinell (HBW), Rockwell (HRC) : résistance à la pénétration.'
      },
      {
        id: 'mpr-q8',
        question: 'La fatigue provoque la rupture :',
        options: [
          'Sous contraintes cycliques répétées',
          'En une seule charge',
          'uniquement au-dessus de Rm',
          'par chauffage'
        ],
        reponse: 0,
        explication: 'Sous sollicitations répétées, même sous \\(R_e\\), après de nombreux cycles.'
      },
      {
        id: 'mpr-q9',
        question: 'L\'écrouissage d\'un métal a pour effet :',
        options: [
          'Augmenter Re/Rm/dureté, diminuer la ductilité',
          'Diminuer la dureté',
          'Augmenter la ductilité',
          'Ne rien changer'
        ],
        reponse: 0,
        explication: 'Le durcissement par déformation plastique augmente la résistance mais fragilise (↓ ductilité).'
      },
      {
        id: 'mpr-q10',
        question: 'La résilience se mesure par :',
        options: [
          'L\'essai de choc au mouton pendule (Charpy)',
          'L\'essai de traction',
          'L\'essai Rockwell',
          'La masse volumique'
        ],
        reponse: 0,
        explication: 'Énergie absorbée à la rupture par choc → mouton pendule Charpy (en Joules).'
      }
    ]
  },

  'vib-1ddl': {
    id: 'vib-1ddl',
    matiere: 'Vibration des structures',
    chapitre: 'Vibrations à 1 degré de liberté',
    description: 'Système masse-ressort-amortisseur, mise en équation et réponse libre',
    resume: {
      sections: [
        {
          titre: 'Généralités sur les vibrations',
          contenu: 'Une vibration est un mouvement oscillatoire autour d\'une position d\'équilibre. Tout système vibratoire combine :\n• une masse (énergie cinétique),\n• une raideur / ressort (énergie potentielle),\n• un amortissement (dissipation d\'énergie).\n\nClassification :\n• Libres (après une excitation initiale) vs forcées (force externe entretenue).\n• Non amorties (sans perte) vs amorties.'
        },
        {
          titre: 'Modèle à 1 ddl',
          schema: 'masse_ressort_amortisseur',
          contenu: 'Le système à 1 degré de liberté = une masse \\(M\\), un ressort de raideur \\(K\\), un amortisseur visqueux de coefficient \\(C\\).\n\nC\'est le modèle de base : un système complexe est souvent ramené à un 1 ddl pour une première analyse (ex : machine sur suspension).\n\nLe déplacement total se décompose : \\(x_{tot} = x_{sta} + x(t)\\), où \\(x(t)\\) est l\'oscillation autour de l\'équilibre.'
        },
        {
          titre: 'Mise en équation (PFD)',
          formule: 'M\\ddot{x} + C\\dot{x} + K x = F(t)',
          contenu: 'Le principe fondamental de la dynamique appliqué à la masse donne l\'équation du mouvement.\n\nBilan des forces : rappel du ressort \\(-Kx\\), amortisseur \\(-C\\dot{x}\\), poids, force \\(F(t)\\).\n\n⚠️ Les efforts constants (poids) disparaissent car on travaille autour de la position d\'équilibre statique (\\(Kx_{sta} + Mg = 0\\)).'
        },
        {
          titre: 'Grandeurs caractéristiques',
          formule: '\\omega_0 = \\sqrt{\\frac{K}{M}} \\qquad C_c = 2\\sqrt{KM} \\qquad \\xi = \\frac{C}{2\\sqrt{KM}}',
          contenu: '• Pulsation propre \\(\\omega_0 = \\sqrt{K/M}\\) (rad/s) ; fréquence propre \\(f_0 = \\omega_0/2\\pi\\).\n• Amortissement critique \\(C_c = 2\\sqrt{KM}\\).\n• Facteur d\'amortissement \\(\\xi = C/C_c = C/(2M\\omega_0)\\).\n\nForme canonique :\n\\[ \\ddot{x} + 2\\xi\\omega_0\\dot{x} + \\omega_0^2 x = 0 \\]'
        },
        {
          titre: 'Réponse libre — les 3 régimes',
          formule: 'p^2 + 2\\xi\\omega_0 p + \\omega_0^2 = 0,\\quad \\Delta = 4\\omega_0^2(\\xi^2 - 1)',
          contenu: 'On résout l\'équation caractéristique. Selon \\(\\xi\\) :\n\n• \\(0 < \\xi < 1\\) : régime pseudo-périodique (sous-amorti) — oscillations qui décroissent.\n• \\(\\xi = 1\\) : régime critique — retour le plus rapide sans osciller.\n• \\(\\xi > 1\\) : régime apériodique (sur-amorti) — retour lent sans oscillation.'
        },
        {
          titre: 'Régime pseudo-périodique (ξ < 1)',
          formule: 'x(t) = X\\,e^{-\\xi\\omega_0 t}\\sin(\\omega_a t - \\varphi)',
          contenu: 'Cas le plus fréquent (structures réelles : \\(\\xi\\) de quelques %).\n\nPulsation amortie :\n\\[ \\omega_a = \\omega_0\\sqrt{1 - \\xi^2} \\]\n\nLe déplacement oscille entre deux enveloppes exponentielles \\(\\pm X e^{-\\xi\\omega_0 t}\\) et tend vers 0. Pseudo-période : \\(T = 2\\pi/\\omega_a\\). Plus \\(\\xi\\) est grand, plus l\'amortissement est rapide.'
        },
        {
          titre: 'Régimes transitoire et forcé',
          contenu: 'Pour une EDO avec second membre, la solution est \\(x(t) = x_h(t) + x_p(t)\\) :\n• Régime transitoire : la partie amortie \\(x_h(t)\\), qui s\'éteint avec le temps.\n• Régime permanent (forcé) : \\(x_p(t)\\) imposé par \\(F(t)\\), qui subsiste.\n\nQuand la fréquence d\'excitation s\'approche de \\(\\omega_0\\), l\'amplitude devient maximale : c\'est la résonance (dangereuse pour les structures).'
        }
      ]
    },
    methodes: [
      {
        titre: 'Mettre un système 1 ddl en équation',
        contenu: '1. Isoler la masse et faire le bilan des forces.\n2. Appliquer le PFD : \\(M\\ddot{x} = \\sum F\\).\n3. Travailler autour de l\'équilibre statique → les poids disparaissent.\n\nOn obtient toujours la même forme :\n\\[ M\\ddot{x} + C\\dot{x} + K x = F(t) \\]\n\nMême un circuit RLC série suit cette forme : \\(L\\ddot{q} + R\\dot{q} + \\frac{1}{C}q = e(t)\\).'
      },
      {
        titre: 'Calculer pulsation propre et amortissement',
        contenu: 'À partir de \\(M\\), \\(K\\), \\(C\\) :\n\\[ \\omega_0 = \\sqrt{\\frac{K}{M}}, \\qquad \\xi = \\frac{C}{2\\sqrt{KM}} \\]\n\nExemple : \\(M = 10\\) kg, \\(K = 1000\\) N/m, \\(C = 20\\) N·s/m.\n\\[ \\omega_0 = \\sqrt{100} = 10\\ \\text{rad/s} \\]\n\\[ \\xi = \\frac{20}{2\\sqrt{10000}} = \\frac{20}{200} = 0{,}1 \\]\n\\(\\xi < 1\\) → régime pseudo-périodique.'
      },
      {
        titre: 'Déterminer le régime d\'un système',
        contenu: 'On compare \\(\\xi\\) à 1 (ou \\(C\\) à \\(C_c = 2\\sqrt{KM}\\)) :\n\n• \\(\\xi < 1\\) → pseudo-périodique : \\(\\omega_a = \\omega_0\\sqrt{1-\\xi^2}\\), oscillations amorties.\n• \\(\\xi = 1\\) → critique : retour le plus rapide.\n• \\(\\xi > 1\\) → apériodique : pas d\'oscillation.\n\nPour un amortissement faible (\\(\\xi \\ll 1\\)), \\(\\omega_a \\approx \\omega_0\\).'
      },
      {
        titre: '⚠️ Pièges en vibrations',
        contenu: '• Le poids disparaît de l\'équation du mouvement (on est autour de l\'équilibre).\n• Ne pas confondre pulsation propre \\(\\omega_0 = \\sqrt{K/M}\\) et pulsation amortie \\(\\omega_a = \\omega_0\\sqrt{1-\\xi^2}\\).\n• La résonance se produit près de \\(\\omega_0\\), pas à \\(\\xi = 0\\) seulement.\n• \\(\\xi\\) est sans dimension ; \\(C_c = 2\\sqrt{KM}\\) est la référence.'
      }
    ],
    quiz: [
      {
        id: 'vib-q1',
        question: 'Un système vibratoire à 1 ddl comporte :',
        options: [
          'Une masse, une raideur, un amortisseur',
          'Deux masses',
          'Un seul ressort',
          'Aucune masse'
        ],
        reponse: 0,
        explication: 'Masse (cinétique) + raideur/ressort (potentielle) + amortisseur (dissipation).'
      },
      {
        id: 'vib-q2',
        question: 'L\'équation du mouvement d\'un système 1 ddl est :',
        options: [
          '\\(M\\ddot{x} + C\\dot{x} + Kx = F(t)\\)',
          '\\(M\\dot{x} + Kx = 0\\)',
          '\\(Kx = F\\)',
          '\\(M\\ddot{x} = Kx\\)'
        ],
        reponse: 0,
        explication: 'PFD : masse × accélération = somme des forces (rappel, amortissement, excitation).'
      },
      {
        id: 'vib-q3',
        question: 'La pulsation propre \\(\\omega_0\\) vaut :',
        options: ['\\(\\sqrt{K/M}\\)', '\\(\\sqrt{M/K}\\)', '\\(K/M\\)', '\\(2\\sqrt{KM}\\)'],
        reponse: 0,
        explication: '\\(\\omega_0 = \\sqrt{K/M}\\) en rad/s ; \\(f_0 = \\omega_0/2\\pi\\).'
      },
      {
        id: 'vib-q4',
        question: 'Le facteur d\'amortissement \\(\\xi\\) vaut :',
        options: ['\\(\\dfrac{C}{2\\sqrt{KM}}\\)', '\\(\\dfrac{C}{M}\\)', '\\(2\\sqrt{KM}\\)', '\\(\\dfrac{K}{C}\\)'],
        reponse: 0,
        explication: '\\(\\xi = C/C_c\\) avec \\(C_c = 2\\sqrt{KM}\\) l\'amortissement critique.'
      },
      {
        id: 'vib-q5',
        question: 'Pour \\(0 < \\xi < 1\\), le régime est :',
        options: ['Pseudo-périodique (oscillations amorties)', 'Apériodique', 'Critique', 'Divergent'],
        reponse: 0,
        explication: 'Sous-amorti : oscillations qui décroissent sous une enveloppe exponentielle.'
      },
      {
        id: 'vib-q6',
        question: 'Le régime critique correspond à :',
        options: ['\\(\\xi = 1\\) (retour le plus rapide)', '\\(\\xi = 0\\)', '\\(\\xi > 1\\)', '\\(\\xi < 0\\)'],
        reponse: 0,
        explication: '\\(\\xi = 1\\) : retour à l\'équilibre le plus rapide sans oscillation.'
      },
      {
        id: 'vib-q7',
        question: 'La pulsation amortie \\(\\omega_a\\) vaut :',
        options: ['\\(\\omega_0\\sqrt{1-\\xi^2}\\)', '\\(\\omega_0\\sqrt{1+\\xi^2}\\)', '\\(\\omega_0/\\xi\\)', '\\(\\omega_0\\,\\xi\\)'],
        reponse: 0,
        explication: 'En régime pseudo-périodique : \\(\\omega_a = \\omega_0\\sqrt{1-\\xi^2}\\).'
      },
      {
        id: 'vib-q8',
        question: 'Dans l\'équation du mouvement, le poids :',
        options: [
          'N\'apparaît pas (étude autour de l\'équilibre)',
          'Double la raideur',
          'Est le terme dominant',
          'Remplace la force F(t)'
        ],
        reponse: 0,
        explication: 'Les efforts constants sont compensés par la déformation statique d\'équilibre.'
      },
      {
        id: 'vib-q9',
        question: 'La résonance se produit lorsque la fréquence d\'excitation est proche de :',
        options: ['La fréquence propre', 'Zéro', 'L\'infini', 'La fréquence d\'amortissement critique'],
        reponse: 0,
        explication: 'Près de \\(\\omega_0\\), l\'amplitude devient maximale → résonance.'
      },
      {
        id: 'vib-q10',
        question: 'Pour \\(M=10\\) kg et \\(K=1000\\) N/m, \\(\\omega_0\\) vaut :',
        options: ['10 rad/s', '100 rad/s', '1 rad/s', '0,1 rad/s'],
        reponse: 0,
        explication: '\\(\\omega_0 = \\sqrt{1000/10} = \\sqrt{100} = 10\\) rad/s.'
      }
    ]
  },

  'asserv-systemes': {
    id: 'asserv-systemes',
    matiere: 'Asservissement',
    chapitre: 'Systèmes asservis',
    description: 'Boucle fermée, fonction de transfert, réponses, stabilité et correcteurs',
    resume: {
      sections: [
        {
          titre: 'Système et système de contrôle',
          contenu: 'Un système est un agencement de composants agissant ensemble pour une tâche.\n\nUn système de contrôle interconnecte des éléments pour s\'auto-réguler ou réguler un autre système. Deux objectifs fondamentaux :\n• minimiser l\'erreur (écart entre valeur réelle et souhaitée),\n• minimiser le temps de réponse.\n\nUn système peut être électrique, mécanique, thermique, hydraulique…'
        },
        {
          titre: 'Fonction de transfert',
          formule: 'H(p) = \\frac{X(p)}{E(p)}',
          contenu: 'La modélisation d\'un système (mécanique ou électrique) conduit à sa fonction de transfert \\(H(p)\\) dans le domaine de Laplace : rapport sortie / entrée.\n\nConnaissant \\(H(p)\\), on obtient la sortie : \\(X(p) = H(p)\\,E(p)\\), puis on revient au temps par transformée inverse (décomposition en éléments simples).\n\nPrérequis : transformée de Laplace, décomposition en éléments simples.'
        },
        {
          titre: 'Boucle fermée (asservissement)',
          schema: 'boucle_fermee',
          formule: 'FTBF = \\frac{C(p)H(p)}{1 + C(p)H(p)}',
          contenu: 'Un système asservi compare la sortie mesurée à la consigne \\(X_c\\) via un comparateur, qui produit l\'erreur \\(\\varepsilon(p)\\).\n\n• FTBO (boucle ouverte) : \\(C(p)H(p)\\)\n• FTBF (boucle fermée, retour unitaire) : \\(\\dfrac{C(p)H(p)}{1 + C(p)H(p)}\\)\n\nLe retour (feedback) permet de corriger automatiquement les écarts et perturbations.'
        },
        {
          titre: 'Schéma-blocs',
          contenu: 'Un schéma-blocs représente graphiquement les relations entre signaux. Règles de manipulation :\n• Blocs en série : les fonctions de transfert se multiplient.\n• Blocs en parallèle : elles s\'additionnent.\n• Déplacement d\'un sommateur (vers l\'amont / l\'aval) : on compense en ajoutant un bloc \\(1/H\\) ou \\(H\\).\n\nObjectif : se ramener à un schéma à retour unitaire pour calculer la FTBF.'
        },
        {
          titre: 'Système du 1er ordre',
          formule: 'H(p) = \\frac{K}{1 + \\tau p}',
          contenu: 'Caractérisé par un gain statique \\(K\\) et une constante de temps \\(\\tau\\).\n\nRéponse indicielle (à un échelon) :\n\\[ x(t) = K\\left(1 - e^{-t/\\tau}\\right) \\]\n\nÀ \\(t = \\tau\\) : 63 % de la valeur finale ; à \\(t = 5\\tau\\) : > 99 % (régime établi). Pas de dépassement.'
        },
        {
          titre: 'Système du 2nd ordre',
          formule: 'G(p) = \\frac{K\\,\\omega_n^2}{p^2 + 2m\\omega_n p + \\omega_n^2}',
          contenu: 'Forme canonique avec gain \\(K\\), pulsation propre \\(\\omega_n\\), amortissement \\(m\\). Selon \\(m\\) (racines du dénominateur) :\n\n• \\(m > 1\\) : apériodique (pas de dépassement)\n• \\(m = 1\\) : régime critique\n• \\(0 < m < 1\\) : pseudo-périodique (dépassement, oscillations)\n• \\(m = 0\\) : oscillations entretenues à \\(\\omega_n\\)\n\nMême structure qu\'un système masse-ressort-amortisseur.'
        },
        {
          titre: 'Stabilité & critère de Routh',
          contenu: 'Un système est stable si, écarté de son équilibre, il y revient (analogie de la bille).\n\nCondition : tous les pôles de la FTBF (racines du dénominateur) doivent être à partie réelle négative.\n\nLe critère de Routh permet de conclure sans calculer les racines (tableau de Routh) :\n• ordre 1 \\((\\tau p + 1)\\) : stable si \\(\\tau > 0\\)\n• ordre 2 \\((p^2 + 2\\alpha\\omega_0 p + \\omega_0^2)\\) : stable si \\(\\alpha\\omega_0 > 0\\)\n\nUn pôle à partie réelle positive → système divergent (instable).'
        },
        {
          titre: 'Correcteurs (P, I, D, PID)',
          formule: 'C(p) = K_p + \\frac{K_i}{p} + K_d\\,p',
          contenu: 'Pour améliorer les performances, on insère un correcteur \\(C(p)\\) dans la boucle :\n• Proportionnel (P) : \\(C = K_p\\) — réduit l\'erreur, augmente la rapidité (mais peut déstabiliser).\n• Intégral (I) : annule l\'erreur statique.\n• Dérivé (D) : améliore la stabilité et réduit le dépassement.\n\nLe PID combine les trois. Plus de la moitié des régulations industrielles sont des PID.'
        }
      ]
    },
    methodes: [
      {
        titre: 'Calculer la fonction de transfert en boucle fermée',
        contenu: 'Pour un retour unitaire avec correcteur \\(C(p)\\) et procédé \\(H(p)\\) :\n\n1. FTBO = \\(C(p)H(p)\\).\n2. Appliquer la formule :\n\\[ FTBF = \\frac{C(p)H(p)}{1 + C(p)H(p)} \\]\n\nPour un schéma complexe, le simplifier d\'abord (séries, parallèles, déplacement de sommateurs) pour se ramener à un retour unitaire.'
      },
      {
        titre: 'Résoudre un système avec Laplace',
        contenu: 'Connaissant \\(H(p)\\) et l\'entrée \\(e(t)\\) :\n1. Transformer l\'entrée : \\(E(p) = \\mathcal{L}\\{e(t)\\}\\).\n2. Calculer la sortie : \\(X(p) = H(p)\\,E(p)\\).\n3. Décomposer \\(X(p)\\) en éléments simples.\n4. Revenir au temps : \\(x(t) = \\mathcal{L}^{-1}\\{X(p)\\}\\).\n\nExemple (1er ordre, échelon) : \\(x(t) = K(1 - e^{-t/\\tau})\\).'
      },
      {
        titre: 'Étudier la stabilité',
        contenu: '1. Déterminer le dénominateur de la FTBF (polynôme caractéristique).\n2. Vérifier que tous ses pôles sont à partie réelle négative.\n3. Sinon, construire le tableau de Routh : le système est stable si tous les termes de la 1re colonne sont de même signe.\n\nExemple ordre 2 : \\(p^2 + 2\\alpha\\omega_0 p + \\omega_0^2\\) stable si \\(\\alpha\\omega_0 > 0\\).'
      },
      {
        titre: 'Régler un correcteur proportionnel',
        contenu: 'Exemple : viser une marge de phase de 45°.\n\n1. Choisir le correcteur (ici proportionnel \\(C = K_p\\)).\n2. Sur le diagramme de Bode, repérer la pulsation où la phase vaut −135° (pour 45° de marge).\n3. Déplacer la courbe de gain pour que cette pulsation devienne la nouvelle coupure (ex : +45 dB) :\n\\[ 20\\log_{10}(K_p) = 45 \\Rightarrow K_p = 10^{45/20} \\]'
      },
      {
        titre: '⚠️ Pièges en asservissement',
        contenu: '• FTBF = \\(\\dfrac{FTBO}{1 + FTBO}\\) (ne pas oublier le « 1 + » au dénominateur).\n• Augmenter le gain \\(K_p\\) accélère mais peut rendre le système instable.\n• Un correcteur intégral annule l\'erreur statique ; le dérivé stabilise.\n• Stabilité ⟺ pôles à partie réelle négative (pas seulement un pôle sur deux).\n• Toujours travailler en Laplace, puis revenir au temps par transformée inverse.'
      }
    ],
    quiz: [
      {
        id: 'asr-q1',
        question: 'Les deux objectifs d\'un système de contrôle sont :',
        options: [
          'Minimiser l\'erreur et le temps de réponse',
          'Maximiser le gain et l\'erreur',
          'Augmenter la masse',
          'Supprimer la consigne'
        ],
        reponse: 0,
        explication: 'On cherche à minimiser l\'écart à la consigne et à répondre vite.'
      },
      {
        id: 'asr-q2',
        question: 'La fonction de transfert H(p) est :',
        options: [
          'Le rapport sortie / entrée en Laplace',
          'La dérivée de la sortie',
          'L\'entrée moins la sortie',
          'Toujours égale à 1'
        ],
        reponse: 0,
        explication: '\\(H(p) = X(p)/E(p)\\) dans le domaine de Laplace.'
      },
      {
        id: 'asr-q3',
        question: 'La FTBF (retour unitaire) vaut :',
        options: [
          '\\(\\dfrac{CH}{1 + CH}\\)',
          '\\(CH\\)',
          '\\(1 + CH\\)',
          '\\(\\dfrac{1}{CH}\\)'
        ],
        reponse: 0,
        explication: 'Boucle fermée : \\(FTBF = FTBO/(1 + FTBO)\\) avec FTBO = CH.'
      },
      {
        id: 'asr-q4',
        question: 'Le comparateur d\'une boucle produit :',
        options: [
          'L\'erreur ε = consigne − mesure',
          'La somme consigne + mesure',
          'La fonction de transfert',
          'La perturbation'
        ],
        reponse: 0,
        explication: 'Il calcule l\'écart \\(\\varepsilon(p)\\) entre la consigne et la sortie mesurée.'
      },
      {
        id: 'asr-q5',
        question: 'Deux blocs en série ont pour fonction de transfert équivalente :',
        options: ['Le produit des deux', 'La somme des deux', 'La différence', 'Le quotient'],
        reponse: 0,
        explication: 'En série, les fonctions de transfert se multiplient.'
      },
      {
        id: 'asr-q6',
        question: 'La réponse indicielle d\'un 1er ordre \\(K/(1+\\tau p)\\) est :',
        options: [
          '\\(K(1 - e^{-t/\\tau})\\)',
          '\\(K e^{-t/\\tau}\\)',
          '\\(K\\sin(\\omega t)\\)',
          '\\(K\\tau t\\)'
        ],
        reponse: 0,
        explication: 'Montée exponentielle : 63 % à \\(t=\\tau\\), >99 % à \\(5\\tau\\), sans dépassement.'
      },
      {
        id: 'asr-q7',
        question: 'Un 2nd ordre avec \\(0 < m < 1\\) a une réponse :',
        options: [
          'Pseudo-périodique (avec dépassement)',
          'Apériodique',
          'Constante',
          'Divergente'
        ],
        reponse: 0,
        explication: 'Amortissement faible → oscillations amorties et dépassement.'
      },
      {
        id: 'asr-q8',
        question: 'Un système est stable si ses pôles sont :',
        options: [
          'À partie réelle négative',
          'À partie réelle positive',
          'Tous nuls',
          'Imaginaires purs'
        ],
        reponse: 0,
        explication: 'Pôles à partie réelle < 0 → la réponse libre décroît (stable).'
      },
      {
        id: 'asr-q9',
        question: 'Le correcteur qui annule l\'erreur statique est :',
        options: ['L\'intégral (I)', 'Le proportionnel (P)', 'Le dérivé (D)', 'Aucun'],
        reponse: 0,
        explication: 'L\'action intégrale annule l\'erreur statique en régime permanent.'
      },
      {
        id: 'asr-q10',
        question: 'Augmenter le gain proportionnel \\(K_p\\) a tendance à :',
        options: [
          'Accélérer mais risquer l\'instabilité',
          'Ralentir le système',
          'Toujours stabiliser',
          'Annuler la sortie'
        ],
        reponse: 0,
        explication: 'Un gain trop élevé rend le système plus rapide mais peut le déstabiliser.'
      }
    ]
  },

  'ro-progra-lineaire': {
    id: 'ro-progra-lineaire',
    matiere: 'Recherche opérationnelle',
    chapitre: 'Programmation linéaire',
    description: 'Formulation, domaine réalisable, résolution graphique et simplexe',
    resume: {
      sections: [
        {
          titre: 'Qu\'est-ce que la programmation linéaire ?',
          contenu: 'La programmation linéaire (PL) est une technique d\'optimisation : trouver les valeurs de variables de décision qui maximisent (ou minimisent) un objectif, sous des contraintes.\n\nTrès utilisée en entreprise : production, transport, finance, planification des ressources, compagnies aériennes…\n\nToutes les relations (objectif et contraintes) sont LINÉAIRES.'
        },
        {
          titre: 'Forme générale d\'un programme linéaire',
          formule: '\\max z = c_1 x_1 + c_2 x_2 + \\cdots + c_n x_n',
          contenu: 'Un programme linéaire comporte :\n• une fonction économique (objectif) à maximiser ou minimiser,\n• des contraintes (inéquations \\(\\leq\\), \\(\\geq\\) ou \\(=\\)),\n• des restrictions de signe : \\(x_j \\geq 0\\).\n\nSous contraintes :\n\\[ a_{i1}x_1 + \\cdots + a_{in}x_n \\leq b_i \\]\n\nAstuce : minimiser revient à maximiser l\'opposé : \\(\\min z = -\\max(-z)\\).'
        },
        {
          titre: 'Hypothèses du modèle',
          contenu: 'La PL repose sur 4 hypothèses :\n• Proportionnalité : chaque contribution est proportionnelle à la variable.\n• Additivité : les contributions des variables s\'ajoutent (indépendantes).\n• Divisibilité : les variables peuvent prendre des valeurs fractionnaires.\n• Certitude : tous les paramètres sont connus avec certitude.\n\n(Si les variables doivent être entières, on parle de programmation en nombres entiers.)'
        },
        {
          titre: 'Variables d\'écart',
          formule: 'a_1 x_1 + a_2 x_2 + e = b \\quad (e \\geq 0)',
          contenu: 'Pour passer d\'une inéquation (\\(\\leq\\)) à une équation, on ajoute une variable d\'écart \\(e \\geq 0\\).\n\nExemple : \\(2x_1 + x_2 \\leq 8\\) devient \\(2x_1 + x_2 + e_1 = 8\\).\n\nC\'est indispensable pour la méthode du simplexe (qui travaille sur des égalités).'
        },
        {
          titre: 'Domaine réalisable & solution optimale',
          contenu: '• Domaine réalisable : ensemble de tous les jeux de variables satisfaisant TOUTES les contraintes (solutions admissibles).\n• Solution optimale : solution réalisable qui optimise la fonction économique.\n\nQuestions clés : la solution optimale existe-t-elle ? est-elle unique ?\n\nGéométriquement (2 variables), le domaine réalisable est un polygone convexe.'
        },
        {
          titre: 'Résolution graphique (2 variables)',
          schema: 'polygone_lp',
          contenu: 'Pour 2 variables, on résout graphiquement :\n1. Tracer le domaine réalisable (polygone convexe).\n2. Tracer les droites d\'iso-profit \\(z = \\) constante (droites parallèles).\n3. L\'optimum est atteint sur un SOMMET du polygone (le dernier touché en déplaçant la droite d\'iso-profit).\n\nUn côté du polygone = une variable nulle ; un sommet = intersection de deux côtés.'
        },
        {
          titre: 'Méthode du simplexe',
          contenu: 'Au-delà de 2 variables, la résolution graphique est impossible → méthode du simplexe.\n\nPrincipe : partir d\'un sommet du domaine réalisable et se déplacer de sommet en sommet, en améliorant l\'objectif à chaque étape, jusqu\'à l\'optimum.\n\nElle utilise les variables d\'écart et un tableau (tableau du simplexe) avec des opérations de pivot. La méthode duale est une approche complémentaire.'
        }
      ]
    },
    methodes: [
      {
        titre: 'Formuler un problème de PL',
        contenu: 'Exemple : fabriquer A (marge 740 €) et B (marge 1200 €), ressources limitées.\n\n1. Variables de décision : \\(x_1\\) = quantité de A, \\(x_2\\) = quantité de B.\n2. Objectif :\n\\[ \\max z = 740x_1 + 1200x_2 \\]\n3. Contraintes (ressources) et signes :\n\\[ 2x_1 + 3x_2 \\leq 46,\\quad \\ldots,\\quad x_1, x_2 \\geq 0 \\]'
      },
      {
        titre: 'Résoudre graphiquement',
        contenu: 'Exemple : \\(\\max(2x + y)\\) sous \\(y \\leq 4\\), \\(x + 2y \\leq 10\\), \\(3x + y \\leq 15\\), \\(x,y \\geq 0\\).\n\n1. Tracer chaque contrainte et hachurer le domaine réalisable.\n2. Déplacer la droite \\(2x + y = \\text{cste}\\) vers les valeurs croissantes.\n3. Le dernier sommet touché est l\'optimum : ici \\(C(4, 3)\\).\n\\[ \\max(2x+y) = 2(4) + 3 = 11 \\]'
      },
      {
        titre: 'Préparer pour le simplexe',
        contenu: 'Transformer les inéquations en égalités avec des variables d\'écart.\n\nExemple : \\(\\max z = 40x_1 + 30x_2\\) sous \\(2x_1 \\leq 8\\), \\(x_2 \\leq 6\\), \\(x_1 + 2x_2 \\leq 15\\), \\(x_1 + x_2 \\leq 18\\) devient :\n\\[ 2x_1 + t_1 = 8,\\ x_2 + t_2 = 6,\\ \\ldots \\]\navec toutes les variables \\(\\geq 0\\). On applique ensuite le pivot du simplexe.'
      },
      {
        titre: '⚠️ Pièges en programmation linéaire',
        contenu: '• Ne pas oublier les contraintes de signe \\(x_j \\geq 0\\).\n• L\'optimum est toujours sur un SOMMET du polygone (en PL).\n• Minimiser = maximiser l\'opposé : \\(\\min z = -\\max(-z)\\).\n• Les variables d\'écart doivent rester positives.\n• Au-delà de 2 variables : passer au simplexe (le graphique ne suffit plus).'
      }
    ],
    quiz: [
      {
        id: 'rop-q1',
        question: 'La programmation linéaire sert à :',
        options: [
          'Optimiser un objectif sous contraintes',
          'Résoudre des équations différentielles',
          'Calculer des dérivées',
          'Dessiner des circuits'
        ],
        reponse: 0,
        explication: 'C\'est une technique d\'optimisation (max ou min) sous contraintes linéaires.'
      },
      {
        id: 'rop-q2',
        question: 'Un programme linéaire comporte toujours :',
        options: [
          'Objectif + contraintes + restrictions de signe',
          'Une seule équation',
          'Uniquement des inéquations',
          'Des dérivées'
        ],
        reponse: 0,
        explication: 'Fonction économique à optimiser, contraintes, et \\(x_j \\geq 0\\).'
      },
      {
        id: 'rop-q3',
        question: 'Pour minimiser z, on peut :',
        options: [
          'Maximiser \\(-z\\)',
          'Maximiser \\(z\\)',
          'Diviser par z',
          'Ignorer les contraintes'
        ],
        reponse: 0,
        explication: '\\(\\min z = -\\max(-z)\\).'
      },
      {
        id: 'rop-q4',
        question: 'Une variable d\'écart sert à :',
        options: [
          'Transformer une inéquation en équation',
          'Supprimer une contrainte',
          'Augmenter l\'objectif',
          'Rendre le problème non linéaire'
        ],
        reponse: 0,
        explication: 'On ajoute \\(e \\geq 0\\) pour passer de \\(\\leq\\) à \\(=\\) (nécessaire au simplexe).'
      },
      {
        id: 'rop-q5',
        question: 'Le domaine réalisable est :',
        options: [
          'L\'ensemble des solutions satisfaisant toutes les contraintes',
          'La solution optimale',
          'La fonction objectif',
          'Un seul point'
        ],
        reponse: 0,
        explication: 'Ensemble des solutions admissibles ; en 2D, un polygone convexe.'
      },
      {
        id: 'rop-q6',
        question: 'En résolution graphique, l\'optimum se trouve :',
        options: [
          'Sur un sommet du polygone',
          'Au centre du polygone',
          'Hors du domaine',
          'À l\'origine toujours'
        ],
        reponse: 0,
        explication: 'L\'optimum d\'un PL est atteint sur un sommet du domaine réalisable.'
      },
      {
        id: 'rop-q7',
        question: 'Les droites d\'iso-profit sont :',
        options: [
          'Des droites parallèles z = constante',
          'Les contraintes du problème',
          'Les axes du repère',
          'Des courbes quelconques'
        ],
        reponse: 0,
        explication: 'La fonction objectif \\(z = \\text{cste}\\) donne des droites parallèles.'
      },
      {
        id: 'rop-q8',
        question: 'Quand utilise-t-on le simplexe plutôt que le graphique ?',
        options: [
          'Au-delà de 2 variables',
          'Toujours pour 2 variables',
          'Jamais',
          'Uniquement sans contraintes'
        ],
        reponse: 0,
        explication: 'Le graphique ne marche qu\'à 2 variables ; au-delà → simplexe.'
      },
      {
        id: 'rop-q9',
        question: 'Dans un polygone réalisable 2D, un sommet correspond à :',
        options: [
          'L\'intersection de deux contraintes',
          'Le centre du domaine',
          'Une variable négative',
          'L\'objectif'
        ],
        reponse: 0,
        explication: 'Un sommet = intersection de deux côtés (deux variables nulles).'
      },
      {
        id: 'rop-q10',
        question: 'Le principe du simplexe est de :',
        options: [
          'Passer de sommet en sommet en améliorant l\'objectif',
          'Tester tous les points du plan',
          'Dériver la fonction objectif',
          'Ignorer les variables d\'écart'
        ],
        reponse: 0,
        explication: 'On se déplace de sommet en sommet jusqu\'à l\'optimum, via des pivots.'
      }
    ]
  },

  'maths-multivariable': {
    id: 'maths-multivariable',
    matiere: 'Maths',
    chapitre: 'Calcul multivariable',
    description: 'Dérivées partielles, gradient, différentielle, extrema et multiplicateurs de Lagrange',
    resume: {
      sections: [
        {
          titre: 'Champ scalaire & dérivée partielle',
          formule: '\\frac{\\partial f}{\\partial x} = \\lim_{h\\to 0}\\frac{f(a+h,b) - f(a,b)}{h}',
          contenu: 'Un champ scalaire \\(f(x,y,\\ldots)\\) associe un nombre à chaque point.\n\nLa dérivée partielle \\(\\dfrac{\\partial f}{\\partial x}\\) = taux de variation de \\(f\\) selon \\(x\\), les autres variables étant gardées constantes.\n\nThéorème de Schwarz : les dérivées croisées sont égales\n\\[ \\frac{\\partial^2 f}{\\partial x\\,\\partial y} = \\frac{\\partial^2 f}{\\partial y\\,\\partial x} \\]'
        },
        {
          titre: 'Gradient',
          formule: '\\vec{\\nabla} f = \\operatorname{grad} f = \\begin{pmatrix} \\partial f/\\partial x \\\\ \\partial f/\\partial y \\\\ \\partial f/\\partial z \\end{pmatrix}',
          contenu: 'Le gradient rassemble les dérivées partielles en un vecteur.\n\nPropriétés géométriques :\n• Il pointe dans la direction de plus forte croissance de \\(f\\).\n• Il est orthogonal aux lignes (ou surfaces) de niveau \\(f = \\text{cste}\\).\n\nC\'est la généralisation de la dérivée aux fonctions de plusieurs variables.'
        },
        {
          titre: 'Différentielle',
          formule: 'df = \\frac{\\partial f}{\\partial x}\\,dx + \\frac{\\partial f}{\\partial y}\\,dy',
          contenu: 'La différentielle donne la variation de \\(f\\) pour de petites variations \\(dx, dy\\) des variables.\n\nC\'est le produit scalaire du gradient par le vecteur déplacement :\n\\[ df = \\vec{\\nabla} f \\cdot \\begin{pmatrix} dx \\\\ dy \\end{pmatrix} \\]\n\nUtile en physique pour propager des incertitudes ou relier des variations (ex : thermodynamique).'
        },
        {
          titre: 'Points critiques',
          formule: '\\vec{\\nabla} f(a,b) = \\vec{0}',
          contenu: 'Un point critique annule le gradient : \\(\\dfrac{\\partial f}{\\partial x} = 0\\) ET \\(\\dfrac{\\partial f}{\\partial y} = 0\\).\n\nC\'est une condition NÉCESSAIRE (mais non suffisante) pour un extremum local. Un point critique peut être un maximum, un minimum, ou un point-selle (col).'
        },
        {
          titre: 'Nature d\'un point critique — hessien',
          formule: '\\Delta = rt - s^2,\\quad r=f_{xx},\\ s=f_{xy},\\ t=f_{yy}',
          contenu: 'Au point critique, on calcule les dérivées secondes \\(r, s, t\\) et \\(\\Delta = rt - s^2\\) :\n\n• \\(\\Delta > 0\\) et \\(r > 0\\) : minimum local\n• \\(\\Delta > 0\\) et \\(r < 0\\) : maximum local\n• \\(\\Delta < 0\\) : point-selle (col)\n• \\(\\Delta = 0\\) : cas non concluant\n\nUn équilibre stable (énergie potentielle) correspond à un minimum local.'
        },
        {
          titre: 'Multiplicateurs de Lagrange',
          formule: '\\vec{\\nabla} f = \\lambda\\,\\vec{\\nabla} g \\quad \\text{et} \\quad g = 0',
          contenu: 'Pour optimiser \\(f(x,y)\\) SOUS la contrainte \\(g(x,y) = 0\\) :\n\nÀ l\'optimum, la ligne de niveau de \\(f\\) est tangente à la contrainte → les gradients sont parallèles.\n\nMéthode :\n1. Écrire \\(\\vec{\\nabla} f = \\lambda\\,\\vec{\\nabla} g\\) (une équation par variable).\n2. Ajouter la contrainte \\(g = 0\\).\n3. Résoudre le système.'
        }
      ]
    },
    methodes: [
      {
        titre: 'Calculer un gradient',
        contenu: 'On dérive partiellement selon chaque variable.\n\nExemple : \\(f(x,y) = x^2 + y^2 - 4x - 6y + 13\\).\n\\[ \\frac{\\partial f}{\\partial x} = 2x - 4, \\qquad \\frac{\\partial f}{\\partial y} = 2y - 6 \\]\n\\[ \\vec{\\nabla} f = \\begin{pmatrix} 2x-4 \\\\ 2y-6 \\end{pmatrix} \\]'
      },
      {
        titre: 'Trouver et classer les points critiques',
        contenu: 'Exemple : \\(f(x,y) = x^3 + y^3 - 3xy\\).\n\n1. Annuler le gradient : \\(3x^2 - 3y = 0\\) et \\(3y^2 - 3x = 0\\) → points \\((0,0)\\) et \\((1,1)\\).\n2. Dérivées secondes : \\(r = 6x\\), \\(s = -3\\), \\(t = 6y\\), \\(\\Delta = 36xy - 9\\).\n3. En \\((0,0)\\) : \\(\\Delta = -9 < 0\\) → point-selle.\n   En \\((1,1)\\) : \\(\\Delta = 27 > 0\\), \\(r > 0\\) → minimum local, \\(f = -1\\).'
      },
      {
        titre: 'Optimiser sous contrainte (Lagrange)',
        contenu: 'Exemple : maximiser \\(xy\\) sous \\(x + y = 10\\).\n\n\\(\\vec{\\nabla} f = (y, x)\\), \\(\\vec{\\nabla} g = (1, 1)\\) :\n\\[ y = \\lambda, \\quad x = \\lambda \\Rightarrow x = y \\]\nContrainte : \\(2x = 10\\) → \\((5, 5)\\), \\(f = 25\\).\n\n(À périmètre fixé, le carré maximise l\'aire.)'
      },
      {
        titre: '⚠️ Pièges en calcul multivariable',
        contenu: '• Dériver partiellement selon \\(x\\) : traiter \\(y\\) comme une CONSTANTE.\n• Gradient nul = condition nécessaire, pas suffisante (penser au point-selle).\n• Bien distinguer \\(\\Delta = rt - s^2\\) (nature) du discriminant d\'un trinôme.\n• Lagrange : une équation par variable \\(+\\) la contrainte (ne pas oublier \\(g = 0\\)).'
      }
    ],
    quiz: [
      {
        id: 'mul-q1',
        question: 'La dérivée partielle \\(\\partial f/\\partial x\\) se calcule en :',
        options: [
          'Dérivant selon x, y constant',
          'Dérivant selon x et y ensemble',
          'Intégrant selon x',
          'Annulant f'
        ],
        reponse: 0,
        explication: 'On traite les autres variables comme des constantes.'
      },
      {
        id: 'mul-q2',
        question: 'Le théorème de Schwarz affirme que :',
        options: [
          '\\(\\partial^2 f/\\partial x\\partial y = \\partial^2 f/\\partial y\\partial x\\)',
          'le gradient est nul',
          '\\(\\partial f/\\partial x = \\partial f/\\partial y\\)',
          'f est linéaire'
        ],
        reponse: 0,
        explication: 'Les dérivées croisées secondes sont égales (fonctions régulières).'
      },
      {
        id: 'mul-q3',
        question: 'Le gradient d\'une fonction est :',
        options: [
          'Orthogonal aux lignes de niveau',
          'Tangent aux lignes de niveau',
          'Toujours nul',
          'Un scalaire'
        ],
        reponse: 0,
        explication: 'Le gradient est orthogonal aux lignes de niveau et pointe vers la plus forte croissance.'
      },
      {
        id: 'mul-q4',
        question: 'Le gradient de \\(f = x^2 + y^2\\) est :',
        options: ['\\((2x, 2y)\\)', '\\((x^2, y^2)\\)', '\\((2x+2y)\\)', '\\((x, y)\\)'],
        reponse: 0,
        explication: '\\(\\partial f/\\partial x = 2x\\), \\(\\partial f/\\partial y = 2y\\).'
      },
      {
        id: 'mul-q5',
        question: 'Un point critique vérifie :',
        options: [
          '\\(\\vec{\\nabla} f = \\vec{0}\\)',
          '\\(f = 0\\)',
          '\\(\\Delta = 0\\)',
          'f maximal'
        ],
        reponse: 0,
        explication: 'Gradient nul : condition nécessaire d\'extremum (ou point-selle).'
      },
      {
        id: 'mul-q6',
        question: 'Avec \\(\\Delta = rt - s^2 > 0\\) et \\(r > 0\\), le point critique est :',
        options: ['Un minimum local', 'Un maximum local', 'Un point-selle', 'Indéterminé'],
        reponse: 0,
        explication: '\\(\\Delta > 0\\) et \\(r > 0\\) → minimum local.'
      },
      {
        id: 'mul-q7',
        question: 'Si \\(\\Delta = rt - s^2 < 0\\), le point critique est :',
        options: ['Un point-selle (col)', 'Un minimum', 'Un maximum', 'Un extremum global'],
        reponse: 0,
        explication: '\\(\\Delta < 0\\) → point-selle : f monte dans une direction, descend dans une autre.'
      },
      {
        id: 'mul-q8',
        question: 'La méthode des multiplicateurs de Lagrange sert à :',
        options: [
          'Optimiser sous contrainte',
          'Calculer une dérivée',
          'Résoudre une EDO',
          'Inverser une matrice'
        ],
        reponse: 0,
        explication: 'Optimiser \\(f\\) sous la contrainte \\(g=0\\) via \\(\\vec{\\nabla} f = \\lambda\\vec{\\nabla} g\\).'
      },
      {
        id: 'mul-q9',
        question: 'À l\'optimum sous contrainte, les gradients de f et g sont :',
        options: ['Parallèles', 'Orthogonaux', 'Nuls', 'Opposés en norme'],
        reponse: 0,
        explication: '\\(\\vec{\\nabla} f = \\lambda\\vec{\\nabla} g\\) : la ligne de niveau est tangente à la contrainte.'
      },
      {
        id: 'mul-q10',
        question: 'La différentielle \\(df\\) s\'écrit :',
        options: [
          '\\(\\frac{\\partial f}{\\partial x}dx + \\frac{\\partial f}{\\partial y}dy\\)',
          '\\(\\frac{\\partial f}{\\partial x} \\cdot \\frac{\\partial f}{\\partial y}\\)',
          '\\(f(x)\\,dx\\)',
          '\\(\\vec{\\nabla} f \\wedge d\\vec{r}\\)'
        ],
        reponse: 0,
        explication: 'Somme des contributions de chaque variable : \\(df = \\vec{\\nabla} f \\cdot d\\vec{r}\\).'
      }
    ]
  },

  'rds-torseurs': {
    id: 'rds-torseurs',
    matiere: 'RDS',
    chapitre: 'Torseurs, liaisons & PFS',
    description: 'Torseurs, loi des moments, invariants, liaisons parfaites et principe fondamental de la statique',
    resume: {
      sections: [
        {
          titre: 'Notion de torseur',
          formule: '\\{\\mathcal{T}\\} = \\begin{Bmatrix} \\vec{R} \\\\ \\vec{M}_A \\end{Bmatrix}_A',
          contenu: 'Un torseur \\(\\{\\mathcal{T}\\}\\) est un outil condensant deux champs de vecteurs :\n• une résultante \\(\\vec{R}\\) (champ uniforme),\n• un champ de moment \\(\\vec{M}\\).\n\nCes deux vecteurs sont les éléments de réduction du torseur en un point A. Il sert à décrire les actions mécaniques (ou le champ des vitesses d\'un solide).'
        },
        {
          titre: 'Loi des moments (transport)',
          formule: '\\vec{M}(A) = \\vec{M}(B) + \\vec{AB} \\wedge \\vec{R}',
          contenu: 'Le moment change avec le point où on le calcule, selon la loi des moments (ou loi de transport).\n\nC\'est la même formule que le transport de moment d\'une force vu au chapitre précédent.\n\nLa résultante \\(\\vec{R}\\), elle, ne dépend pas du point : c\'est pourquoi on précise toujours le point de réduction pour le moment.'
        },
        {
          titre: 'Invariants d\'un torseur',
          formule: '\\vec{R}\\cdot\\vec{M}(A) = \\vec{R}\\cdot\\vec{M}(B) = \\text{cste}',
          contenu: 'Deux quantités ne dépendent pas du point de réduction :\n• 1er invariant : la résultante \\(\\vec{R}\\) (invariant vectoriel).\n• 2e invariant : le produit scalaire \\(\\vec{R}\\cdot\\vec{M}\\) (invariant scalaire).\n\nEn effet \\(\\vec{R}\\cdot(\\vec{BA}\\wedge\\vec{R}) = 0\\) (produit mixte avec deux vecteurs égaux), donc \\(\\vec{R}\\cdot\\vec{M}\\) est constant.'
        },
        {
          titre: 'Sollicitations extérieures',
          contenu: 'Une sollicitation = ensemble des forces ou moments appliqués à un solide, susceptibles de modifier son état mécanique (forme, dimensions, position).\n\nSur une poutre, la direction et le sens des efforts par rapport à la ligne moyenne définissent le type de sollicitation (traction, flexion, torsion…).\n\nOn regroupe ces actions dans un torseur d\'action mécanique.'
        },
        {
          titre: 'Liaisons parfaites',
          schema: 'moment_levier',
          contenu: 'Une liaison = contact entre deux solides. Elle impose :\n• des conditions cinématiques (blocage de certains degrés de liberté),\n• des actions mécaniques transmissibles (forces et/ou moments).\n\nHypothèse : liaison PARFAITE (sans jeu ni frottement). Trois liaisons planes usuelles :\n• Appui simple : transmet 1 force (perpendiculaire)\n• Articulation (pivot) : transmet 2 forces, pas de moment\n• Encastrement : transmet 2 forces + 1 moment (bloque tout)'
        },
        {
          titre: 'Principe fondamental de la statique (PFS)',
          formule: '\\sum \\vec{F} = \\vec{0} \\qquad \\sum \\vec{M} = \\vec{0}',
          contenu: 'Un solide est en équilibre si la somme des forces ET la somme des moments qui s\'exercent sur lui sont nulles.\n\nEn langage torseur : le torseur des actions mécaniques extérieures est nul.\n\nEn plan, cela donne 3 équations scalaires : \\(\\sum F_x = 0\\), \\(\\sum F_y = 0\\), \\(\\sum M_z = 0\\).'
        },
        {
          titre: 'Méthode de résolution analytique',
          contenu: 'Pour déterminer les actions de liaison inconnues (méthode analytique) :\n1. Tracer le graphe des liaisons et actions mécaniques.\n2. Isoler le solide (ou l\'ensemble de solides) étudié.\n3. Appliquer le PFS (bilan des actions extérieures).\n4. Gérer les chaînes ouvertes / fermées.\n5. Résoudre le système d\'équations.\n\nUne méthode graphique (dynamique des forces) existe aussi pour les cas simples.'
        }
      ]
    },
    methodes: [
      {
        titre: 'Transporter un torseur en un autre point',
        contenu: 'La résultante \\(\\vec{R}\\) est inchangée ; seul le moment se transporte :\n\\[ \\vec{M}(A) = \\vec{M}(B) + \\vec{AB} \\wedge \\vec{R} \\]\n\nÉtapes :\n1. Garder \\(\\vec{R}\\) identique.\n2. Calculer le vecteur \\(\\vec{AB}\\).\n3. Produit vectoriel \\(\\vec{AB}\\wedge\\vec{R}\\), puis l\'ajouter à \\(\\vec{M}(B)\\).'
      },
      {
        titre: 'Modéliser une liaison par son torseur',
        contenu: 'À chaque liaison parfaite correspond un torseur d\'action transmissible :\n\n• Appui simple → 1 inconnue (une force normale).\n• Articulation (pivot) → 2 inconnues (\\(R_x, R_y\\)), moment nul.\n• Encastrement → 3 inconnues (\\(R_x, R_y, M\\)).\n\nCompter les inconnues de liaison est essentiel pour vérifier qu\'un système est isostatique (résoluble par le PFS seul).'
      },
      {
        titre: 'Résoudre un problème de statique (PFS)',
        contenu: '1. Isoler le solide et faire le bilan des actions extérieures (poids, liaisons, charges).\n2. Choisir un repère.\n3. Écrire les 3 équations (en plan) :\n\\[ \\sum F_x = 0,\\quad \\sum F_y = 0,\\quad \\sum M_{/P} = 0 \\]\n4. Astuce : prendre les moments en un point où passe une inconnue l\'élimine de l\'équation des moments.\n5. Résoudre.'
      },
      {
        titre: '⚠️ Pièges sur les torseurs & le PFS',
        contenu: '• La résultante est invariante ; le moment dépend du point (toujours préciser le point).\n• Le PFS exige DEUX conditions : forces nulles ET moments nuls.\n• Un appui simple ne transmet pas de moment ; un encastrement, si.\n• Choisir le point de calcul des moments pour éliminer une inconnue simplifie le calcul.\n• Vérifier l\'isostatisme : nb d\'inconnues de liaison = nb d\'équations disponibles.'
      }
    ],
    quiz: [
      {
        id: 'tor-q1',
        question: 'Un torseur est défini par :',
        options: [
          'Une résultante et un moment',
          'Une seule force',
          'Deux moments',
          'Un scalaire'
        ],
        reponse: 0,
        explication: 'Éléments de réduction : résultante \\(\\vec{R}\\) + moment \\(\\vec{M}\\) en un point.'
      },
      {
        id: 'tor-q2',
        question: 'La loi des moments (transport) s\'écrit :',
        options: [
          '\\(\\vec{M}(A) = \\vec{M}(B) + \\vec{AB}\\wedge\\vec{R}\\)',
          '\\(\\vec{M}(A) = \\vec{M}(B)\\)',
          '\\(\\vec{M}(A) = \\vec{AB}\\cdot\\vec{R}\\)',
          '\\(\\vec{M}(A) = \\vec{R}\\)'
        ],
        reponse: 0,
        explication: 'Le moment se transporte par un produit vectoriel avec la résultante.'
      },
      {
        id: 'tor-q3',
        question: 'Quel élément d\'un torseur ne dépend PAS du point ?',
        options: ['La résultante \\(\\vec{R}\\)', 'Le moment', 'Les deux', 'Aucun'],
        reponse: 0,
        explication: '\\(\\vec{R}\\) est invariante ; le moment, lui, dépend du point de réduction.'
      },
      {
        id: 'tor-q4',
        question: 'L\'invariant scalaire d\'un torseur est :',
        options: ['\\(\\vec{R}\\cdot\\vec{M}\\)', '\\(\\vec{R}\\wedge\\vec{M}\\)', '\\(\\|\\vec{M}\\|\\)', '\\(\\vec{R} + \\vec{M}\\)'],
        reponse: 0,
        explication: '\\(\\vec{R}\\cdot\\vec{M}\\) est constant car \\(\\vec{R}\\cdot(\\vec{BA}\\wedge\\vec{R}) = 0\\).'
      },
      {
        id: 'tor-q5',
        question: 'Une liaison parfaite est supposée :',
        options: ['Sans jeu ni frottement', 'Avec frottement sec', 'Rigide et collée', 'Toujours encastrée'],
        reponse: 0,
        explication: 'Hypothèse de liaison parfaite : ni jeu ni frottement.'
      },
      {
        id: 'tor-q6',
        question: 'Un encastrement transmet :',
        options: [
          '2 forces et 1 moment',
          '1 force seulement',
          'Aucune action',
          'Un moment seulement'
        ],
        reponse: 0,
        explication: 'L\'encastrement bloque tout → transmet 2 forces + 1 moment (en plan).'
      },
      {
        id: 'tor-q7',
        question: 'Une articulation (pivot) transmet :',
        options: [
          '2 forces, pas de moment',
          '1 force et 1 moment',
          'Un moment seulement',
          'Rien'
        ],
        reponse: 0,
        explication: 'Le pivot laisse tourner → moment nul, mais transmet 2 composantes de force.'
      },
      {
        id: 'tor-q8',
        question: 'Le PFS impose :',
        options: [
          '\\(\\sum\\vec{F} = \\vec{0}\\) et \\(\\sum\\vec{M} = \\vec{0}\\)',
          '\\(\\sum\\vec{F} = \\vec{0}\\) seulement',
          '\\(\\sum\\vec{M} = \\vec{0}\\) seulement',
          '\\(\\sum\\vec{F} = \\sum\\vec{M}\\)'
        ],
        reponse: 0,
        explication: 'Équilibre : résultante nulle ET moment résultant nul (torseur nul).'
      },
      {
        id: 'tor-q9',
        question: 'En statique plane, le PFS donne :',
        options: ['3 équations scalaires', '2 équations', '6 équations', '1 équation'],
        reponse: 0,
        explication: '\\(\\sum F_x = 0\\), \\(\\sum F_y = 0\\), \\(\\sum M_z = 0\\).'
      },
      {
        id: 'tor-q10',
        question: 'Première étape de la méthode analytique en statique :',
        options: [
          'Isoler le solide et faire le bilan des actions',
          'Résoudre directement',
          'Calculer le moment quadratique',
          'Tracer la courbe de traction'
        ],
        reponse: 0,
        explication: 'On isole le solide et on recense toutes les actions extérieures avant d\'appliquer le PFS.'
      }
    ]
  },

  'physique-triphase': {
    id: 'physique-triphase',
    matiere: 'Physique',
    chapitre: 'Systèmes triphasés',
    description: 'Monophasé/triphasé, tensions simples et composées, couplages étoile et triangle',
    resume: {
      sections: [
        {
          titre: 'Monophasé et triphasé',
          contenu: 'Le courant monophasé est un courant alternatif à une seule phase (le « secteur » domestique).\n\nLe courant triphasé est constitué de trois phases : trois tensions alternatives de même amplitude, déphasées de 120°. Il transporte plus d\'énergie et alimente les machines industrielles.\n\nEn France, EDF distribue un réseau triphasé 400 V (entre phases). Le secteur domestique utilise le neutre + une des trois phases.'
        },
        {
          titre: 'Tensions simples et composées',
          formule: 'U = \\sqrt{3}\\;V',
          contenu: 'Deux types de tensions dans un système triphasé :\n• Tensions simples \\(v_i\\) : entre une phase et le neutre (valeur efficace \\(V\\)).\n• Tensions composées \\(u_{ij}\\) : entre deux phases (valeur efficace \\(U\\)).\n\nRelation : \\(U = \\sqrt{3}\\,V\\).\n\nExemple réseau EDF : \\(U = 400\\) V entre phases, donc \\(V = 400/\\sqrt{3} \\approx 230\\) V (le secteur).'
        },
        {
          titre: 'Système équilibré',
          contenu: 'Un récepteur triphasé est équilibré s\'il est constitué de trois dipôles identiques. Sinon, il est déséquilibré.\n\nConséquence (récepteur linéaire équilibré) : les trois courants de ligne forment un système triphasé — mêmes valeurs efficaces \\(I\\) et déphasages de 120° entre eux.\n\nEn monophasé, le récepteur est un simple dipôle ; en triphasé, il a 3 bornes (une par phase) + éventuellement le neutre.'
        },
        {
          titre: 'Couplage étoile (Y)',
          schema: 'triphase',
          formule: 'U = \\sqrt{3}\\,V \\qquad I = J',
          contenu: 'Les trois dipôles sont reliés à un point commun : le neutre \\(N\\).\n\n• Le courant de ligne \\(I\\) = courant dans chaque dipôle \\(J\\) (\\(I = J\\)).\n• La tension aux bornes d\'un dipôle est la tension simple \\(V = U/\\sqrt{3}\\).\n\nUn fil de neutre peut être disponible (4 bornes). Couplage utilisé quand chaque élément supporte la tension simple.'
        },
        {
          titre: 'Couplage triangle (Δ)',
          formule: 'I = \\sqrt{3}\\,J \\qquad U_{dipole} = U',
          contenu: 'Les trois dipôles sont reliés en boucle (triangle) : pas de neutre.\n\n• Les courants \\(j_1, j_2, j_3\\) dans les dipôles sont les courants de phase.\n• Le courant de ligne \\(I = \\sqrt{3}\\,J\\).\n• Chaque dipôle supporte la pleine tension composée \\(U\\).\n\nCouplage utilisé quand chaque élément supporte la tension entre phases.'
        },
        {
          titre: 'Puissances en triphasé',
          formule: 'P = \\sqrt{3}\\,U\\,I\\cos\\varphi',
          contenu: 'Pour un système triphasé équilibré, quel que soit le couplage :\n\\[ P = \\sqrt{3}\\,U\\,I\\cos\\varphi \\quad (\\text{active, W}) \\]\n\\[ Q = \\sqrt{3}\\,U\\,I\\sin\\varphi \\quad (\\text{réactive, VAR}) \\]\n\\[ S = \\sqrt{3}\\,U\\,I \\quad (\\text{apparente, VA}) \\]\n\\(U\\) et \\(I\\) sont les grandeurs de ligne ; \\(\\cos\\varphi\\) est le facteur de puissance.'
        }
      ]
    },
    methodes: [
      {
        titre: 'Passer de tension composée à tension simple',
        contenu: 'La relation fondamentale est \\(U = \\sqrt{3}\\,V\\).\n\nExemple (réseau EDF, \\(U = 400\\) V) :\n\\[ V = \\frac{U}{\\sqrt{3}} = \\frac{400}{1{,}732} \\approx 230\\ \\text{V} \\]\n\nC\'est la tension du secteur domestique (phase + neutre).'
      },
      {
        titre: 'Choisir le couplage',
        contenu: 'On choisit le couplage selon la tension que chaque élément peut supporter :\n\n• Étoile (Y) : chaque dipôle voit la tension simple \\(V = U/\\sqrt{3}\\) (plus faible).\n• Triangle (Δ) : chaque dipôle voit la pleine tension composée \\(U\\).\n\nPour un moteur prévu pour 230 V sur un réseau 400 V → couplage étoile.'
      },
      {
        titre: 'Calculer la puissance d\'un récepteur triphasé',
        contenu: 'Formule unique (équilibré, grandeurs de ligne) :\n\\[ P = \\sqrt{3}\\,U\\,I\\cos\\varphi \\]\n\nExemple : \\(U = 400\\) V, \\(I = 10\\) A, \\(\\cos\\varphi = 0{,}8\\) :\n\\[ P = \\sqrt{3}\\times 400\\times 10\\times 0{,}8 \\approx 5540\\ \\text{W} \\]'
      },
      {
        titre: '⚠️ Pièges sur le triphasé',
        contenu: '• \\(U = \\sqrt{3}\\,V\\) : la composée est plus grande que la simple (facteur √3).\n• Étoile : \\(I = J\\) ; Triangle : \\(I = \\sqrt{3}\\,J\\) (ne pas confondre).\n• La puissance \\(P = \\sqrt{3}\\,UI\\cos\\varphi\\) utilise les grandeurs de LIGNE.\n• Triangle : pas de neutre disponible.'
      }
    ],
    quiz: [
      {
        id: 'tri-q1',
        question: 'Un système triphasé comporte trois tensions déphasées de :',
        options: ['120°', '90°', '180°', '60°'],
        reponse: 0,
        explication: 'Trois phases de même amplitude, déphasées de 120° entre elles.'
      },
      {
        id: 'tri-q2',
        question: 'La relation entre tension composée U et tension simple V est :',
        options: ['\\(U = \\sqrt{3}\\,V\\)', '\\(U = V/\\sqrt{3}\\)', '\\(U = 3V\\)', '\\(U = V\\)'],
        reponse: 0,
        explication: 'La tension entre phases vaut \\(\\sqrt{3}\\) fois la tension phase-neutre.'
      },
      {
        id: 'tri-q3',
        question: 'Sur un réseau 400 V (entre phases), la tension simple vaut environ :',
        options: ['230 V', '400 V', '690 V', '120 V'],
        reponse: 0,
        explication: '\\(V = U/\\sqrt{3} = 400/1{,}732 \\approx 230\\) V (le secteur domestique).'
      },
      {
        id: 'tri-q4',
        question: 'La tension simple est mesurée entre :',
        options: ['Une phase et le neutre', 'Deux phases', 'Deux neutres', 'La terre et la phase'],
        reponse: 0,
        explication: 'Tension simple = phase-neutre ; tension composée = entre deux phases.'
      },
      {
        id: 'tri-q5',
        question: 'Un récepteur triphasé équilibré est constitué de :',
        options: ['Trois dipôles identiques', 'Trois dipôles différents', 'Un seul dipôle', 'Deux dipôles'],
        reponse: 0,
        explication: 'Équilibré = trois dipôles identiques → courants de ligne égaux, déphasés de 120°.'
      },
      {
        id: 'tri-q6',
        question: 'En couplage étoile (Y), le courant de ligne I est :',
        options: ['Égal au courant de dipôle (I = J)', '\\(\\sqrt{3}\\,J\\)', '\\(3J\\)', '\\(J/\\sqrt{3}\\)'],
        reponse: 0,
        explication: 'En étoile, \\(I = J\\) ; la tension du dipôle est la tension simple.'
      },
      {
        id: 'tri-q7',
        question: 'En couplage triangle (Δ), le courant de ligne I est :',
        options: ['\\(\\sqrt{3}\\,J\\)', '\\(J\\)', '\\(J/\\sqrt{3}\\)', '\\(3J\\)'],
        reponse: 0,
        explication: 'En triangle, \\(I = \\sqrt{3}\\,J\\) ; chaque dipôle supporte la tension composée U.'
      },
      {
        id: 'tri-q8',
        question: 'Quel couplage ne dispose pas de neutre ?',
        options: ['Triangle (Δ)', 'Étoile (Y)', 'Les deux', 'Aucun'],
        reponse: 0,
        explication: 'Le triangle relie les dipôles en boucle : pas de point neutre.'
      },
      {
        id: 'tri-q9',
        question: 'La puissance active d\'un système triphasé équilibré est :',
        options: [
          '\\(P = \\sqrt{3}\\,U\\,I\\cos\\varphi\\)',
          '\\(P = U\\,I\\cos\\varphi\\)',
          '\\(P = 3U\\,I\\)',
          '\\(P = \\sqrt{3}\\,U\\,I\\sin\\varphi\\)'
        ],
        reponse: 0,
        explication: '\\(P = \\sqrt{3}\\,U\\,I\\cos\\varphi\\), avec U, I les grandeurs de ligne.'
      },
      {
        id: 'tri-q10',
        question: 'Pour un moteur 230 V branché sur un réseau 400 V, on choisit :',
        options: ['Le couplage étoile', 'Le couplage triangle', 'Peu importe', 'Du monophasé'],
        reponse: 0,
        explication: 'En étoile, chaque enroulement voit \\(V = 400/\\sqrt{3} \\approx 230\\) V : adapté.'
      }
    ]
  },

  'fluides-bernoulli': {
    id: 'fluides-bernoulli',
    matiere: 'Mécanique des fluides',
    chapitre: 'Dynamique des fluides — Bernoulli',
    description: 'Conservation de l\'énergie, théorème de Bernoulli et applications',
    resume: {
      sections: [
        {
          titre: 'Conservation de l\'énergie',
          contenu: 'La dynamique des fluides applique la conservation de l\'énergie à un fluide en écoulement.\n\nL\'énergie d\'une particule fluide comprend :\n• l\'énergie cinétique (liée à la vitesse),\n• l\'énergie potentielle (liée à l\'altitude),\n• l\'énergie de pression (travail des forces de pression).\n\nLe théorème de Bernoulli traduit le bilan de ces énergies le long d\'une ligne de courant.'
        },
        {
          titre: 'Hypothèses de Bernoulli',
          contenu: 'Le théorème de Bernoulli (forme de base) suppose :\n• écoulement permanent (stationnaire) : \\(\\partial/\\partial t = 0\\),\n• fluide parfait (sans viscosité, pas de frottement),\n• fluide incompressible (\\(\\rho = \\text{cste}\\)),\n• pas de machine (ni pompe, ni turbine) entre les deux points.\n\nOn écrit l\'équation entre deux points d\'une même ligne de courant.'
        },
        {
          titre: 'Bernoulli — forme pression',
          formule: 'P_1 + \\tfrac{1}{2}\\rho v_1^2 + \\rho g z_1 = P_2 + \\tfrac{1}{2}\\rho v_2^2 + \\rho g z_2',
          contenu: 'C\'est la forme la plus utilisée. Chaque terme est une pression :\n• \\(P\\) : pression statique\n• \\(\\tfrac{1}{2}\\rho v^2\\) : pression dynamique\n• \\(\\rho g z\\) : pression hydrostatique\n\nLa somme (pression totale) est constante le long de l\'écoulement.'
        },
        {
          titre: 'Bernoulli — forme hauteur (charge)',
          formule: '\\frac{P}{\\rho g} + \\frac{v^2}{2g} + z = \\text{cste}',
          contenu: 'En divisant par \\(\\rho g\\), chaque terme devient une hauteur (en mètres). La somme est appelée la charge.\n\n• \\(\\dfrac{P}{\\rho g}\\) : hauteur de pression\n• \\(\\dfrac{v^2}{2g}\\) : hauteur dynamique\n• \\(z\\) : hauteur géométrique\n\nPour un fluide parfait, la charge se conserve.'
        },
        {
          titre: 'Continuité (débit)',
          schema: 'conduite_bernoulli',
          formule: 'Q = S\\,v = \\text{cste} \\;\\Rightarrow\\; S_1 v_1 = S_2 v_2',
          contenu: 'La conservation du débit volumique \\(Q = S\\,v\\) accompagne toujours Bernoulli.\n\nQuand la section diminue, la vitesse augmente (donc la pression statique baisse : effet Venturi).\n\nOn combine souvent continuité + Bernoulli pour résoudre un problème à deux inconnues.'
        },
        {
          titre: 'Application : vidange (Torricelli)',
          formule: 'v = \\sqrt{2gh}',
          contenu: 'Vidange d\'un réservoir par un orifice à une profondeur \\(h\\) sous la surface libre : la vitesse du jet est\n\\[ v = \\sqrt{2gh} \\quad (\\text{formule de Torricelli}) \\]\n\nDébit réel : \\(Q = C\\,S\\,v\\), où \\(C\\) est un coefficient de contraction :\n• parois minces : \\(C \\approx 0{,}6\\)\n• bords profilés : \\(C \\approx 1\\)\n• bords rentrants : \\(C \\approx 0{,}5\\)'
        },
        {
          titre: 'Fluide réel : pertes de charge',
          formule: '\\frac{P_1}{\\rho g} + \\frac{v_1^2}{2g} + z_1 = \\frac{P_2}{\\rho g} + \\frac{v_2^2}{2g} + z_2 + J_{12}',
          contenu: 'Pour un fluide réel (visqueux), Bernoulli doit inclure les pertes de charge \\(J_{12}\\) (énergie dissipée par frottement) côté aval :\n\n• pertes linéaires (le long des conduites),\n• pertes singulières (changements de section/direction).\n\nSi une pompe ajoute de l\'énergie, on l\'ajoute côté amont ; une turbine en prélève.'
        }
      ]
    },
    methodes: [
      {
        titre: 'Appliquer Bernoulli entre deux points',
        contenu: '1. Vérifier les hypothèses (permanent, parfait, incompressible, pas de machine).\n2. Choisir deux points sur une même ligne de courant (souvent surface libre + sortie).\n3. Écrire :\n\\[ P_1 + \\tfrac{1}{2}\\rho v_1^2 + \\rho g z_1 = P_2 + \\tfrac{1}{2}\\rho v_2^2 + \\rho g z_2 \\]\n4. Simplifier les termes connus/nuls (pression atmosphérique, \\(v \\approx 0\\) à la surface d\'un grand réservoir).'
      },
      {
        titre: 'Combiner continuité et Bernoulli',
        contenu: 'Quand les deux vitesses sont inconnues, on couple les deux équations.\n\nContinuité : \\(S_1 v_1 = S_2 v_2\\) donne \\(v_1\\) en fonction de \\(v_2\\).\n\nOn substitue dans Bernoulli pour n\'avoir qu\'une inconnue. Typique d\'un Venturi ou d\'un rétrécissement de conduite.'
      },
      {
        titre: 'Calculer une vitesse de vidange',
        contenu: 'Pour un réservoir ouvert, grand devant l\'orifice :\n• point 1 : surface libre (\\(v_1 \\approx 0\\), \\(P_1 = P_{atm}\\)),\n• point 2 : orifice (\\(P_2 = P_{atm}\\)).\n\nBernoulli se réduit à :\n\\[ \\rho g h = \\tfrac{1}{2}\\rho v^2 \\Rightarrow v = \\sqrt{2gh} \\]\n\nDébit réel : \\(Q = C\\,S\\sqrt{2gh}\\).'
      },
      {
        titre: '⚠️ Pièges en dynamique des fluides',
        contenu: '• Bernoulli de base : fluide PARFAIT ; pour un fluide réel, ajouter les pertes de charge \\(J_{12}\\).\n• Section ↓ → vitesse ↑ → pression statique ↓ (effet Venturi).\n• Les deux points doivent être sur la MÊME ligne de courant.\n• Torricelli \\(v = \\sqrt{2gh}\\) : \\(h\\) est la hauteur de fluide au-dessus de l\'orifice.\n• Ne pas oublier le coefficient \\(C\\) pour le débit réel.'
      }
    ],
    quiz: [
      {
        id: 'ber-q1',
        question: 'Le théorème de Bernoulli traduit :',
        options: [
          'La conservation de l\'énergie du fluide',
          'La conservation de la masse seulement',
          'La loi de Newton',
          'La conduction thermique'
        ],
        reponse: 0,
        explication: 'C\'est un bilan d\'énergie (cinétique + potentielle + pression) le long d\'une ligne de courant.'
      },
      {
        id: 'ber-q2',
        question: 'Quelle hypothèse N\'EST PAS requise pour Bernoulli (forme de base) ?',
        options: [
          'Fluide visqueux',
          'Écoulement permanent',
          'Fluide incompressible',
          'Fluide parfait'
        ],
        reponse: 0,
        explication: 'Bernoulli de base suppose un fluide PARFAIT (non visqueux). La viscosité introduit des pertes de charge.'
      },
      {
        id: 'ber-q3',
        question: 'Dans Bernoulli, le terme \\(\\tfrac{1}{2}\\rho v^2\\) est :',
        options: ['La pression dynamique', 'La pression statique', 'La pression hydrostatique', 'La charge'],
        reponse: 0,
        explication: '\\(\\tfrac12\\rho v^2\\) = pression dynamique ; \\(\\rho g z\\) = hydrostatique ; \\(P\\) = statique.'
      },
      {
        id: 'ber-q4',
        question: 'L\'équation de continuité (incompressible) est :',
        options: ['\\(S_1 v_1 = S_2 v_2\\)', '\\(P_1 v_1 = P_2 v_2\\)', '\\(S_1/v_1 = S_2/v_2\\)', '\\(v_1 = v_2\\)'],
        reponse: 0,
        explication: 'Conservation du débit volumique \\(Q = Sv\\).'
      },
      {
        id: 'ber-q5',
        question: 'Quand la section d\'une conduite diminue, la vitesse :',
        options: ['Augmente', 'Diminue', 'Reste constante', 'S\'annule'],
        reponse: 0,
        explication: 'Par continuité \\(S_1 v_1 = S_2 v_2\\) : section ↓ → vitesse ↑ (et pression ↓, effet Venturi).'
      },
      {
        id: 'ber-q6',
        question: 'La formule de Torricelli donne la vitesse de vidange :',
        options: ['\\(v = \\sqrt{2gh}\\)', '\\(v = 2gh\\)', '\\(v = \\sqrt{gh}\\)', '\\(v = \\rho g h\\)'],
        reponse: 0,
        explication: 'Bernoulli surface-orifice : \\(\\rho g h = \\tfrac12\\rho v^2 \\Rightarrow v = \\sqrt{2gh}\\).'
      },
      {
        id: 'ber-q7',
        question: 'Dans la forme « hauteur », chaque terme s\'exprime en :',
        options: ['Mètres', 'Pascals', 'Joules', 'Newtons'],
        reponse: 0,
        explication: 'En divisant par \\(\\rho g\\), chaque terme est une hauteur (charge) en mètres.'
      },
      {
        id: 'ber-q8',
        question: 'Pour un fluide réel, Bernoulli doit inclure :',
        options: [
          'Les pertes de charge \\(J_{12}\\)',
          'La poussée d\'Archimède',
          'La masse molaire',
          'Rien de plus'
        ],
        reponse: 0,
        explication: 'La viscosité dissipe de l\'énergie : on ajoute les pertes de charge (linéaires + singulières).'
      },
      {
        id: 'ber-q9',
        question: 'Le coefficient C pour un orifice à parois minces vaut environ :',
        options: ['0,6', '1,0', '0,5', '2,0'],
        reponse: 0,
        explication: 'Parois minces : \\(C \\approx 0{,}6\\) ; bords profilés \\(\\approx 1\\) ; bords rentrants \\(\\approx 0{,}5\\).'
      },
      {
        id: 'ber-q10',
        question: 'Bernoulli s\'applique entre deux points situés :',
        options: [
          'Sur la même ligne de courant',
          'N\'importe où dans le fluide',
          'Sur deux fluides différents',
          'À la même pression'
        ],
        reponse: 0,
        explication: 'Les deux points doivent appartenir à une même ligne de courant.'
      }
    ]
  },

  'fluides-pertes': {
    id: 'fluides-pertes',
    matiere: 'Mécanique des fluides',
    chapitre: 'Pertes de charge',
    description: 'Bernoulli généralisé, pertes linéaires et singulières, coefficient de frottement et Moody',
    resume: {
      sections: [
        {
          titre: 'Bernoulli généralisé (fluide réel)',
          formule: 'P_1 + \\tfrac{1}{2}\\rho v_1^2 + \\rho g z_1 = P_2 + \\tfrac{1}{2}\\rho v_2^2 + \\rho g z_2 + \\Delta P',
          contenu: 'Pour un fluide RÉEL, Bernoulli n\'est plus conservé : il faut ajouter la perte de charge \\(\\Delta P\\) (ou \\(\\Delta H\\) en hauteur) côté aval.\n\nEn hauteur de fluide :\n\\[ \\frac{P_1}{\\rho g} + \\frac{v_1^2}{2g} + z_1 = \\frac{P_2}{\\rho g} + \\frac{v_2^2}{2g} + z_2 + \\Delta H \\]\n\nSavoir calculer \\(\\Delta H\\) est essentiel pour dimensionner les conduites, pompes et ventilateurs.'
        },
        {
          titre: 'Pertes totales = linéaires + singulières',
          formule: '\\Delta H = \\Delta h_L + \\Delta h_S',
          contenu: 'La perte de charge totale est la somme de :\n• pertes régulières (linéaires) \\(\\Delta h_L\\) : dues aux frottements visqueux le long des conduites.\n• pertes singulières \\(\\Delta h_S\\) : dues aux accidents géométriques (coudes, vannes, raccords, changements de section, entrées/sorties).'
        },
        {
          titre: 'Pertes de charge linéaires',
          formule: '\\Delta P_L = f\\,\\frac{L}{D}\\,\\frac{\\rho v^2}{2} \\qquad \\Delta H_L = f\\,\\frac{L}{D}\\,\\frac{v^2}{2g}',
          contenu: 'Elles dépendent de la longueur \\(L\\), du diamètre \\(D\\), de la vitesse \\(v\\), du type d\'écoulement (Reynolds) et de la rugosité \\(\\varepsilon\\).\n\n\\(f\\) est le coefficient de frottement (perte de charge) de la conduite.\n\nPlus la conduite est longue et étroite, plus les pertes sont importantes.'
        },
        {
          titre: 'Coefficient de frottement f',
          formule: '\\text{laminaire} : f = \\frac{64}{Re}',
          contenu: 'Le calcul de \\(f\\) dépend du régime :\n\n• Laminaire (\\(Re < 2000\\)) : \\(f = \\dfrac{64}{Re}\\)\n• Turbulent lisse : formule de Blasius \\(f = \\dfrac{0{,}316}{Re^{0{,}25}}\\)\n• Turbulent rugueux : formule de Colebrook (implicite) :\n\\[ \\frac{1}{\\sqrt{f}} = -2\\log_{10}\\!\\left(\\frac{\\varepsilon/D}{3{,}7} + \\frac{2{,}51}{Re\\sqrt{f}}\\right) \\]\n\nColebrook étant difficile à résoudre, on lit \\(f\\) sur le diagramme de Moody.'
        },
        {
          titre: 'Diagramme de Moody',
          contenu: 'Le diagramme de Moody donne graphiquement le coefficient \\(f\\) en fonction :\n• du nombre de Reynolds \\(Re\\) (axe horizontal),\n• de la rugosité relative \\(\\varepsilon/D\\) (famille de courbes).\n\nMéthode : calculer \\(Re\\) et \\(\\varepsilon/D\\), repérer l\'intersection, lire \\(f\\). C\'est l\'outil pratique pour les écoulements turbulents.'
        },
        {
          titre: 'Pertes de charge singulières',
          formule: '\\Delta P_S = K\\,\\frac{\\rho v^2}{2} \\qquad \\Delta H_S = K\\,\\frac{v^2}{2g}',
          contenu: 'Dues aux accidents géométriques (coudes, vannes, tés, élargissements, contractions…).\n\n\\(K\\) = coefficient de perte de charge singulière :\n• ne dépend PAS de \\(Re\\),\n• est différent pour chaque composant,\n• est fourni par le constructeur (ou des abaques).\n\nPour plusieurs accidents, les \\(K\\) s\'additionnent.'
        }
      ]
    },
    methodes: [
      {
        titre: 'Appliquer Bernoulli avec pertes de charge',
        contenu: 'Entre deux points d\'un fluide réel :\n\\[ \\frac{P_1}{\\rho g} + \\frac{v_1^2}{2g} + z_1 = \\frac{P_2}{\\rho g} + \\frac{v_2^2}{2g} + z_2 + \\Delta H \\]\n\n1. Calculer les pertes linéaires \\(\\Delta h_L\\) et singulières \\(\\Delta h_S\\).\n2. Les sommer : \\(\\Delta H = \\Delta h_L + \\Delta h_S\\).\n3. Reporter dans l\'équation côté aval.\n\nSi une pompe fournit de l\'énergie, l\'ajouter côté amont.'
      },
      {
        titre: 'Calculer une perte de charge linéaire',
        contenu: 'On applique \\(\\Delta H_L = f\\,\\dfrac{L}{D}\\,\\dfrac{v^2}{2g}\\).\n\nÉtapes :\n1. Calculer \\(Re = \\dfrac{\\rho v D}{\\mu} = \\dfrac{v D}{\\nu}\\).\n2. Déterminer \\(f\\) : \\(64/Re\\) si laminaire, sinon Moody (avec \\(\\varepsilon/D\\)).\n3. Appliquer la formule.\n\nExemple : \\(Re = 63\\,700\\), \\(\\varepsilon/D = 0{,}000075\\) → Moody donne \\(f \\approx 0{,}02\\).'
      },
      {
        titre: 'Calculer les pertes singulières',
        contenu: 'Pour chaque accident (coude, vanne…), on utilise \\(\\Delta H_S = K\\,\\dfrac{v^2}{2g}\\).\n\nPour un circuit avec plusieurs accidents, on somme les coefficients :\n\\[ \\Delta H_S = \\left(\\sum K_i\\right)\\frac{v^2}{2g} \\]\n\nLes \\(K_i\\) se lisent dans les tables du constructeur (ils ne dépendent pas de Re).'
      },
      {
        titre: '⚠️ Pièges sur les pertes de charge',
        contenu: '• Pertes linéaires : dépendent de \\(Re\\) via \\(f\\). Pertes singulières : \\(K\\) ne dépend PAS de \\(Re\\).\n• Laminaire : \\(f = 64/Re\\) ; turbulent : Blasius ou Moody.\n• Ne pas oublier d\'additionner linéaires ET singulières.\n• La perte de charge se place TOUJOURS côté aval (point 2) dans Bernoulli.\n• Pour un fluide parfait, \\(\\Delta H = 0\\) (Bernoulli classique).'
      }
    ],
    quiz: [
      {
        id: 'fpc-q1',
        question: 'Pour un fluide réel, Bernoulli devient :',
        options: [
          'Bernoulli + perte de charge ΔH',
          'Bernoulli inchangé',
          'Bernoulli sans le terme de pression',
          'La loi de Pascal'
        ],
        reponse: 0,
        explication: 'On ajoute \\(\\Delta H\\) (énergie dissipée par frottement) côté aval.'
      },
      {
        id: 'fpc-q2',
        question: 'La perte de charge totale est la somme des pertes :',
        options: [
          'Linéaires et singulières',
          'Statiques et dynamiques',
          'Positives et négatives',
          'Internes et externes'
        ],
        reponse: 0,
        explication: '\\(\\Delta H = \\Delta h_L\\) (le long des conduites) \\(+ \\Delta h_S\\) (accidents géométriques).'
      },
      {
        id: 'fpc-q3',
        question: 'Les pertes de charge linéaires valent :',
        options: [
          '\\(f\\,\\frac{L}{D}\\,\\frac{v^2}{2g}\\)',
          '\\(K\\,\\frac{v^2}{2g}\\)',
          '\\(\\rho g h\\)',
          '\\(\\frac{64}{Re}\\)'
        ],
        reponse: 0,
        explication: '\\(\\Delta H_L = f\\,\\frac{L}{D}\\,\\frac{v^2}{2g}\\), avec f le coefficient de frottement.'
      },
      {
        id: 'fpc-q4',
        question: 'En régime laminaire, le coefficient de frottement vaut :',
        options: ['\\(f = 64/Re\\)', '\\(f = 0{,}316/Re^{0{,}25}\\)', '\\(f = Re/64\\)', '\\(f = 1\\)'],
        reponse: 0,
        explication: 'En laminaire, \\(f = 64/Re\\) (dépend uniquement de Reynolds).'
      },
      {
        id: 'fpc-q5',
        question: 'La formule de Blasius s\'utilise pour un écoulement :',
        options: [
          'Turbulent en conduite lisse',
          'Laminaire',
          'Au repos',
          'Compressible'
        ],
        reponse: 0,
        explication: 'Blasius \\(f = 0{,}316/Re^{0{,}25}\\) : turbulent, conduite lisse.'
      },
      {
        id: 'fpc-q6',
        question: 'Le diagramme de Moody donne f en fonction de :',
        options: [
          'Re et la rugosité relative ε/D',
          'La longueur et le diamètre',
          'La pression et la température',
          'K et la vitesse'
        ],
        reponse: 0,
        explication: 'Moody : \\(f = f(Re, \\varepsilon/D)\\), pratique pour le turbulent.'
      },
      {
        id: 'fpc-q7',
        question: 'Les pertes de charge singulières valent :',
        options: [
          '\\(K\\,\\frac{v^2}{2g}\\)',
          '\\(f\\,\\frac{L}{D}\\,\\frac{v^2}{2g}\\)',
          '\\(\\frac{64}{Re}\\)',
          '\\(\\rho g z\\)'
        ],
        reponse: 0,
        explication: '\\(\\Delta H_S = K\\,\\frac{v^2}{2g}\\), K propre à chaque accident géométrique.'
      },
      {
        id: 'fpc-q8',
        question: 'Le coefficient K des pertes singulières :',
        options: [
          'Ne dépend pas de Re',
          'Vaut toujours 64/Re',
          'Dépend de la longueur',
          'Est nul en turbulent'
        ],
        reponse: 0,
        explication: 'K dépend du composant (coude, vanne…), pas du nombre de Reynolds.'
      },
      {
        id: 'fpc-q9',
        question: 'Les pertes singulières sont dues :',
        options: [
          'Aux coudes, vannes, changements de section',
          'À la longueur de la conduite',
          'À la rugosité uniquement',
          'À la gravité'
        ],
        reponse: 0,
        explication: 'Accidents géométriques qui interrompent le régime établi.'
      },
      {
        id: 'fpc-q10',
        question: 'Pour un fluide parfait, la perte de charge ΔH vaut :',
        options: ['0', 'Maximale', '\\(f L/D\\)', '\\(\\rho g h\\)'],
        reponse: 0,
        explication: 'Sans viscosité, pas de dissipation : \\(\\Delta H = 0\\) (Bernoulli classique).'
      }
    ]
  },

  'physique-numerique': {
    id: 'physique-numerique',
    matiere: 'Physique',
    chapitre: 'Électronique numérique',
    description: 'Systèmes de numération, algèbre de Boole, portes logiques et circuits combinatoires',
    resume: {
      sections: [
        {
          titre: 'Analogique vs numérique',
          contenu: 'Signal analogique : une grandeur continue, directement proportionnelle à la grandeur mesurée (ex : sillon d\'un vinyle).\n\nSignal numérique : la grandeur est échantillonnée puis codée dans un système de numération. Le pas d\'échantillonnage doit être adapté au signal.\n\nLe numérique est robuste au bruit et facile à traiter, stocker, transmettre.'
        },
        {
          titre: 'Système binaire & conversions',
          formule: 'D = \\sum_{i=0}^{n-1} a_i \\cdot 2^i',
          contenu: 'En base 2, une variable ne prend que deux valeurs : 0/1, Faux/Vrai, bas/haut.\n\n• Binaire → décimal : on pondère chaque bit par son poids \\(2^i\\).\n  Ex : \\(1011001_2 = 64+16+8+1 = 89\\).\n• Décimal → binaire : divisions successives par 2, on lit les restes de bas en haut.\n  Ex : \\(89 = 1011001_2\\).\n\nAutres bases utiles : octal (8), hexadécimal (16).'
        },
        {
          titre: 'Niveaux logiques & normes',
          contenu: 'Un bit « 0 » ou « 1 » correspond à une plage de tension (état bas / état haut). Un couple de plages = une norme.\n\n• TTL (Transistor-Transistor Logic) : historiquement plus rapide.\n• CMOS : consomme moins, plus facile à réaliser.\n\nLe choix dépend des composants et des contraintes (vitesse, consommation).'
        },
        {
          titre: 'Algèbre de Boole',
          formule: '\\overline{A},\\quad A\\cdot B\\ (\\text{ET}),\\quad A + B\\ (\\text{OU})',
          contenu: 'Algèbre sur l\'ensemble \\(\\{0, 1\\}\\) avec 3 opérateurs :\n• NON (inversion) : \\(\\overline{A}\\)\n• ET (multiplication) : \\(A\\cdot B\\) (vaut 1 seulement si A ET B = 1)\n• OU (addition) : \\(A + B\\) (vaut 1 si A OU B = 1)\n\nUne fonction logique ne prend que les valeurs 0 ou 1.'
        },
        {
          titre: 'Table de vérité',
          formule: '2^n \\text{ combinaisons pour } n \\text{ entrées}',
          contenu: 'La table de vérité donne la valeur de la fonction pour TOUTES les combinaisons des entrées (\\(2^n\\) lignes pour \\(n\\) entrées).\n\nExemple (fonction ET) :\n\\[ \\begin{array}{cc|c} A & B & A\\cdot B \\\\ \\hline 0 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 1 & 0 & 0 \\\\ 1 & 1 & 1 \\end{array} \\]\n\nOn passe de la table à la fonction en sommant les produits des lignes où \\(F = 1\\).'
        },
        {
          titre: 'Théorèmes de Boole',
          formule: '\\overline{A + B} = \\overline{A}\\cdot\\overline{B} \\qquad \\overline{A\\cdot B} = \\overline{A} + \\overline{B}',
          contenu: 'Règles fondamentales :\n• Commutativité, associativité, distributivité : \\(A(B+C) = AB + AC\\)\n• Idempotence : \\(A\\cdot A = A\\), \\(A + A = A\\)\n• Relations : \\(A\\cdot 1 = A\\), \\(A + 1 = 1\\), \\(A\\cdot\\overline{A} = 0\\), \\(A + \\overline{A} = 1\\)\n• Théorème de De Morgan (ci-dessus) : l\'inverse d\'une somme = produit des inverses.\n\nPriorité : NON, puis ET, puis OU.'
        },
        {
          titre: 'Portes logiques',
          contenu: 'Chaque opérateur a une porte (symbole) :\n• ET (AND), OU (OR), NON (NOT/inverseur)\n• OU exclusif (XOR) : \\(A \\oplus B = \\overline{A}B + A\\overline{B}\\) — vaut 1 si les entrées diffèrent (utile pour la parité)\n• NON-OU (NOR) = complément de OU\n• NON-ET (NAND) = complément de ET\n\nNAND et NOR sont des opérateurs COMPLETS : ils permettent de réaliser n\'importe quelle fonction logique à eux seuls.'
        },
        {
          titre: 'Circuits combinatoires',
          formule: 'S = f(e_1, e_2, \\ldots, e_n)',
          contenu: 'Un circuit combinatoire : la sortie ne dépend QUE des entrées à l\'instant \\(t\\) (pas de mémoire du passé).\n\nConception :\n1. Définir entrées et sorties.\n2. Établir la table de vérité.\n3. Simplifier l\'expression (algèbre de Boole ou diagramme de Karnaugh).\n4. Dessiner le circuit avec les portes.\n\nLe diagramme de Karnaugh est une méthode graphique systématique de simplification (pratique jusqu\'à 4 variables).'
        }
      ]
    },
    methodes: [
      {
        titre: 'Convertir décimal ↔ binaire',
        contenu: 'Décimal → binaire : divisions successives par 2, lire les restes de bas en haut.\n\nExemple : 89\n\\[ 89/2=44\\,r1,\\ 44/2=22\\,r0,\\ 22/2=11\\,r0, \\]\n\\[ 11/2=5\\,r1,\\ 5/2=2\\,r1,\\ 2/2=1\\,r0,\\ 1/2=0\\,r1 \\]\n→ \\(1011001_2\\).\n\nBinaire → décimal : \\(1011001 = 64+16+8+1 = 89\\).'
      },
      {
        titre: 'Passer de la table de vérité à la fonction',
        contenu: 'On écrit la somme des produits correspondant aux lignes où \\(F = 1\\).\n\nPour chaque ligne à 1, on écrit le produit des variables (barrées si 0, directes si 1), puis on additionne.\n\nExemple : si \\(F(A,B,C)=1\\) pour \\((0,0,0)\\) et \\((1,0,0)\\) :\n\\[ F = \\overline{A}\\,\\overline{B}\\,\\overline{C} + A\\,\\overline{B}\\,\\overline{C} \\]'
      },
      {
        titre: 'Simplifier avec De Morgan',
        contenu: 'Les théorèmes de De Morgan transforment les inversions :\n\\[ \\overline{A + B} = \\overline{A}\\cdot\\overline{B}, \\qquad \\overline{A\\cdot B} = \\overline{A} + \\overline{B} \\]\n\nUtile pour :\n• n\'utiliser qu\'un seul type de porte (NAND ou NOR),\n• simplifier une expression avant de dessiner le circuit.\n\nComplété par le diagramme de Karnaugh pour la simplification maximale.'
      },
      {
        titre: '⚠️ Pièges en électronique numérique',
        contenu: '• Priorité des opérateurs : NON, puis ET, puis OU (comme × avant +).\n• De Morgan : l\'inverse d\'une somme est le PRODUIT des inverses (pas la somme).\n• \\(A + 1 = 1\\) mais \\(A\\cdot 1 = A\\) (ne pas confondre ET et OU).\n• Un circuit combinatoire n\'a pas de mémoire (sortie = f(entrées) seules).\n• NAND et NOR suffisent à tout réaliser (opérateurs complets).'
      }
    ],
    quiz: [
      {
        id: 'num-q1',
        question: 'Le système binaire utilise la base :',
        options: ['2', '10', '16', '8'],
        reponse: 0,
        explication: 'Binaire = base 2 (chiffres 0 et 1).'
      },
      {
        id: 'num-q2',
        question: 'Que vaut \\(1011_2\\) en décimal ?',
        options: ['11', '13', '9', '15'],
        reponse: 0,
        explication: '\\(8 + 0 + 2 + 1 = 11\\).'
      },
      {
        id: 'num-q3',
        question: 'Une table de vérité pour n entrées comporte :',
        options: ['\\(2^n\\) lignes', '\\(n^2\\) lignes', '\\(2n\\) lignes', '\\(n\\) lignes'],
        reponse: 0,
        explication: 'Toutes les combinaisons des n entrées binaires : \\(2^n\\).'
      },
      {
        id: 'num-q4',
        question: 'La fonction ET (\\(A\\cdot B\\)) vaut 1 :',
        options: [
          'Seulement si A = 1 ET B = 1',
          'Si A = 1 OU B = 1',
          'Toujours',
          'Si A ≠ B'
        ],
        reponse: 0,
        explication: 'ET = 1 uniquement quand les deux entrées valent 1.'
      },
      {
        id: 'num-q5',
        question: 'Le théorème de De Morgan donne \\(\\overline{A + B} =\\) :',
        options: [
          '\\(\\overline{A}\\cdot\\overline{B}\\)',
          '\\(\\overline{A} + \\overline{B}\\)',
          '\\(A\\cdot B\\)',
          '\\(\\overline{A\\cdot B}\\)'
        ],
        reponse: 0,
        explication: 'L\'inverse d\'une somme = produit des inverses.'
      },
      {
        id: 'num-q6',
        question: 'Que vaut \\(A + 1\\) en algèbre de Boole ?',
        options: ['1', 'A', '0', '\\(\\overline{A}\\)'],
        reponse: 0,
        explication: '\\(A + 1 = 1\\) (le OU avec 1 donne toujours 1). Attention : \\(A\\cdot 1 = A\\).'
      },
      {
        id: 'num-q7',
        question: 'La fonction XOR (OU exclusif) vaut 1 quand :',
        options: [
          'Les entrées sont différentes',
          'Les entrées sont égales',
          'Les deux valent 1',
          'Les deux valent 0'
        ],
        reponse: 0,
        explication: '\\(A \\oplus B = 1\\) si \\(A \\neq B\\) (utile pour la parité).'
      },
      {
        id: 'num-q8',
        question: 'Quels opérateurs sont « complets » (suffisent à tout réaliser) ?',
        options: ['NAND et NOR', 'ET et OU', 'NON seul', 'XOR seul'],
        reponse: 0,
        explication: 'NAND ou NOR permettent à eux seuls de réaliser n\'importe quelle fonction logique.'
      },
      {
        id: 'num-q9',
        question: 'Un circuit combinatoire est un circuit dont la sortie :',
        options: [
          'Ne dépend que des entrées à l\'instant t',
          'Dépend des états passés',
          'A une mémoire',
          'Oscille dans le temps'
        ],
        reponse: 0,
        explication: 'Combinatoire : \\(S = f(\\text{entrées})\\), sans mémoire (vs séquentiel).'
      },
      {
        id: 'num-q10',
        question: 'L\'ordre de priorité des opérateurs logiques est :',
        options: ['NON, puis ET, puis OU', 'OU, puis ET, puis NON', 'ET, puis OU, puis NON', 'Tous au même niveau'],
        reponse: 0,
        explication: 'Comme en arithmétique : inversion, puis multiplication (ET), puis addition (OU).'
      }
    ]
  }
};

// ── State ──────────────────────────────────────────────
const STORAGE_KEY = 'icam_progression';

function loadProg() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
  catch { return {}; }
}
function saveProg(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// ── App data ──────────────────────────────────────────
const MATIERES = [
  {
    id: 'physique',
    nom: 'Physique',
    chapitres: [
      { id: 'physique-electronique', nom: 'Électronique Analogique — Bases' },
      { id: 'physique-triphase', nom: 'Systèmes triphasés' },
      { id: 'physique-numerique', nom: 'Électronique numérique' }
    ]
  },
  {
    id: 'maths',
    nom: 'Maths',
    chapitres: [
      { id: 'maths-fondamentaux', nom: 'Fondamentaux algèbre' },
      { id: 'maths-trigo', nom: 'Trigonométrie (rappel)' },
      { id: 'maths-analyse', nom: 'Analyse' },
      { id: 'maths-matrices', nom: 'Calcul matriciel' },
      { id: 'maths-sl', nom: 'Systèmes linéaires' },
      { id: 'maths-edo', nom: 'Équations différentielles & Laplace' },
      { id: 'maths-multivariable', nom: 'Calcul multivariable' }
    ]
  },
  {
    id: 'mecanique',
    nom: 'Mécanique',
    chapitres: [
      { id: 'meca-vecteurs', nom: 'Vecteurs' },
      { id: 'meca-cinematique', nom: 'Cinématique du point' },
      { id: 'meca-dynamique', nom: 'Dynamique du point' }
    ]
  },
  {
    id: 'thermique',
    nom: 'Thermique',
    chapitres: [
      { id: 'thermo-bases', nom: 'Bases de la thermique' },
      { id: 'thermo-modes', nom: 'Modes de transfert' },
      { id: 'thermo-thermodynamique', nom: 'Thermodynamique' },
      { id: 'thermo-confort', nom: 'Confort thermique (rappel)' }
    ]
  },
  {
    id: 'materiaux',
    nom: 'Matériaux',
    chapitres: [
      { id: 'mat-structure', nom: 'Structure atomique & Liaisons' },
      { id: 'mat-cristallo', nom: 'Cristallographie' },
      { id: 'mat-proprietes', nom: 'Propriétés mécaniques' }
    ]
  },
  {
    id: 'rds',
    nom: 'Résistance des structures',
    chapitres: [
      { id: 'rds-outils', nom: 'Outils mathématiques' },
      { id: 'rds-forces', nom: 'Forces, moments & couples' },
      { id: 'rds-torseurs', nom: 'Torseurs, liaisons & PFS' }
    ]
  },
  {
    id: 'vibration',
    nom: 'Vibration des structures',
    chapitres: [
      { id: 'vib-1ddl', nom: 'Vibrations à 1 degré de liberté' }
    ]
  },
  {
    id: 'asservissement',
    nom: 'Asservissement',
    chapitres: [
      { id: 'asserv-systemes', nom: 'Systèmes asservis' }
    ]
  },
  {
    id: 'ro',
    nom: 'Recherche opérationnelle',
    chapitres: [
      { id: 'ro-progra-lineaire', nom: 'Programmation linéaire' }
    ]
  },
  {
    id: 'fluides',
    nom: 'Mécanique des fluides',
    chapitres: [
      { id: 'fluides-statique', nom: 'Statique des fluides' },
      { id: 'fluides-bernoulli', nom: 'Dynamique des fluides — Bernoulli' },
      { id: 'fluides-pertes', nom: 'Pertes de charge' }
    ]
  }
];

// ── Navigation state ───────────────────────────────────
let currentView = 'home';
let currentContent = null;
let currentChapId = null;
let quizState = null;

// ── Boot ──────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  registerSW();
  renderHome();
  setupNav();
});

function registerSW() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
}

// ── Navigation ─────────────────────────────────────────
function setupNav() {
  document.querySelectorAll('nav.bottom button').forEach(btn => {
    btn.addEventListener('click', () => {
      if (currentView === 'home') {
        if (btn.dataset.tab === 'prog') { showProgView(); return; }
        return;
      }
      handleChapitreTab(btn.dataset.tab);
    });
  });
  document.querySelector('.back-btn').addEventListener('click', goHome);
}

function handleChapitreTab(tab) {
  if (tab === 'home') { goHome(); return; }
  switchTab(tab);
  if (tab === 'quiz') startQuiz();
  if (tab === 'prog') renderProg();
}

function showProgView() {
  switchTab('prog');
  renderProg();
}

function switchTab(tab) {
  document.querySelectorAll('nav.bottom button').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  document.querySelectorAll('.view').forEach(v => v.classList.toggle('active', v.id === 'view-' + tab));
}

function goHome() {
  currentView = 'home';
  currentContent = null;
  currentChapId = null;
  document.querySelector('.back-btn').classList.remove('visible');
  document.querySelector('header h1').textContent = 'ICAM Révision';
  document.querySelectorAll('nav.bottom button').forEach(b => { b.style.display = ''; });
  renderHome();
  switchTab('home');
  setupNav();
}

// ── HOME VIEW ─────────────────────────────────────────
function renderHome() {
  const prog = loadProg();
  const container = document.getElementById('view-home');
  container.innerHTML = MATIERES.map(mat => `
    <div class="matiere-card">
      <h2>${mat.nom}</h2>
      ${mat.chapitres.map(chap => {
        const p = prog[chap.id];
        const noQuiz = !chap.locked && CONTENT_DB[chap.id] && !(CONTENT_DB[chap.id].quiz && CONTENT_DB[chap.id].quiz.length);
        const badge = chap.locked
          ? '<span class="chap-badge badge-new">Bientôt</span>'
          : noQuiz
            ? '<span class="chap-badge badge-new">📌 Rappel</span>'
            : p
              ? (p.maitrise ? '<span class="chap-badge badge-ok">✓ Maîtrisé</span>' : '<span class="chap-badge badge-review">↺ À revoir</span>')
              : '<span class="chap-badge badge-new">Nouveau</span>';
        const scoreStr = (p && !noQuiz) ? `<br><small style="color:var(--text2);font-size:0.75rem">Score : ${p.score}/${p.total} · ${p.date}</small>` : '';
        return `
          <div class="chapitre-item" ${chap.locked ? '' : `data-chapid="${chap.id}"`}
               style="${chap.locked ? 'opacity:0.45;cursor:default' : ''}">
            <span class="chap-name">${chap.nom}${scoreStr}</span>
            ${badge}
          </div>`;
      }).join('')}
    </div>
  `).join('');

  container.querySelectorAll('[data-chapid]').forEach(el => {
    el.addEventListener('click', () => openChapitre(el.dataset.chapid));
  });
}

// ── CHAPITRE ──────────────────────────────────────────
function openChapitre(chapId) {
  currentView = 'chapitre';
  currentChapId = chapId;
  currentContent = CONTENT_DB[chapId];

  document.querySelector('.back-btn').classList.add('visible');
  document.querySelector('header h1').textContent = currentContent.chapitre;

  const hasQuiz = !!(currentContent.quiz && currentContent.quiz.length);
  document.querySelectorAll('nav.bottom button').forEach(b => {
    if (b.dataset.tab === 'quiz' || b.dataset.tab === 'prog') {
      b.style.display = hasQuiz ? '' : 'none';
    }
  });

  renderResume();
  renderMethodes();
  switchTab('resume');
}

// ── RESUME ────────────────────────────────────────────
function renderResume() {
  const el = document.getElementById('view-resume');
  el.innerHTML = currentContent.resume.sections.map(s => `
    <div class="resume-section">
      <h3>${s.titre}</h3>
      ${s.formule ? `<div class="formula-block">\\[${s.formule}\\]</div>` : ''}
      ${s.schema ? `<div class="schema-block">${SCHEMAS[s.schema]}</div>` : ''}
      <p>${s.contenu}</p>
      ${s.formule2 ? `<div class="formula-block">\\[${s.formule2}\\]</div>` : ''}
    </div>`).join('');
  renderKatex(el);
}

// ── METHODES ──────────────────────────────────────────
function renderMethodes() {
  const el = document.getElementById('view-methodes');
  el.innerHTML = currentContent.methodes.map(m => `
    <div class="methode-card">
      <h3>${m.titre}</h3>
      <p>${m.contenu}</p>
    </div>
  `).join('');
  renderKatex(el);
}

// ── QUIZ ──────────────────────────────────────────────
function startQuiz() {
  const questions = shuffle([...currentContent.quiz]);
  quizState = { questions, index: 0, correct: 0, answered: false };
  renderQuizCard();
}

function renderQuizCard() {
  const el = document.getElementById('view-quiz');
  const { questions, index } = quizState;

  if (index >= questions.length) { renderQuizResult(); return; }

  const q = questions[index];
  const pct = Math.round((index / questions.length) * 100);

  el.innerHTML = `
    <div class="quiz-header">
      <span class="quiz-progress">Question ${index + 1} / ${questions.length}</span>
    </div>
    <div class="progress-bar-wrap"><div class="progress-bar" style="width:${pct}%"></div></div>
    <div class="quiz-card">
      <div class="quiz-question">
        ${q.schema ? `<div class="schema-block">${SCHEMAS[q.schema]}</div>` : ''}
        ${q.question}
      </div>
      <div class="quiz-options">
        ${q.options.map((opt, i) => `<button class="quiz-option" data-idx="${i}">${opt}</button>`).join('')}
      </div>
      <div class="quiz-explication">${q.explication}</div>
      <button class="quiz-next-btn">${index + 1 < questions.length ? 'Question suivante →' : 'Voir les résultats'}</button>
    </div>
  `;

  renderKatex(el);
  el.querySelectorAll('.quiz-option').forEach(btn => {
    btn.addEventListener('click', () => answerQuiz(parseInt(btn.dataset.idx)));
  });
  el.querySelector('.quiz-next-btn').addEventListener('click', nextQuiz);
}

function answerQuiz(chosen) {
  if (quizState.answered) return;
  quizState.answered = true;

  const q = quizState.questions[quizState.index];
  const el = document.getElementById('view-quiz');
  el.querySelectorAll('.quiz-option').forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.reponse) btn.classList.add('correct');
    else if (i === chosen) btn.classList.add('wrong');
  });

  if (chosen === q.reponse) quizState.correct++;

  el.querySelector('.quiz-explication').classList.add('visible');
  el.querySelector('.quiz-next-btn').classList.add('visible');
}

function nextQuiz() {
  quizState.index++;
  quizState.answered = false;
  renderQuizCard();
}

function renderQuizResult() {
  const { correct, questions } = quizState;
  const total = questions.length;
  const pct = Math.round((correct / total) * 100);
  const maitrise = pct >= 70;

  const prog = loadProg();
  prog[currentChapId] = { score: correct, total, pct, maitrise, date: new Date().toLocaleDateString('fr-FR') };
  saveProg(prog);

  const el = document.getElementById('view-quiz');
  el.innerHTML = `
    <div class="quiz-result">
      <div class="quiz-score-big">${correct}/${total}</div>
      <div class="quiz-score-label">soit ${pct}% de bonnes réponses</div>
      <span class="result-badge ${maitrise ? 'result-ok' : 'result-review'}">
        ${maitrise ? '✓ Maîtrisé !' : '↺ À revoir'}
      </span>
      <br><br>
      <button class="btn-secondary" onclick="startQuiz()">Recommencer</button>
      <button class="btn-primary" onclick="switchTab('resume')">Revoir le résumé</button>
    </div>
  `;
}

// ── PROGRESSION ────────────────────────────────────────
function renderProg() {
  const prog = loadProg();
  const el = document.getElementById('view-prog');

  const all = MATIERES.flatMap(m => m.chapitres.filter(c => !c.locked));
  const done = all.filter(c => prog[c.id]);
  const maitrise = done.filter(c => prog[c.id]?.maitrise);

  el.innerHTML = `
    <h2 style="margin-bottom:16px;font-size:1rem;color:var(--text2)">Progression globale</h2>
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-num">${done.length}</div>
        <div class="stat-label">Chapitres tentés</div>
      </div>
      <div class="stat-card">
        <div class="stat-num">${maitrise.length}</div>
        <div class="stat-label">Maîtrisés (≥70%)</div>
      </div>
    </div>
    ${all.map(chap => {
      const p = prog[chap.id];
      const icon = !p ? '📘' : p.maitrise ? '✅' : '🔄';
      const detail = p ? `${p.score}/${p.total} (${p.pct}%) · ${p.date}` : 'Jamais révisé';
      const mat = MATIERES.find(m => m.chapitres.includes(chap));
      return `
        <div class="prog-item">
          <span class="prog-icon">${icon}</span>
          <div class="prog-info">
            <div class="prog-name">${chap.nom}</div>
            <div class="prog-detail">${mat.nom} · ${detail}</div>
          </div>
        </div>`;
    }).join('')}
    <br>
    <button class="btn-secondary" onclick="if(confirm('Réinitialiser toute la progression ?')){localStorage.removeItem('${STORAGE_KEY}');renderProg();}">
      🗑 Réinitialiser
    </button>
  `;
}

// ── KaTeX ──────────────────────────────────────────────
function renderKatex(el) {
  if (window.renderMathInElement) {
    renderMathInElement(el, {
      delimiters: [
        { left: '\\(', right: '\\)', display: false },
        { left: '\\[', right: '\\]', display: true }
      ],
      throwOnError: false
    });
  }
}

// ── Utils ──────────────────────────────────────────────
function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
