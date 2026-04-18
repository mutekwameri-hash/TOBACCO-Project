import React, { useContext } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Image, SafeAreaView } from 'react-native';
import { Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ThemeContext } from './_layout';

const navigationCards = [
  { title: 'Price Forecast Dashboard', subtitle: 'Coming weeks predictions', route: '/forecast', icon: 'trending-up' },
  { title: 'Market Alerts', subtitle: 'Configure SMS price alerts', route: '/alerts', icon: 'notifications' },
  { title: 'Quality-based Estimates', subtitle: 'Prices by moisture & grade', route: '/quality', icon: 'leaf' },
  { title: 'Regional Market Insights', subtitle: 'Compare across Zim points', route: '/insights', icon: 'map' },
  { title: 'Farmer Advisory', subtitle: 'Guidance on when to sell', route: '/advisory', icon: 'school' },
];

export default function Dashboard() {
  const { isDarkMode, toggleTheme, theme } = useContext(ThemeContext);
  const styles = getStyles(theme, isDarkMode);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
        
        <View style={styles.header}>
          <View style={styles.headerTopRow}>
            <Text style={styles.headerTitle}>Zim Tobacco Price</Text>
            <TouchableOpacity onPress={toggleTheme} style={styles.themeToggle}>
              <Ionicons name={isDarkMode ? 'sunny' : 'moon'} size={24} color={theme.text} />
            </TouchableOpacity>
          </View>
          <Text style={styles.headerSubtitle}>Predict prices, time your sales, and maximise your earnings.</Text>
        </View>

        <Image 
          source={require('../assets/images/tobacco_field.png')} 
          style={styles.heroImage} 
        />

        <View style={styles.grid}>
          {navigationCards.map((card, idx) => (
            <Link href={card.route as any} asChild key={idx}>
              <TouchableOpacity style={styles.card} activeOpacity={0.8}>
                <View style={[styles.iconContainer, { backgroundColor: isDarkMode ? '#2D3748' : '#EDF2F7' }]}>
                  <Ionicons name={card.icon as any} size={28} color={theme.primary} />
                </View>
                <View style={{flex: 1}}>
                  <Text style={styles.cardTitle}>{card.title}</Text>
                  <Text style={styles.cardSubtitle}>{card.subtitle}</Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color={theme.textMuted} />
              </TouchableOpacity>
            </Link>
          ))}
        </View>

        <View style={{height: 40}} />
      </ScrollView>
    </SafeAreaView>
  );
}

const getStyles = (theme: any, isDarkMode: boolean) => StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: theme.background },
  container: { flex: 1 },
  contentContainer: { padding: 16, paddingTop: 60, maxWidth: 800, alignSelf: 'center', width: '100%'},
  header: { marginBottom: 24 },
  headerTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  headerTitle: { fontSize: 28, fontWeight: 'bold', color: theme.text },
  themeToggle: { padding: 8, borderRadius: 20, backgroundColor: theme.cardBackground, borderWidth: 1, borderColor: theme.border },
  headerSubtitle: { fontSize: 16, color: theme.textMuted, lineHeight: 24 },
  heroImage: { width: '100%', height: 220, borderRadius: 16, marginBottom: 24 },
  grid: { gap: 16 },
  card: {
    backgroundColor: theme.cardBackground,
    borderWidth: 1,
    borderColor: theme.border,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  iconContainer: { padding: 12, borderRadius: 12 },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: theme.text, marginBottom: 4 },
  cardSubtitle: { fontSize: 14, color: theme.textMuted },
});
