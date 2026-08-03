import { Platform, StyleSheet } from 'react-native';

export const colors = {
  ink: '#111111',
  paper: '#FAFAF8',
  white: '#FFFFFF',
  ivory: '#F4F1EA',
  gold: '#B8964E',
  goldLight: '#C7AC72',
  muted: '#6E6B65',
  soft: '#A9A69F',
  line: '#DEDAD1',
  error: '#9A3E35',
  success: '#2F6955',
};

const requestedSystemFont = Platform.select({
  ios: 'Helvetica Neue',
  android: 'sans-serif',
  default: 'HelveticaNeue',
}) as string;

export const fonts = {
  serif: requestedSystemFont,
  serifMedium: requestedSystemFont,
  serifSemibold: requestedSystemFont,
  sans: requestedSystemFont,
  sansMedium: requestedSystemFont,
  sansSemibold: requestedSystemFont,
  sansBold: requestedSystemFont,
};

export const shared = StyleSheet.create({
  screen: { backgroundColor: colors.paper, flexGrow: 1, paddingBottom: 96 },
  pagePadding: { paddingHorizontal: 22 },
  section: { paddingHorizontal: 22, paddingVertical: 40 },
  sectionCompact: { paddingHorizontal: 22, paddingVertical: 30 },
  eyebrow: {
    color: colors.gold,
    fontFamily: fonts.sansBold,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.8,
    marginBottom: 14,
  },
  eyebrowLight: {
    color: colors.goldLight,
    fontFamily: fonts.sansBold,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.8,
    marginBottom: 14,
  },
  title: {
    color: colors.ink,
    fontFamily: fonts.serif,
    fontSize: 28,
    letterSpacing: -0.2,
    lineHeight: 34,
  },
  titleLight: {
    color: colors.white,
    fontFamily: fonts.serif,
    fontSize: 28,
    letterSpacing: -0.2,
    lineHeight: 34,
  },
  heading: { color: colors.ink, fontFamily: fonts.serif, fontSize: 31, lineHeight: 36 },
  headingLight: { color: colors.white, fontFamily: fonts.serif, fontSize: 31, lineHeight: 36 },
  body: { color: '#4A4945', fontFamily: fonts.sans, fontSize: 15, lineHeight: 24 },
  bodyLight: { color: '#C7C3BB', fontFamily: fonts.sans, fontSize: 15, lineHeight: 24 },
  caption: { color: colors.muted, fontFamily: fonts.sans, fontSize: 11, letterSpacing: 0.4, lineHeight: 17 },
  divider: { backgroundColor: colors.line, height: 1 },
  inputLabel: {
    color: colors.ink,
    fontFamily: fonts.sansBold,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginBottom: 8,
  },
  input: {
    backgroundColor: colors.white,
    borderColor: colors.line,
    borderWidth: 1,
    color: colors.ink,
    fontFamily: fonts.sans,
    fontSize: 15,
    minHeight: 50,
    paddingHorizontal: 14,
    paddingVertical: 13,
  },
});
