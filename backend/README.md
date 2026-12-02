# Kampüs Etkinlikleri — Backend API (Sprint 7)

Express.js kullanılarak geliştirilmiş Kampüs Etkinlikleri REST API sunucusu.

## Kurulum ve Çalıştırma

```bash
# Backend klasörüne geçin.
cd backend

# Bağımlılıkları yükleyin.
npm install

# Geliştirici sunucusunu başlatın. (PORT=3000)
npm run dev
Yöntem (Method),Adres (Endpoint),Amaç,Başarılı Durum,Hata Durumu,Durum
GET,/health,Sunucu sağlık kontrolü,200 OK,-,Aktif
GET,/events,Etkinlik listesini getirir,200 OK,-,Aktif
GET,/events/:id,Tek bir etkinlik detayını getirir,200 OK,404 Not Found,Aktif
POST,/events,Yeni etkinlik ekler,201 Created,400 Bad Request,Aktif
PATCH,/events/:id,Etkinlik günceller,200 OK,400 / 404,Sprint 9
DELETE,/events/:id,Etkinlik siler,204 No Content,404 Not Found,Sprint 9
```

| Method   | Endpoint                    | Açıklama                                                         | Durum     |
| :------- | :-------------------------- | :--------------------------------------------------------------- | :-------- |
| `GET`    | `/health`                   | Sunucu ve öğrenci durumu (`200`)                                 | çalışıyor |
| `GET`    | `/events`                   | Tüm etkinlikleri tarihe göre listeler (`200`)                    | çalışıyor |
| `GET`    | `/events?search=&category=` | Başlıkta arama ve kategoriye göre filtreleme (`200`)             | çalışıyor |
| `GET`    | `/events/upcoming`          | Bugün ve sonrası yaklaşan etkinlikler (`200`)                    | çalışıyor |
| `GET`    | `/events/:id`               | Tekil etkinlik detayı (`200`, `404`)                             | çalışıyor |
| `POST`   | `/events`                   | Yeni etkinlik oluşturur, tarih `GG-AA-YYYY` (`201`, `400`)       | çalışıyor |
| `PATCH`  | `/events/:id`               | Etkinliğin gönderilen alanlarını günceller (`200`, `400`, `404`) | çalışıyor |
| `DELETE` | `/events/:id`               | Etkinliği siler (`204`, `404`)                                   | çalışıyor |
