import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Button, PageHero, SectionHeading } from '../components';
import { images } from '../data';
import { colors, fonts, shared } from '../theme';

const industries = [
  'Online & retail fashion',
  'Fashion rental & resale',
  'Corporate offices',
  'Residential concierge',
  'Media & entertainment',
  'Premium hospitality',
];

export function BusinessScreen() {
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', message: '' });

  const update = (key: keyof typeof form, value: string) => setForm((current) => ({ ...current, [key]: value }));

  const submit = () => {
    if (!form.name.trim() || !form.company.trim() || !/^\S+@\S+\.\S+$/.test(form.email.trim())) {
      Alert.alert('Please complete the form', 'Name, company and a valid email are required.');
      return;
    }
    Alert.alert('Enquiry prepared', 'Thank you. A BLANC business specialist will be in touch shortly.');
    setForm({ name: '', company: '', email: '', phone: '', message: '' });
  };

  return (
    <ScrollView contentContainerStyle={shared.screen} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
      <PageHero
        compact
        copy="Reliable, sustainable aftercare tailored to the most demanding industries."
        eyebrow="BUSINESS SERVICES"
        image={images.businessHero}
        title={'Luxury care,\nat account level.'}
      />
      <View style={shared.section}>
        <SectionHeading
          copy="Staff uniforms, stock and returns, guest laundry, household fabrics and specialist fabric consultations—collected and delivered around your operation."
          eyebrow="TAILORED TO YOUR NEEDS"
          title={'For the finest\nhouses.'}
        />
        <View style={styles.industries}>
          {industries.map((industry, index) => (
            <View key={industry} style={styles.industry}>
              <Text style={styles.industryNumber}>{String(index + 1).padStart(2, '0')}</Text>
              <Text style={styles.industryText}>{industry}</Text>
            </View>
          ))}
        </View>
      </View>
      <View style={styles.whySection}>
        <Text style={shared.eyebrowLight}>WHY BLANC</Text>
        {[
          ['Premium quality', 'Specialist fabric knowledge and individual quality control for every item.'],
          ['Reliable tracking', 'Daily London collection with turnaround tailored from three days to a few hours.'],
          ['Expert support', 'One account contact available by phone, email and WhatsApp.'],
          ['Truly sustainable', 'Non-toxic processes and packaging free from single-use plastic.'],
        ].map(([title, copy]) => (
          <View key={title} style={styles.whyItem}>
            <Text style={styles.whyTitle}>{title}</Text>
            <Text style={styles.whyCopy}>{copy}</Text>
          </View>
        ))}
      </View>
      <View style={styles.testimonial}>
        <Text style={styles.stars}>★ ★ ★ ★ ★</Text>
        <Text style={styles.quote}>“The turnaround is quick, the team is friendly and efficient, and they have always helped with last-minute requests.”</Text>
        <Text style={styles.source}>— OPERATIONS MANAGER, LUXURY FASHION HOUSE</Text>
      </View>
      <View style={shared.section}>
        <SectionHeading eyebrow="REQUEST A QUOTE" title={'Tell us what\nyou need.'} copy="Complete the details below and our business team will respond to your enquiry." />
        <View style={styles.form}>
          <Field label="NAME" onChangeText={(value) => update('name', value)} value={form.name} />
          <Field label="COMPANY" onChangeText={(value) => update('company', value)} value={form.company} />
          <Field autoCapitalize="none" keyboardType="email-address" label="EMAIL" onChangeText={(value) => update('email', value)} value={form.email} />
          <Field keyboardType="phone-pad" label="PHONE" onChangeText={(value) => update('phone', value)} value={form.phone} />
          <View>
            <Text style={shared.inputLabel}>NATURE OF ENQUIRY</Text>
            <TextInput
              multiline
              onChangeText={(value) => update('message', value)}
              placeholder="Volumes, services, turnaround or special requirements"
              placeholderTextColor="#99958D"
              style={[shared.input, styles.messageInput]}
              textAlignVertical="top"
              value={form.message}
            />
          </View>
          <Button onPress={submit} fullWidth>REQUEST A QUOTE</Button>
        </View>
      </View>
    </ScrollView>
  );
}

type FieldProps = {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  autoCapitalize?: 'none';
  keyboardType?: 'default' | 'email-address' | 'phone-pad';
};

function Field({ label, value, onChangeText, autoCapitalize, keyboardType = 'default' }: FieldProps) {
  return (
    <View>
      <Text style={shared.inputLabel}>{label}</Text>
      <TextInput
        autoCapitalize={autoCapitalize}
        keyboardType={keyboardType}
        onChangeText={onChangeText}
        placeholderTextColor="#99958D"
        style={shared.input}
        value={value}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  industries: { borderTopColor: colors.line, borderTopWidth: 1, marginTop: 31 },
  industry: { alignItems: 'center', borderBottomColor: colors.line, borderBottomWidth: 1, flexDirection: 'row', paddingVertical: 18 },
  industryNumber: { color: colors.gold, fontFamily: fonts.serif, fontSize: 12, width: 38 },
  industryText: { color: colors.ink, fontFamily: fonts.serif, fontSize: 19 },
  whySection: { backgroundColor: colors.ink, paddingHorizontal: 22, paddingVertical: 53 },
  whyItem: { borderBottomColor: '#3A3936', borderBottomWidth: 1, paddingVertical: 20 },
  whyTitle: { color: colors.white, fontFamily: fonts.serif, fontSize: 23 },
  whyCopy: { color: '#BBB7AF', fontSize: 13, lineHeight: 20, marginTop: 8 },
  testimonial: { alignItems: 'center', backgroundColor: colors.ivory, paddingHorizontal: 25, paddingVertical: 54 },
  stars: { color: colors.gold, fontSize: 13, letterSpacing: 4 },
  quote: { color: colors.ink, fontFamily: fonts.serif, fontSize: 25, lineHeight: 33, marginTop: 22, textAlign: 'center' },
  source: { color: colors.muted, fontSize: 8, fontWeight: '800', letterSpacing: 1.1, marginTop: 22, textAlign: 'center' },
  form: { gap: 18, marginTop: 29 },
  messageInput: { minHeight: 118 },
});
