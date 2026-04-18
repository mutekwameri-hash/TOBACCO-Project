import React, { useContext } from 'react';
import { StyleSheet, Text, View, ScrollView, Image } from 'react-native';
import { ThemeContext } from './_layout';
import { Ionicons } from '@expo/vector-icons';

export default function AdvisoryScreen() {
  const { theme } = useContext(ThemeContext);
  const styles = getStyles(theme);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Image 
        source={require('../assets/images/tobacco_field.png')} 
        style={styles.heroImage} 
      />

      <Text style={styles.bodyText}>
        Model-driven guidance on when to sell, which market to target, and how to improve quality based on real-world inputs.
      </Text>
      
      <View style={styles.advisoryBox}>
        <Ionicons name="trending-up" size={40} color={theme.success} style={{marginRight: 16}} />
        <View style={{flex: 1}}>
          <Text style={styles.advisoryTitle}>Hold / Expected to Rise</Text>
          <Text style={styles.advisorySubtitle}>Target optimal sell-off in 3 weeks.</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Quality & Market Insights</Text>
      
      <View style={styles.bulletBox}>
        <Text style={styles.bulletItem}>• The upcoming weather patterns predict low humidity, ensuring you keep your grading shed well-ventilated to avoid over-drying.</Text>
        <Text style={styles.bulletItem}>• Current market metrics show high demand for Lemon leaf profiles across Karoi formats.</Text>
        <Text style={styles.bulletItem}>• Keep bale records meticulously by field area tracking so you can isolate which land blocks yield higher grade averages.</Text>
      </View>

    </ScrollView>
  );
}

const getStyles = (theme: any) => StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background },
  content: { padding: 16, maxWidth: 800, alignSelf: 'center', width: '100%', paddingTop: 24 },
  heroImage: { width: '100%', height: 280, borderRadius: 16, marginBottom: 24 },
  bodyText: { fontSize: 16, color: theme.text, lineHeight: 26, marginBottom: 24 },
  advisoryBox: { flexDirection: 'row', backgroundColor: theme.advisoryBg, borderRadius: 16, padding: 24, alignItems: 'center', marginBottom: 32 },
  advisoryTitle: { fontSize: 22, fontWeight: 'bold', color: theme.advisoryText, marginBottom: 4 },
  advisorySubtitle: { fontSize: 16, color: theme.advisoryText, opacity: 0.9 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: theme.text, marginBottom: 16 },
  bulletBox: { backgroundColor: theme.cardBackground, borderRadius: 16, padding: 24, borderWidth: 1, borderColor: theme.border },
  bulletItem: { fontSize: 16, color: theme.textMuted, marginBottom: 16, lineHeight: 24 },
});
