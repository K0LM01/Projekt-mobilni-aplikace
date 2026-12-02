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
npm install

### 2. Spuštění vývojového serveru

npx expo start
Aplikaci lze otevřít v aplikaci **Expo Go** (na telefonu nebo v emulátoru).

### 3. Sestavení Android APK

Přes **EAS Build** (s nastaveným `buildType: "apk"` v `eas.json` pro vybraný profil):
eas build -p android --profile preview
Po dokončení buildu lze stáhnout výsledný soubor `.apk` a nainstalovat ho na zařízení s Androidem.

---

## 👥 Členové týmu

- **Šafařík Dominik**
- **Holub Jan**
