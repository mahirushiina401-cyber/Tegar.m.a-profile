const express = require('express');
const path = require('path');
const app = express();

app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');

// Data default premium - otomatis masuk mode gelap sinematik
let studioProfile = {
  name: "Tegar M. Alamsyah",
  role: "Creative Tech & Web Specialist",
  avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
  bgmUrl: "",
  bio: "Membangun antarmuka web dengan estetika minimalis, presisi tinggi, dan transisi interaktif yang halus.",
  socials: { instagram: "", tiktok: "", whatsapp: "", facebook: "", linkedin: "" }
};

app.get('/', (req, res) => {
  res.render('index', { profile: studioProfile });
});

app.post('/api/admin/update', (req, res) => {
  if (req.body.password !== "shiina123") {
    return res.status(403).json({ success: false, message: 'Password salah!' });
  }
  studioProfile = req.body.data;
  res.json({ success: true });
});

app.listen(3000, () => console.log('Server Studio Premium aktif di port 3000'));
