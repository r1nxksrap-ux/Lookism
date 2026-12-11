'use strict';
/* Персонажи: модели нарисованы кодом (SVG). Параметрический анимешный портрет.
   Настроения: neutral, sad, happy, angry, shock, pain, numb, sly, blush. */

function _eyes(mood, eyeColor) {
  switch (mood) {
    case 'happy': return `<path d="M118 150 q10 -12 20 0" stroke="${eyeColor}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M162 150 q10 -12 20 0" stroke="${eyeColor}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    case 'sad': return `<ellipse cx="128" cy="152" rx="8" ry="9" fill="${eyeColor}"/><ellipse cx="172" cy="152" rx="8" ry="9" fill="${eyeColor}"/><path d="M118 138 q10 -6 20 -2 M162 136 q10 -4 20 2" stroke="#2a2d38" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    case 'pain': return `<path d="M119 152 q9 -8 18 0 M163 152 q9 -8 18 0" stroke="#2a2d38" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M120 140 q8 -8 18 -5 M162 135 q8 -3 18 5" stroke="#2a2d38" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="128" cy="166" r="3" fill="#9cc3e8" opacity=".8"/><circle cx="172" cy="166" r="3" fill="#9cc3e8" opacity=".8"/>`;
    case 'numb': return `<path d="M119 152 h18 M163 152 h18" stroke="#3a3f4d" stroke-width="4" stroke-linecap="round"/><path d="M120 166 a8 5 0 0 0 16 0 M164 166 a8 5 0 0 0 16 0" fill="rgba(70,60,80,.35)"/>`;
    case 'angry': return `<path d="M119 150 l19 5 M181 150 l-19 5" stroke="#2a2d38" stroke-width="4" stroke-linecap="round"/><circle cx="129" cy="156" r="6" fill="${eyeColor}"/><circle cx="171" cy="156" r="6" fill="${eyeColor}"/>`;
    case 'shock': return `<circle cx="128" cy="153" r="9" fill="#fff" stroke="${eyeColor}" stroke-width="3"/><circle cx="128" cy="153" r="4" fill="${eyeColor}"/><circle cx="172" cy="153" r="9" fill="#fff" stroke="${eyeColor}" stroke-width="3"/><circle cx="172" cy="153" r="4" fill="${eyeColor}"/>`;
    case 'sly': return `<path d="M119 150 q10 6 19 2 M163 152 q10 -4 19 2" stroke="#2a2d38" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    case 'blush': return `<ellipse cx="128" cy="153" rx="7" ry="8" fill="${eyeColor}"/><ellipse cx="172" cy="153" rx="7" ry="8" fill="${eyeColor}"/><path d="M120 138 q10 -5 18 -1 M162 137 q10 -4 18 1" stroke="#2a2d38" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="112" cy="172" rx="10" ry="5" fill="#d97b8c" opacity=".45"/><ellipse cx="188" cy="172" rx="10" ry="5" fill="#d97b8c" opacity=".45"/>`;
    default: return `<ellipse cx="128" cy="153" rx="8" ry="10" fill="${eyeColor}"/><ellipse cx="128" cy="156" r="3" fill="#0c0d12"/><ellipse cx="172" cy="153" rx="8" ry="10" fill="${eyeColor}"/><ellipse cx="172" cy="156" r="3" fill="#0c0d12"/>`;
  }
}
function _mouth(mood, lip) {
  switch (mood) {
    case 'happy': return `<path d="M136 186 q14 12 28 0" stroke="${lip}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    case 'sad': return `<path d="M138 192 q12 -9 24 0" stroke="${lip}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    case 'pain': return `<path d="M140 190 q10 6 20 -2" stroke="${lip}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    case 'angry': return `<path d="M136 190 l28 -4" stroke="${lip}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
    case 'shock': return `<ellipse cx="150" cy="190" rx="8" ry="11" fill="#3a2530"/>`;
    case 'numb': return `<path d="M138 190 h24" stroke="${lip}" stroke-width="4" stroke-linecap="round"/>`;
    case 'sly': return `<path d="M138 188 q12 8 24 -2" stroke="${lip}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    default: return `<path d="M140 189 q10 4 20 0" stroke="${lip}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  }
}
function _hair(style, c, dark) {
  const s = `stroke="${dark}" stroke-width="2"`;
  switch (style) {
    case 'messy': return `<path d="M96 132 q-4 -52 54 -56 q58 4 54 56 q-8 -20 -22 -24 q2 10 -4 16 q-6 -16 -18 -18 q4 8 -2 14 q-10 -14 -24 -12 q6 6 2 14 q-12 -6 -20 2 q6 2 4 10 q-14 2 -24 -2 z" fill="${c}" ${s}/>`;
    case 'bowl': return `<path d="M94 140 q-2 -64 56 -64 q58 0 56 64 q-6 -14 -12 -18 l0 -14 q-20 -14 -44 -14 q-24 0 -44 14 l0 14 q-6 4 -12 18 z" fill="${c}" ${s}/>`;
    case 'long': return `<path d="M92 210 q-10 -120 58 -124 q68 4 58 124 q-10 -6 -12 -60 q-4 -34 -46 -38 q-42 4 -46 38 q-2 54 -12 60 z" fill="${c}" ${s}/><path d="M96 132 q-4 -50 54 -54 q58 4 54 54 q-8 -18 -20 -22 q0 8 -6 12 q-4 -14 -16 -16 q2 6 -2 10 q-8 -12 -22 -10 q4 4 2 10 q-10 -6 -18 0 q4 4 2 8 q-12 2 -22 6 z" fill="${c}" ${s}/>`;
    case 'bob': return `<path d="M96 168 q-8 -90 54 -92 q62 2 54 92 q-8 -8 -10 -44 q-2 -26 -44 -28 q-42 2 -44 28 q-2 36 -10 44 z" fill="${c}" ${s}/><path d="M98 130 q-4 -46 52 -50 q56 4 52 50 q-10 -16 -24 -20 q0 8 -6 10 q-6 -12 -18 -13 q2 5 -2 8 q-10 -9 -24 -6 q4 4 2 9 q-14 0 -20 6 z" fill="${c}" ${s}/>`;
    case 'spiky': return `<path d="M96 134 l-8 -26 18 14 -4 -30 18 18 2 -28 14 20 8 -24 12 22 12 -22 10 26 14 -20 0 28 16 -16 -2 28 16 -10 -10 26 q-30 -22 -52 -22 q-22 0 -52 22 z" fill="${c}" ${s}/>`;
    case 'buzz': return `<path d="M98 136 q0 -54 52 -56 q52 2 52 56 q-14 -22 -52 -22 q-38 0 -52 22 z" fill="${c}" opacity=".85" ${s}/>`;
    case 'slick': return `<path d="M96 134 q-2 -56 54 -58 q58 2 56 58 q-10 -22 -30 -26 l4 -10 q-26 -6 -44 2 q6 4 4 12 q-22 2 -44 22 z" fill="${c}" ${s}/>`;
    case 'covered': return `<path d="M94 210 q-8 -122 56 -126 q66 4 58 126 q-12 -8 -14 -66 q-2 -30 -44 -34 q-42 4 -44 34 q-2 58 -12 66 z" fill="${c}" ${s}/><path d="M100 168 q-6 -84 50 -88 q58 4 54 88 q-16 -20 -34 -22 q-40 -4 -56 8 q-8 6 -14 14 z" fill="${c}" ${s}/>`;
    default: return `<path d="M96 136 q-4 -56 54 -58 q58 2 54 58 q-8 -20 -22 -24 q2 8 -4 12 q-8 -14 -20 -15 q4 6 0 10 q-10 -12 -26 -9 q6 6 2 12 q-16 -4 -24 4 q4 4 2 10 q-14 0 -20 0 z" fill="${c}" ${s}/>`;
  }
}
function _extras(list, skin, shadow) {
  let s = '';
  for (const e of list || []) {
    if (e === 'bandage') s += `<path d="M104 168 l22 14 M126 168 l-22 14" stroke="#e8e2d4" stroke-width="7" stroke-linecap="round"/><path d="M104 168 l22 14 M126 168 l-22 14" stroke="#c9c2b2" stroke-width="2" stroke-linecap="round"/>`;
    if (e === 'bruise') s += `<ellipse cx="184" cy="162" rx="12" ry="9" fill="#5c4258" opacity=".55"/>`;
    if (e === 'cut') s += `<path d="M172 128 l10 16" stroke="#7a3540" stroke-width="2.5" stroke-linecap="round"/>`;
    if (e === 'darkcircles') s += `<path d="M118 168 a10 5 0 0 0 20 0 M162 168 a10 5 0 0 0 20 0" fill="rgba(40,30,50,.5)"/>`;
    if (e === 'mask') s += `<path d="M112 168 q38 34 76 0 l0 26 q-38 22 -76 0 z" fill="#3d4356"/><path d="M112 168 q38 34 76 0" stroke="#2b3040" stroke-width="3" fill="none"/>`;
    if (e === 'glasses') s += `<rect x="112" y="140" width="32" height="26" rx="8" fill="rgba(200,220,240,.14)" stroke="#20232e" stroke-width="4"/><rect x="156" y="140" width="32" height="26" rx="8" fill="rgba(200,220,240,.14)" stroke="#20232e" stroke-width="4"/><path d="M144 152 h12" stroke="#20232e" stroke-width="4"/>`;
    if (e === 'tears') s += `<path d="M124 164 q-4 14 2 18 q6 -4 2 -18" fill="#9cc3e8" opacity=".7"/><path d="M176 164 q-4 14 2 18 q6 -4 2 -18" fill="#9cc3e8" opacity=".7"/>`;
    if (e === 'sweat') s += `<path d="M196 120 q8 12 0 16 q-8 -4 0 -16" fill="#9cc3e8" opacity=".8"/>`;
    if (e === 'earrings') s += `<circle cx="94" cy="158" r="3" fill="#d8c26a"/><circle cx="206" cy="158" r="3" fill="#d8c26a"/>`;
    if (e === 'hairpin') s += `<rect x="186" y="112" width="14" height="6" rx="3" fill="#d97b8c" transform="rotate(-18 193 115)"/>`;
  }
  return s;
}

const CHARS = {
  hyungsuk: {
    name: 'Хёнсок', full: 'Пак Хёнсок (оно тело)',
    hair: '#232633', hairDark: '#14161f', style: 'bowl', skin: '#e6c19c', skinShadow: '#c69a74',
    eye: '#4a4356', top: '#5a6273', top2: '#454b59', lip: '#a06a68',
    extras: ['bandage', 'bruise', 'darkcircles'],
    bio: 'Обычное тело. Тот, которым его сделала улица: сутулый, битый, вечно извиняющийся. Под этим — упрямство, которое ещё не сдохло.',
    tiers: ['ненавидит себя громче, чем Логан ненавидит его', 'осторожно верит, что где-то есть место и для него', 'держится за то, что нашёл', 'впервые за годы чувствует себя человеком']
  },
  daniel: {
    name: 'Даниэль', full: 'Пак Хёнсок (второе тело)',
    hair: '#1b1d26', hairDark: '#0e0f15', style: 'slick', skin: '#f0d2b0', skinShadow: '#d3ad87',
    eye: '#3d4a63', top: '#2e3446', top2: '#232838', lip: '#b0726e',
    extras: [],
    bio: 'Второе тело. Красивое, как с обложки, чужое, как арендованная квартира. Хёнсок живёт в нём по ночам и всё ещё не уверен, чьё оно.',
    tiers: ['люди видят фасад и не смотрят глубже', 'учится быть собой в чужой коже', 'в этой коже всё чаще слышен его собственный голос', 'второе тело наконец живёт, а не позирует']
  },
  mom: {
    name: 'Мама', full: 'мама Хёнсока',
    hair: '#3a3f4d', hairDark: '#252935', style: 'bob', skin: '#e6c19c', skinShadow: '#c69a74',
    eye: '#4a4356', top: '#6a5a6e', top2: '#544757', lip: '#a06a68',
    extras: [],
    bio: 'Работает за двоих и молчит за троих. Единственный человек, ради которого Хёнсок всё ещё просыпается.',
    tiers: ['устала настолько, что не замечает, как сын гаснет', 'начинает замечать', 'снова находит силы шутить за ужином', 'впервые давно спит спокойно']
  },
  logan: {
    name: 'Логан', full: 'Логан Ли',
    hair: '#c9a24a', hairDark: '#8f6f2c', style: 'spiky', skin: '#eac9a4', skinShadow: '#cba377',
    eye: '#5a4a3a', top: '#3a3f4d', top2: '#2c303c', lip: '#a05a58',
    extras: ['cut'],
    bio: 'Не злодей из комикса — просто хищник, которому скучно. Бьёт не за что-то, а потому что может.',
    tiers: ['считает тебя добычей', 'запомнил твоё имя', 'уважает того, кто не сломался', 'противный, опасный... союзник?']
  },
  zoe: {
    name: 'Зои', full: 'Пак Зои',
    hair: '#2a2432', hairDark: '#191621', style: 'long', skin: '#f2d4b4', skinShadow: '#d5af8b',
    eye: '#54465e', top: '#7a4a5e', top2: '#5e3a49', lip: '#b56a70', extras: ['hairpin'],
    bio: 'Громкая, прямая, влюбчивая. За шумом прячет честность, которой стесняется.',
    tiers: ['ворчит на тебя при каждой встрече', 'ворчит, но приносит два напитка', 'считает тебя своим человеком', 'не представляет отдел без тебя']
  },
  jay: {
    name: 'Джей', full: 'Хон Джэ Ёл',
    hair: '#d8d3c6', hairDark: '#a49e8f', style: 'covered', skin: '#f0d2b0', skinShadow: '#d3ad87',
    eye: '#7a86a8', top: '#1f2430', top2: '#171b25', lip: '#b0726e',
    extras: ['earrings'],
    bio: 'Молчит так, что слышно всё. Богат, добр и стесняется и того, и другого.',
    tiers: ['наблюдает издалека', 'задерживается рядом чаще, чем нужно', 'делится тем, о чём не рассказывает никому', 'доверяет тебе без слов — как и всё у него']
  },
  mira: {
    name: 'Мира', full: 'Ким Мира',
    hair: '#6e4a34', hairDark: '#4a3122', style: 'bob', skin: '#f2d4b4', skinShadow: '#d5af8b',
    eye: '#5a4a3a', top: '#4a5e6e', top2: '#3a4a57', lip: '#b0726e',
    extras: [],
    bio: 'Спокойный центр, вокруг которого крутится класс. Видит людей насквозь — и молчит об этом из вежливости.',
    tiers: ['вежливо-нейтральна', 'теплеет при встрече', 'считает тебя надёжным', 'держит за близкого друга']
  },
  zack: {
    name: 'Зак', full: 'Зак Ли',
    hair: '#d8b860', hairDark: '#9f8136', style: 'spiky', skin: '#eec49c', skinShadow: '#cd9f74',
    eye: '#4a5a6e', top: '#c9444e', top2: '#a23440', lip: '#a05a58',
    extras: [],
    bio: 'Боксёр с кулаками громче языка. Влюблён в Миру и ненавидит, что не умеет это сказать.',
    tiers: ['смотрит как на соперника', 'терпит тебя рядом', 'называет приятелем', 'готов прикрываться тобой в ринге — это комплимент']
  },
  vasco: {
    name: 'Васко', full: 'Ко Ын Тэ (Васко)',
    hair: '#2a2432', hairDark: '#191621', style: 'buzz', skin: '#e2b287', skinShadow: '#c08f63',
    eye: '#3d4a63', top: '#2e3446', top2: '#232838', lip: '#a05a58',
    extras: ['mask'],
    bio: 'Огромный, честный до глупости, справедливый до боли. Носит маску, потому что стесняется своего лица, а не своих поступков.',
    tiers: ['изучает тебя подозрительно', 'решил, что ты неплохой', 'считает другом — официально', 'готов встать за тебя стеной, и это не фигура речи']
  },
  jiho: {
    name: 'Джио', full: 'Пак Джио',
    hair: '#3a3226', hairDark: '#241f16', style: 'messy', skin: '#e6c19c', skinShadow: '#c69a74',
    eye: '#4a4356', top: '#4a4f5e', top2: '#393d49', lip: '#a06a68',
    extras: ['glasses'],
    bio: 'Мелкий, юркий, всегда при схеме. Хочет казаться умнее всех — и от этого всё время проигрывает.',
    tiers: ['пользуется тобой при случае', 'считает полезным знакомством', 'дорожит тем, что ты его не сдаёшь', 'впервые честен с кем-то, кроме себя']
  }
};

/* Портрет-бюст 300x360 */
function charSVG(id, mood) {
  const c = CHARS[id];
  if (!c) return '';
  mood = mood || 'neutral';
  const skinShade = `<path d="M150 118 v52 q0 14 -14 18 q30 12 28 -6 l0 -64 z" fill="${c.skinShadow}" opacity=".5"/>`;
  const head = `<ellipse cx="150" cy="150" rx="58" ry="64" fill="${c.skin}"/>
    <ellipse cx="93" cy="156" rx="9" ry="12" fill="${c.skin}"/><ellipse cx="207" cy="156" rx="9" ry="12" fill="${c.skin}"/>`;
  const brows = (mood === 'angry' || mood === 'pain') ? `<path d="M116 132 l22 -6 M184 132 l-22 -6" stroke="${c.hairDark}" stroke-width="5" stroke-linecap="round"/>` : '';
  const body = `<path d="M60 360 q6 -74 62 -86 q-20 -12 -20 -34 l96 0 q0 22 -20 34 q56 12 62 86 z" fill="${c.top}"/>
    <path d="M150 240 l-18 34 18 86 18 -86 z" fill="${c.top2}"/>
    <path d="M122 274 l-14 -22 M178 274 l14 -22" stroke="${c.top2}" stroke-width="6" stroke-linecap="round"/>`;
  return `<svg viewBox="0 0 300 360" xmlns="http://www.w3.org/2000/svg">${body}
    <rect x="136" y="200" width="28" height="30" rx="10" fill="${c.skin}"/>
    ${head}${skinShade}${brows}${_eyes(mood, c.eye)}${_mouth(mood, c.lip)}
    <path d="M136 178 q14 6 28 0" stroke="${c.skinShadow}" stroke-width="2" fill="none" opacity=".5"/>
    ${_hair(c.style, c.hair, c.hairDark)}${_extras(c.extras, c.skin, c.skinShadow)}
    ${mood === 'sad' || mood === 'pain' ? _extras(['tears']) : ''}${mood === 'shock' ? _extras(['sweat']) : ''}
  </svg>`;
}
