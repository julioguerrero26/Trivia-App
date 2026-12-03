import React, { useState, useCallback, useEffect } from 'react';
import { Sparkles, Volume2, VolumeX, MessageCircle, Compass, BookOpen, X } from 'lucide-react';
import { PiedraDelSolWatermark } from './MexicanMotifs';

export type QuetzalMood = 'idle' | 'happy' | 'excited' | 'curious' | 'wise' | 'encouraging';

interface QuetzalcoatlProps {
  className?: string;
  mood?: QuetzalMood;
  animated?: boolean;
  isHopping?: boolean;
  isSpeaking?: boolean;
  onClick?: () => void;
  title?: string;
}

/**
 * Mascota oficial de Ludika: Quetzalcóatl, la serpiente emplumada.
 * Cuerpo serpentino ahusado estilo dragón chino con plumaje denso superpuesto,
 * vientre segmentado dorado, bigotes ondulantes y cabeza escultórica mexica.
 */
export const Quetzalcoatl: React.FC<QuetzalcoatlProps> = ({
  className = '',
  mood = 'idle',
  animated = true,
  isHopping = false,
  isSpeaking = false,
  onClick,
  title,
}) => {
  const isJoyful = mood === 'happy' || mood === 'excited';

  // Plumaje denso superpuesto siguiendo la curva dorsal desde la nuca hasta la cola
  const dorsalFeathers: Array<{ x: number; y: number; rot: number; s: number; fill: string }> = [
    { x: 171, y: 88, rot: -12, s: 1.05, fill: '#176B55' },
    { x: 165, y: 73, rot: -22, s: 1.05, fill: '#258D73' },
    { x: 156, y: 58, rot: -34, s: 1.08, fill: '#1B745D' },
    { x: 145, y: 44, rot: -48, s: 1.08, fill: '#28947A' },
    { x: 131, y: 33, rot: -62, s: 1.1, fill: '#176B55' },
    { x: 115, y: 26, rot: -76, s: 1.1, fill: '#258D73' },
    { x: 98, y: 23, rot: -92, s: 1.1, fill: '#1B745D' },
    { x: 81, y: 25, rot: -108, s: 1.08, fill: '#28947A' },
    { x: 64, y: 31, rot: -125, s: 1.06, fill: '#176B55' },
    { x: 50, y: 42, rot: -142, s: 1.04, fill: '#258D73' },
    { x: 39, y: 56, rot: -158, s: 1.0, fill: '#1B745D' },
    { x: 32, y: 72, rot: -172, s: 0.98, fill: '#28947A' },
    { x: 29, y: 89, rot: -186, s: 0.95, fill: '#176B55' },
    { x: 30, y: 107, rot: -198, s: 0.92, fill: '#258D73' },
    { x: 36, y: 124, rot: -212, s: 0.9, fill: '#1B745D' },
    { x: 46, y: 140, rot: -224, s: 0.86, fill: '#28947A' },
    { x: 58, y: 154, rot: -230, s: 0.82, fill: '#176B55' },
    { x: 70, y: 167, rot: -224, s: 0.78, fill: '#258D73' },
    { x: 76, y: 180, rot: -200, s: 0.74, fill: '#1B745D' },
    { x: 70, y: 192, rot: -168, s: 0.7, fill: '#28947A' },
  ];

  // Segunda capa interna de plumas para dar volumen de dragón emplumado
  const innerPlumage: Array<{ x: number; y: number; rot: number; s: number; fill: string }> = [
    { x: 163, y: 79, rot: -20, s: 0.85, fill: '#28947A' },
    { x: 149, y: 56, rot: -42, s: 0.88, fill: '#176B55' },
    { x: 128, y: 39, rot: -68, s: 0.9, fill: '#258D73' },
    { x: 103, y: 31, rot: -92, s: 0.9, fill: '#1B745D' },
    { x: 77, y: 34, rot: -116, s: 0.88, fill: '#28947A' },
    { x: 55, y: 47, rot: -144, s: 0.86, fill: '#176B55' },
    { x: 41, y: 69, rot: -170, s: 0.84, fill: '#258D73' },
    { x: 37, y: 95, rot: -192, s: 0.82, fill: '#1B745D' },
    { x: 43, y: 121, rot: -214, s: 0.78, fill: '#28947A' },
    { x: 58, y: 144, rot: -228, s: 0.74, fill: '#176B55' },
    { x: 72, y: 168, rot: -218, s: 0.68, fill: '#258D73' },
    { x: 67, y: 189, rot: -172, s: 0.62, fill: '#1B745D' },
  ];

  // Líneas de segmentos ventrales dorados
  const bellySegments: Array<{ x1: number; y1: number; x2: number; y2: number }> = [
    { x1: 149, y1: 95, x2: 157, y2: 91 },
    { x1: 144, y1: 79, x2: 152, y2: 73 },
    { x1: 134, y1: 64, x2: 142, y2: 57 },
    { x1: 119, y1: 53, x2: 126, y2: 45 },
    { x1: 101, y1: 47, x2: 104, y2: 38 },
    { x1: 82, y1: 48, x2: 81, y2: 39 },
    { x1: 65, y1: 57, x2: 60, y2: 49 },
    { x1: 53, y1: 71, x2: 45, y2: 66 },
    { x1: 47, y1: 89, x2: 39, y2: 87 },
    { x1: 48, y1: 108, x2: 40, y2: 109 },
    { x1: 54, y1: 126, x2: 47, y2: 130 },
    { x1: 65, y1: 143, x2: 59, y2: 149 },
    { x1: 74, y1: 160, x2: 69, y2: 165 },
  ];

  return (
    <div
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      title={title}
      className={`relative inline-block select-none ${
        onClick ? 'cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-ludika-primary rounded-2xl' : ''
      } ${isHopping ? 'animate-quetzal-hop' : animated ? 'animate-quetzal-float' : ''} ${className}`}
    >
      {/* Destellos dorados y jade al interactuar o celebrar */}
      {(isHopping || mood === 'excited') && (
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <span className="animate-sparkle-pop absolute left-3 top-3 text-base text-[#E4A447]">✦</span>
          <span className="animate-sparkle-pop absolute right-3 top-2 text-sm text-[#176B55]" style={{ animationDelay: '0.12s' }}>
            ✦
          </span>
          <span className="animate-sparkle-pop absolute right-2 bottom-9 text-base text-[#C66A45]" style={{ animationDelay: '0.2s' }}>
            ✦
          </span>
        </div>
      )}

      <svg
        className="w-full h-auto overflow-visible"
        viewBox="0 0 260 220"
        fill="none"
        role="img"
        aria-label="Quetzalcóatl, la serpiente emplumada estilo dragón"
      >
        {/* Sombra sutil bajo la figura */}
        <ellipse
          cx="126"
          cy="208"
          rx={isHopping ? 58 : 74}
          ry={isHopping ? 5.5 : 8}
          fill="#17483D"
          fillOpacity=".13"
        />

        {/* ── 1. CUERPO SERPENTINO AHUSADO EN S (estilo dragón chino) ── */}
        {/* Silueta principal ahusada que nace en la nuca y se estrecha hacia la cola */}
        <path
          d="M174 108
             C174 50, 134 23, 92 24
             C45 26, 25 63, 31 110
             C36 142, 62 155, 72 173
             C77 183, 71 195, 55 201
             L59 197
             C68 189, 69 180, 63 171
             C52 155, 45 138, 45 107
             C45 70, 62 47, 94 46
             C124 45, 149 66, 151 112 Z"
          fill="#176B55"
          stroke="#13332A"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />

        {/* Vientre segmentado dorado bordeando la curva interior */}
        <path
          d="M152 108
             C149 65, 124 44, 93 45
             C61 46, 44 70, 45 107
             C46 135, 56 152, 68 169
             C73 177, 71 186, 63 193"
          stroke="#EBD28C"
          strokeWidth="7.5"
          strokeLinecap="round"
        />
        <path
          d="M149 108
             C146 67, 122 47, 93 48
             C63 49, 47 72, 48 107
             C49 134, 59 151, 70 168"
          stroke="#13332A"
          strokeWidth="1.2"
          strokeOpacity="0.45"
          strokeLinecap="round"
        />
        {bellySegments.map((seg, i) => (
          <line
            key={i}
            x1={seg.x1}
            y1={seg.y1}
            x2={seg.x2}
            y2={seg.y2}
            stroke="#13332A"
            strokeWidth="1.15"
            strokeOpacity="0.55"
            strokeLinecap="round"
          />
        ))}

        {/* Plumaje dorsal denso y escalonado a lo largo de la S */}
        {dorsalFeathers.map((f, i) => (
          <g key={`df-${i}`} transform={`translate(${f.x} ${f.y}) rotate(${f.rot}) scale(${f.s})`}>
            <path
              d="M0 0 C5 -11, 15 -16, 25 -13 C18 -4, 11 2, 0 5 Z"
              fill={f.fill}
              stroke="#13332A"
              strokeWidth="1.25"
              strokeLinejoin="round"
            />
            <path d="M2 1 C9 -5, 15 -8, 21 -11" stroke="#9CE0C9" strokeWidth="0.85" strokeOpacity="0.5" strokeLinecap="round" />
          </g>
        ))}

        {innerPlumage.map((f, i) => (
          <g key={`ip-${i}`} transform={`translate(${f.x} ${f.y}) rotate(${f.rot}) scale(${f.s})`}>
            <path
              d="M0 0 C5 -9, 13 -13, 21 -10 C15 -3, 9 2, 0 4 Z"
              fill={f.fill}
              stroke="#13332A"
              strokeWidth="1.15"
              strokeLinejoin="round"
            />
          </g>
        ))}

        {/* Remate de cola emplumada (el grupo externo posiciona, el interno anima sin sobreescribir translate) */}
        <g transform="translate(58 198)">
          <g className={animated ? 'animate-quetzal-feather' : undefined}>
            <path d="M2 -2 C-12 -5, -24 -2, -34 6 C-21 7, -10 5, 2 1 Z" fill="#C66A45" stroke="#13332A" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M1 0 C-12 3, -23 9, -32 18 C-19 15, -8 10, 2 2 Z" fill="#E4A447" stroke="#13332A" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M2 1 C-8 8, -17 16, -24 23 C-13 18, -4 11, 4 2 Z" fill="#176B55" stroke="#13332A" strokeWidth="1.4" strokeLinejoin="round" />
            <path d="M4 1 C-2 10, -7 18, -11 24 C-4 17, 1 10, 6 2 Z" fill="#28947A" stroke="#13332A" strokeWidth="1.3" strokeLinejoin="round" />
          </g>
        </g>

        {/* ── 2. PENACHO RADIAL DE QUETZALCÓATL (plumas jade y rojo barro) ── */}
        <g transform="translate(182 105)">
          <g className={animated ? 'animate-quetzal-feather' : undefined}>
            {/* Plumas traseras jade */}
            <path d="M-14 -10 C-28 -31, -30 -51, -20 -71 C-8 -53, -3 -33, -5 -10 Z" fill="#176B55" stroke="#13332A" strokeWidth="1.6" />
            <path d="M-4 -13 C-9 -39, -3 -61, 14 -78 C18 -55, 14 -34, 5 -12 Z" fill="#258D73" stroke="#13332A" strokeWidth="1.6" />
            <path d="M7 -9 C13 -35, 27 -52, 49 -61 C42 -39, 30 -22, 15 -6 Z" fill="#176B55" stroke="#13332A" strokeWidth="1.6" />
            <path d="M14 1 C30 -15, 47 -23, 66 -22 C52 -6, 35 4, 16 9 Z" fill="#258D73" stroke="#13332A" strokeWidth="1.6" />

            {/* Plumas frontales rojo terracota */}
            <path d="M-17 -7 C-37 -24, -43 -43, -36 -62 C-21 -48, -12 -30, -9 -9 Z" fill="#C84B31" stroke="#13332A" strokeWidth="1.6" />
            <path d="M-8 -12 C-19 -37, -16 -58, -4 -75 C4 -53, 4 -32, 0 -11 Z" fill="#D95E3E" stroke="#13332A" strokeWidth="1.6" />
            <path d="M3 -10 C3 -36, 14 -56, 33 -68 C32 -45, 23 -26, 11 -8 Z" fill="#C84B31" stroke="#13332A" strokeWidth="1.6" />
            <path d="M11 -3 C23 -23, 40 -36, 61 -40 C49 -21, 33 -8, 14 3 Z" fill="#D95E3E" stroke="#13332A" strokeWidth="1.6" />

            {/* Plumas inferiores de la barba/cuello */}
            <path d="M6 23 C20 30, 33 42, 41 57 C23 52, 10 41, 0 29 Z" fill="#C84B31" stroke="#13332A" strokeWidth="1.5" />
            <path d="M-4 25 C6 38, 14 52, 16 67 C3 57, -6 44, -11 29 Z" fill="#176B55" stroke="#13332A" strokeWidth="1.5" />
            <path d="M-12 25 C-8 41, -8 55, -13 68 C-20 55, -22 41, -19 27 Z" fill="#E4A447" stroke="#13332A" strokeWidth="1.5" />
          </g>
        </g>

        {/* ── 3. CABEZA ESCULPIDA (Quetzalcóatl + Dragón Chino) ── */}
        {/* Mandíbula inferior y boca */}
        <path
          d="M150 123 C161 144, 184 153, 206 143 C214 139, 219 131, 221 124 L195 121 Z"
          fill="#E4A447"
          stroke="#13332A"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d={
            isSpeaking
              ? 'M158 123 C168 141, 188 145, 208 134 L202 121 Z'
              : isJoyful
                ? 'M158 123 C169 139, 189 142, 210 131 L201 120 Z'
                : 'M159 123 C169 137, 188 139, 207 130 L199 120 Z'
          }
          fill="#9E3120"
          stroke="#13332A"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />

        {/* Colmillos estilizados */}
        <path d="M164 124 L167 131 L171 124 Z" fill="#FFFCF5" stroke="#13332A" strokeWidth="1.1" strokeLinejoin="round" />
        <path d="M175 133 L178 126 L181 133 Z" fill="#FFFCF5" stroke="#13332A" strokeWidth="1.1" strokeLinejoin="round" />
        <path d="M189 133 L192 126 L195 132 Z" fill="#FFFCF5" stroke="#13332A" strokeWidth="1.1" strokeLinejoin="round" />
        <path d="M196 121 L199 128 L203 121 Z" fill="#FFFCF5" stroke="#13332A" strokeWidth="1.1" strokeLinejoin="round" />

        {/* Mejilla roja terracota */}
        <path
          d="M148 117 C155 104, 174 96, 195 99 C205 101, 212 109, 213 119 C196 124, 171 126, 148 117 Z"
          fill="#C84B31"
          stroke="#13332A"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />

        {/* Puente nasal verde jade */}
        <path
          d="M147 115 C153 102, 168 95, 186 96 L192 112 C175 117, 159 118, 147 115 Z"
          fill="#22866B"
          stroke="#13332A"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />

        {/* Orejera circular azul turquesa estilo códice (visible sobre la mejilla trasera) */}
        <circle cx="199" cy="111" r="8" fill="#2B8E82" stroke="#13332A" strokeWidth="1.5" />
        <path d="M199 107.5a3.5 3.5 0 1 1-3 5" stroke="#F5E9D2" strokeWidth="1.4" strokeLinecap="round" />

        {/* Cresta dorada de escamas en la frente */}
        <g fill="#E4A447" stroke="#13332A" strokeWidth="1.3">
          <circle cx="171" cy="98" r="3.4" />
          <circle cx="177" cy="95" r="3.6" />
          <circle cx="183" cy="94" r="3.4" />
        </g>

        {/* Borde labial dorado superior */}
        <path
          d="M144 121 C164 126, 189 126, 212 117"
          stroke="#E4A447"
          strokeWidth="3.2"
          strokeLinecap="round"
        />

        {/* Hocico ensanchado rojo barro con fosas nasales */}
        <path
          d="M140 116 C141 108, 153 106, 162 111 C167 115, 165 123, 155 124 C146 125, 140 122, 140 116 Z"
          fill="#D95E3E"
          stroke="#13332A"
          strokeWidth="1.7"
        />
        <circle cx="147" cy="115.5" r="2.3" fill="#13332A" />
        <circle cx="156" cy="116" r="2.3" fill="#13332A" />

        {/* Bigotes largos y sinuosos estilo dragón chino */}
        <path
          d="M142 119 C129 122, 121 131, 113 128 C108 126, 110 119, 116 121"
          stroke="#E4A447"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <path
          d="M159 122 C150 134, 136 142, 124 138 C119 136, 121 129, 127 131"
          stroke="#E4A447"
          strokeWidth="2.1"
          strokeLinecap="round"
        />

        {/* Órbita ocular dorada y ojo expresivo */}
        <circle cx="183" cy="107" r="7.5" fill="#E4A447" stroke="#13332A" strokeWidth="1.6" />
        {isJoyful ? (
          <>
            <circle cx="183" cy="107" r="5" fill="#FFFCF5" />
            <path d="M179.5 107.8c1.7-3 5.3-3 7 0" stroke="#13332A" strokeWidth="2.2" strokeLinecap="round" />
          </>
        ) : mood === 'curious' ? (
          <>
            <circle cx="183" cy="107" r="5.2" fill="#FFFCF5" />
            <circle cx="182" cy="106.5" r="2.7" fill="#13332A" />
            <circle cx="181.2" cy="105.5" r="0.9" fill="#FFFCF5" />
          </>
        ) : (
          <>
            <circle cx="183" cy="107" r="5" fill="#FFFCF5" />
            <circle cx="182.5" cy="107" r="2.6" fill="#13332A" />
            <circle cx="181.5" cy="105.8" r="0.9" fill="#FFFCF5" />
          </>
        )}
        {/* Ceja dorada de dragón */}
        <path d="M174 99 C180 95, 189 96, 193 102" stroke="#E4A447" strokeWidth="2.3" strokeLinecap="round" />
      </svg>
    </div>
  );
};

// ── Banco de conocimiento cultural para Quetzalcóatl ───────────
interface QuetzalMessage {
  tag: string;
  text: string;
  subtext?: string;
  mood: QuetzalMood;
}

const MEXICO_FACTS: QuetzalMessage[] = [
  {
    tag: 'Dato de México',
    text: 'México es hogar de 35 sitios declarados Patrimonio Mundial por la UNESCO, ¡el primero de América!',
    subtext: 'Incluye Teotihuacán, Chichén Itzá, Guanajuato y Xochimilco.',
    mood: 'excited',
  },
  {
    tag: 'Dato de México',
    text: 'El chocolate nació en Mesoamérica: los mexicas y mayas lo bebían como "xocolatl", una bebida sagrada.',
    subtext: 'Las semillas de cacao incluso se usaban como moneda.',
    mood: 'happy',
  },
  {
    tag: 'Dato de México',
    text: 'La UNAM, fundada originalmente en 1551, es una de las universidades más antiguas del continente.',
    subtext: 'Su Campus Central es Patrimonio Cultural de la Humanidad.',
    mood: 'wise',
  },
  {
    tag: 'Dato de México',
    text: 'Cada otoño, millones de mariposas monarca viajan más de 4,000 km hasta los bosques de Michoacán y EdoMéx.',
    subtext: 'Su llegada coincide tradicionalmente con el Día de Muertos.',
    mood: 'curious',
  },
  {
    tag: 'Dato de México',
    text: 'En Chichén Itzá, cada equinoccio la luz solar dibuja el descenso de Kukulkán (Quetzalcóatl) sobre la pirámide.',
    subtext: '¡Es una maravilla de la astronomía maya!',
    mood: 'excited',
  },
  {
    tag: 'Dato de México',
    text: 'México posee 68 agrupaciones lingüísticas indígenas originarias además del español.',
    subtext: 'El náhuatl y el maya yucateco son las más habladas hoy.',
    mood: 'wise',
  },
  {
    tag: 'Dato de México',
    text: 'La gastronomía tradicional mexicana fue declarada Patrimonio Inmaterial de la Humanidad en 2010.',
    subtext: 'El maíz, el frijol y el chile forman la milpa sagrada.',
    mood: 'happy',
  },
];

const NAHUATL_WORDS: QuetzalMessage[] = [
  {
    tag: 'Palabra Náhuatl',
    text: 'Quetzalcōātl — "Serpiente Emplumada"',
    subtext: 'De quetzalli (pluma preciosa de quetzal) y cōātl (serpiente). Símbolo de sabiduría y viento.',
    mood: 'wise',
  },
  {
    tag: 'Palabra Náhuatl',
    text: 'Xōchitl (shó-chitl) — "Flor"',
    subtext: 'Da origen a nombres como Xochimilco ("en la sementera de flores") y cempasúchil ("veinte flores").',
    mood: 'happy',
  },
  {
    tag: 'Palabra Náhuatl',
    text: 'Pāpālōtl (pa-pá-lotl) — "Mariposa"',
    subtext: 'De aquí viene la palabra mexicana "papalote" para referirse a las cometas.',
    mood: 'curious',
  },
  {
    tag: 'Palabra Náhuatl',
    text: 'Mēxihco (me-shí-ko) — "En el ombligo de la luna"',
    subtext: 'De mētztli (luna), xīctli (ombligo) y -co (lugar). ¡El nombre de nuestra tierra!',
    mood: 'excited',
  },
  {
    tag: 'Palabra Náhuatl',
    text: 'Āxōlōtl (a-shó-lotl) — "Ajolote"',
    subtext: 'Anfibio endémico de los canales de Xochimilco, capaz de regenerar sus tejidos.',
    mood: 'happy',
  },
  {
    tag: 'Palabra Náhuatl',
    text: 'Tlazohcamati (tla-soh-ka-má-ti) — "Gracias"',
    subtext: 'Una hermosa expresión para agradecer con el corazón en lengua náhuatl.',
    mood: 'encouraging',
  },
];

function speakText(text: string, onStart: () => void, onEnd: () => void) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'es-MX';
  utter.rate = 1.15;
  const voices = window.speechSynthesis.getVoices();
  const mxVoice =
    voices.find((v) => v.lang.toLowerCase().startsWith('es-mx')) ||
    voices.find((v) => v.lang.toLowerCase().startsWith('es'));
  if (mxVoice) utter.voice = mxVoice;
  utter.onstart = onStart;
  utter.onend = onEnd;
  utter.onerror = onEnd;
  window.speechSynthesis.speak(utter);
}

interface InteractiveQuetzalcoatlHeroProps {
  onStartQuiz?: () => void;
  onExploreLessons?: () => void;
}

/**
 * Sección interactiva principal de Quetzalcóatl para el Hero de Inicio.
 */
export const InteractiveQuetzalcoatlHero: React.FC<InteractiveQuetzalcoatlHeroProps> = ({
  onStartQuiz,
}) => {
  const [message, setMessage] = useState<QuetzalMessage>({
    tag: '¡Toca a Quetzalcóatl!',
    text: '¡Hola! Soy Quetzalcóatl, tu guía por México. Haz clic en mí para descubrir un dato o palabra náhuatl.',
    subtext: 'Explora nuestras raíces, sabores y tradiciones.',
    mood: 'happy',
  });
  const [factIdx, setFactIdx] = useState(0);
  const [wordIdx, setWordIdx] = useState(0);
  const [interactions, setInteractions] = useState(0);
  const [isHopping, setIsHopping] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const triggerHop = useCallback(() => {
    setIsHopping(true);
    setTimeout(() => setIsHopping(false), 680);
  }, []);

  const showNextFact = useCallback(() => {
    const next = MEXICO_FACTS[factIdx % MEXICO_FACTS.length];
    setFactIdx((prev) => prev + 1);
    setMessage(next);
    setInteractions((n) => n + 1);
    triggerHop();
  }, [factIdx, triggerHop]);

  const showNextNahuatl = useCallback(() => {
    const next = NAHUATL_WORDS[wordIdx % NAHUATL_WORDS.length];
    setWordIdx((prev) => prev + 1);
    setMessage(next);
    setInteractions((n) => n + 1);
    triggerHop();
  }, [wordIdx, triggerHop]);

  const handleMascotClick = () => {
    if (interactions % 2 === 0) {
      showNextFact();
    } else {
      showNextNahuatl();
    }
  };

  const handleToggleSpeak = () => {
    if (isSpeaking) {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setIsSpeaking(false);
      return;
    }
    const full = message.subtext ? `${message.text}. ${message.subtext}` : message.text;
    speakText(
      full,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false),
    );
  };

  return (
    <div className="relative mx-auto flex w-full max-w-sm flex-col items-center">
      {/* Fondo de Piedra del Sol girando suavemente */}
      <div className="relative flex items-center justify-center w-64 h-56 sm:w-72 sm:h-64">
        <PiedraDelSolWatermark className="animate-sun-spin absolute inset-0 m-auto h-60 w-60 text-[#C66A45]/20" />
        <div className="absolute inset-8 rounded-full bg-[#E4A447]/25 blur-2xl" />

        <Quetzalcoatl
          className="relative z-10 w-60 sm:w-64 drop-shadow-md transition-transform hover:scale-105"
          mood={message.mood}
          isHopping={isHopping}
          isSpeaking={isSpeaking}
          onClick={handleMascotClick}
          title="Haz clic para interactuar con Quetzalcóatl"
        />

        {interactions > 0 && (
          <span className="absolute right-2 top-2 z-20 rounded-full border border-ludika-line bg-white/95 px-2.5 py-0.5 text-[11px] font-bold text-ludika-primary shadow-sm">
            ✨ {interactions} {interactions === 1 ? 'consejo' : 'consejos'}
          </span>
        )}
      </div>

      {/* Globo de diálogo interactivo */}
      <div className="relative z-20 -mt-2 w-full rounded-2xl border border-ludika-line bg-white/95 p-4 shadow-md backdrop-blur-sm">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="inline-flex items-center gap-1 rounded-full bg-ludika-rose px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-ludika-primary border border-ludika-line">
            <Sparkles className="h-3 w-3 text-ludika-mauve" />
            {message.tag}
          </span>
          <button
            type="button"
            onClick={handleToggleSpeak}
            className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-bold transition ${
              isSpeaking
                ? 'bg-ludika-mauve text-white'
                : 'bg-ludika-soft text-ludika-plum hover:bg-ludika-rose border border-ludika-line'
            }`}
            title={isSpeaking ? 'Detener voz' : 'Escuchar a Quetzalcóatl'}
          >
            {isSpeaking ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5 text-ludika-primary" />}
            <span>{isSpeaking ? 'Detener' : 'Oír'}</span>
          </button>
        </div>

        <p className="text-xs sm:text-sm font-bold text-ludika-night leading-snug">{message.text}</p>
        {message.subtext && (
          <p className="mt-1 text-[11px] sm:text-xs text-ludika-plum leading-relaxed">{message.subtext}</p>
        )}

        {/* Controles interactivos */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5 pt-2.5 border-t border-ludika-line/70">
          <button
            type="button"
            onClick={showNextFact}
            className="inline-flex items-center gap-1 rounded-lg bg-ludika-soft hover:bg-ludika-rose border border-ludika-line px-2.5 py-1.5 text-[11px] font-bold text-ludika-plum transition active:scale-95"
          >
            <Compass className="h-3 w-3 text-ludika-primary" />
            <span>Otro dato</span>
          </button>
          <button
            type="button"
            onClick={showNextNahuatl}
            className="inline-flex items-center gap-1 rounded-lg bg-ludika-soft hover:bg-ludika-rose border border-ludika-line px-2.5 py-1.5 text-[11px] font-bold text-ludika-plum transition active:scale-95"
          >
            <BookOpen className="h-3 w-3 text-ludika-mauve" />
            <span>Náhuatl</span>
          </button>
          {onStartQuiz && (
            <button
              type="button"
              onClick={onStartQuiz}
              className="ml-auto inline-flex items-center gap-1 rounded-lg bg-ludika-primary hover:bg-ludika-plum px-2.5 py-1.5 text-[11px] font-bold text-white transition active:scale-95"
            >
              <span>¡Retarme!</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

interface QuetzalcoatlCompanionProps {
  currentTab: string;
  onNavigate?: (tab: string) => void;
}

const TAB_GREETINGS: Record<string, QuetzalMessage> = {
  home: {
    tag: 'Guía de México',
    text: '¡Bienvenido a Ludika! Elige un área cultural o pregúntame un dato curioso de México.',
    mood: 'happy',
  },
  lessons: {
    tag: 'Sabiduría',
    text: 'Cada lección es un viaje por nuestra historia y tradiciones. ¡Lee y suma +5 puntos!',
    mood: 'wise',
  },
  quizzes: {
    tag: '¡A probar tu saber!',
    text: 'Escoge un cuestionario y demuestra cuánto conoces de México.',
    mood: 'excited',
  },
  'quiz-play': {
    tag: '¡Tú puedes!',
    text: 'Lee con calma cada pregunta. Si tienes dudas, ¡confía en lo que aprendiste!',
    mood: 'encouraging',
  },
  progress: {
    tag: 'Tus logros',
    text: 'Cada insignia refleja tu amor por la cultura mexicana. ¡Sigue aumentando tu racha!',
    mood: 'happy',
  },
};

/**
 * Compañero flotante interactivo de Quetzalcóatl disponible en toda la aplicación.
 */
export const QuetzalcoatlCompanion: React.FC<QuetzalcoatlCompanionProps> = ({ currentTab, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isHopping, setIsHopping] = useState(false);
  const [customMsg, setCustomMsg] = useState<QuetzalMessage | null>(null);
  const [cursor, setCursor] = useState(0);

  useEffect(() => {
    setCustomMsg(null);
  }, [currentTab]);

  const activeMsg = customMsg || TAB_GREETINGS[currentTab] || TAB_GREETINGS.home;

  const handleCycleTip = () => {
    const pool = [...MEXICO_FACTS, ...NAHUATL_WORDS];
    const picked = pool[cursor % pool.length];
    setCursor((c) => c + 1);
    setCustomMsg(picked);
    setIsHopping(true);
    setTimeout(() => setIsHopping(false), 650);
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2">
      {isOpen && (
        <div className="w-72 sm:w-80 rounded-2xl border-2 border-ludika-line bg-[#FFFCF5] p-4 shadow-2xl">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="h-11 w-11 shrink-0 rounded-full bg-ludika-rose border border-ludika-line flex items-center justify-center p-1">
                <Quetzalcoatl className="w-10" mood={activeMsg.mood} isHopping={isHopping} animated={false} />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-ludika-mauve block">
                  {activeMsg.tag}
                </span>
                <span className="text-xs font-bold text-ludika-night font-display">Quetzalcóatl</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-1 text-slate-400 hover:bg-ludika-rose hover:text-ludika-plum transition"
              aria-label="Cerrar asistente Quetzalcóatl"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <p className="mt-3 text-xs font-semibold text-ludika-night leading-relaxed">{activeMsg.text}</p>
          {activeMsg.subtext && (
            <p className="mt-1 text-[11px] text-ludika-plum leading-relaxed">{activeMsg.subtext}</p>
          )}

          <div className="mt-3 flex flex-wrap gap-1.5 pt-2.5 border-t border-ludika-line">
            <button
              type="button"
              onClick={handleCycleTip}
              className="inline-flex items-center gap-1 rounded-lg bg-ludika-primary hover:bg-ludika-plum px-3 py-1.5 text-[11px] font-bold text-white transition active:scale-95"
            >
              <Sparkles className="h-3 w-3 text-[#E4A447]" />
              <span>Dato / Náhuatl</span>
            </button>
            {onNavigate && currentTab !== 'quizzes' && (
              <button
                type="button"
                onClick={() => {
                  onNavigate('quizzes');
                  setIsOpen(false);
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-ludika-line bg-white hover:bg-ludika-rose px-2.5 py-1.5 text-[11px] font-bold text-ludika-plum transition"
              >
                <span>Ir a trivias</span>
              </button>
            )}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => {
          setIsOpen((prev) => !prev);
          setIsHopping(true);
          setTimeout(() => setIsHopping(false), 650);
        }}
        className="group flex items-center gap-2 rounded-full border-2 border-ludika-line bg-white/95 pl-2 pr-3.5 py-1.5 shadow-lg hover:border-ludika-mauve hover:shadow-xl transition-all active:scale-95"
        aria-label="Hablar con Quetzalcóatl"
      >
        <div className="h-10 w-10 rounded-full bg-ludika-rose flex items-center justify-center overflow-hidden border border-ludika-line">
          <Quetzalcoatl className="w-9" mood={isOpen ? 'happy' : 'idle'} isHopping={isHopping} animated />
        </div>
        <div className="text-left hidden sm:block">
          <span className="block text-[11px] font-bold text-ludika-night leading-tight">Quetzalcóatl</span>
          <span className="flex items-center gap-1 text-[10px] font-semibold text-ludika-primary">
            <MessageCircle className="h-2.5 w-2.5" />
            {isOpen ? 'Ocultar guía' : 'Pregúntame'}
          </span>
        </div>
      </button>
    </div>
  );
};
