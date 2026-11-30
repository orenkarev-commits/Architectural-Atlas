import React from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { BackButton } from '../../components/BackButton';
import { colors, spacing } from '../../theme/tokens';
import { editorial, ui } from '../../theme/typography';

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

export default function GrowthMap() {
  return (
    <View style={styles.container}>
      <BackButton />
      {WebView ? (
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
      ) : (
        <View style={styles.fallback}>
          <Text style={styles.fallbackTitle}>The growth of Tel Aviv</Text>
          <Text style={styles.fallbackBody}>
            The animated 1887→2019 growth map arrives with the next app update. Install the newest build from
            TestFlight to scrub through the city filling north and east.
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0c1020' },
  webview: { flex: 1, backgroundColor: '#0c1020' },
  fallback: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: spacing.xxl, gap: spacing.md },
  fallbackTitle: { ...editorial.cardTitleLg, color: '#f3efe6', textAlign: 'center' },
  fallbackBody: { ...ui.body, color: '#8c93a8', textAlign: 'center', maxWidth: 300, lineHeight: 22 },
});
