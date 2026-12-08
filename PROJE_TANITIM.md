# TaskFlow — Proje Tanıtım Dokümanı

## 1. Projenin Amacı
**TaskFlow**, Node.js ve Express.js eğitiminde kazanılan temel backend geliştirme, routing, middleware ve REST API tasarım yetkinliklerini uygulamalı olarak ortaya koymak amacıyla geliştirilmiş bir **Görev ve Proje Yönetim Sistemi API** projesidir. Amaç, yazılım ekipleri için görev ve sorumluluk takibini RESTful uç noktalar üzerinden düzenli ve izlenebilir şekilde sağlamaktır.

## 2. Proje Senaryosu
Bir yazılım geliştirme ekibi; projeler kapsamındaki görevlerin oluşturulmasını, ilgili ekip üyelerine atanmasını, durumlarının izlenmesini ve önceliklendirilmesini tek bir merkezi API üzerinden yönetmek istemektedir. **TaskFlow**, ekip içindeki iş akışını sadeleştirmek için görev kayıtlarını yöneten ve gelen her API isteğini kayıt altına alan temel bir backend servisi sunar.

## 3. Temel Sistem Özellikleri (Zorunlu Kapsam)
* **Görev Yönetimi (CRUD):**
  * Yeni görev ekleme
  * Tüm görevleri listeleme
  * Belirli bir görevin detayını görüntüleme
  * Mevcut görevi güncelleme
  * Görevi sistemden silme
* **Modüler Routing ve Mimari:** Express router ve controller ayrımı ile düzenli istek yönlendirme
* **Temel Middleware (`Logger`):** Tüm API isteklerinin HTTP metodu, istek yolu (`endpoint`) ve zaman damgası ile kaydedilmesi
* **Veri Saklama:** Görev kayıtlarının JSON dosyasında (`tasks.json`) tutulması
* **API Testleri:** Temel CRUD uç noktalarının Postman üzerinden doğrulanması

## 4. Teknik Altyapı
* **Çalışma Ortamı:** Node.js
* **Web Framework:** Express.js
* **Veri Formatı:** JSON
* **Test Aracı:** Postman
