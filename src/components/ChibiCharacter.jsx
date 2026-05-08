/* Chibi SVG characters — one per monument country.
   Each shares the same base body, unique hat/accessory on top. */

const SKIN   = '#F5C5A3'
const SKIN_D = '#E8A882'
const WHITE  = '#FFFFFF'
const DARK   = '#1A1A18'

function ChibiBase({ hat, bodyColor = '#C4622D', legColor }) {
  const legs = legColor || bodyColor
  return (
    <svg viewBox="0 0 80 104" width="72" height="92" xmlns="http://www.w3.org/2000/svg">
      {/* Legs */}
      <rect x="26" y="76" width="11" height="22" rx="5.5" fill={legs} />
      <rect x="43" y="76" width="11" height="22" rx="5.5" fill={legs} />
      {/* Shoes */}
      <ellipse cx="31.5" cy="97" rx="7" ry="4" fill={DARK} />
      <ellipse cx="48.5" cy="97" rx="7" ry="4" fill={DARK} />
      {/* Body */}
      <rect x="20" y="50" width="40" height="30" rx="10" fill={bodyColor} />
      {/* Arms */}
      <rect x="6"  y="52" width="14" height="22" rx="7" fill={bodyColor} />
      <rect x="60" y="52" width="14" height="22" rx="7" fill={bodyColor} />
      {/* Hands */}
      <circle cx="13" cy="74" r="5.5" fill={SKIN} />
      <circle cx="67" cy="74" r="5.5" fill={SKIN} />
      {/* Neck */}
      <rect x="33" y="44" width="14" height="10" rx="5" fill={SKIN} />
      {/* Head */}
      <circle cx="40" cy="34" r="24" fill={SKIN} />
      {/* Ears */}
      <circle cx="16" cy="36" r="6" fill={SKIN_D} />
      <circle cx="64" cy="36" r="6" fill={SKIN_D} />
      {/* Eyes */}
      <ellipse cx="30" cy="33" rx="4"   ry="4.5" fill={DARK} />
      <ellipse cx="50" cy="33" rx="4"   ry="4.5" fill={DARK} />
      <circle  cx="31.5" cy="31" r="1.5" fill={WHITE} />
      <circle  cx="51.5" cy="31" r="1.5" fill={WHITE} />
      {/* Blush */}
      <ellipse cx="22" cy="40" rx="5" ry="3" fill="rgba(220,120,90,0.25)" />
      <ellipse cx="58" cy="40" rx="5" ry="3" fill="rgba(220,120,90,0.25)" />
      {/* Smile */}
      <path d="M32 42 Q40 49 48 42" stroke="#C4622D" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Country-specific hat */}
      {hat}
    </svg>
  )
}

// 🇮🇳 India — Pagdi turban
export function ChibiIndia() {
  return <ChibiBase bodyColor="#E07B39" hat={
    <>
      <ellipse cx="40" cy="14" rx="22" ry="9" fill="#E8492A" />
      <ellipse cx="40" cy="13" rx="19" ry="7" fill="#F0622F" />
      <rect x="18" y="10" width="44" height="8" rx="4" fill="#D4390F" />
      <ellipse cx="40" cy="10" rx="8" ry="4" fill="#FFD700" />
      <circle  cx="40" cy="10" r="2.5" fill="#C4622D" />
    </>
  } />
}

// 🇮🇹 Italy — Roman laurel wreath
export function ChibiItaly() {
  return <ChibiBase bodyColor="#8B1A1A" hat={
    <>
      {[...Array(9)].map((_, i) => {
        const angle = (i / 9) * Math.PI - 0.2
        const x = 40 + Math.cos(angle) * 21
        const y = 18 + Math.sin(angle) * (-10)
        return (
          <ellipse key={i} cx={x} cy={y}
            rx="4" ry="7"
            transform={`rotate(${(angle * 180 / Math.PI) - 90}, ${x}, ${y})`}
            fill="#4A7C3F" opacity="0.9" />
        )
      })}
      <rect x="22" y="14" width="36" height="5" rx="2.5" fill="#6B5E3E" />
    </>
  } />
}

// 🇰🇭 Cambodia — Khmer crown
export function ChibiCambodia() {
  return <ChibiBase bodyColor="#B8860B" hat={
    <>
      <rect x="22" y="13" width="36" height="6"  rx="3" fill="#DAA520" />
      <rect x="27" y="7"  width="26" height="8"  rx="3" fill="#FFD700" />
      <rect x="33" y="1"  width="14" height="9"  rx="3" fill="#DAA520" />
      <polygon points="40,0 43,6 37,6" fill="#FFD700" />
      <rect x="25" y="13" width="4" height="10" rx="2" fill="#DAA520" />
      <rect x="51" y="13" width="4" height="10" rx="2" fill="#DAA520" />
    </>
  } />
}

// 🇵🇪 Peru — Chullo hat
export function ChibiPeru() {
  return <ChibiBase bodyColor="#2E4A7A" hat={
    <>
      <ellipse cx="40" cy="16" rx="22" ry="10" fill="#C41E3A" />
      <ellipse cx="40" cy="13" rx="19" ry="8"  fill="#D4222A" />
      <rect x="18" y="13" width="44" height="6" rx="0" fill="#C41E3A" />
      <circle cx="40" cy="8" r="6" fill="#FFD700" />
      <circle cx="40" cy="8" r="3" fill="#C41E3A" />
      {/* Earflaps */}
      <rect x="18" y="17" width="8" height="16" rx="4" fill="#C41E3A" />
      <rect x="54" y="17" width="8" height="16" rx="4" fill="#C41E3A" />
      {/* Pompoms */}
      <circle cx="22" cy="35" r="4" fill="#FFD700" />
      <circle cx="58" cy="35" r="4" fill="#FFD700" />
      {/* Pattern dots */}
      <circle cx="30" cy="14" r="1.5" fill="#FFD700" />
      <circle cx="40" cy="14" r="1.5" fill="#FFD700" />
      <circle cx="50" cy="14" r="1.5" fill="#FFD700" />
    </>
  } />
}

// 🇬🇷 Greece — Laurel + toga drape
export function ChibiGreece() {
  return <ChibiBase bodyColor="#1A5C8A" hat={
    <>
      {[...Array(7)].map((_, i) => {
        const angle = (i / 7) * Math.PI
        const x = 40 + Math.cos(angle) * 19
        const y = 17 - Math.sin(angle) * 8
        return (
          <ellipse key={i} cx={x} cy={y}
            rx="3.5" ry="6"
            transform={`rotate(${(angle * 180 / Math.PI) - 90}, ${x}, ${y})`}
            fill="#5A8A3F" />
        )
      })}
      <rect x="24" y="15" width="32" height="4" rx="2" fill="#8B7355" />
    </>
  } />
}

// 🇲🇽 Mexico — Sombrero
export function ChibiMexico() {
  return <ChibiBase bodyColor="#006847" hat={
    <>
      {/* Brim */}
      <ellipse cx="40" cy="18" rx="30" ry="7" fill="#8B6914" />
      <ellipse cx="40" cy="17" rx="28" ry="6" fill="#A0791A" />
      {/* Crown */}
      <ellipse cx="40" cy="14" rx="16" ry="8" fill="#8B6914" />
      <ellipse cx="40" cy="12" rx="13" ry="7" fill="#A0791A" />
      <circle  cx="40" cy="7"  r="4"           fill="#8B6914" />
      {/* Band */}
      <rect x="24" y="14" width="32" height="4" rx="2" fill="#C41E3A" />
      {/* Pom trim dots */}
      {[-18,-10,0,10,18].map(dx => (
        <circle key={dx} cx={40+dx} cy="19" r="2" fill="#FFD700" />
      ))}
    </>
  } />
}

// 🇬🇧 UK — Bowler hat
export function ChibiUK() {
  return <ChibiBase bodyColor="#1C3A6B" hat={
    <>
      <ellipse cx="40" cy="19" rx="26" ry="5.5" fill={DARK} />
      <ellipse cx="40" cy="15" rx="19" ry="9"   fill={DARK} />
      <rect    x="21" y="12" width="38" height="8" rx="0"  fill="#111" />
      <rect    x="23" y="18" width="34" height="3" rx="1.5" fill="#333" />
    </>
  } />
}

// 🇨🇳 China — Conical bamboo hat
export function ChibiChina() {
  return <ChibiBase bodyColor="#C41E3A" hat={
    <>
      <polygon points="40,2 66,22 14,22" fill="#8B7355" />
      <polygon points="40,4 63,21 17,21" fill="#A08B5A" />
      {/* Rings */}
      <ellipse cx="40" cy="11" rx="8"  ry="3" fill="none" stroke="#8B7355" strokeWidth="1.5" />
      <ellipse cx="40" cy="16" rx="16" ry="4" fill="none" stroke="#8B7355" strokeWidth="1.5" />
      <ellipse cx="40" cy="21" rx="24" ry="5" fill="#8B7355" />
      {/* Top knob */}
      <circle cx="40" cy="4" r="3" fill="#8B7355" />
    </>
  } />
}

// 🇹🇷 Turkey — Fez
export function ChibiTurkey() {
  return <ChibiBase bodyColor="#C41E3A" hat={
    <>
      <ellipse cx="40" cy="19" rx="18" ry="5" fill="#8B0000" />
      <rect    x="22" y="8"  width="36" height="12" rx="3" fill="#C41E3A" />
      <ellipse cx="40" cy="8" rx="18" ry="4.5"      fill="#A01020" />
      {/* Tassel */}
      <circle  cx="40" cy="8"  r="2"   fill="#FFD700" />
      <line    x1="40" y1="8" x2="52" y2="18" stroke="#FFD700" strokeWidth="1.5" />
      <circle  cx="52" cy="18" r="2.5" fill="#FFD700" />
    </>
  } />
}

// 🇫🇷 France — Beret
export function ChibiFrance() {
  return <ChibiBase bodyColor="#002395" hat={
    <>
      <ellipse cx="40" cy="18" rx="22" ry="7" fill="#1A1A18" />
      <ellipse cx="36" cy="15" rx="18" ry="8" fill="#1A1A18" transform="rotate(-5, 36, 15)" />
      <rect x="39" y="5" width="2" height="4" rx="1" fill="#1A1A18" />
    </>
  } />
}

// 🏴󠁧󠁢󠁳󠁣󠁴󠁿 Scotland — Flat cap / Tam o' shanter
export function ChibiScotland() {
  return <ChibiBase bodyColor="#0065BF" hat={
    <>
      <ellipse cx="40" cy="18" rx="22" ry="6" fill="#1A3A6B" />
      <ellipse cx="42" cy="15" rx="18" ry="7" fill="#1A3A6B" transform="rotate(2, 42, 15)" />
      <circle cx="40" cy="8" r="4" fill="#C41E3A" />
    </>
  } />
}

// Map monument ID → chibi component
export const CHIBI_MAP = {
  'taj-mahal':         ChibiIndia,
  'colosseum':         ChibiItaly,
  'angkor-wat':        ChibiCambodia,
  'konark-sun-temple': ChibiIndia,
  'machu-picchu':      ChibiPeru,
  'parthenon':         ChibiGreece,
  'chichen-itza':      ChibiMexico,
  'stonehenge':        ChibiUK,
  'great-wall':        ChibiChina,
  'hagia-sophia':      ChibiTurkey,
  'india-gate':        ChibiIndia,
  'st-giles':          ChibiScotland,
  'eiffel-tower':      ChibiFrance,
}

export const FLAG_MAP = {
  'taj-mahal':         '🇮🇳',
  'colosseum':         '🇮🇹',
  'angkor-wat':        '🇰🇭',
  'konark-sun-temple': '🇮🇳',
  'machu-picchu':      '🇵🇪',
  'parthenon':         '🇬🇷',
  'chichen-itza':      '🇲🇽',
  'stonehenge':        '🇬🇧',
  'great-wall':        '🇨🇳',
  'hagia-sophia':      '🇹🇷',
  'india-gate':        '🇮🇳',
  'st-giles':          '🏴󠁧󠁢󠁳󠁣󠁴󠁿',
  'eiffel-tower':      '🇫🇷',
}
