// 器材插圖（內嵌 SVG，不依賴外部圖片）
const ICONS = {
  dumbbell: (
    <>
      <rect x="6" y="20" width="8" height="24" rx="2" />
      <rect x="14" y="25" width="5" height="14" rx="1" />
      <line x1="19" y1="32" x2="45" y2="32" />
      <rect x="45" y="25" width="5" height="14" rx="1" />
      <rect x="50" y="20" width="8" height="24" rx="2" />
    </>
  ),
  barbell: (
    <>
      <line x1="2" y1="32" x2="62" y2="32" />
      <rect x="9" y="16" width="6" height="32" rx="1.5" />
      <rect x="15" y="21" width="4" height="22" rx="1" />
      <rect x="45" y="21" width="4" height="22" rx="1" />
      <rect x="49" y="16" width="6" height="32" rx="1.5" />
    </>
  ),
  kettlebell: (
    <>
      <path d="M23 31 C20 12, 44 12, 41 31" />
      <path d="M22 54 A14 14 0 1 1 42 54 Z" />
    </>
  ),
  rack: (
    <>
      <line x1="16" y1="6" x2="16" y2="56" />
      <line x1="48" y1="6" x2="48" y2="56" />
      <line x1="16" y1="6" x2="48" y2="6" />
      <line x1="9" y1="57" x2="23" y2="57" />
      <line x1="41" y1="57" x2="55" y2="57" />
      <line x1="3" y1="26" x2="61" y2="26" />
      <rect x="5" y="18" width="4" height="16" rx="1" />
      <rect x="55" y="18" width="4" height="16" rx="1" />
      <path d="M16 29 h5 M48 29 h-5" />
    </>
  ),
  bench: (
    <>
      <rect x="6" y="28" width="52" height="7" rx="3" />
      <line x1="14" y1="35" x2="14" y2="52" />
      <line x1="50" y1="35" x2="50" y2="52" />
      <line x1="8" y1="52" x2="20" y2="52" />
      <line x1="44" y1="52" x2="56" y2="52" />
    </>
  ),
  smith: (
    <>
      <line x1="10" y1="6" x2="10" y2="57" />
      <line x1="54" y1="6" x2="54" y2="57" />
      <line x1="10" y1="6" x2="54" y2="6" />
      <line x1="18" y1="9" x2="18" y2="57" strokeWidth="1.5" />
      <line x1="46" y1="9" x2="46" y2="57" strokeWidth="1.5" />
      <line x1="4" y1="57" x2="60" y2="57" />
      <line x1="6" y1="30" x2="58" y2="30" />
      <rect x="21" y="22" width="4" height="16" rx="1" />
      <rect x="39" y="22" width="4" height="16" rx="1" />
    </>
  ),
  pullupBar: (
    <>
      <line x1="4" y1="12" x2="60" y2="12" />
      <path d="M8 12 v-5 M56 12 v-5" />
      <line x1="14" y1="12" x2="14" y2="57" />
      <line x1="50" y1="12" x2="50" y2="57" />
      <line x1="6" y1="57" x2="22" y2="57" />
      <line x1="42" y1="57" x2="58" y2="57" />
      <circle cx="32" cy="22" r="4" />
      <path d="M24 12 L28 26 M40 12 L36 26 M32 26 V40 M32 40 L27 52 M32 40 L37 52" strokeWidth="2" />
    </>
  ),
  dipStation: (
    <>
      <line x1="18" y1="22" x2="18" y2="56" />
      <line x1="46" y1="22" x2="46" y2="56" />
      <line x1="6" y1="22" x2="26" y2="22" />
      <line x1="38" y1="22" x2="58" y2="22" />
      <line x1="10" y1="56" x2="26" y2="56" />
      <line x1="38" y1="56" x2="54" y2="56" />
      <line x1="18" y1="38" x2="26" y2="56" />
      <line x1="46" y1="38" x2="38" y2="56" />
    </>
  ),
  cable: (
    <>
      <rect x="6" y="6" width="16" height="52" rx="2" />
      <line x1="10" y1="32" x2="18" y2="32" />
      <line x1="10" y1="37" x2="18" y2="37" />
      <line x1="10" y1="42" x2="18" y2="42" />
      <line x1="10" y1="47" x2="18" y2="47" />
      <line x1="22" y1="9" x2="46" y2="9" />
      <circle cx="50" cy="12" r="4" />
      <line x1="54" y1="12" x2="54" y2="38" strokeWidth="1.5" />
      <path d="M48 38 H60 Q58 48 54 48 Q50 48 48 38 Z" />
    </>
  ),
  latPulldown: (
    <>
      <line x1="46" y1="4" x2="46" y2="57" />
      <line x1="46" y1="6" x2="32" y2="6" />
      <line x1="32" y1="6" x2="32" y2="18" strokeWidth="1.5" />
      <line x1="12" y1="18" x2="52" y2="18" />
      <path d="M12 18 l-4 5 M52 18 l4 5" />
      <rect x="18" y="35" width="22" height="4" rx="2" />
      <line x1="40" y1="37" x2="46" y2="37" />
      <rect x="20" y="46" width="20" height="5" rx="2" />
      <line x1="30" y1="51" x2="30" y2="57" />
      <line x1="16" y1="57" x2="52" y2="57" />
    </>
  ),
  seatedRow: (
    <>
      <line x1="4" y1="56" x2="60" y2="56" />
      <rect x="6" y="40" width="18" height="5" rx="2" />
      <line x1="15" y1="45" x2="15" y2="56" />
      <line x1="38" y1="38" x2="42" y2="54" />
      <rect x="48" y="8" width="11" height="48" rx="2" />
      <line x1="48" y1="28" x2="30" y2="28" strokeWidth="1.5" />
      <line x1="30" y1="23" x2="30" y2="33" />
    </>
  ),
  chestPress: (
    <>
      <rect x="12" y="10" width="8" height="30" rx="3" />
      <rect x="12" y="40" width="24" height="6" rx="2" />
      <line x1="24" y1="46" x2="24" y2="57" />
      <line x1="10" y1="57" x2="52" y2="57" />
      <path d="M20 14 H42 V28 H50" />
      <line x1="50" y1="22" x2="50" y2="34" />
    </>
  ),
  pecDeck: (
    <>
      <rect x="26" y="12" width="12" height="28" rx="3" />
      <rect x="22" y="40" width="20" height="5" rx="2" />
      <rect x="7" y="14" width="7" height="22" rx="3" />
      <rect x="50" y="14" width="7" height="22" rx="3" />
      <path d="M11 14 Q16 6 26 14" />
      <path d="M53 14 Q48 6 38 14" />
      <line x1="32" y1="45" x2="32" y2="57" />
      <line x1="18" y1="57" x2="46" y2="57" />
    </>
  ),
  shoulderPress: (
    <>
      <rect x="18" y="16" width="8" height="26" rx="3" />
      <rect x="18" y="42" width="24" height="6" rx="2" />
      <line x1="28" y1="48" x2="28" y2="57" />
      <line x1="12" y1="57" x2="52" y2="57" />
      <path d="M12 57 V8 H44" />
      <line x1="44" y1="4" x2="44" y2="14" />
      <line x1="36" y1="8" x2="36" y2="20" strokeWidth="1.5" />
    </>
  ),
  legPress: (
    <>
      <line x1="4" y1="58" x2="60" y2="58" />
      <line x1="18" y1="56" x2="52" y2="16" />
      <line x1="44" y1="8" x2="59" y2="22" strokeWidth="4" />
      <line x1="52" y1="16" x2="56" y2="58" />
      <rect x="8" y="44" width="20" height="5" rx="2" />
      <line x1="8" y1="46" x2="4" y2="30" strokeWidth="4" />
      <line x1="16" y1="49" x2="16" y2="58" />
    </>
  ),
  legExtension: (
    <>
      <rect x="10" y="12" width="7" height="28" rx="3" />
      <rect x="10" y="38" width="28" height="6" rx="2" />
      <line x1="18" y1="44" x2="18" y2="58" />
      <line x1="6" y1="58" x2="40" y2="58" />
      <line x1="38" y1="41" x2="47" y2="53" />
      <circle cx="49" cy="55" r="4" />
    </>
  ),
  legCurl: (
    <>
      <rect x="6" y="28" width="40" height="6" rx="3" />
      <line x1="12" y1="34" x2="12" y2="54" />
      <line x1="40" y1="34" x2="40" y2="54" />
      <line x1="6" y1="54" x2="46" y2="54" />
      <line x1="46" y1="31" x2="55" y2="21" />
      <circle cx="57" cy="17" r="4" />
    </>
  ),
  treadmill: (
    <>
      <rect x="4" y="44" width="46" height="7" rx="3.5" />
      <line x1="44" y1="44" x2="52" y2="14" />
      <rect x="46" y="7" width="14" height="8" rx="2" />
      <line x1="49" y1="26" x2="36" y2="26" />
      <line x1="10" y1="51" x2="10" y2="57" />
      <line x1="44" y1="51" x2="44" y2="57" />
    </>
  ),
  bike: (
    <>
      <circle cx="46" cy="44" r="10" />
      <circle cx="46" cy="44" r="2" />
      <line x1="6" y1="58" x2="58" y2="58" />
      <line x1="20" y1="58" x2="26" y2="22" />
      <line x1="20" y1="20" x2="32" y2="20" strokeWidth="4" />
      <line x1="24" y1="38" x2="46" y2="44" />
      <line x1="46" y1="34" x2="50" y2="14" />
      <line x1="44" y1="12" x2="56" y2="12" />
    </>
  ),
  rower: (
    <>
      <line x1="4" y1="50" x2="56" y2="50" />
      <circle cx="50" cy="38" r="10" />
      <rect x="12" y="44" width="12" height="5" rx="2" />
      <line x1="36" y1="40" x2="40" y2="50" strokeWidth="3.5" />
      <line x1="41" y1="36" x2="28" y2="32" strokeWidth="1.5" />
      <line x1="28" y1="27" x2="28" y2="37" />
      <line x1="8" y1="50" x2="8" y2="57" />
      <line x1="52" y1="48" x2="52" y2="57" />
    </>
  ),
  elliptical: (
    <>
      <line x1="4" y1="57" x2="60" y2="57" />
      <circle cx="12" cy="46" r="7" />
      <line x1="46" y1="57" x2="48" y2="14" />
      <rect x="42" y="7" width="13" height="7" rx="2" />
      <line x1="40" y1="12" x2="28" y2="46" />
      <line x1="54" y1="18" x2="34" y2="48" />
      <rect x="20" y="44" width="16" height="4" rx="2" />
    </>
  ),
  band: (
    <>
      <rect x="6" y="20" width="52" height="24" rx="12" />
      <rect x="11" y="25" width="42" height="14" rx="7" />
    </>
  ),
  jumpRope: (
    <>
      <rect x="7" y="6" width="7" height="18" rx="3.5" />
      <rect x="50" y="6" width="7" height="18" rx="3.5" />
      <path d="M10.5 24 C10.5 72, 53.5 72, 53.5 24" />
    </>
  ),
  abWheel: (
    <>
      <circle cx="32" cy="32" r="16" />
      <circle cx="32" cy="32" r="5" />
      <line x1="10" y1="32" x2="54" y2="32" strokeWidth="1.5" />
      <line x1="2" y1="32" x2="12" y2="32" strokeWidth="6" />
      <line x1="52" y1="32" x2="62" y2="32" strokeWidth="6" />
    </>
  ),
}

export default function EquipmentIcon({ id, size = 56 }) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[id]}
    </svg>
  )
}
