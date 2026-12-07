# 🔴 Pokemon Pinball Machine

A 3D physics-powered pinball arcade game built for **Healthy Games for Kids** — launch **25 Pokéballs** inside a 3D pinball machine with bumpers, slingshots, spinners, saucers, and musical sound effects by jumping in front of your camera!

- **Play Online:** https://funnyone7436.github.io/Pokemon-Pinball-Machine/
- **More Healthy Games:** https://funnyone7436.github.io/HealthyGameMainpage/

---

## 🎮 How to Play

1. **Start the Round**
   - Allow camera access so the game can detect your jumps, then tap or click **▶️ START GAME** to drop **25 Pokéballs** (Poké Ball, Great Ball, Ultra Ball, Master Ball, Premier Ball, and Luxury Ball) into the machine and start the **2:00** timer.
2. **Jump to Launch & Bounce!**
   - **Jump** in front of your webcam or phone camera (`🚀 JUMP DETECTED!`) to send Pokéballs flying upward across the bumpers, drop targets, rollover lanes, and spiral tube.
   - Each bumper hit plays the next synthesized note of a celebration melody via Web Audio (`Tone.js`), and ball collisions award **+50 points**.
3. **Switch Camera Views**
   - Tap **🎥 VIEW** in the top-left to toggle between **Orbiting Sine** and **Center Nodding Sine**.
4. **Beat Your Score**
   - When the 2-minute clock reaches `0:00`, check your **Final Score** and tap **🔄 PLAY AGAIN**.

---

## 🔐 Privacy & Kid-Safe Guarantee

- **100% On-Device Camera Processing:** Jump/pose detection runs locally in your browser via MediaPipe Pose. **No video, photos, or personal data are ever recorded, stored, or uploaded.**
- **Ad-Free & Virus-Free:** No ads, no tracking, no accounts, and no virtual coins or real-money purchases.
- **Open Source:** Families can inspect the full source code on GitHub.

---

## 💻 Run Locally

```bash
npm install
npm run dev
```

- Opens on `http://localhost:42703/Pokemon-Pinball-Machine/` (with LAN/Wi-Fi access enabled for phone testing).
- Build for production: `npm run build`
- Deploy to GitHub Pages: `npm run deploy`
