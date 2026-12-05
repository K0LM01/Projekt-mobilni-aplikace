# ☀️ Solární kalkulátor střechy (AP5PM)

> Mobilní aplikace v **React Native** (Expo + TypeScript) pro rychlý návrh počtu solárních panelů na střechu, porovnání orientace na výšku a na šířku, odhad výkonu a roční výroby a správu historie výpočtů.

---

## 📱 Přehled funkcí

- **☀️ Panel** – nastavení výšky (`cm`), šířky (`cm`) a výkonu (`Wp`) solárního panelu, rychlé předvolby panelů a uložení parametrů do sdíleného stavu aplikace.
- **🏠 Výpočet** – zadání výšky a šířky střechy (`m`), volitelný název návrhu, porovnání orientace na výšku vs. na šířku (90°) s doporučením výhodnější varianty, výpočet počtu panelů, výkonu (`kWp`) a orientačního odhadu roční výroby (`kWh`).
- **🕒 Historie** – trvalé ukládání výpočtů do paměti zařízení přes `AsyncStorage`, souhrn uložených návrhů, mazání jednotlivých záznamů nebo celé historie a opětovné načtení výpočtu zpět do kalkulačky.

---

## 🛠️ Použité technologie

| Oblast            | Technologie / knihovna                                 | Účel v aplikaci                               |
| :---------------- | :----------------------------------------------------- | :-------------------------------------------- |
| Základ & UI       | React Native, Expo, Expo Router                        | Mobilní aplikace a navigace mezi 3 taby       |
| Typování          | TypeScript                                             | Bezpečná práce s datovými strukturami a stavy |
| Ukládání dat      | `@react-native-async-storage/async-storage`            | Trvalé uložení historie výpočtů v zařízení    |
| Vzhled & ovládání | `@expo/vector-icons`, `react-native-safe-area-context` | Ikony v tab baru a bezpečné odsazení displeje |

---

## 🚀 Spuštění a sestavení APK

### 1. Instalace závislostí

V kořenové složce projektu spusť:

```bash
npm install
```

### 2. Spuštění vývojového serveru

```bash
npx expo start
```

Aplikaci lze otevřít v aplikaci **Expo Go** (na telefonu nebo v emulátoru).

### 3. Sestavení Android APK

Přes **EAS Build** (s nastaveným `buildType: "apk"` v `eas.json` pro vybraný profil):

```bash
eas build -p android --profile preview
```

Po dokončení buildu lze stáhnout výsledný soubor `.apk` a nainstalovat ho na zařízení s Androidem.

---

## 👥 Členové týmu a rozdělení práce

### **Šafařík Dominik**

- **Základ aplikace a navigace:** Založení projektu, základní rozložení (`_layout`) a spodní navigační lišta (`tabs` – Panel, Výpočet, Historie).
- **Správa dat:** Příprava globálního stavu a ukládání dat do paměti (`SolarContext`).
- **Vstupní formulář a jádro výpočtu:** Tvorba formuláře pro zadání parametrů panelu (`index.tsx`) včetně validace podmínek, základní stylování a propojení dat se základní verzí kalkulačky (`calculator.tsx`) a ukládáním do historie.
- **Ladění UI a příprava APK buildu:** Oprava scrollování (`ScrollView`) na obrazovce výpočtů, přidání `SafeArea`, nastavení ikony a úprava obrázků, tvorba dokumentace (`README.md`) a konfigurace pro sestavení Android APK (`eas.json`, `app.json`, `package-lock.json`).

### **Holub Jan**

- **Záložka Historie:** Kompletní implementace obrazovky historie výpočtů včetně mazání jednotlivých položek i celé historie.
- **Rozšíření kalkulačky:** Přidání rychlých předvoleb solárních panelů, pojmenování jednotlivých výpočtů, volby orientace panelů a odhadu roční výroby.
- **Propojení historie s kalkulačkou:** Zprovoznění načítání uložených záznamů zpět do kalkulačky a zobrazení souhrnu historie.
