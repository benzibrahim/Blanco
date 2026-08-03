import { Image, Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button, FAQList, PageHero, SectionHeading } from '../components';
import { images, processSteps, studios } from '../data';
import { colors, fonts, shared } from '../theme';
import { Navigation } from '../types';

export function BridalScreen({ navigation }: { navigation: Navigation }) {
  const bridalServices = [
    ['01', 'Wedding dress cleaning', 'Individual inspection, documentation, hand treatment and a process chosen for your gown.'],
    ['02', 'Preservation', 'Acid-free tissue and breathable packaging protect fabrics, structure and embellishment.'],
    ['03', 'Restoration', 'Vintage lace, aged silk, embroidery and beading revived with respect for their history.'],
    ['04', 'Bridal alterations', 'Private fittings and in-house couture alteration at our Chelsea atelier.'],
  ];

  return (
    <ScrollView contentContainerStyle={shared.screen} showsVerticalScrollIndicator={false}>
      <PageHero
        copy="Individually inspected. Hand spot-cleaned. Documented before we touch it."
        eyebrow="CHELSEA BRIDAL STUDIO"
        image={images.bridalHero}
        title={'London’s bridal\natelier.'}
      >
        <Button onPress={() => navigation.navigate({ name: 'book', serviceId: 'bridal' })} variant="light">
          BOOK A CONSULTATION
        </Button>
      </PageHero>
      <View style={shared.section}>
        <SectionHeading
          copy="Your wedding dress is irreplaceable. Every gown is photographed and logged before our specialists hand-treat each area and begin the full cleaning process."
          eyebrow="WEDDING DRESS CARE"
          title={'No two dresses.\nNo two stories.'}
        />
      </View>
      <Image source={{ uri: images.bridalDetail }} style={styles.bridalImage} />
      <View style={styles.editorialList}>
        {bridalServices.map(([number, title, copy]) => (
          <View key={number} style={styles.editorialItem}>
            <Text style={styles.editorialNumber}>{number}</Text>
            <View style={styles.editorialBody}>
              <Text style={styles.editorialTitle}>{title}</Text>
              <Text style={styles.editorialCopy}>{copy}</Text>
            </View>
          </View>
        ))}
      </View>
      <View style={styles.bridalWhy}>
        <SectionHeading eyebrow="WHY BRIDES CHOOSE BLANC" light title={'Private. Precise.\nEntirely in-house.'} />
        <View style={styles.tickList}>
          {['Every gown fully documented', 'Hand spot-cleaning', 'Non-toxic wet clean or liquid CO₂', 'Woolmark-accredited care', 'Private Chelsea fitting room'].map((item) => (
            <View key={item} style={styles.tickItem}>
              <Text style={styles.tick}>✓</Text>
              <Text style={styles.tickText}>{item}</Text>
            </View>
          ))}
        </View>
        <Button onPress={() => Linking.openURL('tel:02080042630')} variant="outline">
          CALL THE BRIDAL TEAM
        </Button>
      </View>
      <View style={shared.section}>
        <SectionHeading eyebrow="BRIDAL FAQ" title="Your gown, answered." />
        <FAQList />
      </View>
    </ScrollView>
  );
}

export function ProcessScreen({ navigation }: { navigation: Navigation }) {
  return (
    <ScrollView contentContainerStyle={shared.screen} showsVerticalScrollIndicator={false}>
      <PageHero
        compact
        copy="Wet cleaning, liquid CO₂ and human expertise—selected individually for every piece."
        eyebrow="AWARD-WINNING PROCESS"
        image={images.processHero}
        title={'Clean technology.\nOld-world care.'}
      />
      <View style={shared.section}>
        <SectionHeading
          copy="Conventional dry cleaning often relies on toxic PERC. BLANC was built around healthier technologies that protect your garments, our team and the environment."
          eyebrow="WHY BLANC"
          title={'No shortcuts.\nNo PERC. Ever.'}
        />
        <View style={styles.statsRow}>
          <View style={styles.stat}><Text style={styles.statValue}>99%</Text><Text style={styles.statLabel}>CO₂ RECAPTURED</Text></View>
          <View style={styles.stat}><Text style={styles.statValue}>0</Text><Text style={styles.statLabel}>TOXIC SOLVENTS</Text></View>
          <View style={styles.stat}><Text style={styles.statValue}>4K</Text><Text style={styles.statLabel}>ITEM RECORDING</Text></View>
        </View>
      </View>
      <View style={styles.processSection}>
        <Text style={shared.eyebrowLight}>FROM DOOR TO DOOR</Text>
        <Text style={shared.titleLight}>Our process,{`\n`}step by step.</Text>
        <View style={styles.processList}>
          {processSteps.map(([number, title, copy], index) => (
            <View key={number} style={styles.processItem}>
              <View style={styles.processRail}>
                <Text style={styles.processNumber}>{number}</Text>
                {index < processSteps.length - 1 ? <View style={styles.processLine} /> : null}
              </View>
              <View style={styles.processBody}>
                <Text style={styles.processTitle}>{title}</Text>
                <Text style={styles.processCopy}>{copy}</Text>
              </View>
            </View>
          ))}
        </View>
        <Button onPress={() => navigation.navigate({ name: 'book' })} fullWidth variant="light">
          SCHEDULE A COLLECTION
        </Button>
      </View>
      <View style={shared.section}>
        <SectionHeading eyebrow="CLEAN TECHNOLOGY" title={'Two processes.\nOne standard.'} />
        <View style={styles.techCards}>
          <View style={styles.techCard}>
            <Text style={styles.techSymbol}>CO₂</Text>
            <Text style={styles.techTitle}>Liquid CO₂ cleaning</Text>
            <Text style={styles.techCopy}>No water waste, no heat damage and exceptionally effective on oil-based stains and structured fabrics.</Text>
          </View>
          <View style={styles.techCard}>
            <Text style={styles.techSymbol}>O₃</Text>
            <Text style={styles.techTitle}>Ozone treatment</Text>
            <Text style={styles.techCopy}>A chemical-free, hypoallergenic process that sanitises pieces and removes smoke, sweat and mould odours.</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

export function StudiosScreen({ navigation }: { navigation: Navigation }) {
  const openMaps = (address: string) => Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`);

  return (
    <ScrollView contentContainerStyle={shared.screen} showsVerticalScrollIndicator={false}>
      <View style={styles.studiosHero}>
        <SectionHeading
          copy="Drop in, speak with a specialist and leave your wardrobe in expert hands."
          eyebrow="OUR STUDIOS"
          title={'Four addresses.\nOne standard.'}
        />
      </View>
      <View style={styles.studioCards}>
        {studios.map((studio) => (
          <View key={studio.id} style={styles.studioCard}>
            <Image source={{ uri: studio.image }} style={styles.studioImage} />
            <View style={styles.studioBody}>
              <Text style={styles.studioArea}>{studio.area}</Text>
              <Text style={styles.studioName}>{studio.name}</Text>
              <Text style={styles.studioDetail}>{studio.detail}</Text>
              <Text style={styles.studioAddress}>{studio.address}{`\n`}{studio.postcode}</Text>
              <Text style={styles.studioHours}>{studio.hours}</Text>
              <View style={styles.studioActions}>
                <Pressable onPress={() => openMaps(`${studio.address}, ${studio.postcode}`)} style={styles.textAction}>
                  <Text style={styles.textActionLabel}>DIRECTIONS →</Text>
                </Pressable>
                <Pressable onPress={() => Linking.openURL('tel:02080042630')} style={styles.textAction}>
                  <Text style={styles.textActionLabel}>CALL STUDIO</Text>
                </Pressable>
              </View>
            </View>
          </View>
        ))}
      </View>
      <View style={styles.studioCta}>
        <Text style={shared.eyebrowLight}>PREFER COLLECTION?</Text>
        <Text style={shared.headingLight}>We come to you.</Text>
        <Text style={[shared.bodyLight, styles.studioCtaCopy]}>Morning, afternoon and evening slots across our London collection zone.</Text>
        <Button onPress={() => navigation.navigate({ name: 'book' })} variant="light">BOOK COLLECTION</Button>
      </View>
    </ScrollView>
  );
}

export function MembershipScreen({ navigation }: { navigation: Navigation }) {
  const benefits = [
    ['10%', 'off cleaning & tailoring', 'Applied automatically to every eligible order all year.'],
    ['20%', 'off BLANC merchandise', 'Preferred pricing across our considered home-care collection.'],
    ['FIRST', 'access to promotions', 'Seasonal offers before they open to the general public.'],
    ['APP', 'membership status', 'Your BLANC+ benefits live directly inside your profile.'],
  ];

  return (
    <ScrollView contentContainerStyle={shared.screen} showsVerticalScrollIndicator={false}>
      <View style={styles.membershipHero}>
        <Text style={styles.membershipLogo}>BLANC+</Text>
        <Text style={styles.membershipHeroTitle}>More than a discount.{`\n`}A different way to care.</Text>
        <Text style={styles.membershipHeroCopy}>Priority access and preferred pricing for the wardrobe you live in, season after season.</Text>
      </View>
      <View style={shared.section}>
        <SectionHeading
          copy="If you use our studios or home collection more than three times a year, BLANC+ can pay for itself."
          eyebrow="£50 PER YEAR"
          title={'Built for your\nwhole wardrobe.'}
        />
        <View style={styles.benefitsGrid}>
          {benefits.map(([value, title, copy]) => (
            <View key={title} style={styles.benefitCard}>
              <Text style={styles.benefitValue}>{value}</Text>
              <Text style={styles.benefitTitle}>{title}</Text>
              <Text style={styles.benefitCopy}>{copy}</Text>
            </View>
          ))}
        </View>
      </View>
      <View style={styles.priceCardWrap}>
        <View style={styles.priceCard}>
          <Text style={styles.priceEyebrow}>BLANC+ MEMBERSHIP</Text>
          <View style={styles.priceLine}><Text style={styles.priceAmount}>£50</Text><Text style={styles.priceTerm}> / YEAR</Text></View>
          <Text style={styles.priceCopy}>No minimum orders. Cancel any time. Membership renews annually.</Text>
          <Button onPress={() => Linking.openURL('https://blancliving.typeform.com')} fullWidth variant="gold">JOIN BLANC+</Button>
          <Pressable onPress={() => navigation.navigate({ name: 'account' })}>
            <Text style={styles.memberSignin}>ALREADY A MEMBER? SIGN IN</Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}

export function AboutScreen({ navigation }: { navigation: Navigation }) {
  return (
    <ScrollView contentContainerStyle={shared.screen} showsVerticalScrollIndicator={false}>
      <PageHero
        compact
        copy="An independent London garment care house built to change a toxic industry."
        eyebrow="OUR STORY"
        image={images.aboutHero}
        title={'Some industries\nresist change.'}
      />
      <View style={shared.section}>
        <SectionHeading
          copy="When BLANC opened in Marylebone in 2013, conventional dry cleaning was transactional and reliant on toxic solvents. We replaced both the process and the experience."
          eyebrow="FOUNDED IN MARYLEBONE"
          title={'BLANC was built\nto force it.'}
        />
        <Text style={[shared.body, styles.aboutSecondCopy]}>
          Liquid CO₂ technology, biodegradable detergents and master tailors became the foundation of a quieter, healthier standard. Four studios and more than a decade later, that conviction has not changed.
        </Text>
      </View>
      <Image source={{ uri: images.craft }} style={styles.aboutImage} />
      <View style={styles.valuesSection}>
        <Text style={shared.eyebrowLight}>OUR VALUES</Text>
        {[
          ['I', 'Craft', 'Every garment individually inspected, tracked and returned better than it arrived.'],
          ['II', 'Care', 'Natural processes, considered decisions and no shortcuts.'],
          ['III', 'Discretion', 'Every piece—and every customer—handled with quiet respect.'],
          ['IV', 'Trust', 'Part of our London neighbourhoods for more than a decade.'],
        ].map(([number, title, copy]) => (
          <View key={number} style={styles.valueItem}>
            <Text style={styles.valueNumber}>{number}</Text>
            <View style={styles.valueBody}><Text style={styles.valueTitle}>{title}</Text><Text style={styles.valueCopy}>{copy}</Text></View>
          </View>
        ))}
      </View>
      <View style={shared.section}>
        <SectionHeading eyebrow="THE NEXT CHAPTER" title={'Care. Repair.\nRewear.'} copy="The most sustainable garment is the one already in your wardrobe. Our role is to help it live beautifully for longer." />
        <View style={styles.aboutCta}><Button onPress={() => navigation.navigate({ name: 'services' })}>EXPLORE OUR SERVICES</Button></View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  bridalImage: { height: 310, width: '100%' },
  editorialList: { paddingHorizontal: 22, paddingVertical: 48 },
  editorialItem: { borderBottomColor: colors.line, borderBottomWidth: 1, flexDirection: 'row', paddingVertical: 23 },
  editorialNumber: { color: colors.gold, fontFamily: fonts.serif, fontSize: 13, width: 43 },
  editorialBody: { flex: 1 },
  editorialTitle: { color: colors.ink, fontFamily: fonts.serif, fontSize: 23, marginBottom: 9 },
  editorialCopy: { color: colors.muted, fontSize: 13, lineHeight: 21 },
  bridalWhy: { backgroundColor: colors.ink, paddingHorizontal: 22, paddingVertical: 54 },
  tickList: { gap: 14, marginBottom: 28, marginTop: 28 },
  tickItem: { alignItems: 'center', flexDirection: 'row' },
  tick: { color: colors.goldLight, fontSize: 16, marginRight: 11 },
  tickText: { color: '#E3E0DA', fontSize: 13 },
  statsRow: { borderBottomColor: colors.line, borderBottomWidth: 1, borderTopColor: colors.line, borderTopWidth: 1, flexDirection: 'row', marginTop: 31, paddingVertical: 23 },
  stat: { alignItems: 'center', flex: 1 },
  statValue: { color: colors.ink, fontFamily: fonts.serif, fontSize: 26 },
  statLabel: { color: colors.muted, fontSize: 7, fontWeight: '800', letterSpacing: 0.8, marginTop: 6 },
  processSection: { backgroundColor: colors.ink, paddingHorizontal: 22, paddingVertical: 55 },
  processList: { marginTop: 36 },
  processItem: { flexDirection: 'row', minHeight: 125 },
  processRail: { alignItems: 'center', marginRight: 18, width: 32 },
  processNumber: { color: colors.goldLight, fontFamily: fonts.serif, fontSize: 16 },
  processLine: { backgroundColor: '#464541', flex: 1, marginVertical: 9, width: 1 },
  processBody: { flex: 1, paddingBottom: 27 },
  processTitle: { color: colors.white, fontFamily: fonts.serif, fontSize: 23, marginBottom: 8 },
  processCopy: { color: '#BEBAB2', fontSize: 13, lineHeight: 20 },
  techCards: { gap: 13, marginTop: 29 },
  techCard: { backgroundColor: colors.ivory, padding: 22 },
  techSymbol: { color: colors.gold, fontFamily: fonts.serif, fontSize: 30 },
  techTitle: { color: colors.ink, fontFamily: fonts.serif, fontSize: 23, marginBottom: 11, marginTop: 14 },
  techCopy: { color: colors.muted, fontSize: 13, lineHeight: 21 },
  studiosHero: { backgroundColor: colors.ivory, paddingHorizontal: 22, paddingVertical: 55 },
  studioCards: { gap: 17, paddingHorizontal: 15, paddingVertical: 38 },
  studioCard: { backgroundColor: colors.white, borderColor: colors.line, borderWidth: 1 },
  studioImage: { height: 238, width: '100%' },
  studioBody: { padding: 21 },
  studioArea: { color: colors.gold, fontSize: 9, fontWeight: '800', letterSpacing: 1.3 },
  studioName: { color: colors.ink, fontFamily: fonts.serif, fontSize: 30, marginTop: 9 },
  studioDetail: { color: colors.muted, fontSize: 13, lineHeight: 20, marginTop: 10 },
  studioAddress: { color: colors.ink, fontSize: 13, lineHeight: 20, marginTop: 17 },
  studioHours: { color: colors.muted, fontSize: 10, marginTop: 10 },
  studioActions: { borderTopColor: colors.line, borderTopWidth: 1, flexDirection: 'row', gap: 24, marginTop: 19, paddingTop: 17 },
  textAction: { paddingVertical: 3 },
  textActionLabel: { color: colors.ink, fontSize: 8, fontWeight: '800', letterSpacing: 1 },
  studioCta: { backgroundColor: colors.ink, paddingHorizontal: 22, paddingVertical: 54 },
  studioCtaCopy: { marginBottom: 26, marginTop: 15 },
  membershipHero: { backgroundColor: colors.gold, paddingHorizontal: 22, paddingVertical: 66 },
  membershipLogo: { color: colors.white, fontSize: 13, fontWeight: '800', letterSpacing: 2.2, marginBottom: 25 },
  membershipHeroTitle: { color: colors.white, fontFamily: fonts.serif, fontSize: 42, lineHeight: 46 },
  membershipHeroCopy: { color: '#FFF7E8', fontSize: 14, lineHeight: 22, marginTop: 20 },
  benefitsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 31 },
  benefitCard: { backgroundColor: colors.ivory, minHeight: 188, padding: 17, width: '48%' },
  benefitValue: { color: colors.gold, fontFamily: fonts.serif, fontSize: 28 },
  benefitTitle: { color: colors.ink, fontFamily: fonts.serif, fontSize: 18, lineHeight: 22, marginTop: 9 },
  benefitCopy: { color: colors.muted, fontSize: 11, lineHeight: 17, marginTop: 9 },
  priceCardWrap: { backgroundColor: colors.ink, padding: 22 },
  priceCard: { backgroundColor: colors.white, padding: 23 },
  priceEyebrow: { color: colors.gold, fontSize: 9, fontWeight: '800', letterSpacing: 1.3 },
  priceLine: { alignItems: 'flex-end', flexDirection: 'row', marginTop: 19 },
  priceAmount: { color: colors.ink, fontFamily: fonts.serif, fontSize: 57 },
  priceTerm: { color: colors.muted, fontSize: 9, fontWeight: '700', marginBottom: 11 },
  priceCopy: { color: colors.muted, fontSize: 12, lineHeight: 19, marginBottom: 23, marginTop: 10 },
  memberSignin: { color: colors.ink, fontSize: 8, fontWeight: '800', letterSpacing: 1, marginTop: 19, textAlign: 'center' },
  aboutSecondCopy: { marginTop: 18 },
  aboutImage: { height: 310, width: '100%' },
  valuesSection: { backgroundColor: colors.ink, paddingHorizontal: 22, paddingVertical: 54 },
  valueItem: { borderBottomColor: '#393936', borderBottomWidth: 1, flexDirection: 'row', paddingVertical: 22 },
  valueNumber: { color: colors.goldLight, fontFamily: fonts.serif, fontSize: 13, width: 43 },
  valueBody: { flex: 1 },
  valueTitle: { color: colors.white, fontFamily: fonts.serif, fontSize: 24, marginBottom: 8 },
  valueCopy: { color: '#BDB9B1', fontSize: 13, lineHeight: 20 },
  aboutCta: { marginTop: 27 },
});
