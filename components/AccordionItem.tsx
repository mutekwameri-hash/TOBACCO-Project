import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, LayoutAnimation, Platform, UIManager } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../constants/theme';

if (Platform.OS === 'android') {
  if (UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
  }
}

interface AccordionItemProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  defaultExpanded?: boolean;
  isDarkMode?: boolean;
}

export default function AccordionItem({ title, subtitle, children, defaultExpanded = false, isDarkMode = true }: AccordionItemProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const theme = isDarkMode ? Colors.dark : Colors.light;

  const toggleExpand = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded(!expanded);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.cardBackground, borderColor: theme.border }]}>
      <TouchableOpacity style={[styles.header, { backgroundColor: theme.cardBackground }]} onPress={toggleExpand} activeOpacity={0.8}>
        <View style={styles.headerTextContainer}>
          <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
          <Text style={[styles.subtitle, { color: theme.textMuted }]}>{subtitle}</Text>
        </View>
        <Ionicons name={expanded ? 'chevron-up' : 'chevron-down'} size={24} color={theme.textMuted} />
      </TouchableOpacity>
      {expanded && (
        <View style={[styles.content, { backgroundColor: theme.cardBackground }]}>
          {children}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    borderWidth: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  headerTextContainer: {
    flex: 1,
    paddingRight: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
  },
  content: {
    padding: 16,
    paddingTop: 0,
  },
});
