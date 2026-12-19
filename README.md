# plc-connect

**[Canlı demoyu aç](https://ayca-plc-demo.netlify.app)**

React ve TypeScript ile geliştirilen bu uygulama, PLC bağlantısını tarayıcıda simüle eder. Gerçek bir PLC’ye ağ isteği göndermez.

## Gereksinimler

Node.js ve npm kurulu olmalıdır. `package-lock.json` dosyasındaki Vite 8.4.4, Node.js 20 serisinde 20.19.0 ve üzerini veya 22.12.0 ve sonraki sürümleri destekler (`^20.19.0 || >=22.12.0`).

## Başka bir bilgisayarda çalıştırma

1. GitHub’da proje sayfasından **Code → Download ZIP** seçeneğiyle projeyi indirin.
2. ZIP dosyasını çıkarın.
3. Çıkarılan dosyalar arasında `package.json` dosyasının bulunduğu klasörde terminal açın.
4. Bağımlılıkları kurmak için `npm ci` çalıştırın.
5. Geliştirme sunucusunu başlatmak için `npm run dev` çalıştırın.
6. Terminalde **Local** satırında görünen adresi tarayıcıda açın.

## Deneme örnekleri

| İşlem | Beklenen sonuç |
| --- | --- |
| `192.168.1.166` girip **Bağlan**’a basın. | Yaklaşık 600 ms sonra “PLC çevrimiçi · 192.168.1.166” görünür. |
| Çevrimiçiyken **Bağlantıyı kes**’e basın. | “Bağlı değil” görünür. Adres kutuda kalır ve yeniden düzenlenebilir. |
| `192.168.1.100` girip **Bağlan**’a basın. | “Bağlantı başarısız: 192.168.1.100 yanıt vermiyor” görünür. |
| `256.1.1.1` girin. | İlk bölüm 255’i aştığı için **Bağlan** düğmesi pasif kalır. |

## Proje kontrolleri

- `npm run build` TypeScript kontrolünü yapar ve üretim dosyalarını `dist` klasörüne yazar.
- `npm run lint` kodu Oxlint ile denetler.
