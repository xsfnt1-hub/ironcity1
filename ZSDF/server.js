import express from "express";
import session from "express-session";
import fetch from "node-fetch";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = 3000;

const CLIENT_ID = "1408501854161338419";
const CLIENT_SECRET = "KHKF1_0gnqpO-ePcfdnJUjiLV_bstpYo";
const REDIRECT_URI = "http://localhost:3000/callback";

app.use(session({
  secret: "super-secret-key",
  resave: false,
  saveUninitialized: false,
}));

// ✅ نخلي Express يخدم كل الملفات من مجلد public
app.use(express.static(path.join(__dirname, "public")));

// صفحة تسجيل الدخول
app.get("/loginpage", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// إعادة توجيه لديسكورد
app.get("/login", (req, res) => {
  const url = `https://discord.com/api/oauth2/authorize?client_id=${CLIENT_ID}&redirect_uri=${encodeURIComponent(REDIRECT_URI)}&response_type=code&scope=identify email`;
  res.redirect(url);
});

// استقبال الكود من Discord
app.get("/callback", async (req, res) => {
  const code = req.query.code;
  if (!code) return res.send("حدث خطأ: لا يوجد كود");

  const data = new URLSearchParams({
    client_id: CLIENT_ID,
    client_secret: CLIENT_SECRET,
    grant_type: "authorization_code",
    code,
    redirect_uri: REDIRECT_URI,
  });

  const response = await fetch("https://discord.com/api/oauth2/token", {
    method: "POST",
    body: data,
    headers: { "Content-Type": "application/x-www-form-urlencoded" }
  });

  const tokenData = await response.json();

  const userRes = await fetch("https://discord.com/api/users/@me", {
    headers: { Authorization: `Bearer ${tokenData.access_token}` }
  });

  const user = await userRes.json();
  req.session.user = user;

  // ✅ يوجه للصفحة الرئيسية (main.html داخل public)
  res.redirect("/main.html");
});

// حماية الصفحة الرئيسية
app.get("/", (req, res, next) => {
  if (!req.session.user) return res.redirect("/loginpage");
  res.sendFile(path.join(__dirname, "public", "main.html"));
});

app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));
