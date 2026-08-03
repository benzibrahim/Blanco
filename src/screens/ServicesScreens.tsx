import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button, FAQList, PageHero, SectionHeading } from '../components';
import { images, Service, services } from '../data';
import { colors, fonts, shared } from '../theme';
import { Navigation } from '../types';

export function ServicesScreen({ navigation }: { navigation: Navigation }) {
  return (
    <ScrollView contentContainerStyle={shared.screen} showsVerticalScrollIndicator={false}>
      <PageHero
        compact
        copy="From everyday shirts to couture, every piece receives the process and attention it deserves."
        eyebrow="LONDON · SINCE 2013"
        image={images.servicesHero}
        title={'Luxury garment\ncare services.'}
      />
      <View style={shared.section}>
        <SectionHeading
          copy="Choose a service to see how we care for each fabric, finish and construction. Not sure? Our specialists will select the right treatment on inspection."
          eyebrow="WHAT WE CARE FOR"
          title={'Every garment.\nEvery occasion.'}
        />
      </View>
      <View style={styles.grid}>
        {services.map((service) => (
          <Pressable
            key={service.id}
            onPress={() => navigation.navigate({ name: 'service', serviceId: service.id })}
            style={styles.card}
          >
            <Image source={{ uri: service.image }} style={styles.image} />
            <View style={styles.cardBody}>
              <Text style={styles.number}>{service.number}</Text>
              <Text style={styles.title}>{service.title}</Text>
              <Text numberOfLines={3} style={styles.summary}>{service.summary}</Text>
              <View style={styles.cardFooter}>
                <Text style={styles.price}>{service.price}</Text>
                <Text style={styles.arrow}>→</Text>
              </View>
            </View>
          </Pressable>
        ))}
      </View>
      <View style={styles.darkCta}>
        <SectionHeading
          copy="Tell us what you need cared for. We will inspect each piece and confirm the right treatment."
          eyebrow="READY WHEN YOU ARE"
          light
          title={'Your wardrobe,\nin expert hands.'}
        />
        <View style={styles.ctaButton}>
          <Button onPress={() => navigation.navigate({ name: 'book' })} variant="light">
            START A BOOKING
          </Button>
        </View>
      </View>
    </ScrollView>
  );
}

export function ServiceDetailScreen({ navigation, service }: { navigation: Navigation; service: Service }) {
  return (
    <ScrollView contentContainerStyle={shared.screen} showsVerticalScrollIndicator={false}>
      <PageHero compact eyebrow={`SERVICE ${service.number}`} image={service.image} title={service.title} />
      <View style={shared.section}>
        <Text style={shared.eyebrow}>SPECIALIST CARE</Text>
        <Text style={shared.title}>{service.summary}</Text>
        <Text style={[shared.body, styles.detailCopy]}>{service.description}</Text>
        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <Text style={styles.metaLabel}>PRICING</Text>
            <Text style={styles.metaValue}>{service.price}</Text>
          </View>
          <View style={styles.metaItem}>
            <Text style={styles.metaLabel}>TURNAROUND</Text>
            <Text style={styles.metaValue}>{service.turnaround}</Text>
          </View>
        </View>
        <View style={styles.features}>
          {service.features.map((feature) => (
            <View key={feature} style={styles.feature}>
              <Text style={styles.featureCheck}>✓</Text>
              <Text style={styles.featureText}>{feature}</Text>
            </View>
          ))}
        </View>
        <Button onPress={() => navigation.navigate({ name: 'book', serviceId: service.id })} fullWidth>
          BOOK THIS SERVICE
        </Button>
      </View>

      <View style={styles.careSection}>
        <Text style={shared.eyebrowLight}>THE BLANC STANDARD</Text>
        <Text style={shared.headingLight}>Craft over speed.{`\n`}Care over convenience.</Text>
        <Text style={[shared.bodyLight, styles.careCopy]}>
          Every item is logged, inspected and quality checked. If anything requires a different approach,
          we contact you before work begins.
        </Text>
      </View>

      <View style={shared.section}>
        <SectionHeading eyebrow="QUESTIONS" title="Good to know." />
        <FAQList />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  grid: { gap: 13, paddingBottom: 58, paddingHorizontal: 15 },
  card: { backgroundColor: colors.white, borderColor: colors.line, borderWidth: 1, flexDirection: 'row', minHeight: 166 },
  image: { backgroundColor: colors.ivory, width: 137 },
  cardBody: { flex: 1, padding: 15 },
  number: { color: colors.gold, fontFamily: fonts.serif, fontSize: 11, marginBottom: 8 },
  title: { color: colors.ink, fontFamily: fonts.serif, fontSize: 21, lineHeight: 24 },
  summary: { color: colors.muted, fontSize: 11, lineHeight: 16, marginTop: 7 },
  cardFooter: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginTop: 'auto', paddingTop: 8 },
  price: { color: colors.ink, fontSize: 9, fontWeight: '700', letterSpacing: 0.4 },
  arrow: { color: colors.gold, fontSize: 17 },
  darkCta: { backgroundColor: colors.ink, paddingHorizontal: 22, paddingVertical: 57 },
  ctaButton: { marginTop: 27 },
  detailCopy: { marginTop: 22 },
  metaRow: { borderBottomColor: colors.line, borderBottomWidth: 1, borderTopColor: colors.line, borderTopWidth: 1, flexDirection: 'row', marginVertical: 28, paddingVertical: 20 },
  metaItem: { flex: 1 },
  metaLabel: { color: colors.gold, fontSize: 8, fontWeight: '800', letterSpacing: 1.2, marginBottom: 7 },
  metaValue: { color: colors.ink, fontFamily: fonts.serif, fontSize: 17 },
  features: { gap: 13, marginBottom: 29 },
  feature: { alignItems: 'center', flexDirection: 'row' },
  featureCheck: { color: colors.gold, fontSize: 16, marginRight: 11 },
  featureText: { color: colors.ink, fontSize: 13 },
  careSection: { backgroundColor: colors.ink, paddingHorizontal: 22, paddingVertical: 55 },
  careCopy: { marginTop: 20 },
});
