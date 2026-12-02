import React, { useState } from 'react';
import { Image, Platform, Pressable, ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { BackButton } from '../../components/BackButton';
import { MotionGradient } from '../../components/MotionGradient';
import { PlanViewer } from '../../components/PlanViewer';
import { colors, radii, spacing } from '../../theme/tokens';
import { editorial, ui } from '../../theme/typography';

// Interactive journeys map when the native WebView is in the build; the page still
// reads well without it (the narrative and images carry the section).
let WebView: any = null;
try {
  WebView = require('react-native-webview').WebView;
} catch {
  WebView = null;
}
const JOURNEYS_HTML =
  Platform.OS === 'ios'
    ? require('../../assets/web/architects-journeys.html')
    : { uri: 'file:///android_asset/web/architects-journeys.html' };

type Img = { src: any; ar: number; title: string; caption: string };

const AERIAL: Img = {
  src: require('../../assets/images/context/tlv-aerial-1930s.jpg'),
  ar: 2400 / 1566,
  title: 'Herbert Samuel Square — the seafront, early 1930s',
  caption:
    'The city at the peak of its Eclectic building boom — villas with their domes and arcades crowding the shoreline along Herbert Samuel — just before the International Style took over as the language of the next, far larger expansion. (Library of Congress, Air Views of Palestine.)',
};

const NORDIYA: Img = {
  src: require('../../assets/images/context/nordiya-1959.jpg'),
  ar: 1056 / 1184,
  title: 'Nordiya from the air, 1959',
  caption: 'The dense Nordiya quarter on the diagonal of Dizengoff — a working neighbourhood soon to be cleared.',
};
const DIZ: Img = {
  src: require('../../assets/images/context/dizengoff-centre-1986.jpg'),
  ar: 1056 / 1184,
  title: '…the same ground, 1986',
  caption:
    'Dizengoff Centre over the former Nordiya — the city rebuilding itself on top of itself, a mall where a neighbourhood had been.',
};
const NIEMEYER: Img = {
  src: require('../../assets/images/context/niemeyer-kikar-hamedina-1960s.jpg'),
  ar: 1376 / 876,
  title: 'Oscar Niemeyer · Kikar HaMedina, 1960s',
  caption:
    'The Brazilian master’s sketch for the great circular plaza — part of the international pull that drew architects from around the world to shape Tel Aviv.',
};

export default function ChangingCity() {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const imgW = width - spacing.xxl * 2;
  const [zoom, setZoom] = useState<Img | null>(null);

  const Figure = ({ it }: { it: Img }) => (
    <View style={styles.figure}>
      <Pressable onPress={() => setZoom(it)} accessibilityRole="imagebutton">
        <Image
          source={it.src}
          style={{ width: imgW, height: imgW / it.ar, borderRadius: radii.md }}
          resizeMode="cover"
        />
        <View style={styles.zoomHint}>
          <Text style={styles.zoomHintText}>Tap to zoom ⤢</Text>
        </View>
      </Pressable>
      <Text style={styles.figTitle}>{it.title}</Text>
      <Text style={styles.figCaption}>{it.caption}</Text>
    </View>
  );

  return (
    <MotionGradient variant="warm" opacity={0.5}>
      <BackButton />
      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 56, paddingBottom: insets.bottom + 48 }]}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.kicker}>City context</Text>
        <Text style={styles.name}>The changing city</Text>
        <Text style={styles.lede}>
          In a single lifetime, a lottery of seashells on an empty dune became the first Hebrew metropolis. Tel Aviv
          grew by reinventing itself — one architectural language giving way to the next, whole quarters cleared and
          rebuilt — and it did so in the open, hopeful key of a city that believed it was making the future.
        </Text>

        <Figure it={AERIAL} />

        <Text style={styles.h2}>From the dunes — Ahuzat Bayit, 1909</Text>
        <Text style={styles.body}>
          Sixty-six families gathered on the sand north of Jaffa and divided the first plots by drawing lots from a
          box of grey and white seashells. They called the neighbourhood Ahuzat Bayit — “homestead” — and within a
          year renamed it Tel Aviv, the “hill of spring” from Herzl’s utopian novel. It began as a garden suburb of
          Jaffa and, as it swallowed the orchards and villages around it, became a city in its own right: the first
          built by Jews, for a modern Hebrew life, from nothing.
        </Text>

        <Text style={styles.h2}>The Eclectic city — Herzl and Rothschild</Text>
        <Text style={styles.body}>
          The young city’s first grand streets — Herzl, with the Herzliya Gymnasium closing its vista, and the broad
          planted spine of Rothschild Boulevard — were built in the Eclectic manner: a deliberate mixing of
          European, Oriental and local motifs in search of a style for a national revival. Pointed and horseshoe
          arches, domes and turrets, decorated parapets, Stars of David and Hebrew lettering set into stucco. These
          are the houses with personality — each one arguing, in ornament, about what a Hebrew architecture should
          be.
        </Text>

        <Text style={styles.h2}>The grid reaches the Yarkon — Geddes, 1925</Text>
        <Text style={styles.body}>
          As the city filled, the Scottish planner Patrick Geddes laid out the quarters north of the centre: a
          humane grid of main avenues and quiet inner “home blocks” of shared gardens, running all the way to the
          Yarkon river. It is the map Tel Aviv still lives on — and the frame the next generation of architects would
          fill with something entirely new.
        </Text>
        <Pressable
          style={styles.inlineLink}
          onPress={() => router.push('/context/growth')}
          accessibilityRole="button"
        >
          <Text style={styles.inlineLinkText}>Watch the city fill in, building by building →</Text>
        </Pressable>

        <Text style={styles.h2}>The White City — Bauhaus and the International Style</Text>
        <Text style={styles.body}>
          Through the 1930s, architects who had trained in Europe — many at the Bauhaus and in the studios of the
          modern movement — arrived with the Fifth Aliyah and rebuilt the centre in the International Style. Flat
          roofs turned into communal terraces; walls went smooth and white; long ribbon windows, shading balconies
          and the slender vertical “thermometer” of the stairwell answered the Mediterranean sun. Thousands of these
          buildings together make the White City, recognised by UNESCO in 2003 as the largest concentration of the
          style anywhere in the world. A revolutionary architecture, built at the scale of an ordinary city.
        </Text>

        <Text style={styles.h2}>The city clears itself — Manshiya and Nordiya</Text>
        <Text style={styles.body}>
          Growth also meant erasure. Manshiya, the mixed seafront quarter between Tel Aviv and Jaffa, was largely
          cleared in the decades after 1948; much of its ground became the lawns of Charles Clore Park along the
          shore. Nordiya, a dense working neighbourhood on the diagonal of Dizengoff, was swept away in the 1970s
          and ’80s for Dizengoff Centre — one of the country’s first shopping malls. The city that had risen from
          empty sand now rebuilt on top of itself, and not every layer survived the next.
        </Text>
        <Figure it={NORDIYA} />
        <Figure it={DIZ} />

        <Text style={styles.h2}>The world comes to build</Text>
        <Text style={styles.body}>
          Tel Aviv’s pull reached far beyond its own architects. Oscar Niemeyer, the great Brazilian modernist, drew
          a scheme for the vast circular plaza of Kikar HaMedina. The century had turned the dune-suburb into a city
          that masters crossed oceans to shape.
        </Text>
        <Figure it={NIEMEYER} />

        <Text style={styles.h2}>The architects’ journeys</Text>
        <Text style={styles.body}>
          Behind every façade is a path across the map. The men and women who built Tel Aviv came from Mogilev and
          Odessa, Warsaw and Berlin, Paris and Rome — carrying the schools they trained in to a shoreline that let
          them build what Europe only drew. Drag the map to trace where the city’s architects came from.
        </Text>
        {WebView ? (
          <View style={styles.mapPanel}>
            <WebView
              source={JOURNEYS_HTML}
              style={styles.mapWeb}
              originWhitelist={['*']}
              javaScriptEnabled
              domStorageEnabled
              allowFileAccess
              allowFileAccessFromFileURLs
              allowUniversalAccessFromFileURLs
              nestedScrollEnabled
              scrollEnabled={false}
              bounces={false}
              overScrollMode="never"
            />
          </View>
        ) : (
          <Pressable
            style={styles.inlineLink}
            onPress={() => router.push('/context/journeys')}
            accessibilityRole="button"
          >
            <Text style={styles.inlineLinkText}>Open the architects’ journeys map →</Text>
          </Pressable>
        )}

        <Text style={styles.closing}>
          A lottery of seashells, an Eclectic dream, a white modern city, and the restless rebuilding that never
          stopped — Tel Aviv was, and still means to be, the first Hebrew metropolis: a place built in the belief
          that a new life needs new streets to live it in.
        </Text>
      </ScrollView>

      <PlanViewer
        visible={zoom !== null}
        source={zoom?.src ?? null}
        caption={zoom ? `${zoom.title} — ${zoom.caption}` : undefined}
        onClose={() => setZoom(null)}
      />
    </MotionGradient>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: spacing.xxl, gap: spacing.sm },
  kicker: { ...ui.label, color: colors.terracotta },
  name: { ...editorial.architectName, color: colors.ink, lineHeight: 42 },
  lede: { ...ui.body, color: colors.body, marginTop: spacing.xs, marginBottom: spacing.base },
  h2: { ...editorial.cardTitleLg, color: colors.ink, marginTop: spacing.lg },
  body: { ...ui.body, color: colors.body, lineHeight: 24, marginTop: spacing.xs },
  figure: { gap: spacing.xs, marginTop: spacing.base },
  figTitle: { ...editorial.cardTitle, fontSize: 15, color: colors.ink, marginTop: spacing.sm },
  figCaption: { ...ui.bodySmall, color: colors.muted, lineHeight: 20 },
  zoomHint: {
    position: 'absolute',
    right: 8,
    bottom: 8,
    backgroundColor: 'rgba(20,17,15,0.6)',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  zoomHintText: { ...ui.metadataSmall, color: 'rgba(255,255,255,0.9)', fontSize: 10 },
  inlineLink: {
    marginTop: spacing.md,
    alignSelf: 'flex-start',
    backgroundColor: colors.glassFillStrong,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    borderRadius: radii.md,
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.sm,
  },
  inlineLinkText: { ...editorial.cardTitle, fontSize: 14, color: colors.terracotta },
  mapPanel: {
    height: 460,
    marginTop: spacing.md,
    borderRadius: radii.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.glassBorder,
    backgroundColor: '#0b0f1e',
  },
  mapWeb: { flex: 1, backgroundColor: '#0b0f1e' },
  closing: {
    ...ui.body,
    color: colors.ink,
    lineHeight: 25,
    marginTop: spacing.xl,
    fontStyle: 'italic',
  },
});
