import React, { useContext } from 'react';
import { StyleSheet, Text, View, ScrollView, Image, Dimensions } from 'react-native';
import { ThemeContext } from './_layout';
import { LineChart } from 'react-native-chart-kit';

export default function ForecastScreen() {
  const { isDarkMode, theme } = useContext(ThemeContext);
  const styles = getStyles(theme);

  // Use a fixed width or dimensional width ensuring it renders correctly on Web
  const chartWidth = Math.min(Dimensions.get('window').width - 64, 800);

  const chartConfig = {
    backgroundGradientFrom: theme.cardBackground,
    backgroundGradientTo: theme.cardBackground,
    color: (opacity = 1) => `rgba(99, 179, 237, ${opacity})`, // primary blue
    labelColor: (opacity = 1) => theme.textMuted,
    strokeWidth: 3, 
    barPercentage: 0.5,
    decimalPlaces: 2,
    useShadowColorFromDataset: false, 
    propsForDots: {
      r: "6",
      strokeWidth: "2",
      stroke: theme.primary
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      
      <Image 
        source={require('../assets/images/tobacco_leaves_cured.png')} 
        style={styles.heroImage} 
      />

      <Text style={styles.forecastPrice}>2.75 - 3.13 USD / kg</Text>
      <Text style={styles.bodyText}>
        Expected range for the upcoming 8 weeks based on current market trends and historical data. Model suggests prices may increase over the coming weeks as demand for high-quality laminas spikes globally.
      </Text>
      
      <Text style={styles.sectionTitle}>5-Week Trajectory Prediction</Text>
      <View style={styles.chartContainer}>
        <LineChart
          data={{
            labels: ["Wk 1", "Wk 2", "Wk 3", "Wk 4", "Wk 5"],
            datasets: [
              {
                data: [2.75, 2.80, 2.92, 3.01, 3.13]
              }
            ]
          }}
          width={chartWidth}
          height={260}
          yAxisLabel="$"
          yAxisSuffix=""
          yAxisInterval={1} 
          chartConfig={chartConfig}
          bezier
          style={{
            marginVertical: 8,
            borderRadius: 16
          }}
        />
        <Text style={styles.chartSubtitle}>* Prices are estimates based on standard medium grades.</Text>
      </View>

      <Text style={styles.sectionTitle}>Market Drivers</Text>
      <View style={styles.bulletBox}>
        <Text style={styles.bulletItem}>• International demand outpaces supply leading into Week 3.</Text>
        <Text style={styles.bulletItem}>• Expected drop in rainfall means better moisture retention for curing.</Text>
        <Text style={styles.bulletItem}>• We recommend holding grade 1-3 bales until Week 4 for peak value.</Text>
      </View>

    </ScrollView>
  );
}

const getStyles = (theme: any) => StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background },
  content: { padding: 16, maxWidth: 800, alignSelf: 'center', width: '100%', paddingTop: 24, paddingBottom: 60 },
  heroImage: { width: '100%', height: 260, borderRadius: 16, marginBottom: 24 },
  forecastPrice: { fontSize: 40, fontWeight: 'bold', color: theme.primary, marginBottom: 16 },
  bodyText: { fontSize: 16, color: theme.text, lineHeight: 26, marginBottom: 32 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: theme.text, marginBottom: 16 },
  chartContainer: { backgroundColor: theme.cardBackground, padding: 16, borderRadius: 16, borderWidth: 1, borderColor: theme.border, marginBottom: 32, alignItems: 'center' },
  chartSubtitle: { fontSize: 12, color: theme.textMuted, marginTop: 16, textAlign: 'center', fontStyle: 'italic' },
  bulletBox: { backgroundColor: theme.cardBackground, borderRadius: 16, padding: 24, borderWidth: 1, borderColor: theme.border },
  bulletItem: { fontSize: 16, color: theme.textMuted, marginBottom: 16, lineHeight: 24 },
});
