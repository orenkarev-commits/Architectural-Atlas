import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BackButton } from '../../components/BackButton';
import { colors, radii, spacing } from '../../theme/tokens';
import { editorial, ui } from '../../theme/typography';

type Item = { src: any; ar: number; title: string; caption: string };

const ITEMS: Item[] = [
  {
    src: require('../../assets/images/context/niemeyer-kikar-hamedina-1960s.jpg'),
    ar: 1376 / 876,
    title: 'Oscar Niemeyer · Kikar HaMedina, 1960s',
    caption:
      'The Brazilian master’s sketch for the great circular plaza — part of the international pull that drew architects from around the world to shape Tel Aviv.',
  },
  {
    src: require('../../assets/images/context/nordiya-1959.jpg'),
    ar: 1056 / 1184,
    title: 'Nordiya from the air, 1959',
    caption: 'The dense Nordiya neighbourhood on the diagonal of Dizengoff — a working quarter soon to be cleared.',
  },
  {
    src: require('../../assets/images/context/dizengoff-centre-1986.jpg'),
    ar: 1056 / 1184,
    title: '…and the same ground, 1986',
    caption:
      'Dizengoff Centre over the former Nordiya — the city rebuilding itself on top of itself, a mall where a neighbourhood had been.',
  },
];

export default function ChangingCity() {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const imgW = width - spacing.xxl * 2;

  return (
    <View style={styles.container}>
      <BackButton />
      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 56, paddingBottom: insets.bottom + 40 }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.kicker}>City context</Text>
        <Text style={styles.name}>The changing city</Text>
        <Text style={styles.lede}>
          Tel Aviv kept rebuilding itself — drawing architects from abroad, and clearing its own neighbourhoods for
          what came next.
        </Text>

        {ITEMS.map((it, i) => (
          <View key={i} style={styles.item}>
            <Image source={it.src} style={{ width: imgW, height: imgW / it.ar, borderRadius: radii.md }} resizeMode="cover" />
            <Text style={styles.itemTitle}>{it.title}</Text>
            <Text style={styles.itemCaption}>{it.caption}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.surface },
  content: { paddingHorizontal: spacing.xxl, gap: spacing.lg },
  kicker: { ...ui.label, color: colors.terracotta },
  name: { ...editorial.architectName, color: colors.ink, lineHeight: 42 },
  lede: { ...ui.body, color: colors.body, marginBottom: spacing.sm },
  item: { gap: spacing.xs, marginTop: spacing.base },
  itemTitle: { ...editorial.cardTitle, fontSize: 16, color: colors.ink, marginTop: spacing.sm },
  itemCaption: { ...ui.bodySmall, color: colors.muted, lineHeight: 20 },
});
