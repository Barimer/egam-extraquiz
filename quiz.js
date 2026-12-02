const grid = [
  ['↑', '', '2', '', 't', 'h'],
  ['↓', '', '', '3', '', '1'],
  ['←', '5', '', '', '', ''],
  ['↓', '', '', '4', ''],
];
const directions = { '↑': '위쪽 화살표', '↓': '아래쪽 화살표', '←': '왼쪽 화살표' };
const board = document.querySelector('#puzzle-grid');
for (const values of grid) {
  const row = document.createElement('div');
  row.setAttribute('role', 'row');
  for (const value of values) {
    const cell = document.createElement('div');
    cell.setAttribute('role', 'cell');
    if (directions[value]) {
      cell.className = 'direction';
      cell.setAttribute('aria-label', directions[value]);
    }
    cell.textContent = value;
    row.append(cell);
  }
  board.append(row);
}

const titles = ['키패드 속 동물', '나는 무엇일까요?', '화살표 격자'];
const colors = ['mint', 'peach', 'lilac'];
const collection = document.querySelector('#collection');
const detail = document.querySelector('#detail');
const heading = document.querySelector('#question-title');

function showPage(moveFocus) {
  const match = /^#quiz-([1-3])$/.exec(location.hash);
  collection.hidden = Boolean(match);
  detail.hidden = !match;
  if (match) {
    const number = Number(match[1]);
    detail.className = colors[number - 1];
    heading.textContent = titles[number - 1];
    document.querySelector('#quiz-label').textContent = '퀴즈 ' + number;
    document.querySelectorAll('.content').forEach((part, index) => {
      part.hidden = index !== number - 1;
    });
  }
  document.title = match ? heading.textContent + ' · 퍼즐룸' : '퍼즐룸 · 두뇌 퀴즈';
  if (moveFocus) {
    (match ? heading : document.querySelector('#home-title')).focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

window.addEventListener('hashchange', () => showPage(true));
showPage(false);
