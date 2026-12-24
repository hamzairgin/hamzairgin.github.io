# RGN — kişisel site

Saf HTML/CSS/JS, derleme yok. Tüm içerik `data.js` içinde.

- `profile` — bio, odak alanları, öne çıkanlar
- `games` — `status: "live" | "dev"`, `url`, `embed`
- `projects` — `category` değerlerinden filtreler otomatik oluşur
- `notes` — `date` (YYYY-MM-DD), `title`, `body: [paragraflar]`
- `contact` — bağlantılar

Yeni öğe = ilgili diziye bir nesne eklemek. Rotalar: `#hakkimda #oyunlar #projeler #notlar #iletisim`.

Yerel önizleme: `python -m http.server`
