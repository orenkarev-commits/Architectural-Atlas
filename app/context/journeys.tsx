import React, { useRef } from 'react';
import { Image, Platform, ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BackButton } from '../../components/BackButton';
import { colors } from '../../theme/tokens';

// Interactive map when the native WebView is in the build (build #9+); otherwise the
// high-resolution, pinch-zoomable rendered image (works on earlier installs via OTA).
let WebView: any = null;
try {
  WebView = require('react-native-webview').WebView;
} catch {
  WebView = null;
}

const MAP_HTML =
  Platform.OS === 'ios'
    ? require('../../assets/web/architects-journeys.html')
    : { uri: 'file:///android_asset/web/architects-journeys.html' };
const MAP_IMG = require('../../assets/images/journeys-map.jpg');
const AR = 2800 / 1985;

export default function JourneysMap() {
  const webRef = useRef<any>(null);
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  if (WebView) {
    return (
      <View style={styles.container}>
        <BackButton />
        <WebView
          ref={webRef}
          source={MAP_HTML}
          style={styles.webview}
          originWhitelist={['*']}
          javaScriptEnabled
          domStorageEnabled
          allowFileAccess
          allowFileAccessFromFileURLs
          allowUniversalAccessFromFileURLs
          bounces={false}
          overScrollMode="never"
        />
      </View>
    );
  }

  // Fallback: the zoomable poster image.
  return (
    <View style={styles.container}>
      <BackButton />
      <ScrollView
        style={styles.flex}
        contentContainerStyle={{ paddingTop: insets.top + 44, paddingBottom: insets.bottom + 40 }}
        maximumZoomScale={4}
        minimumZoomScale={1}
        bouncesZoom
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
      >
        <Image source={MAP_IMG} style={{ width, height: width / AR }} resizeMode="contain" />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0b0f1e' },
  flex: { flex: 1 },
  webview: { flex: 1, backgroundColor: '#0b0f1e' },
});
