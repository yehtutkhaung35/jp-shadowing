# Tokyo IT & QA Japanese Shadowing App

A zero-dependency, mobile-first Japanese shadowing web app built specifically for practicing:
- **Sentence ending & grammar fixes** (dropping casual `〜ね`, replacing `〜形になっています`, fixing `い-adjective + だ`, cutting `〜とか`)
- **Daily Japanese office & Hou-Ren-So (報連相)** phrases
- **QA / System Verification & Telecom carrier** terminology (`正常系 / 異常系`, `影響範囲`, `エビデンス`, `デグレード`)
- **AWS, Debugging & AI automation** explanations
- **Polished interview & self-introduction** lines

---

## Features
- **Hands-Free Shadowing & Bus Mode**: Uses your phone's built-in Japanese voice (`ja-JP` Web Speech API) with configurable **Speed**, **Repeat count**, and **Shadow Pause gap**—plus a one-tap **🎧 Bus Mode (Listen Only)** toggle in the bottom player bar that skips long speaking pauses when commuting.
- **Blind Ear Mode**: Blurs Japanese text until tapped so you can train pure listening comprehension.
- **Progress Tracking**: Star priority phrases (`★`) and mark phrases Mastered (`✓`) saved locally in your browser.
- **Offline/Static Ready**: 100% static HTML + JS. Zero backend, zero servers, zero API fees.

---

## How to Deploy on GitHub Pages (Free for Your Phone)

1. **Create a new GitHub repository** (e.g. `jp-shadowing`).
2. **Initialize Git & push** from the `jp-shadowing-app` folder:
   ```powershell
   cd c:\Users\yehtu\Data\CV\jp-shadowing-app
   git init
   git add .
   git commit -m "Add Japanese shadowing app"
   git branch -M main
   git remote add origin https://github.com/<YOUR_USERNAME>/jp-shadowing.git
   git push -u origin main
   ```
3. **Enable GitHub Pages**:
   - Open your repo on GitHub → **Settings** → **Pages**.
   - Under **Build and deployment → Source**, choose **Deploy from a branch**.
   - Select `main` branch and `/ (root)` folder, then click **Save**.
4. **Open on your phone**:
   - Visit `https://<YOUR_USERNAME>.github.io/jp-shadowing/` in Safari (iOS) or Chrome (Android).
   - *(Tip: On iPhone/Android, tap **Share / Menu → Add to Home Screen** so it acts like a real phone app!)*
