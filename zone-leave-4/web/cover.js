// cover: the 20 s ring + the four checks; everything important inside y 330-1620 (3:4 grid)
window.drawCover = () => {
  const c = document.getElementById('c').getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0);
  darkBg(c); phoneGlow(c, 540, 1000, 800, .35);
  window.NO_HOOK = false; zTitle(c, [['Test your website', '#fff'], ['in 20 seconds', Z.pink]], 470, 1, 104);
  ring(c, 540, 800, 120, 2.6, 1);
  [['1', 'First line says what + where'], ['2', 'One big button on top'], ['3', 'Tap-to-call number'], ['4', 'Fast on mobile data']].forEach(([n, s], i) => {
    const yy = 1030 + i * 105; circle(c, 230, yy, 32); c.fillStyle = Z.pink; c.fill(); zText(c, n, 230, yy + 2, 38, Z.n0, 'center', 700); zText(c, s, 285, yy, 44, Z.text, 'left', 600); });
  rrect(c, 290, 1470, 500, 120, 60); fillStroke(c, Z.pink, 8, Z.n0); zText(c, 'How many yes?', 540, 1531, 56, Z.n0, 'center', 700);
};
