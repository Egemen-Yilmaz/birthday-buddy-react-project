# 🎂 Birthday Buddy - React Redux Project

Bu proje, React ve Redux Toolkit kullanılarak geliştirilmiş bir doğum günü takip uygulamasıdır. Kullanıcıların yaklaşan doğum günlerini görmesini, listeden kişi silmesini veya listeyi tamamen temizlemesini sağlar.

## 🚀 Özellikler

* **Global State Yönetimi:** Redux Toolkit kullanılarak merkezi bir veri yönetimi sağlandı.
* **Kalıcı Veri (Persistence):** `LocalStorage` entegrasyonu sayesinde sayfa yenilense bile veriler kaybolmaz.
* **Dinamik Listeleme:** Mevcut doğum günü sayısı otomatik olarak güncellenir.
* **Responsive Tasarım:** Figma tasarımına sadık kalınarak, mobil uyumlu bir arayüz geliştirildi.
* **Modern CSS:** Stil çakışmalarını önlemek için **CSS Modules** kullanıldı.

## 🛠️ Kullanılan Teknolojiler

* **React** (Vite ile hızlı kurulum)
* **Redux Toolkit** (State yönetimi)
* **React-Redux** (React bileşenleri ile Redux bağlantısı)
* **CSS Modules** (Scoped styling)
* **LocalStorage API** (Veri saklama)

## 📁 Proje Yapısı

```text
src/
├── components/        # UI Bileşenleri (List, Person)
├── features/          # Redux Logic (Slices)
├── store/             # Redux Store yapılandırması
├── data.js            # Başlangıç verileri
└── App.jsx            # Ana uygulama

```

## 💻 Kurulum

Projeyi yerel bilgisayarınızda çalıştırmak için şu adımları izleyin:

1. Depoyu klonlayın:
```bash
git clone https://github.com/kullanici-adin/birthday-buddy.git

```


2. Proje klasörüne gidin:
```bash
cd birthday-buddy

```


3. Gerekli paketleri yükleyin:
```bash
npm install

```


4. Uygulamayı başlatın:
```bash
npm run dev

```

---

### 📝 Öğrendiklerim

Bu proje sürecinde **Redux Toolkit** kullanarak state yönetimini, `useSelector` ve `useDispatch` hook'larının kullanımını ve verilerin tarayıcı hafızasında nasıl saklanacağını pekiştirdim.
