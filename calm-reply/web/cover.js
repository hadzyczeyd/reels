// cover: 23:00, the 1-star review and the calm reply; everything important inside y 330-1620
window.drawCover = () => {
  const c = document.getElementById('c').getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0);
  c.fillStyle = Z.n1; c.fillRect(0, 0, W, H); dotGrid(c, 24, 24, W, H, Z.n3); phoneGlow(c, 540, 1000, 800, .35);
  zTitle(c, [['Angry review', '#fff'], ['at 23:00?', Z.pink]], 450, 1, 110);
  rrect(c, 110, 660, 860, 190, 30); fillStroke(c, Z.n2, 5, Z.n5); stars(c, 160, 715, 18, 1); zText(c, 'Waited 2 hours… Never again.', 160, 790, 44, Z.text, 'left', 500);
  rrect(c, 110, 890, 860, 420, 30); fillStroke(c, Z.n2, 5, Z.pink); zText(c, 'Reply from the owner', 160, 945, 36, Z.pink, 'left', 700);
  zPara(c, 'Thanks for telling us, Emir. Sorry the wait felt long. Your car was ready at 16:40, later than we promised. Call me and I’ll make it right.', 160, 1010, 760, 42, Z.text, 500, 1.3);
  rrect(c, 240, 1440, 600, 130, 65); fillStroke(c, Z.pink, 8, Z.n0); zText(c, 'The calm reply', 540, 1506, 60, Z.n0, 'center', 700);
};
