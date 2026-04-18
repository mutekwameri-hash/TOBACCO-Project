import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface DataPoint {
  label: string;
  value: number;
}

interface HorizontalBarChartProps {
  data: DataPoint[];
  color?: string;
  isDarkMode?: boolean;
}

export default function HorizontalBarChart({ data, color = '#63B3ED', isDarkMode = true }: HorizontalBarChartProps) {
  const maxValue = Math.max(...data.map(d => d.value));
  const textColor = isDarkMode ? '#F7FAFC' : '#1A202C';
  const mutedColor = isDarkMode ? '#A0AEC0' : '#4A5568';
  const trackBg = isDarkMode ? '#0F1322' : '#E2E8F0';

  return (
    <View style={styles.container}>
      {data.map((item, index) => {
        const barWidthPercentage = maxValue === 0 ? 0 : (item.value / maxValue) * 100;
        return (
          <View key={index} style={styles.row}>
            <Text style={[styles.label, { color: mutedColor }]} numberOfLines={1}>
              {item.label}
            </Text>
            <View style={[styles.barTrack, { backgroundColor: trackBg }]}>
              <View 
                style={[
                  styles.barFill, 
                  { width: `${barWidthPercentage}%`, backgroundColor: color }
                ]} 
              />
            </View>
            <Text style={[styles.val, { color: textColor }]}>${item.value.toFixed(2)}</Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginVertical: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  label: {
    width: 80,
    fontSize: 12,
  },
  barTrack: {
    flex: 1,
    height: 12,
    borderRadius: 6,
    marginHorizontal: 8,
    overflow: 'hidden',
    justifyContent: 'center',
  },
  barFill: {
    height: '100%',
    borderRadius: 6,
  },
  val: {
    width: 40,
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'right',
  }
});
