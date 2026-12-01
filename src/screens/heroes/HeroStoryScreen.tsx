import React from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { colors, fonts, radius, shadow } from '../../theme/colors';
import { HEROES } from '../../data/heroes';

export default function HeroStoryScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const win = useWindowDimensions();
  const hero = HEROES.find((h) => h.id === route.params?.id);

  if (!hero) {
    return (
      <View style={s.missing}><Text style={s.missingText}>This story is no longer available.</Text></View>
    );
  }

  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={{ paddingBottom: 70 }}>
      <View style={[s.photoBox, { width: win.width, height: Math.min(win.width * 1.25, win.height * 0.65) }]}>
        <Image source={hero.photo} style={{ width: '100%', height: '100%' }} resizeMode="contain" />
      </View>
      <View style={s.body}>
        <View style={s.tag}><Text style={s.tagText}>{hero.award.toUpperCase()}</Text></View>
        <Text style={s.name}>{hero.name}</Text>
        <Text style={s.sub}>{hero.flag}  {hero.country}</Text>
        <Text style={s.headline}>{hero.headline}</Text>

        <Text style={s.storyTitle}>{hero.storyTitle}</Text>
        <Text style={s.story}>{hero.story}</Text>

        <View style={[s.card, { marginTop: 18 }]}>
          {hero.facts.map((f, i) => (
            <View key={f.label} style={[s.factRow, i > 0 && s.factBorder]}>
              <Text style={s.factLabel}>{f.label}</Text>
              <Text style={s.factValue}>{f.value}</Text>
            </View>
          ))}
        </View>

        <View style={s.note}>
          <Ionicons name="bulb-outline" size={18} color={colors.blue} />
          <Text style={s.noteText}>
            Every scholarship has its own eligibility rules and deadlines. Check the official call before you apply, and let OpportunityGenie AI help you find options that fit your profile.
          </Text>
        </View>

        <Pressable style={s.btn} onPress={() => navigation.navigate('Main', { screen: 'Match' })}>
          <Text style={s.btnText}>FIND SCHOLARSHIPS THAT MATCH ME</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  photoBox: { backgroundColor: colors.blueTint, alignItems: 'center', justifyContent: 'center' },
  storyTitle: { fontFamily: fonts.extraBold, fontSize: 17, color: colors.ink, marginTop: 20, marginBottom: 8 },
  story: { fontFamily: fonts.regular, fontSize: 14.5, lineHeight: 23, color: colors.ink },
  body: { padding: 22 },
  tag: { alignSelf: 'flex-start', backgroundColor: colors.blueTint, borderRadius: radius.pill, paddingVertical: 4, paddingHorizontal: 10, marginBottom: 10 },
  tagText: { fontFamily: fonts.extraBold, fontSize: 10.5, letterSpacing: 0.6, color: colors.blue },
  name: { fontFamily: fonts.extraBold, fontSize: 26, color: colors.ink },
  sub: { fontFamily: fonts.bold, fontSize: 14, color: colors.inkSoft, marginTop: 2 },
  headline: { fontFamily: fonts.bold, fontSize: 16, lineHeight: 23, color: colors.ink, marginTop: 14, marginBottom: 16 },
  card: { backgroundColor: colors.card, borderRadius: radius.lg, borderWidth: 1, borderColor: colors.line, paddingHorizontal: 16, ...shadow.card },
  factRow: { paddingVertical: 13 },
  factBorder: { borderTopWidth: 1, borderTopColor: colors.line },
  factLabel: { fontFamily: fonts.bold, fontSize: 11.5, letterSpacing: 0.4, color: colors.inkFaint, textTransform: 'uppercase' },
  factValue: { fontFamily: fonts.bold, fontSize: 15, color: colors.ink, marginTop: 2 },
  note: { flexDirection: 'row', gap: 10, backgroundColor: colors.blueTint, borderRadius: radius.md, padding: 14, marginTop: 18 },
  noteText: { fontFamily: fonts.regular, fontSize: 13, lineHeight: 19, color: colors.ink, flex: 1 },
  btn: { backgroundColor: colors.blue, borderRadius: radius.md, paddingVertical: 15, alignItems: 'center', marginTop: 20 },
  btnText: { fontFamily: fonts.extraBold, fontSize: 13.5, letterSpacing: 0.4, color: '#fff' },
  missing: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  missingText: { fontFamily: fonts.regular, fontSize: 14, color: colors.inkSoft },
});
