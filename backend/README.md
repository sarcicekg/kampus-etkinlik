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

| Method   | Endpoint                    | Yetki                | Açıklama                                                                | Durum     |
| :------- | :-------------------------- | :------------------- | :---------------------------------------------------------------------- | :-------- |
| `GET`    | `/health`                   | Açık                 | Sunucu ve öğrenci durumu (`200`)                                        | çalışıyor |
| `POST`   | `/auth/register`            | Açık                 | Yeni kullanıcı kaydı (`201`, `400`, `409`)                              | çalışıyor |
| `POST`   | `/auth/login`               | Açık                 | Giriş yapar ve JWT `token` döndürür (`200`, `401`)                      | çalışıyor |
| `GET`    | `/auth/me`                  | Bearer Token         | Token sahibinin profilini döndürür (`200`, `401`)                       | çalışıyor |
| `GET`    | `/events`                   | Açık                 | Tüm etkinlikleri tarihe göre listeler (`200`)                           | çalışıyor |
| `GET`    | `/events?search=&category=` | Açık                 | Başlıkta arama ve kategoriye göre filtreleme (`200`)                    | çalışıyor |
| `GET`    | `/events/upcoming`          | Açık                 | Bugün ve sonrası yaklaşan etkinlikler (`200`)                           | çalışıyor |
| `GET`    | `/events/:id`               | Açık                 | Tekil etkinlik detayı (`200`, `404`)                                    | çalışıyor |
| `POST`   | `/events`                   | Bearer Token         | Yeni etkinlik oluşturur, `owner` token'dan alınır (`201`, `400`, `401`) | çalışıyor |
| `PATCH`  | `/events/:id`               | Bearer Token (Sahip) | Sadece sahibi etkinliği günceller (`200`, `400`, `401`, `403`, `404`)   | çalışıyor |
| `DELETE` | `/events/:id`               | Bearer Token (Sahip) | Sadece sahibi etkinliği siler (`204`, `401`, `403`, `404`)              | çalışıyor |
