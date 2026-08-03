import { ReactNode, useState } from 'react';
import {
  ImageBackground,
  ImageSourcePropType,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { faqs } from './data';
import { colors, fonts, shared } from './theme';
import { Navigation, Route, RouteName } from './types';

type HeaderProps = {
  navigation: Navigation;
};

type MenuItem = { label: string; route: Route; children?: { label: string; route: Route }[] };

const menuItems: MenuItem[] = [
  { label: 'Home', route: { name: 'home' } },
  {
    label: 'Our Services',
    route: { name: 'services' },
    children: [
      { label: 'All services', route: { name: 'services' } },
      { label: 'Dry cleaning', route: { name: 'service', serviceId: 'dry-cleaning' } },
      { label: 'Alterations & tailoring', route: { name: 'service', serviceId: 'alterations' } },
      { label: 'Laundry & shirts', route: { name: 'service', serviceId: 'laundry' } },
      { label: 'Leather care', route: { name: 'service', serviceId: 'leather' } },
    ],
  },
  { label: 'Bridal Atelier', route: { name: 'bridal' } },
  { label: 'How It Works', route: { name: 'process' } },
  { label: 'Our Studios', route: { name: 'studios' } },
  {
    label: 'BLANC+',
    route: { name: 'membership' },
    children: [
      { label: 'Membership benefits', route: { name: 'membership' } },
      { label: 'Member account', route: { name: 'account' } },
    ],
  },
  {
    label: 'About BLANC',
    route: { name: 'about' },
    children: [
      { label: 'Our story', route: { name: 'about' } },
      { label: 'Our process', route: { name: 'process' } },
      { label: 'Our studios', route: { name: 'studios' } },
    ],
  },
  { label: 'Business Services', route: { name: 'business' } },
];

export function Header({ navigation }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null);

  const navigateFromMenu = (route: Route) => {
    setMenuOpen(false);
    navigation.navigate(route);
  };

  return (
    <>
      <View style={styles.promoBar}>
        <Text style={styles.promoText}>COMPLIMENTARY COLLECTION OVER £30</Text>
      </View>
      <View style={styles.navbar}>
        {navigation.canGoBack ? (
          <Pressable accessibilityLabel="Go back" hitSlop={12} onPress={navigation.goBack}>
            <Text style={styles.backIcon}>‹</Text>
          </Pressable>
        ) : (
          <Pressable accessibilityLabel="Open menu" hitSlop={12} onPress={() => setMenuOpen(true)}>
            <View style={styles.menuIcon}>
              <View style={styles.menuLine} />
              <View style={styles.menuLineShort} />
            </View>
          </Pressable>
        )}
        <Pressable onPress={() => navigation.navigate({ name: 'home' })}>
          <Text style={styles.logo}>BLANC</Text>
        </Pressable>
        <Pressable
          hitSlop={8}
          onPress={() => navigation.navigate({ name: 'book' })}
          style={styles.navBookButton}
        >
          <Text style={styles.navBook}>BOOK</Text>
        </Pressable>
      </View>

      <Modal animationType="slide" onRequestClose={() => setMenuOpen(false)} visible={menuOpen}>
        <View style={styles.menuScreen}>
          <View style={styles.menuHeader}>
            <Text style={styles.menuLogo}>BLANC</Text>
            <Pressable hitSlop={12} onPress={() => setMenuOpen(false)}>
              <Text style={styles.close}>×</Text>
            </Pressable>
          </View>
          <ScrollView contentContainerStyle={styles.menuList}>
            <Text style={styles.menuEyebrow}>EXPLORE BLANC</Text>
            {menuItems.map((item) => {
              const expanded = expandedMenu === item.label;
              return (
                <View key={item.label}>
                  <Pressable
                    onPress={() => item.children
                      ? setExpandedMenu(expanded ? null : item.label)
                      : navigateFromMenu(item.route)}
                    style={styles.menuItem}
                  >
                    <Text style={styles.menuItemText}>{item.label}</Text>
                    {item.children ? (
                      <Text style={styles.menuArrow}>{expanded ? '−' : '+'}</Text>
                    ) : null}
                  </Pressable>
                  {expanded ? (
                    <View style={styles.submenu}>
                      {item.children?.map((child) => (
                        <Pressable key={child.label} onPress={() => navigateFromMenu(child.route)} style={styles.submenuItem}>
                          <Text style={styles.submenuText}>{child.label}</Text>
                        </Pressable>
                      ))}
                    </View>
                  ) : null}
                </View>
              );
            })}
            <Pressable onPress={() => navigateFromMenu({ name: 'book' })} style={styles.menuCta}>
              <Text style={styles.menuCtaText}>SCHEDULE A COLLECTION</Text>
            </Pressable>
          </ScrollView>
        </View>
      </Modal>
    </>
  );
}

type BottomNavProps = {
  active: RouteName;
  navigate: (route: Route) => void;
};

const tabs: { label: string; icon: string; route: RouteName }[] = [
  { label: 'Home', icon: '⌂', route: 'home' },
  { label: 'Services', icon: '◇', route: 'services' },
  { label: 'Book', icon: '+', route: 'book' },
  { label: 'Orders', icon: '□', route: 'orders' },
  { label: 'Account', icon: '○', route: 'account' },
];

export function BottomNav({ active, navigate }: BottomNavProps) {
  return (
    <View style={styles.tabBar}>
      {tabs.map((tab) => {
        const isActive = active === tab.route || (active === 'service' && tab.route === 'services');
        const isBook = tab.route === 'book';

        return (
          <Pressable
            accessibilityRole="button"
            key={tab.route}
            onPress={() => navigate({ name: tab.route })}
            style={styles.tabItem}
          >
            <View style={isBook ? [styles.bookTabIcon, isActive && styles.bookTabIconActive] : undefined}>
              <Text
                style={[
                  styles.tabIcon,
                  isActive && styles.tabIconActive,
                  isBook && styles.bookTabIconText,
                ]}
              >
                {tab.icon}
              </Text>
            </View>
            <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

type ButtonProps = {
  children: string;
  onPress: () => void;
  variant?: 'dark' | 'light' | 'outline' | 'gold';
  fullWidth?: boolean;
  disabled?: boolean;
};

export function Button({
  children,
  onPress,
  variant = 'dark',
  fullWidth = false,
  disabled = false,
}: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        styles[`${variant}Button`],
        fullWidth && styles.buttonFull,
        pressed && styles.buttonPressed,
        disabled && styles.buttonDisabled,
      ]}
    >
      <Text style={[styles.buttonText, styles[`${variant}ButtonText`]]}>{children}</Text>
    </Pressable>
  );
}

type PageHeroProps = {
  eyebrow: string;
  title: string;
  copy?: string;
  image: string | ImageSourcePropType;
  children?: ReactNode;
  compact?: boolean;
  raised?: boolean;
};

export function PageHero({ eyebrow, title, copy, image, children, compact = false, raised = false }: PageHeroProps) {
  return (
    <ImageBackground
      imageStyle={styles.heroImage}
      source={typeof image === 'string' ? { uri: image } : image}
      style={[styles.hero, compact && styles.heroCompact, raised && styles.heroVerticallyCentered]}
    >
      <View style={styles.heroShade} />
      <View style={[styles.heroContent, raised && styles.heroContentRaised]}>
        <Text style={styles.heroEyebrow}>{eyebrow}</Text>
        <Text style={styles.heroTitle}>{title}</Text>
        {copy ? <Text style={styles.heroCopy}>{copy}</Text> : null}
        {children ? <View style={styles.heroActions}>{children}</View> : null}
      </View>
    </ImageBackground>
  );
}

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  copy?: string;
  light?: boolean;
};

export function SectionHeading({ eyebrow, title, copy, light = false }: SectionHeadingProps) {
  return (
    <View>
      <Text style={light ? shared.eyebrowLight : shared.eyebrow}>{eyebrow}</Text>
      <Text style={light ? shared.titleLight : shared.title}>{title}</Text>
      {copy ? <Text style={[light ? shared.bodyLight : shared.body, styles.sectionCopy]}>{copy}</Text> : null}
    </View>
  );
}

export function FAQList() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <View style={styles.faqList}>
      {faqs.map((faq, index) => {
        const open = openIndex === index;
        return (
          <Pressable key={faq.question} onPress={() => setOpenIndex(open ? null : index)} style={styles.faqItem}>
            <View style={styles.faqQuestionRow}>
              <Text style={styles.faqQuestion}>{faq.question}</Text>
              <View style={styles.faqToggleButton}>
                <Text style={styles.faqToggle}>{open ? '−' : '+'}</Text>
              </View>
            </View>
            {open ? <Text style={styles.faqAnswer}>{faq.answer}</Text> : null}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  promoBar: { alignItems: 'center', backgroundColor: colors.ink, paddingVertical: 8 },
  promoText: { color: colors.white, fontFamily: fonts.sansBold, fontSize: 8, letterSpacing: 1.35 },
  navbar: {
    alignItems: 'center',
    backgroundColor: colors.paper,
    flexDirection: 'row',
    height: 61,
    justifyContent: 'space-between',
    paddingHorizontal: 20,
  },
  menuIcon: { gap: 6, width: 28 },
  menuLine: { backgroundColor: colors.ink, height: 1, width: 24 },
  menuLineShort: { backgroundColor: colors.ink, height: 1, width: 16 },
  backIcon: { color: colors.ink, fontFamily: fonts.serif, fontSize: 39, lineHeight: 40, width: 28 },
  logo: { color: colors.ink, fontFamily: fonts.serifMedium, fontSize: 24, letterSpacing: 5.5 },
  navBookButton: {
    alignItems: 'center',
    backgroundColor: colors.ink,
    borderColor: '#2D2D2B',
    borderRadius: 8,
    borderWidth: 1,
    justifyContent: 'center',
    minHeight: 36,
    paddingHorizontal: 16,
  },
  navBook: { color: colors.white, fontFamily: fonts.sansBold, fontSize: 8, letterSpacing: 1.35 },
  menuScreen: { backgroundColor: colors.ink, flex: 1 },
  menuHeader: {
    alignItems: 'center',
    borderBottomColor: '#30302E',
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 22,
    paddingVertical: 20,
  },
  menuLogo: { color: colors.white, fontFamily: fonts.serifMedium, fontSize: 24, letterSpacing: 5.5 },
  close: { color: colors.white, fontFamily: fonts.sans, fontSize: 34, lineHeight: 34 },
  menuList: { paddingBottom: 38, paddingHorizontal: 22, paddingTop: 25 },
  menuEyebrow: { color: colors.goldLight, fontFamily: fonts.sansBold, fontSize: 9, letterSpacing: 1.7, marginBottom: 11 },
  menuItem: { alignItems: 'center', borderBottomColor: '#343431', borderBottomWidth: 1, flexDirection: 'row', minHeight: 64, paddingVertical: 13 },
  menuItemText: { color: colors.white, flex: 1, fontFamily: fonts.serif, fontSize: 14 },
  menuArrow: { color: colors.soft, fontFamily: fonts.sans, fontSize: 22 },
  submenu: { backgroundColor: '#181817', paddingHorizontal: 13, paddingVertical: 5 },
  submenuItem: { alignItems: 'center', borderBottomColor: '#30302E', borderBottomWidth: 1, flexDirection: 'row', paddingVertical: 12 },
  submenuText: { color: '#C9C5BD', flex: 1, fontFamily: fonts.sans, fontSize: 12 },
  menuCta: { alignItems: 'center', backgroundColor: colors.white, borderRadius: 8, marginTop: 32, paddingVertical: 17 },
  menuCtaText: { color: colors.ink, fontFamily: fonts.sansBold, fontSize: 9, letterSpacing: 1.35 },
  tabBar: {
    alignItems: 'center',
    backgroundColor: colors.white,
    borderTopColor: '#E6E3DC',
    borderTopLeftRadius: 36,
    borderTopRightRadius: 36,
    borderTopWidth: 1,
    elevation: 10,
    flexDirection: 'row',
    height: 72,
    justifyContent: 'space-around',
    paddingBottom: 4,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 9,
    zIndex: 20,
  },
  tabItem: { alignItems: 'center', flex: 1, justifyContent: 'center' },
  tabIcon: { color: '#8E8A82', fontFamily: fonts.sans, fontSize: 21, height: 27 },
  tabIconActive: { color: colors.ink },
  tabLabel: { color: '#8E8A82', fontFamily: fonts.sansSemibold, fontSize: 8 },
  tabLabelActive: { color: colors.ink, fontFamily: fonts.sansBold },
  bookTabIcon: {
    alignItems: 'center',
    backgroundColor: colors.ink,
    borderRadius: 22,
    height: 43,
    justifyContent: 'center',
    marginBottom: 1,
    marginTop: -17,
    width: 43,
  },
  bookTabIconActive: { backgroundColor: colors.gold },
  bookTabIconText: { color: colors.white, fontSize: 25, height: 31 },
  button: { alignItems: 'center', alignSelf: 'flex-start', borderRadius: 8, minHeight: 49, justifyContent: 'center', paddingHorizontal: 21 },
  buttonFull: { alignSelf: 'stretch' },
  buttonPressed: { opacity: 0.72 },
  buttonDisabled: { opacity: 0.45 },
  buttonText: { fontFamily: fonts.sansBold, fontSize: 9, letterSpacing: 1.3 },
  darkButton: { backgroundColor: colors.ink },
  darkButtonText: { color: colors.white },
  lightButton: { backgroundColor: colors.white },
  lightButtonText: { color: colors.ink },
  outlineButton: { borderColor: '#6A6761', borderWidth: 1 },
  outlineButtonText: { color: colors.white },
  goldButton: { backgroundColor: colors.gold },
  goldButtonText: { color: colors.white },
  hero: { height: 520, justifyContent: 'flex-end' },
  heroCompact: { height: 425 },
  heroVerticallyCentered: { justifyContent: 'center' },
  heroImage: { resizeMode: 'cover' },
  heroShade: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(10, 10, 8, 0.44)' },
  heroContent: { paddingBottom: 24, paddingHorizontal: 23 },
  heroContentRaised: { paddingBottom: 0 },
  heroEyebrow: { color: colors.white, fontFamily: fonts.sansBold, fontSize: 9, letterSpacing: 1.55, marginBottom: 14 },
  heroTitle: { color: colors.white, fontFamily: fonts.serif, fontSize: 47, letterSpacing: -1, lineHeight: 49 },
  heroCopy: { color: '#F0EDE7', fontFamily: fonts.sans, fontSize: 14, lineHeight: 22, marginTop: 14, maxWidth: 325 },
  heroActions: { alignItems: 'flex-start', marginTop: 24 },
  sectionCopy: { marginTop: 18 },
  faqList: { borderTopColor: colors.line, borderTopWidth: 1, marginTop: 24 },
  faqItem: { borderBottomColor: colors.line, borderBottomWidth: 1, paddingVertical: 19 },
  faqQuestionRow: { alignItems: 'center', flexDirection: 'row' },
  faqQuestion: { color: colors.ink, flex: 1, fontFamily: fonts.serif, fontSize: 18, lineHeight: 24, paddingRight: 14 },
  faqToggleButton: { alignItems: 'center', backgroundColor: 'transparent', height: 24, justifyContent: 'center', width: 24 },
  faqToggle: { color: colors.gold, fontFamily: fonts.sans, fontSize: 18, lineHeight: 20, textAlign: 'center' },
  faqAnswer: { color: colors.muted, fontFamily: fonts.sans, fontSize: 13, lineHeight: 21, paddingRight: 28, paddingTop: 12 },
});
