import { FontAwesome } from '@expo/vector-icons';
import { ComponentProps, useEffect, useRef, useState } from 'react';
import { Alert, Animated, Easing, Image, ImageBackground, Linking, Pressable, ScrollView, StyleSheet, Text, TextInput, useWindowDimensions, View } from 'react-native';
import { Button, FAQList, PageHero, SectionHeading } from '../components';
import { images, materials, services, studios } from '../data';
import { colors, fonts, shared } from '../theme';
import { Navigation, Route } from '../types';

const garmentsWeCareFor: { label: string; route: Route }[] = [
  { label: 'Wedding dresses & bridal gowns', route: { name: 'bridal' } },
  { label: 'Evening gowns & occasionwear', route: { name: 'service', serviceId: 'dry-cleaning' } },
  { label: 'Couture & designer pieces', route: { name: 'service', serviceId: 'dry-cleaning' } },
  { label: 'Tailored suits & formalwear', route: { name: 'service', serviceId: 'alterations' } },
];

const testimonials = [
  ['“Every piece comes back beautifully finished, with the level of care I expect for the clothes I value.”', 'CHELSEA'],
  ['“The collection service is effortless and the team always explains the right treatment before proceeding.”', 'SOUTH KENSINGTON'],
  ['“Precise, discreet and consistently excellent—from tailoring to specialist cleaning.”', 'MAYFAIR'],
];

const membershipTiers = [
  ['STANDARD', 'Pay as you go', 'All services with complimentary delivery on qualifying orders.'],
  ['BLANC+ PRE-PAY', 'Credit bundles', 'Purchase credit in advance and unlock preferred pricing.'],
  ['BLANC+ PREMIUM', 'Membership', 'Priority access, dedicated support and exclusive benefits.'],
];

const tickerItems = ['FREE COLLECTION OVER £30', 'EXPRESS SERVICE AVAILABLE', 'LIQUID CO₂ TECHNOLOGY', 'NO PERC IN OUR PROCESS'];

const locationGroups = [
  ['CENTRAL LONDON', ['Bloomsbury', 'City', 'Covent Garden', 'Fitzrovia', 'Holborn', 'Marylebone', 'Mayfair', 'Oxford Street', 'Regent Street', 'Soho']],
  ['WEST LONDON', ['Bayswater', 'Brook Green', 'Chiswick', 'Hammersmith', 'High Street Kensington', 'Holland Park', 'Notting Hill', 'Shepherd’s Bush', 'West Kensington']],
  ['SOUTH LONDON', ['Battersea', 'Belgravia', 'Chelsea', 'Clapham', 'Earl’s Court', 'Fulham', 'Knightsbridge', 'Parsons Green', 'Pimlico', 'South Kensington', 'Victoria']],
  ['NORTH LONDON', ['Angel', 'Camden', 'Hampstead', 'Highbury', 'Kilburn', 'King’s Cross', 'Primrose Hill', 'Queen’s Park', 'St John’s Wood', 'West Hampstead']],
];

type FooterLink = { label: string; route?: Route; url?: string };

const footerGroups: { title: string; items: FooterLink[] }[] = [
  {
    title: 'STORES',
    items: ['Marylebone', 'Notting Hill', 'Chelsea', 'South Kensington'].map((label) => ({ label, route: { name: 'studios' } })),
  },
  {
    title: 'HELP',
    items: [
      { label: 'Contact', url: 'mailto:info@blancliving.co' },
      { label: 'Our Experts', route: { name: 'about' } },
      { label: 'Privacy', url: 'https://blancliving.co/pages/privacy-policy' },
      { label: 'Cookies', url: 'https://blancliving.co/pages/cookie-policy' },
      { label: 'Terms & Conditions', url: 'https://blancliving.co/pages/terms-conditions' },
      { label: 'FAQ', url: 'https://blancliving.co/pages/faq' },
    ],
  },
  {
    title: 'BLANC SERVICES',
    items: [
      { label: 'Dry Cleaning', route: { name: 'service', serviceId: 'dry-cleaning' } },
      { label: 'Alterations & Repairs', route: { name: 'service', serviceId: 'alterations' } },
      { label: 'Laundry Wash & Fold', route: { name: 'service', serviceId: 'laundry' } },
      { label: 'Shirt Service', route: { name: 'service', serviceId: 'laundry' } },
      { label: 'Home & Bedding', route: { name: 'service', serviceId: 'home' } },
      { label: 'Leather Care', route: { name: 'service', serviceId: 'leather' } },
      { label: 'Wedding', route: { name: 'bridal' } },
      { label: 'Ozone Disinfection', route: { name: 'service', serviceId: 'co2-ozone' } },
      { label: 'BLANC+', route: { name: 'membership' } },
    ],
  },
];

const socialLinks: { icon: ComponentProps<typeof FontAwesome>['name']; label: string; url: string }[] = [
  { icon: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/Blanclivingco' },
  { icon: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/blanclivingco/' },
  { icon: 'pinterest', label: 'Pinterest', url: 'https://www.pinterest.co.uk/blancliving/' },
  { icon: 'twitter', label: 'Twitter', url: 'https://twitter.com/Blanclivingco' },
];

export function HomeScreen({ navigation }: { navigation: Navigation }) {
  const { width } = useWindowDimensions();
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [footerSection, setFooterSection] = useState<string | null>(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const homeScrollRef = useRef<ScrollView>(null);
  const testimonialScrollRef = useRef<ScrollView>(null);
  const [tickerWidth, setTickerWidth] = useState(0);
  const tickerTranslateX = useRef(new Animated.Value(0)).current;
  const cardWidth = Math.min(294, width - 44);
  const testimonialWidth = width - 44;
  const cardGap = 12;
  const initialCardInset = 22;
  const centeredCardInset = Math.max(22, (width - cardWidth) / 2);
  const snapAdjustment = centeredCardInset - initialCardInset;

  useEffect(() => {
    if (!tickerWidth) return;
    tickerTranslateX.setValue(0);
    const animation = Animated.loop(
      Animated.timing(tickerTranslateX, {
        duration: Math.max(12000, tickerWidth * 22),
        easing: Easing.linear,
        toValue: -tickerWidth,
        useNativeDriver: true,
      }),
    );
    animation.start();
    return () => animation.stop();
  }, [tickerTranslateX, tickerWidth]);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial((current) => {
        const next = (current + 1) % testimonials.length;
        testimonialScrollRef.current?.scrollTo({
          animated: true,
          x: next * (testimonialWidth + cardGap),
        });
        return next;
      });
    }, 4200);

    return () => clearInterval(interval);
  }, [testimonialWidth]);

  const openFooterLink = (item: FooterLink) => {
    if (item.route) navigation.navigate(item.route);
    if (item.url) Linking.openURL(item.url);
  };

  const subscribeToNewsletter = () => {
    if (!/^\S+@\S+\.\S+$/.test(newsletterEmail.trim())) {
      Alert.alert('Enter a valid email', 'Please check the email address and try again.');
      return;
    }
    Linking.openURL(`https://blancliving.co/?contact[email]=${encodeURIComponent(newsletterEmail.trim())}#contact_form`);
  };

  return (
    <ScrollView
      automaticallyAdjustKeyboardInsets
      contentContainerStyle={[shared.screen, styles.homeScreen]}
      keyboardShouldPersistTaps="handled"
      ref={homeScrollRef}
      showsVerticalScrollIndicator={false}
    >
      <PageHero
        copy="London's luxury garment care house, trusted with the irreplaceable."
        eyebrow="SPECIALIST GARMENT CARE · LONDON"
        image={images.homeHero}
        raised
        title={'Your garments\nhave a story.'}
      >
        <Button onPress={() => navigation.navigate({ name: 'book' })} variant="light">
          SCHEDULE A COLLECTION
        </Button>
      </PageHero>

      <View style={styles.trustStrip}>
        <View style={styles.trustItem}>
          <Text style={styles.trustValue}>EST. 2013</Text>
          <Text style={styles.trustLabel}>MARYLEBONE</Text>
        </View>
        <View style={styles.trustDivider} />
        <View style={styles.trustItem}>
          <Text style={styles.trustValue}>4</Text>
          <Text style={styles.trustLabel}>LONDON STUDIOS</Text>
        </View>
        <View style={styles.trustDivider} />
        <View style={styles.trustItem}>
          <Text style={styles.trustValue}>ZERO PERC</Text>
          <Text style={styles.trustLabel}>CLEAN TECHNOLOGY</Text>
        </View>
      </View>

      <View style={styles.tickerViewport}>
        <Animated.View style={[styles.serviceTicker, { transform: [{ translateX: tickerTranslateX }] }] }>
          {[0, 1].map((copy) => (
            <View
              key={copy}
              onLayout={copy === 0 ? (event) => setTickerWidth(event.nativeEvent.layout.width) : undefined}
              style={styles.tickerGroup}
            >
              {tickerItems.map((item) => (
                <View key={`${copy}-${item}`} style={styles.tickerItem}>
                  <Text style={styles.tickerDot}>◆</Text>
                  <Text style={styles.tickerText}>{item}</Text>
                </View>
              ))}
            </View>
          ))}
        </Animated.View>
      </View>

      <View style={shared.section}>
        <SectionHeading
          copy="From silk dresses and tailored suits to bridalwear, cashmere and couture—every piece is inspected and treated by specialists."
          eyebrow="LUXURY GARMENT CARE"
          title={'Trusted with the\nirreplaceable.'}
        />
        <View style={styles.materialsWrap}>
          {materials.map((material) => (
            <View key={material} style={styles.materialPill}>
              <Text style={styles.materialText}>{material}</Text>
            </View>
          ))}
        </View>
        <View style={styles.careForBlock}>
          <Text style={shared.eyebrow}>WHAT WE CARE FOR</Text>
          {garmentsWeCareFor.map((item) => (
            <Pressable key={item.label} onPress={() => navigation.navigate(item.route)} style={styles.careForItem}>
              <Text style={styles.careForText}>{item.label}</Text>
              <Text style={styles.careForArrow}>→</Text>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={styles.pressStrip}>
        <Text style={styles.pressIntro}>AS SEEN IN</Text>
        <View style={styles.pressNames}>
          <Text style={styles.pressSerif}>VOGUE</Text>
          <Text style={styles.pressSerif}>ELLE</Text>
          <Text style={styles.pressSans}>FT</Text>
          <Text style={styles.pressSerif}>BAZAAR</Text>
        </View>
      </View>

      <View style={styles.storySection}>
        <SectionHeading
          copy="BLANC began in Marylebone in 2013 to replace conventional solvent cleaning with modern liquid CO₂, professional wet cleaning and individual specialist care. The standard remains the same: no PERC, no batch treatment and no quiet shortcuts."
          eyebrow="OUR STORY"
          title={'An industry ready\nfor change.'}
        />
        <View style={styles.storyStats}>
          {[
            ['2013', 'FOUNDED IN MARYLEBONE'],
            ['90%', 'OF THE INDUSTRY STILL USES TOXIC SOLVENTS'],
            ['99%', 'CO₂ RECAPTURED EACH CYCLE'],
          ].map(([value, label]) => (
            <View key={value} style={styles.storyStat}>
              <Text style={styles.storyStatValue}>{value}</Text>
              <Text style={styles.storyStatLabel}>{label}</Text>
            </View>
          ))}
        </View>
        <Button onPress={() => navigation.navigate({ name: 'about' })}>DISCOVER OUR STORY</Button>
      </View>

      <View style={styles.servicesSection}>
        <View style={styles.sectionHeadingRow}>
          <View>
            <Text style={shared.eyebrow}>OUR SERVICES</Text>
            <Text style={styles.serviceHeading}>Every garment.{`\n`}Every occasion.</Text>
          </View>
          <Pressable onPress={() => navigation.navigate({ name: 'services' })}>
            <Text style={styles.viewAll}>VIEW ALL →</Text>
          </Pressable>
        </View>
        <ScrollView
          horizontal
          contentContainerStyle={[
            styles.cardsRow,
            { paddingLeft: initialCardInset, paddingRight: centeredCardInset },
          ]}
          decelerationRate="fast"
          disableIntervalMomentum
          overScrollMode="never"
          showsHorizontalScrollIndicator={false}
          snapToOffsets={services
            .slice(0, 8)
            .map((_, index) => Math.max(0, index * (cardWidth + cardGap) - snapAdjustment))}
        >
          {services.slice(0, 8).map((service) => (
            <Pressable
              key={service.id}
              onPress={() => navigation.navigate({ name: 'service', serviceId: service.id })}
              style={[styles.serviceCard, { width: cardWidth }]}
            >
              <Image source={{ uri: service.image }} style={styles.serviceImage} />
              <View style={styles.serviceBody}>
                <Text style={styles.serviceNumber}>{service.number}</Text>
                <Text style={styles.serviceTitle}>{service.title}</Text>
                <Text style={styles.serviceCopy}>{service.summary}</Text>
                <Text style={styles.exploreLink}>EXPLORE SERVICE  →</Text>
              </View>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <View style={styles.quoteSection}>
        <Text style={styles.quoteMark}>“</Text>
        <Text style={styles.quote}>The Net-a-Porter{`\n`}of dry cleaning.</Text>
        <Text style={styles.quoteSource}>— BUSINESS OF FASHION</Text>
      </View>

      <View style={styles.howSection}>
        <SectionHeading
          copy="Book a time, hand us the pieces you value, and let our specialists do the exacting work."
          eyebrow="HOW IT WORKS"
          light
          title={'Effortless for you.\nExacting for us.'}
        />
        <View style={styles.processCards}>
          {[
            ['I', 'Schedule your collection', 'Choose a morning, afternoon or evening slot and BLANC will collect across its London zone.', images.collection],
            ['II', 'Inspection & specialist care', 'Every item is logged and inspected, treated by fabric and stain, then hand-finished and quality checked.', images.craft],
            ['III', 'Returned to your door', 'Your garments are delivered or prepared for studio collection, with express service available when needed.', images.return],
          ].map(([number, title, copy, image]) => (
            <View key={number as string} style={styles.processCard}>
              <Image
                resizeMode="cover"
                source={typeof image === 'string' ? { uri: image } : image}
                style={[styles.processImage, number === 'I' && styles.processPhoneImage]}
              />
              <View style={styles.processBody}>
                <Text style={styles.processNumber}>{number as string}</Text>
                <Text style={styles.processTitle}>{title as string}</Text>
                <Text style={styles.processCopy}>{copy as string}</Text>
              </View>
            </View>
          ))}
        </View>
        <Button onPress={() => navigation.navigate({ name: 'process' })} variant="outline">
          DISCOVER OUR PROCESS
        </Button>
      </View>

      <View style={styles.testimonialSection}>
        <Text style={[shared.eyebrow, styles.testimonialEyebrow]}>CLIENT NOTES</Text>
        <ScrollView
          contentContainerStyle={styles.testimonialRow}
          decelerationRate="fast"
          disableIntervalMomentum
          horizontal
          onMomentumScrollEnd={(event) => {
            const next = Math.round(event.nativeEvent.contentOffset.x / (testimonialWidth + cardGap));
            setActiveTestimonial(Math.max(0, Math.min(testimonials.length - 1, next)));
          }}
          showsHorizontalScrollIndicator={false}
          snapToInterval={testimonialWidth + cardGap}
          ref={testimonialScrollRef}
        >
          {testimonials.map(([quote, area]) => (
            <View key={area} style={[styles.testimonialCard, { width: testimonialWidth }]}>
              <Text style={styles.testimonialBrand}>BLANC</Text>
              <Text style={styles.testimonialMark}>“</Text>
              <Text style={styles.testimonialQuote}>{quote}</Text>
              <Text style={styles.testimonialArea}>{area} · VERIFIED CLIENT</Text>
            </View>
          ))}
        </ScrollView>
        <View style={styles.testimonialDots}>
          {testimonials.map(([, area], index) => (
            <View key={area} style={[styles.testimonialDot, index === activeTestimonial && styles.testimonialDotActive]} />
          ))}
        </View>
      </View>

      <View style={shared.section}>
        <SectionHeading
          copy="Four neighbourhood studios, each offering the same specialist inspection, tailoring and garment-care standard."
          eyebrow="OUR STUDIOS"
          title={'Four addresses.\nOne standard.'}
        />
        <View style={styles.studioCards}>
          {studios.map((studio) => (
            <Pressable key={studio.id} onPress={() => navigation.navigate({ name: 'studios' })} style={styles.studioCard}>
              <Image source={{ uri: studio.image }} style={styles.studioImage} />
              <View style={styles.studioBody}>
                <Text style={styles.studioArea}>{studio.area}</Text>
                <Text style={styles.studioName}>{studio.name}</Text>
                <Text style={styles.studioDetail}>{studio.detail}</Text>
                <Text style={styles.studioLink}>VISIT THIS STUDIO →</Text>
              </View>
            </Pressable>
          ))}
        </View>
      </View>

      <View style={styles.membershipBanner}>
        <Text style={styles.membershipMark}>BLANC+</Text>
        <Text style={styles.membershipTitle}>Garment care,{`\n`}without the admin.</Text>
        <Text style={styles.membershipCopy}>
          Priority access, preferred pricing and benefits designed for the way you care for your wardrobe.
        </Text>
        <View style={styles.membershipBenefits}>
          {['Priority collection slots', 'Preferred pricing', 'Pre-paid credit bundles', 'Dedicated account contact'].map((benefit) => (
            <View key={benefit} style={styles.membershipBenefit}>
              <Text style={styles.membershipCheck}>✓</Text>
              <Text style={styles.membershipBenefitText}>{benefit}</Text>
            </View>
          ))}
        </View>
        <View style={styles.membershipTiers}>
          {membershipTiers.map(([label, title, copy], index) => (
            <View key={label} style={styles.membershipTier}>
              {index === 1 ? <Text style={styles.popularLabel}>MOST POPULAR</Text> : null}
              <Text style={styles.membershipTierLabel}>{label}</Text>
              <Text style={styles.membershipTierTitle}>{title}</Text>
              <Text style={styles.membershipTierCopy}>{copy}</Text>
            </View>
          ))}
        </View>
        <Button onPress={() => navigation.navigate({ name: 'membership' })} variant="light">
          EXPLORE MEMBERSHIP
        </Button>
      </View>

      <ImageBackground source={images.bridalFeature} style={styles.bridalFeature}>
        <View style={styles.featureShade} />
        <View style={styles.featureContent}>
          <Text style={shared.eyebrowLight}>CHELSEA BRIDAL STUDIO</Text>
          <Text style={styles.featureTitle}>For your most{`\n`}precious pieces.</Text>
          <Text style={styles.featureCopy}>
            Specialist wedding dress cleaning, preservation and couture alteration by master tailors in our dedicated Chelsea atelier.
          </Text>
          <Button onPress={() => navigation.navigate({ name: 'bridal' })} variant="light">
            DISCOVER BRIDAL CARE
          </Button>
        </View>
      </ImageBackground>

      <View style={styles.businessFeature}>
        <Text style={shared.eyebrowLight}>BUSINESS SERVICES</Text>
        <Text style={styles.businessTitle}>Trusted by the{`\n`}finest houses.</Text>
        <Text style={styles.businessCopy}>
          Discreet account-level care for fashion houses, luxury hotels and private residences, with scheduled collection and a dedicated contact.
        </Text>
        <View style={styles.businessTags}>
          {['FASHION HOUSES', 'HOSPITALITY', 'PRIVATE CLIENTS'].map((item) => (
            <View key={item} style={styles.businessTag}>
              <Text style={styles.businessTagText}>{item}</Text>
            </View>
          ))}
        </View>
        <Button onPress={() => navigation.navigate({ name: 'business' })} variant="outline">
          CORPORATE ENQUIRIES
        </Button>
      </View>

      <View style={shared.section}>
        <SectionHeading
          copy="Collections, specialist processes, turnaround and care for exceptional pieces—our most frequently asked questions."
          eyebrow="FAQ"
          title={'Everything you\nneed to know.'}
        />
        <FAQList />
      </View>

      <View style={styles.coverageSection}>
        <SectionHeading
          copy="Complimentary collection and delivery on orders over £30 across central, west, south and north London postcodes."
          eyebrow="LONDON COLLECTION"
          title={'Across London.\nOn your schedule.'}
        />
        <View style={styles.locationGroups}>
          {locationGroups.map(([group, areas]) => (
            <View key={group as string} style={styles.locationGroup}>
              <Text style={styles.locationGroupTitle}>{group as string}</Text>
              <View style={styles.coverageGrid}>
                {(areas as string[]).map((area) => (
                  <View key={area} style={styles.coverageArea}>
                    <Text style={styles.coverageAreaText}>{area}</Text>
                  </View>
                ))}
              </View>
            </View>
          ))}
        </View>
        <Button onPress={() => navigation.navigate({ name: 'book' })} fullWidth>
          SCHEDULE A COLLECTION
        </Button>
      </View>

      <View style={styles.awardsPromo}>
        <Image resizeMode="contain" source={images.awardsFooter} style={styles.awardsImage} />
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerLogo}>BLANC</Text>
        <Text style={styles.footerCopy}>London’s specialist garment care house.{`\n`}Independent since 2013.</Text>

        <View style={styles.newsletterBlock}>
          <Text style={styles.footerHeading}>JOIN OUR NEWSLETTER</Text>
          <View style={styles.newsletterRow}>
            <TextInput
              autoCapitalize="none"
              autoCorrect={false}
              keyboardType="email-address"
              onChangeText={setNewsletterEmail}
              onFocus={() => setTimeout(() => homeScrollRef.current?.scrollToEnd({ animated: true }), 300)}
              placeholder="email@example.com"
              placeholderTextColor="#77746E"
              style={styles.newsletterInput}
              value={newsletterEmail}
            />
            <Pressable onPress={subscribeToNewsletter} style={styles.newsletterButton}>
              <Text style={styles.newsletterButtonText}>SUBSCRIBE</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.socialBlock}>
          <Text style={styles.footerHeading}>FOLLOW US</Text>
          <View style={styles.socialRow}>
            {socialLinks.map((social) => (
              <Pressable
                accessibilityLabel={social.label}
                accessibilityRole="link"
                key={social.label}
                onPress={() => Linking.openURL(social.url)}
                style={styles.socialButton}
              >
                <FontAwesome color={colors.goldLight} name={social.icon} size={17} />
              </Pressable>
            ))}
          </View>
        </View>

        <View style={styles.footerGroups}>
          {footerGroups.map((group) => {
            const open = footerSection === group.title;
            return (
              <View key={group.title}>
                <Pressable onPress={() => setFooterSection(open ? null : group.title)} style={styles.footerGroupHeader}>
                  <Text style={styles.footerGroupTitle}>{group.title}</Text>
                  <Text style={styles.footerGroupToggle}>{open ? '−' : '+'}</Text>
                </Pressable>
                {open ? (
                  <View style={styles.footerGroupItems}>
                    {group.items.map((item) => (
                      <Pressable key={item.label} onPress={() => openFooterLink(item)} style={styles.footerItem}>
                        <Text style={styles.footerItemText}>{item.label}</Text>
                        <Text style={styles.footerItemArrow}>→</Text>
                      </Pressable>
                    ))}
                  </View>
                ) : null}
              </View>
            );
          })}
        </View>

        <Pressable onPress={() => Linking.openURL('tel:02080042630')}>
          <Text style={styles.footerContact}>020 8004 2630</Text>
        </Pressable>
        <Pressable onPress={() => Linking.openURL('mailto:info@blancliving.co')}>
          <Text style={styles.footerEmail}>INFO@BLANCLIVING.CO</Text>
        </Pressable>

        <View style={styles.paymentBlock}>
          <Text style={styles.footerHeading}>SECURE PAYMENTS</Text>
          <Text style={styles.paymentText}>AMEX · DINERS CLUB · DISCOVER · MAESTRO · MASTERCARD · VISA</Text>
          <Text style={styles.secureText}>SECURED WEBSITE</Text>
        </View>

        <View style={styles.footerBottom}>
          <Text style={styles.footerLegal}>© BLANC 2026 — LONDON’S LUXURY GARMENT CARE HOUSE</Text>
          <Pressable onPress={() => Linking.openURL('https://bridgenatix.com')}>
            <Text style={styles.poweredBy}>POWERED BY BRIDGENATIX</Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  homeScreen: { paddingBottom: 0 },
  trustStrip: { backgroundColor: colors.white, flexDirection: 'row', paddingHorizontal: 10, paddingVertical: 22 },
  trustItem: { alignItems: 'center', flex: 1 },
  trustValue: { color: colors.ink, fontFamily: fonts.serif, fontSize: 14, marginBottom: 5 },
  trustLabel: { color: colors.muted, fontFamily: fonts.sansBold, fontSize: 7, letterSpacing: 0.65 },
  trustDivider: { backgroundColor: colors.line, width: 1 },
  tickerViewport: { backgroundColor: '#1B1B1A', overflow: 'hidden' },
  serviceTicker: { flexDirection: 'row' },
  tickerGroup: { alignItems: 'center', flexDirection: 'row', gap: 24, paddingHorizontal: 12, paddingVertical: 12 },
  tickerItem: { alignItems: 'center', flexDirection: 'row', gap: 8 },
  tickerDot: { color: colors.gold, fontSize: 7 },
  tickerText: { color: '#D5D1C8', fontFamily: fonts.sansBold, fontSize: 8, letterSpacing: 1.1 },
  materialsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 22 },
  materialPill: { borderColor: colors.line, borderRadius: 8, borderWidth: 1, paddingHorizontal: 13, paddingVertical: 9 },
  materialText: { color: '#4A4945', fontFamily: fonts.sansBold, fontSize: 9, letterSpacing: 1 },
  careForBlock: { borderTopColor: colors.line, borderTopWidth: 1, marginTop: 32, paddingTop: 28 },
  careForItem: { alignItems: 'center', borderBottomColor: colors.line, borderBottomWidth: 1, flexDirection: 'row', paddingVertical: 16 },
  careForText: { color: colors.ink, flex: 1, fontFamily: fonts.serif, fontSize: 17 },
  careForArrow: { color: colors.gold, fontSize: 17 },
  pressStrip: { backgroundColor: colors.ivory, paddingHorizontal: 22, paddingVertical: 24 },
  pressIntro: { color: colors.muted, fontFamily: fonts.sansBold, fontSize: 8, letterSpacing: 1.4, textAlign: 'center' },
  pressNames: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginTop: 14 },
  pressSerif: { color: '#45433E', fontFamily: fonts.serifSemibold, fontSize: 17 },
  pressSans: { color: '#45433E', fontFamily: fonts.sansBold, fontSize: 18 },
  storySection: { backgroundColor: colors.white, paddingHorizontal: 22, paddingVertical: 48 },
  storyStats: { borderTopColor: colors.line, borderTopWidth: 1, marginBottom: 28, marginTop: 30 },
  storyStat: { borderBottomColor: colors.line, borderBottomWidth: 1, paddingVertical: 19 },
  storyStatValue: { color: colors.gold, fontFamily: fonts.serif, fontSize: 30 },
  storyStatLabel: { color: colors.muted, fontFamily: fonts.sansBold, fontSize: 8, letterSpacing: 1, lineHeight: 14, marginTop: 5 },
  servicesSection: { paddingBottom: 16, paddingTop: 42 },
  sectionHeadingRow: { alignItems: 'flex-end', flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 22 },
  serviceHeading: { color: colors.ink, fontFamily: fonts.serif, fontSize: 37, lineHeight: 41 },
  viewAll: { color: colors.muted, fontFamily: fonts.sansBold, fontSize: 8, letterSpacing: 1.1, marginBottom: 8 },
  cardsRow: { gap: 12, paddingTop: 18 },
  serviceCard: { backgroundColor: colors.white, borderColor: '#E7E3DA', borderRadius: 8, borderWidth: 1, overflow: 'hidden' },
  serviceImage: { backgroundColor: colors.ivory, height: 270, width: '100%' },
  serviceBody: { minHeight: 220, padding: 20 },
  serviceNumber: { color: colors.gold, fontFamily: fonts.serif, fontSize: 13, marginBottom: 10 },
  serviceTitle: { color: colors.ink, fontFamily: fonts.serif, fontSize: 25, lineHeight: 29 },
  serviceCopy: { color: colors.muted, fontFamily: fonts.sans, fontSize: 13, lineHeight: 20, marginTop: 9 },
  exploreLink: { color: colors.ink, fontFamily: fonts.sansBold, fontSize: 9, letterSpacing: 1.1, marginTop: 17 },
  quoteSection: { alignItems: 'center', backgroundColor: colors.ivory, paddingBottom: 28, paddingHorizontal: 22, paddingTop: 14 },
  quoteMark: { color: colors.gold, fontFamily: fonts.serif, fontSize: 45, height: 42, textAlign: 'center', width: '100%' },
  quote: { color: colors.ink, fontFamily: fonts.serif, fontSize: 34, lineHeight: 40, textAlign: 'center', width: '100%' },
  quoteSource: { color: colors.muted, fontFamily: fonts.sansBold, fontSize: 9, letterSpacing: 1.3, marginTop: 18, textAlign: 'center', width: '100%' },
  valuesSection: { backgroundColor: colors.ivory, paddingHorizontal: 22, paddingVertical: 48 },
  valueList: { borderTopColor: colors.line, borderTopWidth: 1, marginBottom: 28, marginTop: 28 },
  valueItem: { borderBottomColor: colors.line, borderBottomWidth: 1, flexDirection: 'row', paddingVertical: 20 },
  valueNumber: { color: colors.gold, fontFamily: fonts.serif, fontSize: 14, width: 43 },
  valueBody: { flex: 1 },
  valueTitle: { color: colors.ink, fontFamily: fonts.serif, fontSize: 23 },
  valueCopy: { color: colors.muted, fontFamily: fonts.sans, fontSize: 13, lineHeight: 20, marginTop: 8 },
  howSection: { backgroundColor: colors.ink, paddingHorizontal: 22, paddingVertical: 48 },
  processCards: { gap: 14, marginBottom: 28, marginTop: 28 },
  processCard: { backgroundColor: '#1D1D1B', borderColor: '#393936', borderRadius: 8, borderWidth: 1, overflow: 'hidden' },
  processImage: { backgroundColor: '#292926', height: 220, width: '100%' },
  processPhoneImage: { height: 320 },
  processBody: { padding: 19 },
  processNumber: { color: colors.goldLight, fontFamily: fonts.serif, fontSize: 16 },
  processTitle: { color: colors.white, fontFamily: fonts.serif, fontSize: 22, marginTop: 7 },
  processCopy: { color: '#BDB9B1', fontFamily: fonts.sans, fontSize: 13, lineHeight: 20, marginTop: 9 },
  testimonialSection: { backgroundColor: colors.white, paddingBottom: 26, paddingTop: 28 },
  testimonialEyebrow: { paddingHorizontal: 22 },
  testimonialRow: { gap: 12, paddingHorizontal: 22 },
  testimonialCard: { backgroundColor: colors.ivory, borderColor: colors.line, borderRadius: 8, borderWidth: 1, justifyContent: 'center', minHeight: 245, padding: 22 },
  testimonialBrand: { color: colors.gold, fontFamily: fonts.sansBold, fontSize: 11, letterSpacing: 2 },
  testimonialMark: { color: colors.gold, fontFamily: fonts.serif, fontSize: 36, height: 32, marginTop: 11 },
  testimonialQuote: { color: colors.ink, fontFamily: fonts.serif, fontSize: 20, lineHeight: 27, marginTop: 5 },
  testimonialArea: { color: colors.muted, fontFamily: fonts.sansBold, fontSize: 8, letterSpacing: 1, marginTop: 18 },
  testimonialDots: { alignItems: 'center', flexDirection: 'row', gap: 7, justifyContent: 'center', marginTop: 14 },
  testimonialDot: { backgroundColor: colors.line, borderRadius: 4, height: 7, width: 7 },
  testimonialDotActive: { backgroundColor: colors.gold, width: 20 },
  studioCards: { gap: 14, marginTop: 28 },
  studioCard: { backgroundColor: colors.white, borderColor: colors.line, borderRadius: 8, borderWidth: 1, overflow: 'hidden' },
  studioImage: { backgroundColor: colors.ivory, height: 210, width: '100%' },
  studioBody: { padding: 19 },
  studioArea: { color: colors.gold, fontFamily: fonts.sansBold, fontSize: 8, letterSpacing: 1.1 },
  studioName: { color: colors.ink, fontFamily: fonts.serif, fontSize: 27, marginTop: 7 },
  studioDetail: { color: colors.muted, fontFamily: fonts.sans, fontSize: 13, lineHeight: 20, marginTop: 9 },
  studioLink: { color: colors.ink, fontFamily: fonts.sansBold, fontSize: 8, letterSpacing: 1, marginTop: 17 },
  membershipBanner: { backgroundColor: colors.ink, paddingHorizontal: 22, paddingVertical: 48 },
  membershipMark: { color: colors.white, fontFamily: fonts.sansBold, fontSize: 12, letterSpacing: 2, marginBottom: 17 },
  membershipTitle: { color: colors.white, fontFamily: fonts.serif, fontSize: 39, lineHeight: 43 },
  membershipCopy: { color: '#FFF8E9', fontFamily: fonts.sans, fontSize: 14, lineHeight: 22, marginBottom: 24, marginTop: 15 },
  membershipBenefits: { borderTopColor: 'rgba(255,255,255,0.35)', borderTopWidth: 1, marginBottom: 26 },
  membershipBenefit: { alignItems: 'center', borderBottomColor: 'rgba(255,255,255,0.35)', borderBottomWidth: 1, flexDirection: 'row', paddingVertical: 13 },
  membershipCheck: { color: colors.white, fontSize: 14, marginRight: 10 },
  membershipBenefitText: { color: colors.white, fontFamily: fonts.sans, fontSize: 13 },
  membershipTiers: { gap: 10, marginBottom: 26 },
  membershipTier: { backgroundColor: 'rgba(255,255,255,0.12)', borderColor: 'rgba(255,255,255,0.4)', borderRadius: 8, borderWidth: 1, padding: 18 },
  popularLabel: { alignSelf: 'flex-start', backgroundColor: colors.ink, borderRadius: 8, color: colors.white, fontFamily: fonts.sansBold, fontSize: 7, letterSpacing: 1, marginBottom: 11, overflow: 'hidden', paddingHorizontal: 9, paddingVertical: 6 },
  membershipTierLabel: { color: '#FFF4D8', fontFamily: fonts.sansBold, fontSize: 8, letterSpacing: 1.1 },
  membershipTierTitle: { color: colors.white, fontFamily: fonts.serif, fontSize: 23, marginTop: 7 },
  membershipTierCopy: { color: '#FFF4D8', fontFamily: fonts.sans, fontSize: 12, lineHeight: 19, marginTop: 8 },
  bridalFeature: { height: 500, justifyContent: 'flex-end' },
  featureShade: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(10, 10, 8, 0.48)' },
  featureContent: { paddingBottom: 46, paddingHorizontal: 22 },
  featureTitle: { color: colors.white, fontFamily: fonts.serif, fontSize: 39, lineHeight: 43 },
  featureCopy: { color: '#F0EDE7', fontFamily: fonts.sans, fontSize: 14, lineHeight: 22, marginBottom: 24, marginTop: 15 },
  businessFeature: { backgroundColor: colors.ink, paddingHorizontal: 22, paddingVertical: 48 },
  businessTitle: { color: colors.white, fontFamily: fonts.serif, fontSize: 39, lineHeight: 43 },
  businessCopy: { color: '#C7C3BB', fontFamily: fonts.sans, fontSize: 14, lineHeight: 22, marginTop: 15 },
  businessTags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 26, marginTop: 22 },
  businessTag: { borderColor: '#53514C', borderRadius: 8, borderWidth: 1, paddingHorizontal: 11, paddingVertical: 8 },
  businessTagText: { color: '#D8D4CC', fontFamily: fonts.sansBold, fontSize: 8, letterSpacing: 1 },
  coverageSection: { backgroundColor: colors.ivory, paddingHorizontal: 22, paddingVertical: 44 },
  locationGroups: { marginBottom: 28, marginTop: 28 },
  locationGroup: { borderTopColor: colors.line, borderTopWidth: 1, paddingBottom: 20, paddingTop: 18 },
  locationGroupTitle: { color: colors.gold, fontFamily: fonts.sansBold, fontSize: 9, letterSpacing: 1.2, marginBottom: 9 },
  coverageGrid: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 8 },
  coverageArea: { paddingVertical: 11, width: '48%' },
  coverageAreaText: { color: colors.muted, fontFamily: fonts.sans, fontSize: 11 },
  awardsPromo: { alignItems: 'center', backgroundColor: '#444444', justifyContent: 'center', paddingHorizontal: 18, paddingVertical: 12 },
  awardsImage: { height: 54, width: '100%' },
  footer: { backgroundColor: colors.ink, paddingBottom: 116, paddingHorizontal: 22, paddingTop: 38 },
  footerLogo: { color: colors.white, fontFamily: fonts.serifMedium, fontSize: 27, letterSpacing: 6 },
  footerCopy: { color: '#BDB9B1', fontFamily: fonts.sans, fontSize: 13, lineHeight: 21, marginTop: 17 },
  footerHeading: { color: colors.goldLight, fontFamily: fonts.sansBold, fontSize: 8, letterSpacing: 1.25, marginBottom: 10 },
  newsletterBlock: { marginTop: 27 },
  newsletterRow: { borderColor: '#41413E', borderRadius: 8, borderWidth: 1, flexDirection: 'row', overflow: 'hidden' },
  newsletterInput: { color: colors.white, flex: 1, fontFamily: fonts.sans, fontSize: 12, minHeight: 44, paddingHorizontal: 12 },
  newsletterButton: { alignItems: 'center', backgroundColor: colors.gold, justifyContent: 'center', paddingHorizontal: 12 },
  newsletterButtonText: { color: colors.white, fontFamily: fonts.sansBold, fontSize: 7, letterSpacing: 0.9 },
  socialBlock: { marginTop: 23 },
  socialRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  socialButton: { alignItems: 'center', borderColor: '#41413E', borderRadius: 8, borderWidth: 1, height: 36, justifyContent: 'center', width: 36 },
  footerGroups: { borderTopColor: '#373735', borderTopWidth: 1, marginTop: 26 },
  footerGroupHeader: { alignItems: 'center', borderBottomColor: '#373735', borderBottomWidth: 1, flexDirection: 'row', minHeight: 50 },
  footerGroupTitle: { color: colors.white, flex: 1, fontFamily: fonts.sansBold, fontSize: 9, letterSpacing: 1.1 },
  footerGroupToggle: { color: colors.goldLight, fontFamily: fonts.sans, fontSize: 18 },
  footerGroupItems: { backgroundColor: '#181817', paddingHorizontal: 12, paddingVertical: 5 },
  footerItem: { alignItems: 'center', borderBottomColor: '#30302E', borderBottomWidth: 1, flexDirection: 'row', minHeight: 39 },
  footerItemText: { color: '#C9C5BD', flex: 1, fontFamily: fonts.sans, fontSize: 11 },
  footerItemArrow: { color: colors.goldLight, fontSize: 13 },
  footerContact: { color: colors.white, fontFamily: fonts.sansBold, fontSize: 10, letterSpacing: 0.8, marginTop: 24 },
  footerEmail: { color: '#BDB9B1', fontFamily: fonts.sans, fontSize: 9, letterSpacing: 0.7, marginTop: 8 },
  paymentBlock: { borderTopColor: '#373735', borderTopWidth: 1, marginTop: 24, paddingTop: 20 },
  paymentText: { color: '#BDB9B1', fontFamily: fonts.sans, fontSize: 8, lineHeight: 15 },
  secureText: { color: colors.goldLight, fontFamily: fonts.sansBold, fontSize: 7, letterSpacing: 1, marginTop: 8 },
  footerBottom: { borderTopColor: '#373735', borderTopWidth: 1, marginTop: 22, paddingTop: 18 },
  footerLegal: { color: '#77746E', fontFamily: fonts.sans, fontSize: 8, lineHeight: 13 },
  poweredBy: { color: '#77746E', fontFamily: fonts.sans, fontSize: 7, marginTop: 9 },
});
