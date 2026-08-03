import { useMemo, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Button, SectionHeading } from '../components';
import { services, studios } from '../data';
import { colors, fonts, shared } from '../theme';
import { Booking, Navigation } from '../types';

type BookingScreenProps = {
  navigation: Navigation;
  initialServiceId?: string;
  onComplete: (booking: Booking) => void;
};

export function BookingScreen({ navigation, initialServiceId, onComplete }: BookingScreenProps) {
  const [step, setStep] = useState(1);
  const [serviceIds, setServiceIds] = useState<string[]>(initialServiceId ? [initialServiceId] : []);
  const [method, setMethod] = useState<'collection' | 'studio'>('collection');
  const [date, setDate] = useState('');
  const [slot, setSlot] = useState('');
  const [details, setDetails] = useState({ name: '', email: '', phone: '', address: '', instructions: '' });

  const dates = useMemo(() => {
    return Array.from({ length: 5 }, (_, index) => {
      const value = new Date();
      value.setDate(value.getDate() + index + 1);
      return {
        value: value.toISOString().slice(0, 10),
        day: value.toLocaleDateString('en-GB', { weekday: 'short' }).toUpperCase(),
        date: value.getDate().toString(),
        month: value.toLocaleDateString('en-GB', { month: 'short' }).toUpperCase(),
      };
    });
  }, []);

  const toggleService = (id: string) => {
    setServiceIds((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  };

  const next = () => {
    if (step === 1 && serviceIds.length === 0) {
      Alert.alert('Choose a service', 'Select at least one type of garment care.');
      return;
    }
    if (step === 2 && (!date || !slot)) {
      Alert.alert('Choose a time', 'Select a collection date and time slot.');
      return;
    }
    if (step === 3) {
      if (!details.name.trim() || !/^\S+@\S+\.\S+$/.test(details.email.trim()) || !details.phone.trim()) {
        Alert.alert('Check your details', 'Name, valid email and phone are required.');
        return;
      }
      if (method === 'collection' && !details.address.trim()) {
        Alert.alert('Add your address', 'A collection address is required.');
        return;
      }
    }
    setStep((current) => Math.min(4, current + 1));
  };

  const confirm = () => {
    const booking: Booking = {
      reference: `BL${Date.now().toString().slice(-6)}`,
      serviceIds,
      collectionMethod: method,
      date,
      slot,
      name: details.name.trim(),
      email: details.email.trim(),
      phone: details.phone.trim(),
      address: details.address.trim(),
      instructions: details.instructions.trim(),
      status: 'Collection scheduled',
    };
    onComplete(booking);
    Alert.alert('Collection scheduled', `Your booking reference is ${booking.reference}.`);
    navigation.navigate({ name: 'orders' });
  };

  const updateDetail = (key: keyof typeof details, value: string) => setDetails((current) => ({ ...current, [key]: value }));
  const selectedNames = services.filter((service) => serviceIds.includes(service.id)).map((service) => service.shortTitle);

  return (
    <ScrollView contentContainerStyle={shared.screen} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
      <View style={styles.bookingHeader}>
        <Text style={shared.eyebrow}>BOOK WITH BLANC</Text>
        <Text style={styles.bookingTitle}>Schedule your care.</Text>
        <Text style={shared.body}>A few details and your collection is arranged.</Text>
        <View style={styles.progress}>
          {[1, 2, 3, 4].map((item) => <View key={item} style={[styles.progressBar, item <= step && styles.progressBarActive]} />)}
        </View>
        <Text style={styles.stepLabel}>STEP {step} OF 4</Text>
      </View>

      <View style={styles.bookingBody}>
        {step === 1 ? (
          <>
            <Text style={styles.formTitle}>What can we care for?</Text>
            <Text style={styles.formCopy}>Choose all that apply. We confirm exact items and pricing after inspection.</Text>
            <View style={styles.serviceChoices}>
              {services.map((service) => {
                const selected = serviceIds.includes(service.id);
                return (
                  <Pressable key={service.id} onPress={() => toggleService(service.id)} style={[styles.serviceChoice, selected && styles.choiceSelected]}>
                    <View style={[styles.checkbox, selected && styles.checkboxSelected]}><Text style={styles.checkboxText}>{selected ? '✓' : ''}</Text></View>
                    <View style={styles.choiceBody}><Text style={styles.choiceTitle}>{service.shortTitle}</Text><Text style={styles.choicePrice}>{service.price}</Text></View>
                  </Pressable>
                );
              })}
            </View>
            <Text style={styles.formTitleSmall}>How would you like to send it?</Text>
            <View style={styles.methodRow}>
              <ChoiceButton active={method === 'collection'} label="Collect from me" onPress={() => setMethod('collection')} />
              <ChoiceButton active={method === 'studio'} label="Drop at studio" onPress={() => setMethod('studio')} />
            </View>
          </>
        ) : null}

        {step === 2 ? (
          <>
            <Text style={styles.formTitle}>{method === 'collection' ? 'Choose a collection.' : 'Choose a drop-off.'}</Text>
            <Text style={styles.formCopy}>Select a preferred date and window. Availability is confirmed with your booking.</Text>
            <ScrollView horizontal contentContainerStyle={styles.dateRow} showsHorizontalScrollIndicator={false}>
              {dates.map((item) => (
                <Pressable key={item.value} onPress={() => setDate(item.value)} style={[styles.dateCard, date === item.value && styles.dateCardSelected]}>
                  <Text style={[styles.dateDay, date === item.value && styles.selectedLight]}>{item.day}</Text>
                  <Text style={[styles.dateNumber, date === item.value && styles.selectedLight]}>{item.date}</Text>
                  <Text style={[styles.dateMonth, date === item.value && styles.selectedLight]}>{item.month}</Text>
                </Pressable>
              ))}
            </ScrollView>
            <Text style={styles.formTitleSmall}>Preferred time</Text>
            <View style={styles.slotList}>
              {['Morning · 8am–12pm', 'Afternoon · 12pm–5pm', 'Evening · 5pm–8pm'].map((item) => (
                <Pressable key={item} onPress={() => setSlot(item)} style={[styles.slot, slot === item && styles.choiceSelected]}>
                  <View style={[styles.radio, slot === item && styles.radioSelected]} />
                  <Text style={styles.slotText}>{item}</Text>
                </Pressable>
              ))}
            </View>
            {method === 'studio' ? <Text style={styles.helperText}>You can drop off at any of our four studios during opening hours.</Text> : null}
          </>
        ) : null}

        {step === 3 ? (
          <>
            <Text style={styles.formTitle}>Your details.</Text>
            <Text style={styles.formCopy}>We use these details to confirm and manage your order.</Text>
            <View style={styles.fields}>
              <Field label="FULL NAME" onChangeText={(value) => updateDetail('name', value)} value={details.name} />
              <Field autoCapitalize="none" keyboardType="email-address" label="EMAIL" onChangeText={(value) => updateDetail('email', value)} value={details.email} />
              <Field keyboardType="phone-pad" label="PHONE" onChangeText={(value) => updateDetail('phone', value)} value={details.phone} />
              {method === 'collection' ? <Field label="COLLECTION ADDRESS" multiline onChangeText={(value) => updateDetail('address', value)} value={details.address} /> : null}
              <Field label="CARE INSTRUCTIONS (OPTIONAL)" multiline onChangeText={(value) => updateDetail('instructions', value)} value={details.instructions} />
            </View>
          </>
        ) : null}

        {step === 4 ? (
          <>
            <Text style={styles.formTitle}>Review your booking.</Text>
            <Text style={styles.formCopy}>Exact prices are confirmed after specialist inspection.</Text>
            <View style={styles.summaryCard}>
              <SummaryRow label="SERVICES" value={selectedNames.join(', ')} />
              <SummaryRow label="METHOD" value={method === 'collection' ? 'Home collection' : 'Studio drop-off'} />
              <SummaryRow label="DATE" value={date} />
              <SummaryRow label="TIME" value={slot} />
              <SummaryRow label="NAME" value={details.name} />
              <SummaryRow label="CONTACT" value={`${details.email}\n${details.phone}`} />
              {method === 'collection' ? <SummaryRow label="ADDRESS" value={details.address} /> : null}
            </View>
            <View style={styles.notice}><Text style={styles.noticeIcon}>i</Text><Text style={styles.noticeText}>No payment is taken now. Your final total is confirmed after your garments are inspected.</Text></View>
          </>
        ) : null}

        <View style={styles.formActions}>
          {step > 1 ? <Pressable onPress={() => setStep((current) => current - 1)} style={styles.backButton}><Text style={styles.backButtonText}>BACK</Text></Pressable> : null}
          <View style={styles.nextButton}><Button onPress={step === 4 ? confirm : next} fullWidth>{step === 4 ? 'CONFIRM BOOKING' : 'CONTINUE'}</Button></View>
        </View>
      </View>
    </ScrollView>
  );
}

export function OrdersScreen({ bookings, navigation }: { bookings: Booking[]; navigation: Navigation }) {
  return (
    <ScrollView contentContainerStyle={shared.screen} showsVerticalScrollIndicator={false}>
      <View style={styles.clientHero}>
        <SectionHeading eyebrow="YOUR WARDROBE" title="Orders." copy="Follow each piece from collection to return." />
      </View>
      <View style={styles.ordersBody}>
        {bookings.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>◇</Text>
            <Text style={styles.emptyTitle}>No active orders.</Text>
            <Text style={styles.emptyCopy}>When you schedule your first collection, its progress will appear here.</Text>
            <Button onPress={() => navigation.navigate({ name: 'book' })}>BOOK A COLLECTION</Button>
          </View>
        ) : bookings.map((booking) => (
          <View key={booking.reference} style={styles.orderCard}>
            <View style={styles.orderHeader}><Text style={styles.orderRef}>ORDER {booking.reference}</Text><Text style={styles.status}>{booking.status.toUpperCase()}</Text></View>
            <Text style={styles.orderServices}>{services.filter((service) => booking.serviceIds.includes(service.id)).map((service) => service.shortTitle).join(' · ')}</Text>
            <Text style={styles.orderMeta}>{booking.date} · {booking.slot}</Text>
            <View style={styles.tracker}>
              {['Collected', 'Atelier care', 'Quality check', 'Return'].map((label, index) => (
                <View key={label} style={styles.trackStep}><View style={[styles.trackDot, index === 0 && styles.trackDotActive]} />{index < 3 ? <View style={styles.trackLine} /> : null}<Text style={styles.trackLabel}>{label}</Text></View>
              ))}
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

export function AccountScreen({ navigation }: { navigation: Navigation }) {
  const [signedIn, setSignedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const signIn = () => {
    if (!/^\S+@\S+\.\S+$/.test(email) || password.length < 4) {
      Alert.alert('Check your details', 'Enter a valid email and password.');
      return;
    }
    setSignedIn(true);
  };

  return (
    <ScrollView contentContainerStyle={shared.screen} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
      <View style={styles.clientHero}><SectionHeading eyebrow="YOUR BLANC" title={signedIn ? 'Welcome back.' : 'Account.'} copy={signedIn ? 'Your wardrobe care, preferences and membership in one place.' : 'Sign in to manage orders, addresses and BLANC+ benefits.'} /></View>
      {!signedIn ? (
        <View style={styles.accountBody}>
          <View style={styles.fields}>
            <Field autoCapitalize="none" keyboardType="email-address" label="EMAIL" onChangeText={setEmail} value={email} />
            <View><Text style={shared.inputLabel}>PASSWORD</Text><TextInput onChangeText={setPassword} secureTextEntry style={shared.input} value={password} /></View>
          </View>
          <View style={styles.accountAction}><Button onPress={signIn} fullWidth>SIGN IN</Button></View>
          <Pressable onPress={() => Alert.alert('Password reset', 'A reset link would be sent to your email.')}><Text style={styles.forgot}>FORGOT PASSWORD?</Text></Pressable>
          <View style={styles.accountDivider}><View style={styles.accountLine} /><Text style={styles.or}>OR</Text><View style={styles.accountLine} /></View>
          <Text style={styles.newTitle}>New to BLANC?</Text><Text style={styles.newCopy}>Create an account automatically when you schedule your first collection.</Text>
          <Button onPress={() => navigation.navigate({ name: 'book' })} fullWidth variant="gold">CREATE ACCOUNT & BOOK</Button>
        </View>
      ) : (
        <View style={styles.profileBody}>
          <View style={styles.profileCard}><Text style={styles.avatar}>{email.charAt(0).toUpperCase()}</Text><View><Text style={styles.profileEmail}>{email}</Text><Text style={styles.profileMember}>STANDARD MEMBER</Text></View></View>
          {['My orders', 'Saved addresses', 'Care preferences', 'Payment methods', 'Notifications', 'Help & support'].map((item) => (
            <Pressable key={item} onPress={() => item === 'My orders' && navigation.navigate({ name: 'orders' })} style={styles.profileItem}><Text style={styles.profileItemText}>{item}</Text><Text style={styles.profileArrow}>→</Text></Pressable>
          ))}
          <View style={styles.plusCard}><Text style={styles.plusLogo}>BLANC+</Text><Text style={styles.plusTitle}>10% off care, all year.</Text><Text style={styles.plusCopy}>Upgrade your account for preferred pricing and member benefits.</Text><Button onPress={() => navigation.navigate({ name: 'membership' })} variant="light">EXPLORE BLANC+</Button></View>
          <Pressable onPress={() => setSignedIn(false)}><Text style={styles.signOut}>SIGN OUT</Text></Pressable>
        </View>
      )}
    </ScrollView>
  );
}

function ChoiceButton({ active, label, onPress }: { active: boolean; label: string; onPress: () => void }) {
  return <Pressable onPress={onPress} style={[styles.method, active && styles.methodSelected]}><Text style={[styles.methodText, active && styles.selectedLight]}>{label}</Text></Pressable>;
}

type FieldProps = { label: string; value: string; onChangeText: (value: string) => void; autoCapitalize?: 'none'; keyboardType?: 'default' | 'email-address' | 'phone-pad'; multiline?: boolean };
function Field({ label, value, onChangeText, autoCapitalize, keyboardType = 'default', multiline = false }: FieldProps) {
  return <View><Text style={shared.inputLabel}>{label}</Text><TextInput autoCapitalize={autoCapitalize} keyboardType={keyboardType} multiline={multiline} onChangeText={onChangeText} style={[shared.input, multiline && styles.multiline]} textAlignVertical={multiline ? 'top' : 'center'} value={value} /></View>;
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return <View style={styles.summaryRow}><Text style={styles.summaryLabel}>{label}</Text><Text style={styles.summaryValue}>{value}</Text></View>;
}

const styles = StyleSheet.create({
  bookingHeader: { backgroundColor: colors.ivory, paddingHorizontal: 22, paddingVertical: 36 },
  bookingTitle: { color: colors.ink, fontFamily: fonts.serif, fontSize: 39, lineHeight: 43, marginBottom: 11 },
  progress: { flexDirection: 'row', gap: 5, marginTop: 27 },
  progressBar: { backgroundColor: '#D9D4CA', flex: 1, height: 2 },
  progressBarActive: { backgroundColor: colors.gold },
  stepLabel: { color: colors.muted, fontSize: 8, fontWeight: '800', letterSpacing: 1.1, marginTop: 9 },
  bookingBody: { paddingHorizontal: 17, paddingVertical: 33 },
  formTitle: { color: colors.ink, fontFamily: fonts.serif, fontSize: 30 },
  formTitleSmall: { color: colors.ink, fontFamily: fonts.serif, fontSize: 22, marginBottom: 15, marginTop: 31 },
  formCopy: { color: colors.muted, fontSize: 13, lineHeight: 20, marginTop: 9 },
  serviceChoices: { gap: 9, marginTop: 24 },
  serviceChoice: { alignItems: 'center', backgroundColor: colors.white, borderColor: colors.line, borderRadius: 8, borderWidth: 1, flexDirection: 'row', padding: 14 },
  choiceSelected: { backgroundColor: '#F6F0E3', borderColor: colors.gold },
  checkbox: { alignItems: 'center', borderColor: '#B9B5AD', borderWidth: 1, height: 20, justifyContent: 'center', marginRight: 13, width: 20 },
  checkboxSelected: { backgroundColor: colors.gold, borderColor: colors.gold },
  checkboxText: { color: colors.white, fontSize: 12 },
  choiceBody: { flex: 1 },
  choiceTitle: { color: colors.ink, fontFamily: fonts.serif, fontSize: 18 },
  choicePrice: { color: colors.muted, fontSize: 9, marginTop: 4 },
  methodRow: { flexDirection: 'row', gap: 9 },
  method: { alignItems: 'center', borderColor: colors.line, borderRadius: 8, borderWidth: 1, flex: 1, paddingVertical: 15 },
  methodSelected: { backgroundColor: colors.ink, borderColor: colors.ink },
  methodText: { color: colors.ink, fontSize: 10, fontWeight: '700' },
  selectedLight: { color: colors.white },
  dateRow: { gap: 8, paddingVertical: 25 },
  dateCard: { alignItems: 'center', borderColor: colors.line, borderRadius: 8, borderWidth: 1, paddingHorizontal: 17, paddingVertical: 14 },
  dateCardSelected: { backgroundColor: colors.ink, borderColor: colors.ink },
  dateDay: { color: colors.muted, fontSize: 8, fontWeight: '800' },
  dateNumber: { color: colors.ink, fontFamily: fonts.serif, fontSize: 25, marginVertical: 4 },
  dateMonth: { color: colors.muted, fontSize: 8, fontWeight: '700' },
  slotList: { gap: 9 },
  slot: { alignItems: 'center', borderColor: colors.line, borderRadius: 8, borderWidth: 1, flexDirection: 'row', padding: 16 },
  radio: { borderColor: '#AAA69E', borderRadius: 7, borderWidth: 1, height: 14, marginRight: 12, width: 14 },
  radioSelected: { backgroundColor: colors.gold, borderColor: colors.gold, borderWidth: 3 },
  slotText: { color: colors.ink, fontSize: 13 },
  helperText: { color: colors.muted, fontSize: 11, lineHeight: 17, marginTop: 14 },
  fields: { gap: 18, marginTop: 25 },
  multiline: { minHeight: 84 },
  summaryCard: { backgroundColor: colors.white, borderColor: colors.line, borderWidth: 1, marginTop: 24, paddingHorizontal: 17 },
  summaryRow: { borderBottomColor: colors.line, borderBottomWidth: 1, flexDirection: 'row', paddingVertical: 16 },
  summaryLabel: { color: colors.gold, fontSize: 8, fontWeight: '800', letterSpacing: 0.9, width: 83 },
  summaryValue: { color: colors.ink, flex: 1, fontSize: 12, lineHeight: 18 },
  notice: { backgroundColor: colors.ivory, flexDirection: 'row', marginTop: 14, padding: 14 },
  noticeIcon: { color: colors.gold, fontFamily: fonts.serif, fontSize: 19, marginRight: 10 },
  noticeText: { color: colors.muted, flex: 1, fontSize: 11, lineHeight: 17 },
  formActions: { alignItems: 'center', flexDirection: 'row', gap: 11, marginTop: 29 },
  backButton: { alignItems: 'center', borderColor: colors.line, borderRadius: 8, borderWidth: 1, justifyContent: 'center', minHeight: 49, width: 78 },
  backButtonText: { color: colors.ink, fontSize: 9, fontWeight: '800', letterSpacing: 1 },
  nextButton: { flex: 1 },
  clientHero: { backgroundColor: colors.ivory, paddingHorizontal: 22, paddingVertical: 45 },
  ordersBody: { padding: 17 },
  emptyState: { alignItems: 'center', paddingHorizontal: 20, paddingVertical: 58 },
  emptyIcon: { color: colors.gold, fontSize: 44 },
  emptyTitle: { color: colors.ink, fontFamily: fonts.serif, fontSize: 29, marginTop: 16 },
  emptyCopy: { color: colors.muted, fontSize: 13, lineHeight: 20, marginBottom: 27, marginTop: 10, textAlign: 'center' },
  orderCard: { backgroundColor: colors.white, borderColor: colors.line, borderWidth: 1, marginBottom: 13, padding: 18 },
  orderHeader: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' },
  orderRef: { color: colors.ink, fontSize: 9, fontWeight: '800', letterSpacing: 1 },
  status: { color: colors.success, fontSize: 7, fontWeight: '800', letterSpacing: 0.8 },
  orderServices: { color: colors.ink, fontFamily: fonts.serif, fontSize: 23, marginTop: 21 },
  orderMeta: { color: colors.muted, fontSize: 11, marginTop: 7 },
  tracker: { flexDirection: 'row', marginTop: 28 },
  trackStep: { alignItems: 'center', flex: 1, position: 'relative' },
  trackDot: { backgroundColor: '#D8D4CC', borderRadius: 5, height: 9, width: 9, zIndex: 2 },
  trackDotActive: { backgroundColor: colors.gold },
  trackLine: { backgroundColor: '#D8D4CC', height: 1, left: '54%', position: 'absolute', top: 4, width: '92%' },
  trackLabel: { color: colors.muted, fontSize: 7, marginTop: 8, textAlign: 'center' },
  accountBody: { padding: 22 },
  accountAction: { marginTop: 22 },
  forgot: { color: colors.ink, fontSize: 8, fontWeight: '800', letterSpacing: 1, marginTop: 18, textAlign: 'center' },
  accountDivider: { alignItems: 'center', flexDirection: 'row', gap: 12, marginVertical: 29 },
  accountLine: { backgroundColor: colors.line, flex: 1, height: 1 },
  or: { color: colors.muted, fontSize: 8 },
  newTitle: { color: colors.ink, fontFamily: fonts.serif, fontSize: 24, textAlign: 'center' },
  newCopy: { color: colors.muted, fontSize: 12, lineHeight: 18, marginBottom: 21, marginTop: 8, textAlign: 'center' },
  profileBody: { padding: 17 },
  profileCard: { alignItems: 'center', backgroundColor: colors.white, borderColor: colors.line, borderWidth: 1, flexDirection: 'row', marginBottom: 18, padding: 17 },
  avatar: { backgroundColor: colors.ink, borderRadius: 24, color: colors.white, fontFamily: fonts.serif, fontSize: 22, height: 48, lineHeight: 48, marginRight: 14, textAlign: 'center', width: 48 },
  profileEmail: { color: colors.ink, fontSize: 13, fontWeight: '700' },
  profileMember: { color: colors.gold, fontSize: 7, fontWeight: '800', letterSpacing: 1, marginTop: 5 },
  profileItem: { alignItems: 'center', borderBottomColor: colors.line, borderBottomWidth: 1, flexDirection: 'row', paddingHorizontal: 5, paddingVertical: 18 },
  profileItemText: { color: colors.ink, flex: 1, fontFamily: fonts.serif, fontSize: 18 },
  profileArrow: { color: colors.gold, fontSize: 17 },
  plusCard: { backgroundColor: colors.gold, marginTop: 25, padding: 22 },
  plusLogo: { color: colors.white, fontSize: 11, fontWeight: '800', letterSpacing: 1.5 },
  plusTitle: { color: colors.white, fontFamily: fonts.serif, fontSize: 27, marginTop: 16 },
  plusCopy: { color: '#FFF7E8', fontSize: 12, lineHeight: 18, marginBottom: 20, marginTop: 8 },
  signOut: { color: colors.error, fontSize: 8, fontWeight: '800', letterSpacing: 1.1, marginVertical: 29, textAlign: 'center' },
});
