import { useRouter } from "expo-router";
import {
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CalculationRecord, useSolar } from "../../../context/SolarContext";

export default function HistoryScreen() {
  const router = useRouter();
  const { history, deleteFromHistory, clearHistory, loadRecordIntoCalculator } =
    useSolar();

  const totalHistoryWp = history.reduce(
    (sum, item) => sum + item.totalPowerWp,
    0,
  );
  const totalHistoryKw = Number((totalHistoryWp / 1000).toFixed(2));

  const handleDeleteOne = async (id: string) => {
    await deleteFromHistory(id);
  };

  const handleClearAll = async () => {
    await clearHistory();
  };

  const handleLoadRecord = (item: CalculationRecord) => {
    loadRecordIntoCalculator(item);
    router.push("/(tabs)/calculator");
  };

  const renderItem = ({ item }: { item: CalculationRecord }) => {
    const powerKw = Number((item.totalPowerWp / 1000).toFixed(2));

    return (
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.8}
        onPress={() => handleLoadRecord(item)}
      >
        <View style={styles.cardHeader}>
          <Text style={styles.title}>{item.title || "Výpočet střechy"}</Text>
          <TouchableOpacity
            onPress={(e) => {
              e.stopPropagation();
              handleDeleteOne(item.id);
            }}
            hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          >
            <Text style={styles.deleteText}>Smazat</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.date}>{item.createdAt}</Text>

        <Text style={styles.mainResult}>
          {item.panelCount} panelů • {powerKw} kWp
        </Text>
        <Text style={styles.details}>
          Střecha: {item.roofHeight} × {item.roofWidth} m
        </Text>
        <Text style={styles.details}>
          Panel: {item.panelParams.heightCm} × {item.panelParams.widthCm} cm (
          {item.panelParams.powerWp} Wp)
        </Text>

        <Text style={styles.loadHint}>Klepnutím načteš do kalkulačky</Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.container}>
        <View style={styles.topBar}>
          <Text style={styles.heading}>Historie výpočtů</Text>
          {history.length > 0 && (
            <TouchableOpacity
              onPress={handleClearAll}
              hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
            >
              <Text style={styles.clearAllText}>Smazat vše</Text>
            </TouchableOpacity>
          )}
        </View>

        {history.length > 0 && (
          <View style={styles.summaryBox}>
            <Text style={styles.summaryLabel}>
              Souhrn uložených návrhů ({history.length}):
            </Text>
            <Text style={styles.summaryValue}>{totalHistoryKw} kWp celkem</Text>
          </View>
        )}

        {history.length === 0 ? (
          <Text style={styles.emptyText}>
            Zatím tu nemáš žádné uložené výpočty. Zadej střechu ve druhém tabu a
            výpočet ulož.
          </Text>
        ) : (
          <FlatList
            data={history}
            keyExtractor={(item) => item.id}
            renderItem={renderItem}
            contentContainerStyle={styles.listContent}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f8fafc",
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  heading: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#0f172a",
  },
  clearAllText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#dc2626",
  },
  summaryBox: {
    backgroundColor: "#fef3c7",
    borderWidth: 1,
    borderColor: "#fcd34d",
    borderRadius: 10,
    padding: 12,
    marginBottom: 14,
  },
  summaryLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#92400e",
  },
  summaryValue: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#78350f",
    marginTop: 2,
  },
  emptyText: {
    fontSize: 15,
    color: "#64748b",
    lineHeight: 22,
  },
  listContent: {
    paddingBottom: 24,
  },
  card: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    borderRadius: 10,
    padding: 14,
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0f172a",
    flex: 1,
  },
  date: {
    fontSize: 12,
    color: "#64748b",
    marginTop: 2,
    marginBottom: 6,
  },
  deleteText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#dc2626",
  },
  mainResult: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#0f172a",
    marginBottom: 6,
  },
  details: {
    fontSize: 14,
    color: "#334155",
    marginTop: 2,
  },
  loadHint: {
    fontSize: 12,
    fontWeight: "600",
    color: "#d97706",
    marginTop: 8,
  },
  safeArea: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
});
