// cover: frame 3.9 s (handshake at the other garage, BOOKED stamp) + title, all inside y 330-1620 (3:4 grid)
window.drawCover = () => {
  window.NO_HOOK = true; renderFrame(Math.round(4.05 * FPS));
  const c = document.getElementById('c').getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0);
  // hide the hook text of the frame and darken a little for the title
  const g = c.createLinearGradient(0, 0, 0, 900); g.addColorStop(0, 'rgba(20,10,30,.35)'); g.addColorStop(1, 'rgba(20,10,30,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 900);
  c.shadowColor = 'rgba(0,0,0,.45)'; c.shadowBlur = 20; c.shadowOffsetY = 6;
  text(c, 'He asked you.', 540, 420, 112, '#fff', INK, 18, 'Poppins', 700);
  c.font = '700 112px Poppins'; const w1 = c.measureText('He booked ').width, w2 = c.measureText('them.').width, x0 = 540 - (w1 + w2) / 2;
  text(c, 'He booked', x0 + c.measureText('He booked').width / 2, 560, 112, '#fff', INK, 18, 'Poppins', 700);
  text(c, 'them.', x0 + w1 + w2 / 2, 560, 112, YEL, INK, 18, 'Poppins', 700);
  c.shadowColor = 'transparent';
  rrect(c, 330, 1480, 420, 120, 60); fillStroke(c, PINK, 10); text(c, "Here's why", 540, 1540, 66, '#fff', INK, 0, 'Poppins', 700);
};
