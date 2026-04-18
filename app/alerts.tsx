import React, { useContext, useState } from 'react';
import { StyleSheet, Text, View, ScrollView, Switch, TextInput } from 'react-native';
import { ThemeContext } from './_layout';

export default function AlertsScreen() {
  const { theme } = useContext(ThemeContext);
  const styles = getStyles(theme);

  const [smsEnabled, setSmsEnabled] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [riseAlert, setRiseAlert] = useState('5');
  const [dropAlert, setDropAlert] = useState('3');

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.bodyText}>Get a notification when prices move sharply up or down, so you can time your sales perfectly.</Text>
      
      <View style={styles.cardHeader}>
        <Text style={styles.settingLabel}>Enable SMS Alerts</Text>
        <Switch
          value={smsEnabled}
          onValueChange={setSmsEnabled}
          trackColor={{ false: theme.border, true: theme.success }}
          thumbColor="#FFFFFF"
        />
      </View>

      <Text style={styles.sectionTitle}>Your Mobile Details</Text>
      <Text style={styles.bodyTextSmall}>For SMS alerts, enter your Econet/NetOne/Telecel number with country code.</Text>
      <TextInput
        style={styles.input}
        placeholder="+2637..."
        placeholderTextColor={theme.textMuted}
        value={phoneNumber}
        onChangeText={setPhoneNumber}
        keyboardType="phone-pad"
      />

      <View style={styles.divider} />
      
      <Text style={styles.sectionTitle}>Alert Rules</Text>
      <View style={styles.inputGroup}>
        <Text style={styles.inputLabel}>Alert on Price Rise</Text>
        <Text style={styles.bodyTextSmall}>Notify me when expected price increases more than:</Text>
        <View style={styles.row}>
          <TextInput
            style={[styles.input, { flex: 1, marginRight: 12 }]}
            value={riseAlert}
            onChangeText={setRiseAlert}
            keyboardType="numeric"
          />
          <Text style={styles.settingLabel}>%</Text>
        </View>
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.inputLabel}>Alert on Price Drop</Text>
        <Text style={styles.bodyTextSmall}>Notify me when expected price drops more than:</Text>
        <View style={styles.row}>
          <TextInput
            style={[styles.input, { flex: 1, marginRight: 12 }]}
            value={dropAlert}
            onChangeText={setDropAlert}
            keyboardType="numeric"
          />
          <Text style={styles.settingLabel}>%</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const getStyles = (theme: any) => StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.background },
  content: { padding: 16, maxWidth: 800, alignSelf: 'center', width: '100%', paddingTop: 24 },
  bodyText: { fontSize: 16, color: theme.text, lineHeight: 26, marginBottom: 24 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: theme.cardBackground, padding: 16, borderRadius: 12, borderWidth: 1, borderColor: theme.border, marginBottom: 24 },
  settingLabel: { fontSize: 18, fontWeight: 'bold', color: theme.text },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: theme.text, marginBottom: 8 },
  bodyTextSmall: { fontSize: 14, color: theme.textMuted, marginBottom: 12 },
  input: { backgroundColor: theme.inputBg, borderWidth: 1, borderColor: theme.border, borderRadius: 12, padding: 16, color: theme.text, fontSize: 16 },
  divider: { height: 1, backgroundColor: theme.border, marginVertical: 24 },
  inputGroup: { marginBottom: 24 },
  inputLabel: { fontSize: 16, fontWeight: '600', color: theme.text, marginBottom: 4 },
  row: { flexDirection: 'row', alignItems: 'center' },
});
