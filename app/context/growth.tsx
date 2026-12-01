import React from 'react';
import { Image, Platform, ScrollView, StyleSheet, View, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BackButton } from '../../components/BackButton';

// Interactive scrubbable map when the native WebView is in the build; otherwise the
// rendered image (works on earlier installs via OTA).
let WebView: any = null;
try {
  WebView = require('react-native-webview').WebView;
} catch {
  WebView = null;
}

const HTML =
  Platform.OS === 'ios'
    ? require('../../assets/web/tlv-growth.html')
    : { uri: 'file:///android_asset/web/tlv-growth.html' };
const IMG = require('../../assets/images/context/tlv-growth.jpg');
const AR = 1520 / 2232;

export default function GrowthMap() {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  if (WebView) {
    return (
      <View style={styles.container}>
        <BackButton />
        <WebView
          source={HTML}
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

  return (
    <View style={styles.container}>
      <BackButton />
      <ScrollView
        style={styles.flex}
        contentContainerStyle={{ paddingTop: insets.top + 44, paddingBottom: insets.bottom + 40 }}
        maximumZoomScale={3}
        minimumZoomScale={1}
        bouncesZoom
        showsVerticalScrollIndicator={false}
      >
        <Image source={IMG} style={{ width, height: width / AR }} resizeMode="contain" />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0b1020' },
  flex: { flex: 1 },
  webview: { flex: 1, backgroundColor: '#0b1020' },
});
