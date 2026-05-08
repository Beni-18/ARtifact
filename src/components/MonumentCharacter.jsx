import { useState, useCallback } from 'react'
import styles from './MonumentCharacter.module.css'

/* ── Shared palette ─────────────────────────────────── */
const SKIN   = '#F5C5A3'
const SKIN_D = '#E8A882'
const WHITE  = '#FFFFFF'
const DARK   = '#1A1A18'

/* ────────────────────────────────────────────────────── *
 *  SVG Characters — one per monument                      *
 * ────────────────────────────────────────────────────── */

/* Shah Jahan — Mughal emperor, heartbroken lover */
function ShahJahan() {
  return (
    <svg viewBox="0 0 80 110" width="80" height="110" xmlns="http://www.w3.org/2000/svg">
      {/* Robe */}
      <rect x="16" y="50" width="48" height="36" rx="10" fill="#2A5C8A" />
      {/* Gold trim */}
      <rect x="16" y="62" width="48" height="5" rx="2" fill="#D4AF37" opacity="0.8"/>
      {/* Legs */}
      <rect x="25" y="82" width="12" height="22" rx="6" fill="#1A3D6B" />
      <rect x="43" y="82" width="12" height="22" rx="6" fill="#1A3D6B" />
      {/* Shoes */}
      <ellipse cx="31" cy="103" rx="8" ry="4" fill={DARK} />
      <ellipse cx="49" cy="103" rx="8" ry="4" fill={DARK} />
      {/* Arms */}
      <rect x="4"  y="52" width="13" height="20" rx="6.5" fill="#2A5C8A" />
      <rect x="63" y="52" width="13" height="20" rx="6.5" fill="#2A5C8A" />
      {/* Hands */}
      <circle cx="10" cy="72" r="5.5" fill={SKIN} />
      <circle cx="70" cy="72" r="5.5" fill={SKIN} />
      {/* Miniature Taj in right hand */}
      <rect x="64" y="62" width="10" height="8" rx="2" fill="#E8E0D4" />
      <ellipse cx="69" cy="62" rx="3" ry="4" fill="#E8E0D4" />
      {/* Neck */}
      <rect x="32" y="44" width="16" height="10" rx="5" fill={SKIN} />
      {/* Head */}
      <circle cx="40" cy="34" r="23" fill={SKIN} />
      {/* Ears */}
      <circle cx="17" cy="36" r="6" fill={SKIN_D} />
      <circle cx="63" cy="36" r="6" fill={SKIN_D} />
      {/* Beard */}
      <ellipse cx="40" cy="50" rx="11" ry="7" fill="#2A1A0A" opacity="0.85" />
      <path d="M29 46 Q40 56 51 46" fill="#2A1A0A" opacity="0.85"/>
      {/* Eyes — sad, downward */}
      <ellipse cx="30" cy="32" rx="4" ry="4.5" fill={DARK} />
      <ellipse cx="50" cy="32" rx="4" ry="4.5" fill={DARK} />
      <circle cx="31.5" cy="30" r="1.5" fill={WHITE} />
      <circle cx="51.5" cy="30" r="1.5" fill={WHITE} />
      {/* Tear drop */}
      <ellipse cx="28" cy="40" rx="2" ry="3" fill="#7EB8D4" opacity="0.7" />
      {/* Blush */}
      <ellipse cx="22" cy="40" rx="5" ry="2.5" fill="rgba(220,120,90,0.2)" />
      <ellipse cx="58" cy="40" rx="5" ry="2.5" fill="rgba(220,120,90,0.2)" />
      {/* Mughal jigha crown */}
      <ellipse cx="40" cy="16" rx="21" ry="8" fill="#8B1A1A" />
      <ellipse cx="40" cy="14" rx="18" ry="7" fill="#A01F1F" />
      <rect x="20" y="12" width="40" height="6" rx="3" fill="#8B1A1A" />
      {/* Jewel */}
      <ellipse cx="40" cy="12" rx="7" ry="4" fill="#D4AF37" />
      <circle cx="40" cy="12" r="3" fill="#E8C440" />
      <circle cx="40" cy="12" r="1.5" fill="#F5E87C" />
      {/* Feather plume */}
      <path d="M40 6 Q35 1 38 -2" stroke="#D4AF37" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      <path d="M40 6 Q45 0 42 -3" stroke="#D4AF37" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
    </svg>
  )
}

/* Llama — Machu Picchu mascot */
function Llama() {
  return (
    <svg viewBox="0 0 90 110" width="90" height="110" xmlns="http://www.w3.org/2000/svg">
      {/* Body */}
      <ellipse cx="48" cy="72" rx="26" ry="22" fill="#D4BFA0" />
      {/* Fluffy body texture */}
      <ellipse cx="40" cy="68" rx="8" ry="6" fill="#E8D8C0" opacity="0.6"/>
      <ellipse cx="55" cy="75" rx="7" ry="5" fill="#E8D8C0" opacity="0.6"/>
      <ellipse cx="45" cy="82" rx="9" ry="5" fill="#C8AC88" opacity="0.4"/>
      {/* Legs */}
      <rect x="30" y="88" width="10" height="18" rx="5" fill="#C4A87A" />
      <rect x="44" y="88" width="10" height="18" rx="5" fill="#C4A87A" />
      <rect x="56" y="85" width="9"  height="18" rx="4.5" fill="#C4A87A" />
      <rect x="68" y="88" width="9"  height="18" rx="4.5" fill="#C4A87A" />
      {/* Hooves */}
      <ellipse cx="35"  cy="105" rx="6" ry="3" fill="#6B5A3A" />
      <ellipse cx="49"  cy="105" rx="6" ry="3" fill="#6B5A3A" />
      <ellipse cx="60.5" cy="103" rx="5.5" ry="3" fill="#6B5A3A" />
      <ellipse cx="72.5" cy="105" rx="5.5" ry="3" fill="#6B5A3A" />
      {/* Long neck */}
      <rect x="26" y="44" width="14" height="34" rx="7" fill="#D4BFA0" />
      {/* Head */}
      <ellipse cx="28" cy="38" rx="14" ry="13" fill="#D4BFA0" />
      {/* Fluffy top */}
      <ellipse cx="28" cy="24" rx="10" ry="8"  fill="#E8D8C0" />
      <ellipse cx="22" cy="27" rx="6" ry="5"   fill="#E8D8C0" />
      <ellipse cx="34" cy="26" rx="6" ry="5"   fill="#E8D8C0" />
      {/* Ears */}
      <ellipse cx="18" cy="30" rx="4" ry="7" fill="#C4A87A" />
      <ellipse cx="38" cy="30" rx="4" ry="7" fill="#C4A87A" />
      {/* Eyes */}
      <ellipse cx="22" cy="38" rx="4" ry="4.5" fill={DARK} />
      <ellipse cx="34" cy="38" rx="4" ry="4.5" fill={DARK} />
      <circle  cx="23.5" cy="36" r="1.5" fill={WHITE} />
      <circle  cx="35.5" cy="36" r="1.5" fill={WHITE} />
      {/* Long lashes */}
      <line x1="19" y1="35" x2="17" y2="32" stroke={DARK} strokeWidth="1.2" strokeLinecap="round"/>
      <line x1="22" y1="34" x2="21" y2="31" stroke={DARK} strokeWidth="1.2" strokeLinecap="round"/>
      <line x1="25" y1="34" x2="25" y2="31" stroke={DARK} strokeWidth="1.2" strokeLinecap="round"/>
      {/* Smile / snout */}
      <ellipse cx="28" cy="46" rx="5" ry="3" fill="#C4A87A" />
      <path d="M25 47 Q28 50 31 47" stroke="#8B6A40" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
      {/* Flower lei */}
      {[0,1,2,3,4,5].map(i => {
        const angle = (i / 6) * Math.PI * 2
        const x = 48 + Math.cos(angle) * 16
        const y = 56 + Math.sin(angle) * 8
        const colors = ['#E8492A','#FFD700','#E84BA0','#4ABCE8','#7BC845','#FF8C42']
        return <circle key={i} cx={x} cy={y} r="4" fill={colors[i]} opacity="0.9" />
      })}
      {/* Center of lei */}
      <ellipse cx="48" cy="56" rx="4" ry="3" fill="#8B5E3C" opacity="0.3" />
    </svg>
  )
}

/* Gladiator — Colosseum */
function Gladiator() {
  const ARMOR = '#8B7355'
  const RED   = '#8B1A1A'
  return (
    <svg viewBox="0 0 80 110" width="80" height="110" xmlns="http://www.w3.org/2000/svg">
      {/* Legs with greaves */}
      <rect x="24" y="76" width="12" height="26" rx="6" fill="#8B6A40" />
      <rect x="44" y="76" width="12" height="26" rx="6" fill="#8B6A40" />
      {/* Greave armor */}
      <rect x="24" y="80" width="12" height="16" rx="3" fill={ARMOR} opacity="0.8"/>
      <rect x="44" y="80" width="12" height="16" rx="3" fill={ARMOR} opacity="0.8"/>
      {/* Sandals */}
      <ellipse cx="30" cy="101" rx="8" ry="4" fill="#6B4A20" />
      <ellipse cx="50" cy="101" rx="8" ry="4" fill="#6B4A20" />
      {/* Body / breastplate */}
      <rect x="18" y="48" width="44" height="32" rx="10" fill={RED} />
      <rect x="18" y="48" width="44" height="32" rx="10" fill={ARMOR} opacity="0.5"/>
      {/* Armor lines */}
      <rect x="22" y="54" width="36" height="4" rx="2" fill={ARMOR} opacity="0.8"/>
      <rect x="22" y="62" width="36" height="4" rx="2" fill={ARMOR} opacity="0.8"/>
      <rect x="22" y="70" width="36" height="4" rx="2" fill={ARMOR} opacity="0.8"/>
      {/* Shield arm (left) */}
      <rect x="4"  y="50" width="15" height="24" rx="7" fill={RED} />
      {/* Shield */}
      <rect x="0" y="48" width="14" height="22" rx="4" fill="#4A7C3F" />
      <ellipse cx="7" cy="59" rx="5" ry="8" fill="#5A8C4A" opacity="0.6"/>
      <circle cx="7" cy="59" r="3" fill="#D4AF37" />
      {/* Sword arm (right) */}
      <rect x="61" y="50" width="15" height="24" rx="7" fill={RED} />
      {/* Sword */}
      <rect x="74" y="38" width="5" height="34" rx="2" fill="#C8C8C0" />
      <rect x="70" y="52" width="13" height="4" rx="2" fill={ARMOR} />
      <rect x="74" y="72" width="5" height="6" rx="2" fill="#D4AF37" />
      {/* Hands */}
      <circle cx="11" cy="74" r="5.5" fill={SKIN} />
      <circle cx="69" cy="74" r="5.5" fill={SKIN} />
      {/* Neck */}
      <rect x="32" y="42" width="16" height="10" rx="5" fill={SKIN} />
      {/* Head */}
      <circle cx="40" cy="32" r="22" fill={SKIN} />
      {/* Ears */}
      <circle cx="18" cy="34" r="5.5" fill={SKIN_D} />
      <circle cx="62" cy="34" r="5.5" fill={SKIN_D} />
      {/* Eyes — determined */}
      <ellipse cx="30" cy="31" rx="4" ry="4.5" fill={DARK} />
      <ellipse cx="50" cy="31" rx="4" ry="4.5" fill={DARK} />
      <circle  cx="31.5" cy="29" r="1.5" fill={WHITE} />
      <circle  cx="51.5" cy="29" r="1.5" fill={WHITE} />
      {/* Stern brow */}
      <path d="M26 26 L34 28" stroke={DARK} strokeWidth="2" strokeLinecap="round"/>
      <path d="M46 28 L54 26" stroke={DARK} strokeWidth="2" strokeLinecap="round"/>
      {/* Scar */}
      <path d="M44 34 L48 40" stroke="#A06B5A" strokeWidth="1.5" strokeLinecap="round"/>
      {/* Blush */}
      <ellipse cx="22" cy="39" rx="4.5" ry="2.5" fill="rgba(220,120,90,0.2)" />
      <ellipse cx="58" cy="39" rx="4.5" ry="2.5" fill="rgba(220,120,90,0.2)" />
      {/* Smile — cocky grin */}
      <path d="M30 41 Q40 48 50 41" stroke="#C4622D" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Galea helmet */}
      <ellipse cx="40" cy="19" rx="22" ry="13" fill={ARMOR} />
      <rect x="18" y="18" width="44" height="10" rx="0" fill={ARMOR} />
      {/* Crest / plume */}
      {[-6,-3,0,3,6].map(dx => (
        <ellipse key={dx} cx={40+dx} cy={8} rx="3" ry="10" fill={RED} opacity="0.85" />
      ))}
      {/* Visor */}
      <rect x="20" y="24" width="40" height="6" rx="3" fill="#5A4A30" opacity="0.7"/>
      <rect x="22" y="27" width="36" height="2" rx="1" fill="#D4AF37" opacity="0.5"/>
    </svg>
  )
}

/* Apsara — Angkor Wat celestial dancer */
function Apsara() {
  const GOLD = '#D4AF37'
  const SILK = '#8B1A4A'
  return (
    <svg viewBox="0 0 80 110" width="80" height="110" xmlns="http://www.w3.org/2000/svg">
      {/* Skirt */}
      <path d="M20 80 Q40 110 60 80 L56 58 L24 58 Z" fill={SILK} />
      <path d="M24 70 Q40 90 56 70" stroke={GOLD} strokeWidth="1.5" fill="none"/>
      <path d="M22 62 Q40 82 58 62" stroke={GOLD} strokeWidth="1.5" fill="none"/>
      {/* Body */}
      <rect x="24" y="44" width="32" height="18" rx="8" fill={SILK} />
      {/* Gold necklace */}
      <path d="M24 50 Q40 60 56 50" stroke={GOLD} strokeWidth="2.5" fill="none"/>
      <circle cx="40" cy="57" r="3" fill={GOLD} />
      {/* Arms — raised dance pose */}
      <rect x="6"  y="38" width="19" height="12" rx="6" fill={SKIN} transform="rotate(-40 6 38)"/>
      <rect x="55" y="38" width="19" height="12" rx="6" fill={SKIN} transform="rotate(40 74 38)"/>
      {/* Hands in mudra */}
      <circle cx="8"  cy="28" r="5.5" fill={SKIN} />
      <circle cx="72" cy="28" r="5.5" fill={SKIN} />
      {/* Neck */}
      <rect x="33" y="40" width="14" height="8" rx="4" fill={SKIN} />
      {/* Head */}
      <circle cx="40" cy="30" r="20" fill={SKIN} />
      {/* Ears */}
      <circle cx="20" cy="32" r="5" fill={SKIN_D} />
      <circle cx="60" cy="32" r="5" fill={SKIN_D} />
      {/* Earrings */}
      <circle cx="20" cy="38" r="3" fill={GOLD} />
      <circle cx="60" cy="38" r="3" fill={GOLD} />
      {/* Eyes — almond */}
      <ellipse cx="31" cy="29" rx="5" ry="4" fill={DARK} />
      <ellipse cx="49" cy="29" rx="5" ry="4" fill={DARK} />
      <circle  cx="32.5" cy="27.5" r="1.5" fill={WHITE} />
      <circle  cx="50.5" cy="27.5" r="1.5" fill={WHITE} />
      {/* Kohl eye lines */}
      <path d="M26 29 Q31 26 36 29" stroke={DARK} strokeWidth="1.2" fill="none"/>
      <path d="M44 29 Q49 26 54 29" stroke={DARK} strokeWidth="1.2" fill="none"/>
      {/* Smile */}
      <path d="M33 37 Q40 43 47 37" stroke="#C4622D" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      {/* Blush */}
      <ellipse cx="23" cy="36" rx="4.5" ry="2.5" fill="rgba(220,100,100,0.2)"/>
      <ellipse cx="57" cy="36" rx="4.5" ry="2.5" fill="rgba(220,100,100,0.2)"/>
      {/* Khmer crown / mukut */}
      <rect x="22" y="17" width="36" height="6" rx="3" fill={GOLD}/>
      <rect x="27" y="10" width="26" height="8" rx="3" fill="#C8960C"/>
      <rect x="33" y="3"  width="14" height="9" rx="3" fill={GOLD}/>
      <polygon points="40,0 44,6 36,6" fill="#E8C440"/>
      {/* Side spires */}
      <rect x="20" y="16" width="5" height="12" rx="2.5" fill={GOLD}/>
      <rect x="55" y="16" width="5" height="12" rx="2.5" fill={GOLD}/>
    </svg>
  )
}

/* Temple Priest — Konark Sun Temple */
function SunPriest() {
  return (
    <svg viewBox="0 0 80 110" width="80" height="110" xmlns="http://www.w3.org/2000/svg">
      {/* Dhoti */}
      <rect x="22" y="62" width="36" height="30" rx="6" fill="#FF8C00" />
      <path d="M22 75 Q40 85 58 75" stroke="#D4AF37" strokeWidth="1.5" fill="none"/>
      {/* Legs */}
      <rect x="27" y="88" width="11" height="18" rx="5.5" fill="#E07030"/>
      <rect x="42" y="88" width="11" height="18" rx="5.5" fill="#E07030"/>
      <ellipse cx="32.5" cy="105" rx="7" ry="3.5" fill={DARK}/>
      <ellipse cx="47.5" cy="105" rx="7" ry="3.5" fill={DARK}/>
      {/* Body */}
      <rect x="22" y="44" width="36" height="22" rx="8" fill="#F5C518"/>
      {/* Sacred thread */}
      <path d="M28 46 Q40 70 52 46" stroke="#FFFFFF" strokeWidth="1.5" fill="none" opacity="0.7"/>
      {/* Arms */}
      <rect x="6"  y="46" width="17" height="20" rx="7" fill="#F5C518"/>
      <rect x="57" y="46" width="17" height="20" rx="7" fill="#F5C518"/>
      {/* Hands — one holding sundial wheel */}
      <circle cx="13" cy="66" r="5.5" fill={SKIN}/>
      <circle cx="67" cy="66" r="5.5" fill={SKIN}/>
      {/* Sundial / chakra */}
      <circle cx="67" cy="58" r="8" fill="none" stroke="#D4AF37" strokeWidth="1.5"/>
      {[0,1,2,3,4,5,6,7].map(i => {
        const a = (i/8)*Math.PI*2
        return <line key={i} x1={67+Math.cos(a)*4} y1={58+Math.sin(a)*4} x2={67+Math.cos(a)*7} y2={58+Math.sin(a)*7} stroke="#D4AF37" strokeWidth="1.2"/>
      })}
      <circle cx="67" cy="58" r="2.5" fill="#D4AF37"/>
      {/* Neck */}
      <rect x="33" y="40" width="14" height="8" rx="4" fill={SKIN}/>
      {/* Head */}
      <circle cx="40" cy="30" r="21" fill={SKIN}/>
      {/* Ears */}
      <circle cx="19" cy="32" r="5.5" fill={SKIN_D}/>
      <circle cx="61" cy="32" r="5.5" fill={SKIN_D}/>
      {/* Eyes */}
      <ellipse cx="31" cy="29" rx="4" ry="4.5" fill={DARK}/>
      <ellipse cx="49" cy="29" rx="4" ry="4.5" fill={DARK}/>
      <circle cx="32.5" cy="27" r="1.5" fill={WHITE}/>
      <circle cx="50.5" cy="27" r="1.5" fill={WHITE}/>
      {/* Bindi */}
      <circle cx="40" cy="22" r="2.5" fill="#C41E3A"/>
      {/* Smile */}
      <path d="M32 39 Q40 46 48 39" stroke="#C4622D" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
      {/* Blush */}
      <ellipse cx="22" cy="37" rx="5" ry="2.5" fill="rgba(220,120,90,0.2)"/>
      <ellipse cx="58" cy="37" rx="5" ry="2.5" fill="rgba(220,120,90,0.2)"/>
      {/* Turban */}
      <ellipse cx="40" cy="16" rx="22" ry="9" fill="#FF8C00"/>
      <ellipse cx="40" cy="14" rx="19" ry="7" fill="#FFA020"/>
      <rect x="18" y="12" width="44" height="6" rx="3" fill="#E07030"/>
      <circle cx="40" cy="11" r="4" fill="#D4AF37"/>
      <circle cx="40" cy="11" r="2" fill="#F5E060"/>
    </svg>
  )
}

/* Indian Soldier — India Gate */
function IndianSoldier() {
  const OLIVE = '#4A5A2A'
  return (
    <svg viewBox="0 0 80 110" width="80" height="110" xmlns="http://www.w3.org/2000/svg">
      <rect x="24" y="76" width="12" height="26" rx="6" fill={OLIVE}/>
      <rect x="44" y="76" width="12" height="26" rx="6" fill={OLIVE}/>
      <ellipse cx="30" cy="101" rx="8" ry="4" fill="#2A1A0A"/>
      <ellipse cx="50" cy="101" rx="8" ry="4" fill="#2A1A0A"/>
      <rect x="18" y="48" width="44" height="32" rx="10" fill={OLIVE}/>
      {/* Medals */}
      <circle cx="32" cy="56" r="3" fill="#D4AF37"/>
      <circle cx="40" cy="54" r="3" fill="#C41E3A"/>
      <circle cx="48" cy="56" r="3" fill="#D4AF37"/>
      {/* Belt */}
      <rect x="18" y="72" width="44" height="5" rx="2" fill="#2A1A0A"/>
      <rect x="36" y="71" width="8" height="7" rx="1" fill="#D4AF37"/>
      {/* Arms */}
      <rect x="4"  y="50" width="15" height="22" rx="7" fill={OLIVE}/>
      <rect x="61" y="50" width="15" height="22" rx="7" fill={OLIVE}/>
      <circle cx="11" cy="72" r="5.5" fill={SKIN}/>
      <circle cx="69" cy="72" r="5.5" fill={SKIN}/>
      {/* Salute position - right arm up */}
      <rect x="60" y="30" width="13" height="22" rx="6" fill={OLIVE} transform="rotate(-30 66 42)"/>
      <circle cx="56" cy="26" r="5.5" fill={SKIN}/>
      <rect x="33" y="42" width="14" height="10" rx="5" fill={SKIN}/>
      <circle cx="40" cy="32" r="22" fill={SKIN}/>
      <circle cx="18" cy="34" r="5.5" fill={SKIN_D}/>
      <circle cx="62" cy="34" r="5.5" fill={SKIN_D}/>
      <ellipse cx="31" cy="31" rx="4" ry="4.5" fill={DARK}/>
      <ellipse cx="49" cy="31" rx="4" ry="4.5" fill={DARK}/>
      <circle cx="32.5" cy="29" r="1.5" fill={WHITE}/>
      <circle cx="50.5" cy="29" r="1.5" fill={WHITE}/>
      <ellipse cx="22" cy="38" rx="4.5" ry="2.5" fill="rgba(220,120,90,0.2)"/>
      <ellipse cx="58" cy="38" rx="4.5" ry="2.5" fill="rgba(220,120,90,0.2)"/>
      <path d="M32 40 Q40 47 48 40" stroke="#C4622D" strokeWidth="2" fill="none" strokeLinecap="round"/>
      {/* Beret */}
      <ellipse cx="40" cy="22" rx="22" ry="8" fill={OLIVE}/>
      <ellipse cx="40" cy="19" rx="20" ry="7" fill="#3A4A1A"/>
      <circle cx="40" cy="16" r="4" fill="#D4AF37"/>
      {/* Ashoka emblem on beret */}
      <circle cx="40" cy="16" r="2" fill="#1A3A8A"/>
    </svg>
  )
}

/* Goddess Athena — Parthenon */
function Athena() {
  const BLUE  = '#1A4A8A'
  const GOLD  = '#D4AF37'
  return (
    <svg viewBox="0 0 80 110" width="80" height="110" xmlns="http://www.w3.org/2000/svg">
      {/* Peplos robe */}
      <path d="M18 48 L16 100 L64 100 L62 48 Z" fill="#E8E0D0"/>
      {/* Belt */}
      <rect x="22" y="62" width="36" height="4" rx="2" fill={GOLD}/>
      {/* Arms */}
      <rect x="4"  y="50" width="15" height="22" rx="7" fill="#E8E0D0"/>
      <rect x="61" y="50" width="15" height="22" rx="7" fill="#E8E0D0"/>
      <circle cx="11" cy="72" r="5.5" fill={SKIN}/>
      <circle cx="69" cy="72" r="5.5" fill={SKIN}/>
      {/* Spear in right hand */}
      <rect x="68" y="10" width="3" height="64" rx="1.5" fill="#8B7355"/>
      <polygon points="69.5,6 67,14 72,14" fill={GOLD}/>
      {/* Shield on left arm */}
      <ellipse cx="6" cy="60" rx="8" ry="12" fill={BLUE}/>
      <ellipse cx="6" cy="60" rx="5" ry="8" fill="#2A5A9A" opacity="0.6"/>
      <circle cx="6" cy="60" r="3" fill={GOLD}/>
      {/* Neck */}
      <rect x="33" y="42" width="14" height="10" rx="5" fill={SKIN}/>
      {/* Head */}
      <circle cx="40" cy="32" r="22" fill={SKIN}/>
      <circle cx="18" cy="34" r="5.5" fill={SKIN_D}/>
      <circle cx="62" cy="34" r="5.5" fill={SKIN_D}/>
      {/* Wise eyes */}
      <ellipse cx="31" cy="31" rx="4.5" ry="4" fill={DARK}/>
      <ellipse cx="49" cy="31" rx="4.5" ry="4" fill={DARK}/>
      <circle cx="32.5" cy="29.5" r="1.5" fill={WHITE}/>
      <circle cx="50.5" cy="29.5" r="1.5" fill={WHITE}/>
      {/* Serious expression */}
      <path d="M27 26 L35 28" stroke={DARK} strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M45 28 L53 26" stroke={DARK} strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M33 39 Q40 43 47 39" stroke="#C4622D" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      <ellipse cx="22" cy="38" rx="4.5" ry="2.5" fill="rgba(220,120,90,0.2)"/>
      <ellipse cx="58" cy="38" rx="4.5" ry="2.5" fill="rgba(220,120,90,0.2)"/>
      {/* Corinthian helmet */}
      <ellipse cx="40" cy="22" rx="22" ry="12" fill={BLUE}/>
      <ellipse cx="40" cy="20" rx="19" ry="10" fill="#1A3A7A"/>
      {/* Crest */}
      <rect x="37" y="6" width="6" height="18" rx="3" fill="#C41E3A"/>
      <ellipse cx="40" cy="5" rx="5" ry="3.5" fill="#C41E3A"/>
      {/* Visor gap */}
      <rect x="22" y="26" width="36" height="5" rx="2.5" fill={DARK} opacity="0.3"/>
      {/* Owl on shoulder (small) */}
      <ellipse cx="22" cy="52" rx="7" ry="9" fill="#8B7355"/>
      <circle cx="20" cy="48" r="2.5" fill={GOLD}/>
      <circle cx="24" cy="48" r="2.5" fill={GOLD}/>
      <circle cx="20" cy="48" r="1" fill={DARK}/>
      <circle cx="24" cy="48" r="1" fill={DARK}/>
      <path d="M20 54 Q22 57 24 54" stroke={DARK} strokeWidth="1" fill="none"/>
    </svg>
  )
}

/* Maya Astronomer — Chichen Itza */
function MayaPriest() {
  const JADE  = '#2A6A4A'
  const GOLD  = '#D4AF37'
  return (
    <svg viewBox="0 0 80 110" width="80" height="110" xmlns="http://www.w3.org/2000/svg">
      {/* Robe */}
      <rect x="20" y="50" width="40" height="40" rx="8" fill={JADE}/>
      {/* Robe pattern */}
      {[58,68,78].map(y => (
        <path key={y} d={`M20 ${y} L60 ${y}`} stroke={GOLD} strokeWidth="1" opacity="0.5"/>
      ))}
      <rect x="26" y="86" width="11" height="18" rx="5.5" fill="#1A4A2A"/>
      <rect x="43" y="86" width="11" height="18" rx="5.5" fill="#1A4A2A"/>
      <ellipse cx="31.5" cy="103" rx="7" ry="3.5" fill={DARK}/>
      <ellipse cx="48.5" cy="103" rx="7" ry="3.5" fill={DARK}/>
      {/* Arms */}
      <rect x="5"  y="52" width="16" height="22" rx="7" fill={JADE}/>
      <rect x="59" y="52" width="16" height="22" rx="7" fill={JADE}/>
      <circle cx="13" cy="74" r="5.5" fill={SKIN}/>
      <circle cx="67" cy="74" r="5.5" fill={SKIN}/>
      {/* Star chart scroll in hands */}
      <rect x="2" y="60" width="14" height="10" rx="2" fill="#E8E0C0"/>
      <circle cx="6" cy="65" r="1.5" fill={GOLD}/>
      <circle cx="10" cy="62" r="1" fill={GOLD}/>
      <circle cx="12" cy="67" r="1.2" fill={GOLD}/>
      <line x1="6" y1="65" x2="10" y2="62" stroke={GOLD} strokeWidth="0.8" opacity="0.6"/>
      <rect x="33" y="44" width="14" height="10" rx="5" fill={SKIN}/>
      <circle cx="40" cy="34" r="22" fill={SKIN}/>
      <circle cx="18" cy="36" r="5.5" fill={SKIN_D}/>
      <circle cx="62" cy="36" r="5.5" fill={SKIN_D}/>
      <ellipse cx="31" cy="33" rx="4" ry="4.5" fill={DARK}/>
      <ellipse cx="49" cy="33" rx="4" ry="4.5" fill={DARK}/>
      <circle cx="32.5" cy="31" r="1.5" fill={WHITE}/>
      <circle cx="50.5" cy="31" r="1.5" fill={WHITE}/>
      <ellipse cx="22" cy="40" rx="5" ry="2.5" fill="rgba(220,120,90,0.2)"/>
      <ellipse cx="58" cy="40" rx="5" ry="2.5" fill="rgba(220,120,90,0.2)"/>
      <path d="M32 42 Q40 49 48 42" stroke="#C4622D" strokeWidth="2" fill="none" strokeLinecap="round"/>
      {/* Feathered headdress */}
      <ellipse cx="40" cy="20" rx="24" ry="10" fill={JADE}/>
      {/* Feathers */}
      {[-16,-10,-4,0,4,10,16].map((dx,i) => {
        const h = 22 - Math.abs(dx) * 0.8
        return <ellipse key={i} cx={40+dx} cy={20-h/2} rx="3.5" ry={h/2}
          fill={i%3===0?'#E8492A': i%3===1?GOLD:'#4A8B2A'} opacity="0.9"/>
      })}
      <ellipse cx="40" cy="22" rx="20" ry="8" fill={JADE}/>
      <rect x="20" y="22" width="40" height="8" rx="3" fill="#1A4A2A"/>
      {/* Jade mask plate */}
      <rect x="26" y="26" width="28" height="12" rx="4" fill={JADE} opacity="0.5"/>
    </svg>
  )
}

/* Druid — Stonehenge */
function Druid() {
  const ROBE = '#4A3D2A'
  return (
    <svg viewBox="0 0 80 110" width="80" height="110" xmlns="http://www.w3.org/2000/svg">
      {/* Long robe */}
      <path d="M18 50 L14 104 L66 104 L62 50 Z" fill={ROBE}/>
      {/* Robe overlay shading */}
      <path d="M22 60 L18 104" stroke="#2A1A0A" strokeWidth="2" opacity="0.3"/>
      <path d="M58 60 L62 104" stroke="#2A1A0A" strokeWidth="2" opacity="0.3"/>
      {/* Belt with mistletoe */}
      <rect x="22" y="66" width="36" height="5" rx="2" fill="#2A1A0A"/>
      <circle cx="36" cy="69" r="3" fill="#4A7C3F"/>
      <circle cx="40" cy="68" r="3" fill="#4A7C3F"/>
      <circle cx="44" cy="69" r="3" fill="#4A7C3F"/>
      <circle cx="36" cy="71" r="2" fill="#E8E0C0"/>
      <circle cx="40" cy="72" r="2" fill="#E8E0C0"/>
      <circle cx="44" cy="71" r="2" fill="#E8E0C0"/>
      {/* Arms in robe */}
      <rect x="4"  y="52" width="17" height="22" rx="7" fill={ROBE}/>
      <rect x="59" y="52" width="17" height="22" rx="7" fill={ROBE}/>
      <circle cx="11" cy="72" r="5.5" fill={SKIN}/>
      <circle cx="69" cy="72" r="5.5" fill={SKIN}/>
      {/* Staff */}
      <rect x="68" y="12" width="4" height="64" rx="2" fill="#6B4A20"/>
      <ellipse cx="70" cy="10" rx="5" ry="4" fill="#4A7C3F"/>
      <circle cx="70" cy="10" r="2.5" fill="#E8E0C0"/>
      {/* Neck */}
      <rect x="33" y="44" width="14" height="10" rx="5" fill={SKIN}/>
      {/* Head */}
      <circle cx="40" cy="34" r="22" fill={SKIN}/>
      <circle cx="18" cy="36" r="5.5" fill={SKIN_D}/>
      <circle cx="62" cy="36" r="5.5" fill={SKIN_D}/>
      {/* Wise old eyes */}
      <ellipse cx="31" cy="33" rx="4" ry="4" fill={DARK}/>
      <ellipse cx="49" cy="33" rx="4" ry="4" fill={DARK}/>
      <circle cx="32.5" cy="31.5" r="1.5" fill={WHITE}/>
      <circle cx="50.5" cy="31.5" r="1.5" fill={WHITE}/>
      {/* Bushy eyebrows */}
      <path d="M26 28 Q30 25 35 27" stroke="#5A4A2A" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      <path d="M45 27 Q50 25 54 28" stroke="#5A4A2A" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      {/* Long white beard */}
      <path d="M26 44 Q40 66 54 44" fill="#D8D0C0"/>
      <path d="M28 44 Q40 70 52 44" fill="#E8E0D0" opacity="0.7"/>
      {/* Smile in beard */}
      <path d="M33 42 Q40 47 47 42" stroke="#C4622D" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
      <ellipse cx="22" cy="39" rx="4.5" ry="2.5" fill="rgba(220,120,90,0.2)"/>
      <ellipse cx="58" cy="39" rx="4.5" ry="2.5" fill="rgba(220,120,90,0.2)"/>
      {/* Hood */}
      <path d="M16 36 Q18 8 40 4 Q62 8 64 36 L58 40 Q40 30 22 40 Z" fill={ROBE}/>
      {/* Hood shadow */}
      <path d="M22 40 Q40 32 58 40 Q40 42 22 40" fill="#2A1A0A" opacity="0.3"/>
    </svg>
  )
}

/* Ming General — Great Wall */
function MingGeneral() {
  const ARMOR = '#8B1A1A'
  const GOLD  = '#D4AF37'
  return (
    <svg viewBox="0 0 80 110" width="80" height="110" xmlns="http://www.w3.org/2000/svg">
      <rect x="24" y="78" width="12" height="24" rx="6" fill="#6B1A1A"/>
      <rect x="44" y="78" width="12" height="24" rx="6" fill="#6B1A1A"/>
      <ellipse cx="30" cy="101" rx="8" ry="4" fill={DARK}/>
      <ellipse cx="50" cy="101" rx="8" ry="4" fill={DARK}/>
      {/* Armor skirt */}
      <rect x="20" y="66" width="40" height="18" rx="4" fill={ARMOR}/>
      {/* Armor plates */}
      {[0,1,2,3].map(i => (
        <rect key={i} x={20+i*10} y="66" width="10" height="18" rx="2" fill={ARMOR} stroke={GOLD} strokeWidth="0.8"/>
      ))}
      {/* Body armor */}
      <rect x="18" y="46" width="44" height="24" rx="8" fill={ARMOR}/>
      {/* Chest design */}
      <path d="M30 50 L40 60 L50 50" stroke={GOLD} strokeWidth="1.5" fill="none"/>
      <circle cx="40" cy="54" r="5" fill={GOLD} opacity="0.6"/>
      {/* Pauldrons */}
      <ellipse cx="16" cy="52" rx="10" ry="7" fill="#6B1A1A"/>
      <ellipse cx="64" cy="52" rx="10" ry="7" fill="#6B1A1A"/>
      {/* Arms */}
      <rect x="4"  y="52" width="15" height="22" rx="7" fill={ARMOR}/>
      <rect x="61" y="52" width="15" height="22" rx="7" fill={ARMOR}/>
      <circle cx="11" cy="74" r="5.5" fill={SKIN}/>
      <circle cx="69" cy="74" r="5.5" fill={SKIN}/>
      {/* Halberd */}
      <rect x="69" y="8" width="3.5" height="68" rx="1.75" fill="#6B4A20"/>
      <path d="M68 8 L71 2 L74 8 L74 18 L68 18 Z" fill={GOLD}/>
      <rect x="33" y="42" width="14" height="10" rx="5" fill={SKIN}/>
      <circle cx="40" cy="32" r="22" fill={SKIN}/>
      <circle cx="18" cy="34" r="5.5" fill={SKIN_D}/>
      <circle cx="62" cy="34" r="5.5" fill={SKIN_D}/>
      <ellipse cx="31" cy="31" rx="4" ry="4.5" fill={DARK}/>
      <ellipse cx="49" cy="31" rx="4" ry="4.5" fill={DARK}/>
      <circle cx="32.5" cy="29" r="1.5" fill={WHITE}/>
      <circle cx="50.5" cy="29" r="1.5" fill={WHITE}/>
      {/* Stern look */}
      <path d="M26 26 L35 29" stroke={DARK} strokeWidth="2" strokeLinecap="round"/>
      <path d="M45 29 L54 26" stroke={DARK} strokeWidth="2" strokeLinecap="round"/>
      <path d="M33 40 Q40 45 47 40" stroke="#C4622D" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
      <ellipse cx="22" cy="38" rx="4.5" ry="2.5" fill="rgba(220,120,90,0.2)"/>
      <ellipse cx="58" cy="38" rx="4.5" ry="2.5" fill="rgba(220,120,90,0.2)"/>
      {/* Helmet */}
      <ellipse cx="40" cy="20" rx="22" ry="12" fill={ARMOR}/>
      <ellipse cx="40" cy="18" rx="19" ry="10" fill="#6B1A1A"/>
      <circle cx="40" cy="10" r="5" fill={GOLD}/>
      <circle cx="40" cy="10" r="2.5" fill="#E8C440"/>
      {/* Neck guard */}
      <rect x="20" y="24" width="40" height="8" rx="0" fill={ARMOR} opacity="0.8"/>
    </svg>
  )
}

/* Emperor Justinian — Hagia Sophia */
function Justinian() {
  const PURPLE = '#4A0A8A'
  const GOLD   = '#D4AF37'
  return (
    <svg viewBox="0 0 80 110" width="80" height="110" xmlns="http://www.w3.org/2000/svg">
      {/* Imperial robe */}
      <path d="M16 50 L14 104 L66 104 L64 50 Z" fill={PURPLE}/>
      {/* Gold hem */}
      <rect x="14" y="96" width="52" height="8" rx="0" fill={GOLD} opacity="0.7"/>
      {/* Robe pattern — cross motif */}
      <path d="M34 62 L46 62 M40 56 L40 68" stroke={GOLD} strokeWidth="1.5" opacity="0.6"/>
      <path d="M34 80 L46 80 M40 74 L40 86" stroke={GOLD} strokeWidth="1.5" opacity="0.6"/>
      {/* Arms */}
      <rect x="4"  y="52" width="15" height="24" rx="7" fill={PURPLE}/>
      <rect x="61" y="52" width="15" height="24" rx="7" fill={PURPLE}/>
      <circle cx="11" cy="76" r="5.5" fill={SKIN}/>
      <circle cx="69" cy="76" r="5.5" fill={SKIN}/>
      {/* Orb in left hand */}
      <circle cx="11" cy="68" r="7" fill={GOLD} opacity="0.8"/>
      <line x1="11" y1="60" x2="11" y2="74" stroke={GOLD} strokeWidth="1.5"/>
      <line x1="4" y1="67" x2="18" y2="67" stroke={GOLD} strokeWidth="1"/>
      <circle cx="11" cy="68" r="2.5" fill="#E8C440"/>
      {/* Scepter in right hand */}
      <rect x="68" y="18" width="3.5" height="58" rx="1.75" fill={GOLD}/>
      <ellipse cx="69.75" cy="16" rx="6" ry="5" fill={GOLD}/>
      <circle cx="69.75" cy="16" r="3" fill="#E8C440"/>
      <rect x="33" y="44" width="14" height="10" rx="5" fill={SKIN}/>
      <circle cx="40" cy="34" r="22" fill={SKIN}/>
      <circle cx="18" cy="36" r="5.5" fill={SKIN_D}/>
      <circle cx="62" cy="36" r="5.5" fill={SKIN_D}/>
      <ellipse cx="31" cy="33" rx="4.5" ry="4" fill={DARK}/>
      <ellipse cx="49" cy="33" rx="4.5" ry="4" fill={DARK}/>
      <circle cx="32.5" cy="31.5" r="1.5" fill={WHITE}/>
      <circle cx="50.5" cy="31.5" r="1.5" fill={WHITE}/>
      <path d="M33 41 Q40 46 47 41" stroke="#C4622D" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
      <ellipse cx="22" cy="39" rx="4.5" ry="2.5" fill="rgba(220,120,90,0.2)"/>
      <ellipse cx="58" cy="39" rx="4.5" ry="2.5" fill="rgba(220,120,90,0.2)"/>
      {/* Byzantine crown */}
      <rect x="20" y="18" width="40" height="16" rx="2" fill={GOLD}/>
      <ellipse cx="40" cy="18" rx="20" ry="5" fill={GOLD}/>
      {/* Crown jewels */}
      {[-12,-6,0,6,12].map(dx => (
        <ellipse key={dx} cx={40+dx} cy={16} rx="3" ry="4" fill={dx===0?'#E84040':'#4080E8'} opacity="0.9"/>
      ))}
      {/* Hanging pendilia */}
      {[-8,0,8].map(dx => (
        <g key={dx}>
          <line x1={40+dx} y1="34" x2={40+dx} y2="42" stroke={GOLD} strokeWidth="1"/>
          <circle cx={40+dx} cy="43" r="2.5" fill={GOLD}/>
        </g>
      ))}
    </svg>
  )
}

/* Scottish Bagpiper — St Giles */
function Bagpiper() {
  const TARTAN = '#8B1A1A'
  const GREEN  = '#2A5A2A'
  return (
    <svg viewBox="0 0 80 110" width="80" height="110" xmlns="http://www.w3.org/2000/svg">
      {/* Kilt */}
      <rect x="20" y="62" width="40" height="32" rx="4" fill={TARTAN}/>
      {/* Tartan pattern */}
      {[68,75,82].map(y => (
        <line key={y} x1="20" y1={y} x2="60" y2={y} stroke={GREEN} strokeWidth="1.5" opacity="0.5"/>
      ))}
      {[25,33,41,49,57].map(x => (
        <line key={x} x1={x} y1="62" x2={x} y2="94" stroke={GREEN} strokeWidth="1.5" opacity="0.5"/>
      ))}
      {/* Sporran */}
      <ellipse cx="40" cy="68" rx="8" ry="6" fill="#8B7355"/>
      <circle cx="40" cy="66" r="3" fill="#D4AF37"/>
      <rect x="26" y="78" width="12" height="24" rx="6" fill="#4A2A1A"/>
      <rect x="42" y="78" width="12" height="24" rx="6" fill="#4A2A1A"/>
      <ellipse cx="32" cy="101" rx="8" ry="4" fill={DARK}/>
      <ellipse cx="48" cy="101" rx="8" ry="4" fill={DARK}/>
      {/* Jacket */}
      <rect x="18" y="44" width="44" height="22" rx="8" fill={GREEN}/>
      {/* White shirt collar */}
      <path d="M32 44 L40 52 L48 44" stroke="#E8E8E8" strokeWidth="2" fill="none"/>
      {/* Arms hold bagpipes */}
      <rect x="4"  y="46" width="16" height="22" rx="7" fill={GREEN}/>
      <rect x="60" y="46" width="16" height="22" rx="7" fill={GREEN}/>
      <circle cx="12" cy="68" r="5.5" fill={SKIN}/>
      <circle cx="68" cy="68" r="5.5" fill={SKIN}/>
      {/* Bagpipes */}
      <ellipse cx="14" cy="54" rx="10" ry="8" fill={TARTAN}/>
      <rect x="20" y="50" width="5" height="22" rx="2.5" fill="#8B7355"/>
      <rect x="4"  y="46" width="5" height="16" rx="2.5" fill="#8B7355"/>
      <rect x="12" y="42" width="5" height="14" rx="2.5" fill="#8B7355"/>
      {/* Neck + head */}
      <rect x="33" y="40" width="14" height="10" rx="5" fill={SKIN}/>
      <circle cx="40" cy="30" r="22" fill={SKIN}/>
      <circle cx="18" cy="32" r="5.5" fill={SKIN_D}/>
      <circle cx="62" cy="32" r="5.5" fill={SKIN_D}/>
      <ellipse cx="31" cy="29" rx="4" ry="4.5" fill={DARK}/>
      <ellipse cx="49" cy="29" rx="4" ry="4.5" fill={DARK}/>
      <circle cx="32.5" cy="27" r="1.5" fill={WHITE}/>
      <circle cx="50.5" cy="27" r="1.5" fill={WHITE}/>
      <path d="M32 38 Q40 44 48 38" stroke="#C4622D" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
      <ellipse cx="22" cy="36" rx="4.5" ry="2.5" fill="rgba(220,120,90,0.2)"/>
      <ellipse cx="58" cy="36" rx="4.5" ry="2.5" fill="rgba(220,120,90,0.2)"/>
      {/* Tam o'shanter hat */}
      <ellipse cx="40" cy="20" rx="24" ry="10" fill={TARTAN}/>
      <ellipse cx="40" cy="16" rx="20" ry="8" fill="#A02020"/>
      <circle cx="40" cy="10" r="5" fill="#E8E8E8"/>
      {/* Thistle pin */}
      <circle cx="46" cy="18" r="3" fill="#8B4A8B"/>
      <path d="M44 18 L42 14 M48 18 L50 14 M46 15 L46 12" stroke="#4A7C3F" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  )
}

/* Gustave Eiffel — Eiffel Tower */
function GustaveEiffel() {
  return (
    <svg viewBox="0 0 80 110" width="80" height="110" xmlns="http://www.w3.org/2000/svg">
      <rect x="25" y="78" width="12" height="24" rx="6" fill="#2A3A1A"/>
      <rect x="43" y="78" width="12" height="24" rx="6" fill="#2A3A1A"/>
      <ellipse cx="31" cy="101" rx="8" ry="4" fill={DARK}/>
      <ellipse cx="49" cy="101" rx="8" ry="4" fill={DARK}/>
      {/* Suit */}
      <rect x="18" y="46" width="44" height="36" rx="8" fill="#2A2A2A"/>
      {/* Waistcoat */}
      <rect x="30" y="48" width="20" height="32" rx="4" fill="#3A3A3A"/>
      {/* Bow tie */}
      <path d="M35 54 L40 58 L45 54 L40 50 Z" fill="#8B1A1A"/>
      {/* Watch chain */}
      <path d="M40 62 Q44 66 46 74" stroke="#D4AF37" strokeWidth="1.2" fill="none"/>
      <circle cx="46" cy="74" r="3" fill="#D4AF37"/>
      {/* Arms */}
      <rect x="4"  y="48" width="16" height="24" rx="7" fill="#2A2A2A"/>
      <rect x="60" y="48" width="16" height="24" rx="7" fill="#2A2A2A"/>
      <circle cx="12" cy="72" r="5.5" fill={SKIN}/>
      <circle cx="68" cy="72" r="5.5" fill={SKIN}/>
      {/* Blueprint scroll */}
      <rect x="60" y="56" width="18" height="14" rx="2" fill="#E8F0FF"/>
      {/* Blueprint lines */}
      {[60,63,66,69,72].map(y => (
        <line key={y} x1="62" y1={y} x2="76" y2={y} stroke="#4060C0" strokeWidth="0.8" opacity="0.7"/>
      ))}
      {/* Mini Eiffel sketch on blueprint */}
      <path d="M66 70 L69 58 L72 70 M67.5 66 L70.5 66 M67 68 L71 68" stroke="#4060C0" strokeWidth="1" fill="none"/>
      {/* Neck */}
      <rect x="33" y="42" width="14" height="8" rx="4" fill={SKIN}/>
      {/* Head */}
      <circle cx="40" cy="32" r="22" fill={SKIN}/>
      <circle cx="18" cy="34" r="5.5" fill={SKIN_D}/>
      <circle cx="62" cy="34" r="5.5" fill={SKIN_D}/>
      <ellipse cx="31" cy="31" rx="4" ry="4.5" fill={DARK}/>
      <ellipse cx="49" cy="31" rx="4" ry="4.5" fill={DARK}/>
      <circle cx="32.5" cy="29" r="1.5" fill={WHITE}/>
      <circle cx="50.5" cy="29" r="1.5" fill={WHITE}/>
      {/* Moustache */}
      <path d="M30 40 Q34 37 38 40" stroke="#2A1A0A" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      <path d="M42 40 Q46 37 50 40" stroke="#2A1A0A" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      {/* Proud smile */}
      <path d="M34 43 Q40 48 46 43" stroke="#C4622D" strokeWidth="1.8" fill="none" strokeLinecap="round"/>
      <ellipse cx="22" cy="39" rx="4.5" ry="2.5" fill="rgba(220,120,90,0.2)"/>
      <ellipse cx="58" cy="39" rx="4.5" ry="2.5" fill="rgba(220,120,90,0.2)"/>
      {/* Top hat */}
      <rect x="24" y="10" width="32" height="20" rx="2" fill="#1A1A1A"/>
      <ellipse cx="40" cy="30" rx="22" ry="5" fill="#2A2A2A"/>
      <ellipse cx="40" cy="10" rx="16" ry="3" fill="#1A1A1A"/>
      {/* Hat band */}
      <rect x="24" y="26" width="32" height="4" rx="1" fill="#2A2A2A"/>
      <rect x="24" y="27" width="32" height="2" rx="1" fill="#8B1A1A"/>
    </svg>
  )
}

/* ────────────────────────────────────────────────────── *
 *  Character data — dialogue & metadata                   *
 * ────────────────────────────────────────────────────── */
const CHARACTER_DATA = {
  'taj-mahal': {
    Component: ShahJahan,
    name: 'Shah Jahan',
    title: 'Mughal Emperor, 1628–1658',
    lines: [
      "Welcome, traveller. She was my Mumtaz — my chosen one. When she left this world, she took the sun with her.",
      "I gathered 20,000 artisans. Calligraphers from Persia, jewellers from Baghdad, stone-cutters from Rajasthan…",
      "Every precious stone you see — jasper, lapis lazuli, jade — each one carries a prayer I whispered for her.",
      "They imprisoned me later, in that very fort across the river. I spent my last years gazing at this palace of love.",
      "It is not a building. It is grief made beautiful. It is my heart, carved from marble.",
    ],
  },
  'colosseum': {
    Component: Gladiator,
    name: 'Maximus',
    title: 'Gladiator of Rome, 80 AD',
    lines: [
      "Ave! The crowd roars — 50,000 voices calling your name. Nothing in the world compares to that sound.",
      "I have fought lions, bears, and men twice my size in this sand. The sand is red for a reason.",
      "We were slaves, prisoners, criminals. But in that arena? For a few minutes — we were gods.",
      "Emperor Vespasian built this in four years. Four years! An empire of stone raised on the sweat of 100,000 slaves.",
      "Thumbs up or thumbs down — the crowd decides. That is Rome. Brutal. Magnificent. Unforgettable.",
    ],
  },
  'angkor-wat': {
    Component: Apsara,
    name: 'Devi',
    title: 'Apsara Dancer, Angkor, 12th Century',
    lines: [
      "I have danced in this temple for nine centuries. My hands speak what words cannot.",
      "Suryavarman II built this temple to honour Vishnu. Thirty-seven years of stone laid by devotion.",
      "Three thousand of us — apsaras — are carved into these walls. Look closely. Each face is different.",
      "The jungle swallowed us whole. For four hundred years, the world forgot. Then a French explorer saw our spires rising through the canopy.",
      "We were Hindu, then Buddhist. The temple changed faiths. But the stone remembered everything.",
    ],
  },
  'konark-sun-temple': {
    Component: SunPriest,
    name: 'Arya',
    title: 'Temple Priest, Konark, 1250 AD',
    lines: [
      "This chariot rolls for Surya, the Sun God. Twenty-four wheels — each one a clock. Each spoke marks one hour.",
      "King Narasimhadeva commanded it. Twelve thousand workers. Twelve years. The stones arrived by sea from distant mountains.",
      "Touch one of those wheels. Place your shadow on the spokes at noon. The shadow tells you the exact minute of the day.",
      "They say the main spire was so tall, ships used its magnetic tip as a compass from miles offshore.",
      "The structure partially collapsed centuries ago — the sea reclaimed the land beneath it. But the wheels still turn in our memory.",
    ],
  },
  'india-gate': {
    Component: IndianSoldier,
    name: 'Rajan',
    title: 'Jawaan, Indian Army',
    lines: [
      "We remember 70,000 soldiers who died in the First World War and the Afghan War. Their names are carved in this stone.",
      "Sir Edwin Lutyens designed this arch. He looked at the Arc de Triomphe in Paris and said — 'India deserves something greater.'",
      "The Amar Jawan Jyoti — the Eternal Flame — burns beneath this arch. For the fallen. Always burning.",
      "Every Republic Day, the parade marches past here. Tanks, jets, horses, folk dancers. The whole country in one road.",
      "13,300 names. Read them if you have time. Each one was someone's son. Someone's husband. Someone's hero.",
    ],
  },
  'machu-picchu': {
    Component: Llama,
    name: 'Cusi',
    title: 'Resident Llama of Machu Picchu',
    lines: [
      "*looks up from grass* Oh! A visitor! Welcome to my mountain. We llamas have lived here much longer than the tourists.",
      "The Inca built this city around 1450 AD. My ancestors helped carry the stones. We were very important. Still are.",
      "2,430 metres above sea level. No wheels. No iron tools. No mortar between the stones. Just perfect hands and perfect patience.",
      "The Spanish never found this place! Hidden in clouds for 400 years until Hiram Bingham climbed up in 1911 and went 'oh my'.",
      "*chews thoughtfully* Some say it was a royal estate for Emperor Pachacuti. Others say a sacred retreat. I say it's a very nice place for grass. 🌿",
    ],
  },
  'parthenon': {
    Component: Athena,
    name: 'Athena',
    title: 'Goddess of Wisdom, Patron of Athens',
    lines: [
      "This temple was built in my honour. Pericles commissioned it. Phidias designed it. And 15,000 tonnes of marble became this.",
      "Look at the columns — they appear perfectly straight, do they not? They are not. Each column curves inward slightly. Without that optical trick, they would look warped.",
      "Inside once stood a statue of me, 12 metres tall, made of ivory and gold. Gone now. But the memory remains.",
      "I have watched this temple serve as a cathedral, a mosque, a weapons store. In 1687 it was blown up by accident. History is rarely kind.",
      "The British Lord Elgin took my sculptures to London in 1801. They are still there. Greece has been asking for them back ever since.",
    ],
  },
  'chichen-itza': {
    Component: MayaPriest,
    name: "K'uk'ulkan",
    title: 'Maya Astronomer-Priest, 10th Century',
    lines: [
      "The stars are our calendar, our compass, our bible. I have mapped 365 of them into this pyramid.",
      "El Castillo has four stairways. Each has 91 steps. Multiply by four, add the top platform: 365. One step for every day of the year.",
      "On the spring equinox, watch the light. A serpent of shadow descends the north staircase. The feathered serpent, Quetzalcoatl, returns.",
      "We were not just priests — we were astronomers. We predicted solar eclipses, tracked Venus across centuries, with no telescope. Only minds.",
      "One million visitors come here each year now. More people than lived in our entire civilisation at its peak.",
    ],
  },
  'stonehenge': {
    Component: Druid,
    name: 'Bran',
    title: 'Druid Elder, Wiltshire, ~1500 BC',
    lines: [
      "*peers from hood* Hmm. Another wanderer drawn to the stones. They always come. The stones call to them.",
      "These bluestones were carried from Wales — two hundred miles away. How? We debate that still. Rafts? Sledges? Or something we've forgotten.",
      "On midsummer solstice, the sun rises perfectly through the Heel Stone and strikes the altar at the centre. Not an accident.",
      "It was built in stages over 1,500 years. Not one generation — thirty generations. Imagine passing a project to your grandchildren, who pass it to theirs.",
      "Was it a burial ground? A healing site? A temple? An observatory? *chuckles* We knew. But we never wrote it down. That was deliberate.",
    ],
  },
  'great-wall': {
    Component: MingGeneral,
    name: 'General Wei',
    title: 'Ming Dynasty Commander, 1500s',
    lines: [
      "21,196 kilometres. That is the total length — enough to circle the Earth halfway. I have walked perhaps a tenth of it.",
      "The first walls were built in the 7th century BC. But it was Emperor Qin Shi Huang who connected them into one great serpent of stone.",
      "One million workers built this under the Ming dynasty. Many died and were buried within the walls themselves.",
      "You cannot see the Wall from space with the naked eye. I know — disappointing. But standing on it, the horizon stretches forever.",
      "This wall did not stop the Mongols. No wall ever stops a determined enemy. Its true purpose? To slow them down. To buy time. Time is the greatest weapon.",
    ],
  },
  'hagia-sophia': {
    Component: Justinian,
    name: 'Justinian I',
    title: 'Byzantine Emperor, 527–565 AD',
    lines: [
      "I rebuilt this cathedral in five years, four months, and three days. When it was done, I stood beneath that dome and said: 'Solomon, I have surpassed you.'",
      "Two architects. Anthemius of Tralles and Isidorus of Miletus. Mathematicians both. They solved problems no one had ever attempted in stone.",
      "The dome spans 31 metres and appears to float on a ring of light. Forty windows at its base. From below, it seems to hang from heaven itself.",
      "For 916 years it was a Christian cathedral. Then Constantinople fell. For 481 years — a mosque. Then a museum. Now a mosque again.",
      "Every civilisation that has held this building has left its mark. That is not destruction. That is history, layered like stone.",
    ],
  },
  'st-giles': {
    Component: Bagpiper,
    name: 'Alasdair',
    title: 'Royal Mile Piper, Edinburgh',
    lines: [
      "*pipes skirl* Och, welcome to the Royal Mile! St Giles has stood here since 1124. That's older than most of Scotland's arguments!",
      "This is the High Kirk of Edinburgh — the spiritual home of the Church of Scotland. John Knox himself preached here during the Reformation.",
      "That crown steeple? Built in the 1500s. Eight flying buttresses holding a stone crown in the air. Pure Scottish stubbornness made architectural.",
      "The Thistle Chapel inside is one of the finest small spaces in Britain. Intricate wood carving everywhere. Took eight years to build just that one room.",
      "Bonnie Prince Charlie marched past here in 1745. Mary Queen of Scots worshipped here. The history of Scotland echoes in every stone. *plays a wee tune*",
    ],
  },
  'eiffel-tower': {
    Component: GustaveEiffel,
    name: 'Gustave Eiffel',
    title: 'Engineer & Builder of the Tower, 1887',
    lines: [
      "They called it an 'eyesore'. A 'blot on Paris'. Writers and artists signed a petition against it. I kept building.",
      "18,038 metal parts. 2.5 million rivets. 300 workers on site every day for two years, two months, and five days.",
      "The original permit was for 20 years — then it would be demolished. But I installed a radio antenna on top. Suddenly it became useful. Very useful.",
      "It sways in the wind — by design. Up to 7 centimetres at the top. And in summer, the iron expands in heat, so the tower grows taller by 15 centimetres.",
      "7 million visitors per year. The most-visited paid monument on Earth. *adjusts blueprints* I think they changed their minds.",
    ],
  },
}

/* ────────────────────────────────────────────────────── *
 *  Main exported component                                *
 * ────────────────────────────────────────────────────── */
export default function MonumentCharacter({ monumentId }) {
  const data = CHARACTER_DATA[monumentId]
  const [open, setOpen]     = useState(false)
  const [lineIdx, setLineIdx] = useState(0)
  const [animKey, setAnimKey] = useState(0)

  const advance = useCallback((e) => {
    e.stopPropagation()
    if (lineIdx < data.lines.length - 1) {
      setLineIdx(i => i + 1)
      setAnimKey(k => k + 1)
    } else {
      setOpen(false)
      setLineIdx(0)
    }
  }, [lineIdx, data])

  const open_ = useCallback((e) => {
    e.stopPropagation()
    setOpen(true)
    setLineIdx(0)
    setAnimKey(k => k + 1)
  }, [])

  const close = useCallback((e) => {
    e.stopPropagation()
    setOpen(false)
    setLineIdx(0)
  }, [])

  if (!data) return null

  const { Component, name, title, lines } = data
  const isLast = lineIdx === lines.length - 1

  return (
    <div className={styles.root}>
      {/* Speech bubble */}
      {open && (
        <div className={styles.bubble} key={`bubble-${animKey}`}>
          <div className={styles.bubbleHeader}>
            <span className={styles.bubbleName}>{name}</span>
            <span className={styles.bubbleTitle}>{title}</span>
            <button className={styles.bubbleClose} onClick={close} aria-label="Close">×</button>
          </div>
          <p key={lineIdx} className={styles.bubbleText}>{lines[lineIdx]}</p>
          <div className={styles.bubbleFooter}>
            <span className={styles.bubblePager}>{lineIdx + 1} / {lines.length}</span>
            <button className={styles.bubbleNext} onClick={advance}>
              {isLast ? 'Close' : 'Next →'}
            </button>
          </div>
          <div className={styles.bubbleTail} aria-hidden />
        </div>
      )}

      {/* Character */}
      <button
        className={`${styles.character} ${open ? styles.characterActive : ''}`}
        onClick={open_ }
        aria-label={`Talk to ${name}`}
        title={`Click to talk to ${name}`}
      >
        <Component />
        {/* Ping indicator when not yet opened */}
        {!open && <span className={styles.ping} aria-hidden />}
      </button>

      {/* Name tag below */}
      <div className={styles.nameTag}>
        <span className={styles.nameTagText}>{name}</span>
      </div>
    </div>
  )
}
