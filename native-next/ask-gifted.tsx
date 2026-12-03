// STAGED for the next native build (needs react-native-keyboard-controller, not in the Dec 2 binary).
// Move back to app/ask.tsx once a build with keyboard-controller is the installed binary.
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { GiftedChat, Bubble, InputToolbar, Composer, Send, type IMessage } from 'react-native-gifted-chat';
import { router, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BackButton } from '../components/BackButton';
import { MotionGradient } from '../components/MotionGradient';
import type { Citation } from '../lib/assistant';
import { chatTurn, emptyMemory } from '../lib/chat/atlasChat';
import type { ChatMemory } from '../lib/chat/engine';
import { colors, radii, spacing } from '../theme/tokens';
import { editorial, ui } from '../theme/typography';

// GiftedChat's 3.6 type defs omit several valid runtime props; cast to avoid false errors.
const Chat = GiftedChat as unknown as React.ComponentType<any>;

type Msg = IMessage & { citations?: Citation[] };
const ME = { _id: 1 };
const ATLAS = { _id: 2, name: 'Atlas' };

function openCitation(c: Citation) {
  if (c.type === 'building' && c.id != null) router.push({ pathname: '/locating', params: { buildingId: String(c.id) } });
  else if (c.type === 'architect') router.push({ pathname: '/architects/[name]', params: { name: c.name } });
}

export default function Ask() {
  const { q } = useLocalSearchParams<{ q?: string }>();
  const insets = useSafeAreaInsets();
  const [messages, setMessages] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const started = useRef(false);

  // Conversation memory (what "it", "he" and "the one next to it" point at) lives here,
  // on the device; nothing is sent anywhere.
  const memory = useRef<ChatMemory>(emptyMemory);

  const reply = useCallback(async (question: string, _history: Msg[]) => {
    setTyping(true);
    let res;
    try {
      res = chatTurn(question, memory.current);
      memory.current = res.memory;
    } catch {
      res = { answer: 'Something went wrong answering that. Try rephrasing.', citations: [], mapFocus: [] };
    }
    const bot: Msg = {
      _id: Math.random().toString(36).slice(2),
      text: res.answer,
      createdAt: new Date(),
      user: ATLAS,
      citations: res.citations,
    };
    setTyping(false);
    setMessages((prev) => GiftedChat.append(prev, [bot]));
  }, []);

  const onSend = useCallback(
    (sent: IMessage[] = []) => {
      setMessages((prev) => GiftedChat.append(prev, sent as Msg[]));
      const question = String(sent[0]?.text ?? '').trim();
      if (question) void reply(question, messages);
    },
    [messages, reply]
  );

  useEffect(() => {
    if (!started.current && q) {
      started.current = true;
      const question = String(q).trim();
      const mine: Msg = { _id: Math.random().toString(36).slice(2), text: question, createdAt: new Date(), user: ME };
      setMessages([mine]);
      void reply(question, []);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  const renderCitations = (m: Msg) => {
    if (!m.citations || m.citations.length === 0) return null;
    return (
      <View style={styles.cites}>
        {m.citations.map((c, i) => (
          <Pressable key={i} onPress={() => openCitation(c)} style={({ pressed }) => [styles.cite, pressed && styles.pressed]}>
            <Text style={styles.citeKind}>{c.type === 'architect' ? 'Architect' : 'Building'}</Text>
            <Text style={styles.citeName} numberOfLines={1}>{c.name}</Text>
            <Text style={styles.citeChevron}>›</Text>
          </Pressable>
        ))}
      </View>
    );
  };

  return (
    <MotionGradient variant="warm" opacity={0.4}>
      <BackButton />
      <View style={[styles.header, { paddingTop: insets.top + 48 }]}>
        <Text style={styles.kicker}>Ask the Atlas</Text>
        <Text style={styles.lede}>Answered only from the Atlas — who built it, why it matters, how it was made.</Text>
      </View>
      <Chat
        messages={messages}
        onSend={onSend}
        user={ME}
        isTyping={typing}
        alwaysShowSend
        scrollToBottom
        bottomOffset={insets.bottom}
        messagesContainerStyle={styles.msgs}
        renderAvatar={null}
        renderCustomView={(props: any) => renderCitations(props.currentMessage as Msg)}
        renderBubble={(props: any) => (
          <Bubble
            {...props}
            wrapperStyle={{
              left: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.hairline, marginBottom: 2 },
              right: { backgroundColor: colors.terracotta },
            }}
            textStyle={{ left: { color: colors.ink, lineHeight: 22 }, right: { color: colors.white } }}
          />
        )}
        renderInputToolbar={(props: any) => <InputToolbar {...props} containerStyle={styles.inputBar} primaryStyle={styles.inputPrimary} />}
        renderComposer={(props: any) => (
          <Composer {...props} placeholder="Ask about any building…" textInputStyle={styles.composer} placeholderTextColor={colors.muted} />
        )}
        renderSend={(props: any) => (
          <Send {...props} containerStyle={styles.sendWrap} disabled={!props.text?.trim()}>
            <View style={styles.sendBtn}>
              <Text style={styles.sendArrow}>↑</Text>
            </View>
          </Send>
        )}
      />
    </MotionGradient>
  );
}

const styles = StyleSheet.create({
  header: { paddingHorizontal: spacing.xxl, paddingBottom: spacing.sm },
  kicker: { ...ui.label, color: colors.terracotta },
  lede: { ...ui.bodySmall, color: colors.body, marginTop: 2, maxWidth: 340 },
  msgs: { backgroundColor: 'transparent' },
  cites: { gap: spacing.sm, paddingHorizontal: spacing.sm, paddingBottom: spacing.sm, maxWidth: 260 },
  cite: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.surfaceTint,
    borderRadius: radii.md,
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.sm,
  },
  pressed: { opacity: 0.6 },
  citeKind: { ...ui.metadataSmall, color: colors.terracotta, textTransform: 'uppercase', letterSpacing: 0.6 },
  citeName: { ...editorial.cardTitle, fontSize: 14, color: colors.ink, flex: 1 },
  citeChevron: { ...ui.body, fontSize: 18, color: colors.muted },
  inputBar: {
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderTopColor: colors.hairline,
    paddingVertical: 4,
  },
  inputPrimary: { alignItems: 'center' },
  composer: {
    ...ui.body,
    color: colors.ink,
    backgroundColor: colors.surfaceTint,
    borderRadius: radii.lg,
    paddingHorizontal: spacing.base,
    paddingTop: 10,
    paddingBottom: 10,
    marginHorizontal: spacing.sm,
  },
  sendWrap: { justifyContent: 'center', marginRight: spacing.sm },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.terracotta,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendArrow: { color: colors.white, fontSize: 20, fontWeight: '700' },
});
