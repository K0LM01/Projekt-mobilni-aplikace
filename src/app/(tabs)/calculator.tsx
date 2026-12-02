import { useEffect, useState } from "react";
import {
  Alert,
  Keyboard,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CalculationRecord, useSolar } from "../../../context/SolarContext";

type Orientation = "portrait" | "landscape";

function cleanLoadedTitle(rawTitle?: string): string {
  if (!rawTitle) return "";
  return rawTitle.replace(/\s*\((na výšku|na šířku)\)\s*$/i, "").trim();
}

export default function CalculatorScreen() {
  const { panelParams, addToHistory, draftToLoad, clearDraftToLoad } =
    useSolar();

  const [titleText, setTitleText] = useState("");
  const [roofHeightText, setRoofHeightText] = useState("6");
  const [roofWidthText, setRoofWidthText] = useState("10");
  const [selectedOrientation, setSelectedOrientation] =
    useState<Orientation>("portrait");

  useEffect(() => {
    if (!draftToLoad) return;

    setRoofHeightText(String(draftToLoad.roofHeight));
    setRoofWidthText(String(draftToLoad.roofWidth));
    setTitleText(cleanLoadedTitle(draftToLoad.title));
    clearDraftToLoad();
  }, [draftToLoad, clearDraftToLoad]);

  const roofHeightM = Number(roofHeightText.replace(",", "."));
  const roofWidthM = Number(roofWidthText.replace(",", "."));

  const panelHeightM = panelParams.heightCm / 100;
  const panelWidthM = panelParams.widthCm / 100;

  const validInputs =
    !isNaN(roofHeightM) &&
    roofHeightM > 0 &&
    !isNaN(roofWidthM) &&
    roofWidthM > 0 &&
    panelHeightM > 0 &&
    panelWidthM > 0;

  // Varianta 1: panel na výšku (výška panelu = výška řady, šířka panelu = šířka sloupce)
  const portraitRows = validInputs ? Math.floor(roofHeightM / panelHeightM) : 0;
  const portraitCols = validInputs ? Math.floor(roofWidthM / panelWidthM) : 0;
  const portraitCount = portraitRows * portraitCols;

  // Varianta 2: panel na šířku / otočený o 90° (šířka panelu = výška řady, výška panelu = šířka sloupce)
  const landscapeRows = validInputs ? Math.floor(roofHeightM / panelWidthM) : 0;
  const landscapeCols = validInputs ? Math.floor(roofWidthM / panelHeightM) : 0;
  const landscapeCount = landscapeRows * landscapeCols;

  let recommendationText = "Zadej platné rozměry střechy.";
  if (validInputs) {
    if (portraitCount > landscapeCount) {
      recommendationText = `Lepší je na výšku (+${portraitCount - landscapeCount} panelů)`;
    } else if (landscapeCount > portraitCount) {
      recommendationText = `Lepší je na šířku (+${landscapeCount - portraitCount} panelů)`;
    } else {
      recommendationText = "Obě orientace dávají stejný počet panelů";
    }
  }

  const activeRows =
    selectedOrientation === "portrait" ? portraitRows : landscapeRows;
  const activeCols =
    selectedOrientation === "portrait" ? portraitCols : landscapeCols;
  const panelCount =
    selectedOrientation === "portrait" ? portraitCount : landscapeCount;

  const totalPowerKw = Number(
    ((panelCount * panelParams.powerWp) / 1000).toFixed(2),
  );
  const totalPowerWp = panelCount * panelParams.powerWp;
  const estimatedYearlyKwh = Math.round(totalPowerKw * 1000);

  const handleSaveToHistory = async () => {
    if (!validInputs) {
      Alert.alert(
        "Neplatné rozměry",
        "Zadej prosím kladnou výšku a šířku střechy v metrech.",
      );
      return;
    }

    const trimmedTitle = titleText.trim();
    const orientationLabel =
      selectedOrientation === "portrait" ? "na výšku" : "na šířku";
    const baseTitle =
      trimmedTitle.length > 0 ? trimmedTitle : "Výpočet střechy";

    const record: CalculationRecord = {
      id: String(Date.now()),
      title: `${baseTitle} (${orientationLabel})`,
      createdAt: new Date().toLocaleString("cs-CZ"),
      roofHeight: roofHeightM,
      roofWidth: roofWidthM,
      panelCount,
      totalPowerWp,
      panelParams: { ...panelParams },
    };

    await addToHistory(record);
    Keyboard.dismiss();
    Alert.alert(
      "Uloženo do historie",
      `Výpočet „${record.title}“ byl přidán do historie.`,
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
      >
        <Text style={styles.heading}>Výpočet pro střechu</Text>

        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>Aktuální panel (z Panel):</Text>
          <Text style={styles.infoText}>
            {panelParams.heightCm} × {panelParams.widthCm} cm |{" "}
            {panelParams.powerWp} Wp
          </Text>
        </View>

        <Text style={styles.label}>Název výpočtu (nepovinné)</Text>
        <TextInput
          style={styles.input}
          value={titleText}
          onChangeText={setTitleText}
          placeholder="např. Jižní střecha nebo Garáž"
        />

        <Text style={styles.label}>Výška střechy (m)</Text>
        <TextInput
          style={styles.input}
          value={roofHeightText}
          onChangeText={setRoofHeightText}
          keyboardType="numeric"
          placeholder="např. 6"
        />

        <Text style={styles.label}>Šířka střechy (m)</Text>
        <TextInput
          style={styles.input}
          value={roofWidthText}
          onChangeText={setRoofWidthText}
          keyboardType="numeric"
          placeholder="např. 10"
        />

        <View style={styles.compareBox}>
          <Text style={styles.compareTitle}>Porovnání orientace panelu</Text>
          <Text style={styles.compareRow}>
            Na výšku: <Text style={styles.bold}>{portraitCount} ks</Text> (
            {portraitRows} × {portraitCols})
          </Text>
          <Text style={styles.compareRow}>
            Na šířku (90°): <Text style={styles.bold}>{landscapeCount} ks</Text>{" "}
            ({landscapeRows} × {landscapeCols})
          </Text>
          <Text style={styles.recommendation}>{recommendationText}</Text>

          <View style={styles.switchRow}>
            <TouchableOpacity
              style={[
                styles.switchButton,
                selectedOrientation === "portrait" && styles.switchButtonActive,
              ]}
              onPress={() => setSelectedOrientation("portrait")}
            >
              <Text
                style={[
                  styles.switchText,
                  selectedOrientation === "portrait" && styles.switchTextActive,
                ]}
              >
                Použít na výšku
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.switchButton,
                selectedOrientation === "landscape" &&
                  styles.switchButtonActive,
              ]}
              onPress={() => setSelectedOrientation("landscape")}
            >
              <Text
                style={[
                  styles.switchText,
                  selectedOrientation === "landscape" &&
                    styles.switchTextActive,
                ]}
              >
                Použít na šířku
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.resultBox}>
          <Text style={styles.resultLabel}>
            Vejde se panelů (
            {selectedOrientation === "portrait" ? "na výšku" : "na šířku"}):
          </Text>
          <Text style={styles.resultValue}>
            {panelCount} ks ({activeRows} řad × {activeCols} sloupců)
          </Text>

          <Text style={[styles.resultLabel, { marginTop: 12 }]}>
            Celkový výkon:
          </Text>
          <Text style={styles.resultValue}>{totalPowerKw} kWp</Text>

          <Text style={[styles.resultLabel, { marginTop: 12 }]}>
            Odhad roční výroby (~1 000 kWh / kWp):
          </Text>
          <Text style={styles.resultValue}>
            ~{estimatedYearlyKwh.toLocaleString("cs-CZ")} kWh / rok
          </Text>
        </View>

        <TouchableOpacity style={styles.button} onPress={handleSaveToHistory}>
          <Text style={styles.buttonText}>Uložit výpočet do historie</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#f8fafc",
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 16,
    color: "#0f172a",
  },
  infoBox: {
    backgroundColor: "#fef3c7",
    borderRadius: 8,
    padding: 12,
    marginBottom: 18,
  },
  infoTitle: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#92400e",
  },
  infoText: {
    fontSize: 15,
    color: "#78350f",
    marginTop: 2,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    marginBottom: 6,
    color: "#334155",
  },
  input: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
    marginBottom: 16,
  },
  compareBox: {
    backgroundColor: "#eff6ff",
    borderWidth: 1,
    borderColor: "#bfdbfe",
    borderRadius: 8,
    padding: 14,
    marginBottom: 16,
  },
  compareTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#1e3a8a",
    marginBottom: 6,
  },
  compareRow: {
    fontSize: 14,
    color: "#1e293b",
    marginTop: 2,
  },
  bold: {
    fontWeight: "bold",
  },
  recommendation: {
    fontSize: 13,
    fontWeight: "600",
    color: "#1d4ed8",
    marginTop: 8,
  },
  switchRow: {
    flexDirection: "row",
    gap: 8,
    marginTop: 10,
  },
  switchButton: {
    flex: 1,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#93c5fd",
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  switchButtonActive: {
    backgroundColor: "#2563eb",
    borderColor: "#2563eb",
  },
  switchText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#1e40af",
  },
  switchTextActive: {
    color: "#ffffff",
  },
  resultBox: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 8,
    padding: 16,
    marginTop: 4,
    marginBottom: 16,
  },
  resultLabel: {
    fontSize: 14,
    color: "#64748b",
  },
  resultValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#0f172a",
    marginTop: 2,
  },
  button: {
    backgroundColor: "#f59e0b",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
  },
  safeArea: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
});
