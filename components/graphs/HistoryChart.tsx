import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import {
  LineChart,
  Grid,
  XAxis,
  YAxis,
} from "react-native-svg-charts";
import * as scale from "d3-scale";
import { useSelector } from "react-redux";

const PRESETS = [
  { key: "1h", label: "Last 1h", fromOffsetMs: 60 * 60 * 1000, toOffsetMs: 0 },
  { key: "1d", label: "Last 1d", fromOffsetMs: 24 * 60 * 60 * 1000, toOffsetMs: 0 },
  { key: "3d", label: "Last 3d", fromOffsetMs: 3 * 24 * 60 * 60 * 1000, toOffsetMs: 0 },
  { key: "7d", label: "Last 7d", fromOffsetMs: 7 * 24 * 60 * 60 * 1000, toOffsetMs: 0 },
];

const HistoryChart = () => {
  const sensorLogs = useSelector((state: any) => state.devices.sensorLogs);
  const [activePreset, setActivePreset] = useState("1d");

  const selectedDeviceId = "device-001"; // 👈 Hardcoded or dynamic

// Step 1: Parse + Filter by deviceId
const parsedData = useMemo(() => {
  return sensorLogs
    ?.filter((d: any) => d.deviceId === selectedDeviceId) // ✅ device-specific
    .map((d: any) => ({
      time: new Date(d.timestamp),
      temperature: d.temperature,
      humidity: d.humidity,
    }))
    .filter((d: any) => !isNaN(d.time))
    .sort((a: any, b: any) => a.time.getTime() - b.time.getTime());
}, [sensorLogs, selectedDeviceId]);

// Step 2: Time range presets
const { fromMs, toMs } = useMemo(() => {
  const preset = PRESETS.find((p) => p.key === activePreset) || PRESETS[1];
  return { fromMs: preset.fromOffsetMs, toMs: preset.toOffsetMs };
}, [activePreset]);

// Step 3: Filter by time window
const filteredData = useMemo(() => {
  const now = Date.now();
  const startTime = now - fromMs;
  const endTime = now - toMs;

  return (
    parsedData?.filter((d: any) => {
      const t = d.time.getTime();
      return t >= startTime && t <= endTime;
    }) || []
  );
}, [parsedData, fromMs, toMs]);

// Step 4: Prepare chart data
const temperatureData = useMemo(() => {
  return filteredData.map((d: any) => ({
    x: d.time,
    y: d.temperature,
  }));
}, [filteredData]);

const humidityData = useMemo(() => {
  return filteredData.map((d: any) => ({
    x: d.time,
    y: d.humidity,
  }));
}, [filteredData]);




const xAxisData = filteredData.map((d: any) =>
  d.time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: true })
);
console.log("Filtered Data:", filteredData);



console.log("Temp Data:", temperatureData);
console.log("Humidity Data:", humidityData);

  return (
    <View style={styles.container}>
      <ScrollView horizontal style={styles.presetContainer}>
        {PRESETS.map((p) => (
          <TouchableOpacity
            key={p.key}
            onPress={() => setActivePreset(p.key)}
            style={[
              styles.presetButton,
              activePreset === p.key && styles.presetButtonActive,
            ]}
          >
            <Text
              style={[
                styles.presetButtonText,
                activePreset === p.key && styles.presetButtonTextActive,
              ]}
            >
              {p.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <View style={styles.card}>
        <Text style={styles.chartTitle}>
          {PRESETS.find((p) => p.key === activePreset)?.label} History
        </Text>
        <View style={styles.chartRow}>
          <YAxis
            data={[...temperatureData, ...humidityData]}
            contentInset={{ top: 20, bottom: 20 }}
            svg={{ fontSize: 10, fill: "gray" }}
            numberOfTicks={5}
          />
          <View style={styles.chart}>
            <LineChart
              style={StyleSheet.absoluteFill}
              data={temperatureData}
              svg={{ stroke: "red", strokeWidth: 2 }}
              contentInset={{ top: 20, bottom: 20 }}
            >
              <Grid />
            </LineChart>
            <LineChart
              style={StyleSheet.absoluteFill}
              data={humidityData}
              svg={{ stroke: "blue", strokeWidth: 2 }}
              contentInset={{ top: 20, bottom: 20 }}
            />
            <XAxis
              style={{ marginTop: 10 }}
              data={xAxisData}
              formatLabel={(value, index) => xAxisData[index] || ""}
              scale={scale.scaleBand}
              svg={{ fontSize: 8, fill: "gray" }}
            />
          </View>
        </View>
      </View>
    </View>
  );
};

export default HistoryChart;

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#fff",
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
    alignSelf: "center",
    color: "#333",
  },
  presetContainer: {
    marginBottom: 16,
    flexDirection: "row",
  },
  presetButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#ccc",
    marginRight: 8,
  },
  presetButtonActive: {
    backgroundColor: "#2563eb",
    borderColor: "#2563eb",
  },
  presetButtonText: {
    fontSize: 12,
    color: "#333",
  },
  presetButtonTextActive: {
    color: "#fff",
  },
  chartRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    height: 200,
  },
  chart: {
    flex: 1,
    marginLeft: 8,
  },
  card: {
    backgroundColor: "#f9f9f9",
    borderRadius: 12,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
});
