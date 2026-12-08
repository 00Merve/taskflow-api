# TaskFlow

**TaskFlow**, **Node.js** ve **Express.js** ile geliştirilmiş bir Görev ve Proje Yönetim Sistemi REST API projesidir. Görevler üzerinde temel **CRUD** (ekleme, listeleme, detay görüntüleme, güncelleme, silme) işlemlerini destekler, verileri JSON dosyasında tutar ve gelen istekleri `logger` middleware ile loglar.

## Teknik Altyapı ve Özellikler

* **Çalışma Ortamı ve Framework:** Node.js & Express.js
* **Mimari Yapı:** Route, controller, middleware ve veri katmanlarının ayrımı
* **Veri Yönetimi:** JSON tabanlı görev verisi (`tasks.json`)
* **Middleware:** İstek metodu, endpoint ve zaman damgasını kaydeden `logger` middleware
* **Test:** Temel CRUD uç noktaları Postman üzerinden test edildi

## Proje Yapısı

```text
node.js/
├── src/
│   ├── controllers/
│   │   └── taskController.js
│   ├── data/
│   │   └── tasks.json
│   ├── middlewares/
│   │   └── logger.js
│   └── routes/
│       └── taskRoutes.js
├── app.js
├── package.json
└── README.md
```

## Kurulum ve Çalıştırma

1. Projeyi bilgisayarınıza indirin veya klonlayın:

```bash
git clone <REPO_URL>
cd node.js
```

2. Gerekli bağımlılıkları yükleyin:

```bash
npm install
```

3. Sunucuyu başlatın:

```bash
node app.js
```

Sunucu `http://localhost:3000` adresinde çalışmaya başlar.

## API Uçları (Endpoints)

| Metot | Uç Nokta (Endpoint) | Açıklama |
| :--- | :--- | :--- |
| `GET` | `/tasks` | Tüm görevleri listeler |
| `GET` | `/tasks/:id` | Belirtilen ID'ye sahip görevin detayını getirir |
| `POST` | `/tasks` | Yeni görev oluşturur |
| `PUT` / `PATCH` | `/tasks/:id` | Mevcut görevi günceller |
| `DELETE` | `/tasks/:id` | Belirtilen ID'deki görevi siler |

## Test ve Doğrulama

Sunucu `http://localhost:3000` üzerinde başlatıldıktan sonra CRUD uç noktaları **Postman** ile test edilmiş ve terminaldeki `logger` çıktıları doğrulanmıştır.