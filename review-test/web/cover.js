// cover: frame 1.5 s (owner + review card) without the frame title, own title + pill inside y 330-1620
window.drawCover = () => {
  window.NO_HOOK = true; renderFrame(Math.round(1.5 * FPS));
  const c = document.getElementById('c').getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0);
  const g = c.createLinearGradient(0, 200, 0, 760); g.addColorStop(0, 'rgba(11,12,13,.6)'); g.addColorStop(1, 'rgba(11,12,13,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 760);
  window.NO_HOOK = false; zTitle(c, [['So few', '#fff'], ['reviews?', Z.pink]], 420, 1, 130);
  rrect(c, 300, 1450, 480, 130, 65); fillStroke(c, Z.pink, 8, Z.n0); zText(c, '3 questions', 540, 1516, 62, Z.n0, 'center', 700);
};
