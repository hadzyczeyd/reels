// cover: the city at night (shot 2, all windows lit) + title, everything important inside y 330-1620 (3:4 grid)
window.drawCover = () => {
  window.NO_HOOK = true; renderFrame(Math.round(3.4 * FPS));
  const c = document.getElementById('c').getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0);
  const g = c.createLinearGradient(0, 200, 0, 900); g.addColorStop(0, 'rgba(11,12,13,.85)'); g.addColorStop(1, 'rgba(11,12,13,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 900);
  window.NO_HOOK = false; zTitle(c, [['Closes at 4.', '#fff'], ["They don't.", Z.pink]], 400, 1, 128);
  rrect(c, 290, 1440, 500, 130, 65); fillStroke(c, Z.pink, 8, Z.n0); zText(c, "Here's the fix", 540, 1506, 62, Z.n0, 'center', 700);
};
