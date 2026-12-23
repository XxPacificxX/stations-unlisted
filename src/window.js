// The picture window: a view of each place, seen through static that clears as you tune in.

class PictureWindow {
  constructor(canvas) {
    this.g = canvas.getContext('2d');
    canvas.width = VIEW_W * 2; canvas.height = VIEW_H * 2;
    this.scene = Object.assign(document.createElement('canvas'), { width: VIEW_W * 2, height: VIEW_H * 2 });
    this.sg = this.scene.getContext('2d'); this.sg.scale(2, 2);
    // Eight frames of soft, even grain. Its overall brightness never changes, so it does not flash.
    this.grain = Array.from({ length: 8 }, () => {
      const c = Object.assign(document.createElement('canvas'), { width: 240, height: 100 }), g = c.getContext('2d'), im = g.createImageData(240, 100);
      for (let i = 0; i < im.data.length; i += 4) { const v = 70 + Math.random() * 105; im.data[i] = v * 1.03; im.data[i + 1] = v * 0.93; im.data[i + 2] = v; im.data[i + 3] = 255; }
      g.putImageData(im, 0, 0); return c;
    });
  }
  draw(on, station, signal, t, calm) {
    const g = this.g, W = VIEW_W * 2, H = VIEW_H * 2;
    if (!on) { g.fillStyle = '#2b1426'; g.fillRect(0, 0, W, H); return; }
    const clear = Math.min(1, signal * 1.08), grain = this.grain[calm ? 0 : Math.floor(t * 11) % 8];
    g.globalAlpha = 1;
    if (station && clear > 0.03) {
      station.view(this.sg, calm ? 20 : t);
      if (clear > 0.97) g.drawImage(this.scene, 0, 0);
      else {
        const torn = (1 - clear) * 90, h = 10;
        for (let y = 0; y < H; y += h) {
          const dx = calm ? 0 : Math.sin(y * 0.05 + t * 3) * torn * Math.sin(y * 0.31 + t * 1.7);
          g.drawImage(this.scene, 0, y, W, h, dx, y, W, h);
          if (dx > 0) g.drawImage(this.scene, 0, y, 1, h, 0, y, dx, h); else if (dx < 0) g.drawImage(this.scene, W - 1, y, 1, h, W + dx, y, -dx, h);
        }
      }
      g.globalAlpha = Math.max(0.05, (1 - clear) ** 0.8);
    }
    g.imageSmoothingEnabled = false;
    g.drawImage(grain, 0, 0, W, H);
    g.imageSmoothingEnabled = true; g.globalAlpha = 1;
  }
}
