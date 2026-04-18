import React, { useContext } from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { ThemeContext } from './_layout';
import HorizontalBarChart from '../components/HorizontalBarChart';

export default function InsightsScreen() {
  const { isDarkMode, theme } = useContext(ThemeContext);
  const styles = getStyles(theme);

  const regionData = [
    { label: 'Harare', value: 2.90 },
    { label: 'Bulawayo', value: 2.40 },
    { label: 'Karoi', value: 3.10 },
    { label: 'Mashonaland', value: 2.70 },
    { label: 'Manicaland', value: 2.50 },
    { label: 'Masvingo', value: 2.30 }
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.bodyText}>Compare average prices and variations across Zimbabwean selling points natively.</Text>
      
      <View style={styles.chartContainer}>
        <HorizontalBarChart 
          isDarkMode={isDarkMode}
          color={theme.primary}
          data={regionData} 
        />
      </View>

      <Text style={styles.sectionTitle}>Detailed Floor Data</Text>
      
      <View style={styles.listContainer}>
        {[
          { name: 'Harare Floors', price: '2.90 USD / kg', change: '+4.3%', status: 'up' },
          { name: 'Bulawayo Floors', price: '2.40 USD / kg', change: '-1.2%', status: 'down' },
          { name: 'Karoi Floors', price: '3.10 USD / kg', change: '+5.8%', status: 'up' },
          { name: 'Mashonaland', price: '2.70 USD / kg', change: '+2.0%', status: 'up' },
          { name: 'Manicaland', price: '2.50 USD / kg', change: '+0.5%', status: 'up' },
          { name: 'Masvingo', price: '2.30 USD / kg', change: '-2.1%', status: 'down' },
        ].map((region, index) => (
          <View key={index} style={styles.regionRow}>
            <Text style={styles.regionName}>{region.name}</Text>
            <View style={styles.regionData}>
              <Text style={styles.regionPrice}>{region.price}</Text>
              <Text style={[styles.regionChange, { color: region.status === 'up' ? theme.success : theme.danger }]}>
                {region.status === 'up' ? '▲' : '▼'} {region.change}
              </Text>
            </View>
          </View>
        ))}
      </View>

    </ScrollView>
  );
}

const getStyles = (theme: any) => StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background },
  content: { padding: 16, maxWidth: 800, alignSelf: 'center', width: '100%', paddingTop: 24 },
  bodyText: { fontSize: 16, color: theme.text, lineHeight: 26, marginBottom: 24 },
  chartContainer: { backgroundColor: theme.cardBackground, padding: 24, borderRadius: 16, borderWidth: 1, borderColor: theme.border, marginBottom: 32 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: theme.text, marginBottom: 16 },
  listContainer: { backgroundColor: theme.cardBackground, borderRadius: 16, borderWidth: 1, borderColor: theme.border, overflow: 'hidden' },
  regionRow: { flexDirection: 'row', justifyContent: 'space-between', padding: 16, borderBottomWidth: 1, borderBottomColor: theme.border },
  regionName: { fontSize: 16, color: theme.text, fontWeight: '500' },
  regionData: { alignItems: 'flex-end' },
  regionPrice: { fontSize: 16, color: theme.text, fontWeight: 'bold', marginBottom: 4 },
  regionChange: { fontSize: 14 },
});
