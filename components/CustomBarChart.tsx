import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';

interface DataPoint {
  label: string;
  value: number;
}

interface CustomBarChartProps {
  data: DataPoint[];
  color?: string;
  height?: number;
  maxLabel?: string;
  isDarkMode?: boolean;
}

export default function CustomBarChart({ data, color = '#63B3ED', height = 150, maxLabel, isDarkMode = true }: CustomBarChartProps) {
  const maxValue = Math.max(...data.map(d => d.value));
  const textColor = isDarkMode ? '#E2E8F0' : '#2D3748';
  const trackColor = isDarkMode ? '#0F1322' : '#E2E8F0';

  return (
    <View style={[styles.container, { height }]}>
      {maxLabel && <Text style={styles.maxLabel}>{maxLabel}</Text>}
      <View style={styles.chartArea}>
        {data.map((item, index) => {
          const barHeightPercentage = maxValue === 0 ? 0 : (item.value / maxValue) * 100;
          return (
            <View key={index} style={styles.barColumn}>
              <Text style={[styles.valueLabel, { color: textColor }]}>${item.value.toFixed(2)}</Text>
              <View style={[styles.barTrack, { backgroundColor: trackColor }]}>
                <View 
                  style={[
                    styles.barFill, 
                    { height: `${barHeightPercentage}%`, backgroundColor: color }
                  ]} 
                />
              </View>
              <Text style={styles.xLabel}>{item.label}</Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginVertical: 16,
  },
  maxLabel: {
    color: '#A0AEC0',
    fontSize: 12,
    marginBottom: 8,
  },
  chartArea: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingTop: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#2D3748',
    paddingBottom: 8,
  },
  barColumn: {
    alignItems: 'center',
    flex: 1,
  },
  barTrack: {
    width: 24,
    flex: 1,
    backgroundColor: '#0F1322',
    borderRadius: 4,
    justifyContent: 'flex-end',
    marginVertical: 4,
  },
  barFill: {
    width: '100%',
    borderRadius: 4,
  },
  valueLabel: {
    color: '#E2E8F0',
    fontSize: 10,
    fontWeight: '600',
  },
  xLabel: {
    color: '#A0AEC0',
    fontSize: 12,
    marginTop: 4,
  }
});
