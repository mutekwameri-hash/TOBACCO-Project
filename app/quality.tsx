import React, { useContext, useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Image } from 'react-native';
import { ThemeContext } from './_layout';

export default function QualityScreen() {
  const { theme } = useContext(ThemeContext);
  const styles = getStyles(theme);

  const [selectedGrade, setSelectedGrade] = useState('Medium');
  const [selectedMoisture, setSelectedMoisture] = useState('Correct');
  const [selectedColor, setSelectedColor] = useState('Lemon');
  
  const getEstimatedPrice = () => {
    let base = 2.00;
    if (selectedGrade === 'High') base += 0.90;
    if (selectedGrade === 'Medium') base += 0.40;
    if (selectedMoisture === 'Correct') base += 0.20;
    if (selectedMoisture === 'Too Dry') base -= 0.10;
    if (selectedMoisture === 'Too Wet') base -= 0.30;
    if (selectedColor === 'Golden') base += 0.30;
    if (selectedColor === 'Lemon') base += 0.10;
    if (selectedColor === 'Dark/Overcured') base -= 0.20;
    if (selectedColor === 'Green/Unripe') base -= 0.50;
    return Math.max(0.5, base).toFixed(2);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.bodyText}>Adjust your curing and grading to see how expected prices respond in real-time.</Text>
      
      <View style={styles.inputGroup}>
        <Text style={styles.inputLabel}>Current Grade</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScroll}>
          {['Low', 'Medium', 'High'].map((opt) => (
            <TouchableOpacity 
              key={opt} onPress={() => setSelectedGrade(opt)}
              style={[styles.chip, selectedGrade === opt ? {backgroundColor: theme.primary, borderColor: theme.primary} : {borderColor: theme.border}]}
            >
              <Text style={[styles.chipText, selectedGrade === opt ? {color: '#FFF'} : {color: theme.textMuted}]}>{opt}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
      
      <View style={styles.inputGroup}>
        <Text style={styles.inputLabel}>Leaf Moisture</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScroll}>
          {['Too Dry', 'Correct', 'Too Wet'].map((opt) => (
            <TouchableOpacity 
              key={opt} onPress={() => setSelectedMoisture(opt)}
              style={[styles.chip, selectedMoisture === opt ? {backgroundColor: theme.primary, borderColor: theme.primary} : {borderColor: theme.border}]}
            >
              <Text style={[styles.chipText, selectedMoisture === opt ? {color: '#FFF'} : {color: theme.textMuted}]}>{opt}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.inputLabel}>Leaf Colour</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chipScroll}>
          {['Green/Unripe', 'Lemon', 'Golden', 'Dark/Overcured'].map((opt) => (
            <TouchableOpacity 
              key={opt} onPress={() => setSelectedColor(opt)}
              style={[styles.chip, selectedColor === opt ? {backgroundColor: theme.primary, borderColor: theme.primary} : {borderColor: theme.border}]}
            >
              <Text style={[styles.chipText, selectedColor === opt ? {color: '#FFF'} : {color: theme.textMuted}]}>{opt}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.estimateBox}>
        <Text style={styles.estimateLabel}>Estimated Price</Text>
        <Text style={styles.estimateValue}>${getEstimatedPrice()} USD / kg</Text>
      </View>

      <Text style={styles.sectionTitle}>Visual References</Text>
      <Image 
        source={require('../assets/images/tobacco_leaves_cured.png')} 
        style={styles.featureImage} 
      />
      <Image 
        source={require('../assets/images/tobacco_auction_bales.png')} 
        style={styles.featureImage} 
      />

    </ScrollView>
  );
}

const getStyles = (theme: any) => StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background },
  content: { padding: 16, maxWidth: 800, alignSelf: 'center', width: '100%', paddingTop: 24 },
  bodyText: { fontSize: 16, color: theme.text, lineHeight: 26, marginBottom: 24 },
  inputGroup: { marginBottom: 24 },
  inputLabel: { fontSize: 18, fontWeight: 'bold', color: theme.text, marginBottom: 12 },
  chipScroll: { flexDirection: 'row' },
  chip: { paddingVertical: 12, paddingHorizontal: 20, borderRadius: 24, borderWidth: 1, marginRight: 12 },
  chipText: { fontSize: 16, fontWeight: '600' },
  estimateBox: { backgroundColor: theme.estimateBoxBg, borderRadius: 16, padding: 24, marginVertical: 24, alignItems: 'center' },
  estimateLabel: { fontSize: 16, color: theme.estimateBoxText, marginBottom: 8 },
  estimateValue: { fontSize: 48, fontWeight: 'bold', color: theme.primary },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: theme.text, marginBottom: 16, marginTop: 16 },
  featureImage: { width: '100%', height: 240, borderRadius: 16, marginBottom: 16 },
});
