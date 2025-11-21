# 📦 部署到 Vercel 的步驟

## 方法一：使用 GitHub + Vercel（推薦）

### 步驟 1：將專案上傳到 GitHub

1. **前往 GitHub 建立新的 Repository**
   - 打開 https://github.com/new
   - 輸入 Repository 名稱（例如：`japanese-quiz-app`）
   - 選擇 **Public** 或 **Private**
   - **不要**勾選 "Add a README file"
   - 點擊 **Create repository**

2. **連接本地專案到 GitHub**

   在專案資料夾中執行以下指令（請替換成您的 GitHub 使用者名稱和 Repository 名稱）：

   ```bash
   git remote add origin https://github.com/您的使用者名稱/japanese-quiz-app.git
   git branch -M main
   git push -u origin main
   ```

   如果系統要求登入，請輸入您的 GitHub 帳號密碼。

### 步驟 2：在 Vercel 部署

1. **前往 Vercel 並登入**
   - 打開 https://vercel.com/
   - 點擊右上角 **Sign Up** 或 **Log In**
   - 建議使用 **GitHub 帳號登入**（這樣連接會更簡單）

2. **匯入 GitHub Repository**
   - 登入後，點擊 **Add New...** → **Project**
   - 點擊 **Import Git Repository**
   - 找到您剛才建立的 `japanese-quiz-app` repository
   - 點擊 **Import**

3. **配置專案設定**
   - **Framework Preset**: Vercel 應該會自動偵測為 **Vite**
   - **Root Directory**: 保持預設（`./`）
   - **Build Command**: `npm run build`（應該已自動填入）
   - **Output Directory**: `dist`（應該已自動填入）
   - **Install Command**: `npm install`（應該已自動填入）

4. **部署**
   - 點擊 **Deploy** 按鈕
   - 等待 2-3 分鐘讓 Vercel 建置和部署
   - 完成後，您會看到 🎉 成功畫面和一個公開連結

5. **取得您的連結**
   - 連結格式類似：`https://your-project-name.vercel.app`
   - 您可以分享這個連結給任何人使用！

---

## 方法二：使用 Vercel CLI（進階）

### 步驟 1：安裝 Vercel CLI

```bash
npm install -g vercel
```

### 步驟 2：登入 Vercel

```bash
vercel login
```

按照提示完成登入。

### 步驟 3：部署

在專案資料夾中執行：

```bash
vercel
```

按照提示操作：
- 選擇 **Set up and deploy**
- 選擇您的 Vercel 帳號
- 確認專案設定
- 等待部署完成

### 步驟 4：生產部署

如果要部署到正式環境：

```bash
vercel --prod
```

---

## 🎯 部署後的功能

部署成功後，您的應用程式將擁有：

✅ 全功能的日文單字測驗
✅ 語音播放功能
✅ 響應式設計（手機、平板、電腦都能用）
✅ 自動 HTTPS
✅ 全球 CDN 加速
✅ 自動更新（每次推送到 GitHub 都會自動重新部署）

---

## 📝 重要提醒

1. **環境變數**：目前專案不需要環境變數，可以直接部署
2. **自動部署**：每次推送到 GitHub，Vercel 會自動重新部署
3. **自訂域名**：可以在 Vercel 專案設定中綁定自己的域名
4. **免費額度**：Vercel 免費方案對個人專案已經非常足夠

---

## 🆘 需要幫助？

如果遇到問題，請檢查：

- GitHub Repository 是否成功建立
- Vercel 是否有權限存取您的 GitHub Repository
- 建置日誌（Build Logs）中是否有錯誤訊息

祝您部署順利！🚀
