Aşağıya senin README’ni daha **kurumsal, net ve teknik olarak tutarlı** olacak şekilde düzenlenmiş halini bırakıyorum.
Tekrarlayan alanları sadeleştirdim, bazı kritik teknik notları netleştirdim ve profesyonel dokümantasyon formatına getirdim.

---

# 🚀 Playwright AI Test Automation Framework

**(Cucumber + Playwright + AI Test Generation)**

Bu proje, **Playwright** ile web UI test otomasyonu yapmayı, testleri **Cucumber (Gherkin)** ile yazmayı ve verilen bir “requirement” cümlesinden **AI ile otomatik feature + step definition üretmeyi** hedefleyen modern bir test otomasyon framework’üdür.

> Varsayılan örnek hedef site:
> `https://automationexercise.com/`

---

# 📌 İçindekiler

* [Teknoloji Stack](#-teknoloji-stack)
* [Kurulum](#-kurulum)
* [Environment Konfigürasyonu (.env)](#-environment-konfigürasyonu-env)
* [Proje Yapısı](#-proje-yapısı)
* [Testleri Çalıştırma](#-testleri-çalıştırma)
* [AI ile Test Üretme](#-ai-ile-test-üretme)
* [HTML Rapor Alma](#-html-rapor-alma)
* [Fail Durumunda Screenshot](#-fail-durumunda-screenshot)
* [Sık Karşılaşılan Problemler](#-sık-karşılaşılan-problemler)

---

# 🧱 Teknoloji Stack

* **Node.js** (CommonJS)
* **Playwright**
* **Cucumber** (`@cucumber/cucumber`)
* **Chai** (Assertion Library)
* **dotenv** (Environment yönetimi)
* **Winston** (Logging)
* **cucumber-html-reporter** (HTML Raporlama)
* (Opsiyonel) AI destekli selector iyileştirme (`selfHealing.js`)

---

# ⚙️ Kurulum

## 1️⃣ Repo’yu Klonla

```bash
git clone <REPO_URL>
cd playwright-ai-framework
```

## 2️⃣ Bağımlılıkları Yükle

```bash
npm install
```

## 3️⃣ Playwright Browser Kurulumu

İlk kurulumdan sonra tarayıcıları yüklemek gerekir:

```bash
npx playwright install
```

---

# 🔐 Environment Konfigürasyonu (.env)

Konfigürasyon dosyası:

```
config/.env
```

### Örnek İçerik:

```env
BASE_URL=https://automationexercise.com/
HEADLESS=true
BROWSER=chromium
PARALLEL=2
OPENAI_API_KEY=your_openai_api_key
```

### Açıklamalar

| Değişken         | Açıklama                       |
| ---------------- | ------------------------------ |
| `BASE_URL`       | Test edilecek ana URL          |
| `HEADLESS`       | Tarayıcı görünür mü çalışacak  |
| `BROWSER`        | chromium / firefox / webkit    |
| `PARALLEL`       | Cucumber paralel worker sayısı |
| `OPENAI_API_KEY` | AI test üretimi için zorunlu   |

> ⚠️ `.env` dosyası `.gitignore` içinde olmalıdır.

---

# 📂 Proje Yapısı

```
playwright-ai-framework
├─ config/
│  ├─ .env
│  └─ config.js
├─ scripts/
│  ├─ generateTest.js
│  └─ generateCucumberHtmlReport.js
├─ src/
│  ├─ ai/
│  │  ├─ promptTemplates.js
│  │  └─ testGenerator.js
│  ├─ features/
│  │  └─ *.feature
│  ├─ steps/
│  │  └─ *.js
│  ├─ hooks/
│  │  └─ hooks.js
│  ├─ pages/
│  │  └─ basePage.js
│  ├─ utils/
│  │  ├─ aiHelper.js
│  │  ├─ logger.js
│  │  ├─ selfHealing.js
│  │  └─ testDataFactory.js
├─ reports/
│  ├─ cucumber.json
│  └─ cucumber-report.html
├─ screenshots/
└─ cucumber.js
```

---

## 🔎 Kritik Dosyalar

| Dosya                           | Açıklama                                                |
| ------------------------------- | ------------------------------------------------------- |
| `cucumber.js`                   | Cucumber config (require path, formatter, parallel vs.) |
| `hooks.js`                      | Before/After lifecycle yönetimi                         |
| `testGenerator.js`              | AI test üretim mekanizması                              |
| `aiHelper.js`                   | OpenAI entegrasyonu                                     |
| `generateCucumberHtmlReport.js` | JSON → HTML rapor üretir                                |

---

# ▶️ Testleri Çalıştırma

## Tüm Testleri Çalıştır

```bash
npm test
```

## Paralel Çalıştırma

```bash
npm run parallel
```

> ⚠️ Paralel testlerde aynı kullanıcı/email gibi data çakışmalarına dikkat edilmelidir.

---

# 🤖 AI ile Test Üretme

Requirement cümlesinden otomatik olarak:

* `.feature`
* `step definition`

dosyaları oluşturur.

```bash
npm run generate:test -- "User should login with valid credentials"
```

Oluşan dosyalar:

```
src/features/
src/steps/
```

> Eğer aynı step birden fazla dosyada varsa
> `Multiple step definitions match` hatası alınabilir.

---

# 📊 HTML Rapor Alma

## 1️⃣ Önce Testleri Koş

```bash
npm test
```

## 2️⃣ HTML Raporu Oluştur

```bash
npm run report
```

Rapor konumu:

```
reports/cucumber-report.html
```

---

# 📸 Fail Durumunda Screenshot

Eğer bir senaryo **FAILED** olursa:

* Otomatik screenshot alınır
* `screenshots/` klasörüne kaydedilir
* Cucumber report’a attach edilir

---

# 🛠️ Sık Karşılaşılan Problemler

---

## ❌ Multiple step definitions match

Aynı step birden fazla step dosyasında tanımlıdır.

### Çözüm:

* Eski step dosyalarını sil
* Ya da cucumber require pattern daralt

---

## ❌ Undefined Step

Feature’daki step için step definition yoktur.

### Çözüm:

`src/steps/*.js` altına step tanımı ekleyin.

---

## ❌ Rapor Üretilmiyor

`reports/cucumber.json` oluşmamıştır.

### Çözüm:

```bash
npm test
npm run report
```

---

# 🏗️ Framework Mimarisi

Bu framework:

* Page Object Model destekler
* Hooks ile driver yönetir
* Config merkezlidir
* AI desteklidir
* Raporlama entegredir
* Screenshot capture içerir
* Paralel koşum destekler

---
