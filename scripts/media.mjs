import fs from "node:fs";
import { chromium } from "playwright-core";
// Original synthesized reed melody over a two-tone drum pulse.
const rate = 22050,
  beat = 0.52,
  notes = [
    0, 2, 4, 7, 9, 7, 4, 2, 4, 7, 9, 12, 9, 7, 4, 2, 0, 2, 4, 7, 4, 2, 0, 0,
  ],
  samples = Math.floor(rate * beat * notes.length),
  wav = Buffer.alloc(44 + samples * 2);
wav.write("RIFF");
wav.writeUInt32LE(wav.length - 8, 4);
wav.write("WAVEfmt ", 8);
wav.writeUInt32LE(16, 16);
wav.writeUInt16LE(1, 20);
wav.writeUInt16LE(1, 22);
wav.writeUInt32LE(rate, 24);
wav.writeUInt32LE(rate * 2, 28);
wav.writeUInt16LE(2, 32);
wav.writeUInt16LE(16, 34);
wav.write("data", 36);
wav.writeUInt32LE(samples * 2, 40);
let phase = 0;
for (let i = 0; i < samples; i++) {
  let t = i / rate,
    n = Math.floor(t / beat),
    b = t % beat,
    env = Math.min(1, b / 0.05, (beat - b) / 0.1),
    f = 246.94 * 2 ** (notes[n] / 12);
  phase += (2 * Math.PI * f * (1 + 0.004 * Math.sin(30 * t))) / rate;
  let reed =
    Math.sin(phase) +
    0.4 * Math.sin(2 * phase) +
    0.23 * Math.sin(3 * phase) +
    0.12 * Math.sin(5 * phase);
  let drum = Math.exp(-18 * b) * Math.sin(2 * Math.PI * (n % 2 ? 133 : 81) * b);
  wav.writeInt16LE(Math.round(8500 * env * reed + 3200 * drum), 44 + 2 * i);
}
fs.writeFileSync("public/music.wav", wav);
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  const p = await browser.newPage();
  await p.goto("http://127.0.0.1:5173", { waitUntil: "domcontentloaded" });
  const media = await p.evaluate(async () => {
    let canvas = document.createElement("canvas");
    canvas.width = 960;
    canvas.height = 540;
    let ctx = canvas.getContext("2d");
    let imgs = await Promise.all(
      ["cover", "ganesh", "gallery0", "gallery2"].map(async (n) => {
        let i = new Image();
        i.src = "/art/" + n + ".jpg";
        await i.decode();
        return i;
      }),
    );
    let slides = [
      "शुभविवाह आमंत्रण",
      "॥ श्री गणेशाय नमः ॥",
      "सस्नेह निमंत्रण",
      "आपल्या आगमनाच्या प्रतीक्षेत",
    ];
    function draw(t) {
      let ix = Math.min(3, Math.floor(t / 2));
      ctx.drawImage(imgs[ix], 0, 0, 960, 540);
      ctx.fillStyle = "rgba(52,4,19,.67)";
      ctx.fillRect(0, 0, 960, 540);
      ctx.strokeStyle = "#cfaa67";
      ctx.strokeRect(12, 12, 936, 516);
      ctx.font = '54px "Nirmala UI"';
      ctx.fillStyle = "#ffde94";
      ctx.textAlign = "center";
      ctx.fillText(slides[ix], 480, 284);
    }
    draw(0);
    const poster = canvas.toDataURL("image/jpeg");
    let stream = canvas.captureStream(12),
      rec = new MediaRecorder(stream, { mimeType: "video/webm;codecs=vp8" }),
      chunks = [];
    let done = new Promise((ok) => {
      rec.ondataavailable = (e) => chunks.push(e.data);
      rec.onstop = () => {
        let r = new FileReader();
        r.onload = () => ok(r.result);
        r.readAsDataURL(new Blob(chunks));
      };
    });
    rec.start();
    let start = performance.now();
    await new Promise((ok) => {
      let timer = setInterval(() => {
        let t = (performance.now() - start) / 1000;
        draw(t);
        if (t >= 8) {
          clearInterval(timer);
          rec.stop();
          ok();
        }
      }, 80);
    });
    return { poster, video: await done };
  });
  for (const [file, data] of [
    ["poster.jpg", media.poster],
    ["invitation.webm", media.video],
  ])
    fs.writeFileSync(
      "public/" + file,
      Buffer.from(data.split(",")[1], "base64"),
    );
} finally {
  await browser.close();
}
