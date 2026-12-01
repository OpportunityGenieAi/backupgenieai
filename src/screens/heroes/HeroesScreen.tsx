import React from 'react';
import { Image, Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { colors, fonts, radius, shadow } from '../../theme/colors';
import { HEROES, SHARE_STORY_BODY, SHARE_STORY_EMAIL, SHARE_STORY_SUBJECT } from '../../data/heroes';

export default function HeroesScreen() {
  const navigation = useNavigation<any>();

  const shareStory = () =>
    Linking.openURL(
      `mailto:${SHARE_STORY_EMAIL}?subject=${encodeURIComponent(SHARE_STORY_SUBJECT)}&body=${encodeURIComponent(SHARE_STORY_BODY)}`,
    ).catch(() => {});

  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={{ padding: 20, paddingBottom: 70 }}>
      <View style={s.hero}>
        <View style={s.heroIcon}><Ionicons name="trophy" size={24} color="#fff" /></View>
        <Text style={s.eyebrow}>INSPIRATION STARTS HERE</Text>
        <Text style={s.heroTitle}>Our Heroes</Text>
        <Text style={s.heroSub}>Real students. Global opportunities.</Text>
        <Text style={s.heroBody}>
          See how students from different countries are pursuing scholarships and international education, and take the next step towards your own.
        </Text>
      </View>

      <Text style={s.section}>Featured students</Text>
      {HEROES.map((h) => (
        <Pressable key={h.id} style={({ pressed }) => [s.card, pressed && { opacity: 0.92 }]} onPress={() => navigation.navigate('HeroStory', { id: h.id })}>
          <Image source={h.photo} style={s.photo} resizeMode="cover" />
          <View style={s.cardBody}>
            <View style={s.tag}><Text style={s.tagText}>{h.award.toUpperCase()}</Text></View>
            <Text style={s.name}>{h.flag}  {h.name}</Text>
            <Text style={s.line}>{h.headline}</Text>
            <View style={s.readRow}>
              <Text style={s.read}>READ STORY</Text>
              <Ionicons name="arrow-forward" size={14} color={colors.blue} />
            </View>
          </View>
        </Pressable>
      ))}

      <View style={s.cta}>
        <Text style={s.ctaTitle}>Your success story could be next.</Text>
        <Text style={s.ctaBody}>
          Create your profile, discover scholarships that match your academic background and get guidance from the AI Advisor.
        </Text>
        <Pressable style={s.ctaBtn} onPress={() => navigation.navigate('Main', { screen: 'Match' })}>
          <Text style={s.ctaBtnText}>FIND MY SCHOLARSHIP MATCH</Text>
        </Pressable>
        <Pressable onPress={shareStory} style={s.shareBtn} hitSlop={8}>
          <Ionicons name="mail-outline" size={16} color="#fff" />
          <Text style={s.shareText}>Won a scholarship? Share your story</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  hero: { backgroundColor: colors.blue, borderRadius: radius.xl, padding: 24, alignItems: 'center', marginBottom: 22, ...shadow.card },
  heroIcon: { width: 54, height: 54, borderRadius: 27, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  eyebrow: { fontFamily: fonts.extraBold, fontSize: 11.5, letterSpacing: 1.2, color: 'rgba(255,255,255,0.85)' },
  heroTitle: { fontFamily: fonts.extraBold, fontSize: 30, color: '#fff', marginTop: 4 },
  heroSub: { fontFamily: fonts.bold, fontSize: 15, color: '#fff', marginTop: 2 },
  heroBody: { fontFamily: fonts.regular, fontSize: 13.5, lineHeight: 20, color: 'rgba(255,255,255,0.88)', textAlign: 'center', marginTop: 12 },
  section: { fontFamily: fonts.extraBold, fontSize: 17, color: colors.ink, marginBottom: 12 },
  card: { backgroundColor: colors.card, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.line, overflow: 'hidden', marginBottom: 16, ...shadow.card },
  photo: { width: '100%', aspectRatio: 1.15, backgroundColor: colors.blueTint },
  cardBody: { padding: 16 },
  tag: { alignSelf: 'flex-start', backgroundColor: colors.blueTint, borderRadius: radius.pill, paddingVertical: 4, paddingHorizontal: 10, marginBottom: 8 },
  tagText: { fontFamily: fonts.extraBold, fontSize: 10.5, letterSpacing: 0.6, color: colors.blue },
  name: { fontFamily: fonts.extraBold, fontSize: 18, color: colors.ink },
  line: { fontFamily: fonts.regular, fontSize: 13.5, lineHeight: 19, color: colors.inkSoft, marginTop: 4 },
  readRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 12 },
  read: { fontFamily: fonts.extraBold, fontSize: 12.5, letterSpacing: 0.5, color: colors.blue },
  cta: { backgroundColor: colors.navy, borderRadius: radius.xl, padding: 22, marginTop: 6, alignItems: 'center', ...shadow.card },
  ctaTitle: { fontFamily: fonts.extraBold, fontSize: 19, color: '#fff', textAlign: 'center' },
  ctaBody: { fontFamily: fonts.regular, fontSize: 13.5, lineHeight: 20, color: 'rgba(255,255,255,0.82)', textAlign: 'center', marginTop: 8, marginBottom: 16 },
  ctaBtn: { backgroundColor: '#fff', borderRadius: radius.md, paddingVertical: 14, paddingHorizontal: 20, alignSelf: 'stretch', alignItems: 'center' },
  ctaBtnText: { fontFamily: fonts.extraBold, fontSize: 13.5, letterSpacing: 0.4, color: colors.navy },
  shareBtn: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 16, paddingVertical: 6 },
  shareText: { fontFamily: fonts.bold, fontSize: 13.5, color: '#fff', textDecorationLine: 'underline' },
});
