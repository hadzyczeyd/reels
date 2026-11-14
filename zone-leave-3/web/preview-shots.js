// two look-test frames for ep. 3 in the z-one.dev theme (not the final shot list; that waits for the voiceover)
const SHOTS = [];
SHOTS.push({ start: 0, end: 2.5, tr: 'cut', draw(ctx, lt, t) {
  const cam = { x: 540, y: 900, z: 1.08 };
  nightRoom(ctx, cam, t); applyCam(ctx, cam, 1);
  bed(ctx, 540, 1180, 1.05);
  stickLit(ctx, { cols: GUY_Z.cols, hat: 'none', belt: false, x: 540, y: 1180, s: 560, legs: { L: [.42, -.25], R: [.42, -.25] },
    arms: { L: { ik: [-.035, -.43], bend: -1 }, R: { ik: [.045, -.43], bend: 1 } }, face: { eyes: 'half', look: [0, .6], mouth: 'flat', browAng: -.2 }, shadow: false });
  phoneGlow(ctx, 545, 940, 380);
  drawPhone(ctx, 543, 1180 - .44 * 560, 78, 134, -.05, (c, x, y, w, h) => callUsSite(c, x, y, w, h), 1);
  bed(ctx, 540, 1180, 1.05, true);
  // hook text in the theme: white Geist, pink accent word
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.font = '700 96px Geist'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.lineWidth = 14; ctx.strokeStyle = Z.n0; ctx.strokeText('Closes at 4.', 540, 560); ctx.fillStyle = '#fff'; ctx.fillText('Closes at 4.', 540, 560);
  ctx.strokeText("They don't.", 540, 670); ctx.fillStyle = Z.pink; ctx.fillText("They don't.", 540, 670); ctx.restore();
} });
SHOTS.push({ start: 2.5, end: 5.0, tr: 'cut', draw(ctx, lt, t) {
  ctx.fillStyle = Z.n1; ctx.fillRect(0, 0, W, H); dotGrid(ctx, 24, 24, W, H, Z.n3);
  phoneGlow(ctx, 540, 760, 700, .6);
  drawPhone(ctx, 540, 720, 600, 1060, 0, (c, x, y, w, h) => slotsScreen(c, x, y, w, h, 1), .4);
} });
