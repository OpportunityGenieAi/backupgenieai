import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Easing, Image, Modal, Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { colors, fonts } from '../theme/colors';

// ---- Easy to tweak -----------------------------------------------------------------
const TAGLINE = 'AI-powered study funding platform';
const LOGO = require('../../assets/launch-logo.png'); // same logo as the start-up screen
const LOGO_WIDTH_RATIO = 0.62;   // logo width as a share of the screen width
const LOGO_MAX_WIDTH = 280;
const LOGO_LIFT = 28;            // moves the logo + tagline slightly above centre
const WORD_DELAY = 170;          // ms between words appearing
const HOLD_AFTER = 900;          // ms the finished screen stays before fading out
// -----------------------------------------------------------------------------------

let alreadyShown = false; // show once per app start, not every time the navigator re-renders

/** Animated welcome screen: the logo, then the tagline appears word by word right below it. */
export default function AnimatedSplash() {
  const [visible, setVisible] = useState(!alreadyShown);
  const { width } = useWindowDimensions();
  const words = useMemo(() => TAGLINE.split(' '), []);
  const anims = useRef(words.map(() => new Animated.Value(0))).current;
  const fade = useRef(new Animated.Value(1)).current;
  const finished = useRef(false);

  const src = Image.resolveAssetSource(LOGO);
  const ratio = src?.width && src?.height ? src.width / src.height : 1;
  const logoW = Math.min(width * LOGO_WIDTH_RATIO, LOGO_MAX_WIDTH);
  const logoH = logoW / ratio;

  const close = () => {
    if (finished.current) return;
    finished.current = true;
    alreadyShown = true;
    Animated.timing(fade, { toValue: 0, duration: 350, easing: Easing.out(Easing.quad), useNativeDriver: true })
      .start(() => setVisible(false));
  };

  useEffect(() => {
    if (!visible) return;
    const run = Animated.sequence([
      Animated.delay(350),
      Animated.stagger(
        WORD_DELAY,
        anims.map((v) => Animated.timing(v, { toValue: 1, duration: 420, easing: Easing.out(Easing.cubic), useNativeDriver: true })),
      ),
      Animated.delay(HOLD_AFTER),
    ]);
    run.start(({ finished: ok }) => { if (ok) close(); });
    return () => run.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!visible) return null;

  return (
    <Modal transparent statusBarTranslucent animationType="none" visible onRequestClose={() => {}}>
      <Animated.View style={[st.fill, { opacity: fade }]}>
        <Pressable style={st.fill} onPress={close}>
          <View style={[st.center, { marginTop: -LOGO_LIFT }]}>
            <Image source={LOGO} style={{ width: logoW, height: logoH }} resizeMode="contain" />
            <View style={st.tagline}>
              {words.map((w, i) => (
                <Animated.Text
                  key={`${w}-${i}`}
                  style={[st.word, {
                    opacity: anims[i],
                    transform: [{ translateY: anims[i].interpolate({ inputRange: [0, 1], outputRange: [10, 0] }) }],
                  }]}
                >
                  {w}
                </Animated.Text>
              ))}
            </View>
          </View>
        </Pressable>
      </Animated.View>
    </Modal>
  );
}

const st = StyleSheet.create({
  fill: { flex: 1, backgroundColor: '#FFFFFF' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  tagline: { marginTop: 18, width: '78%', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' },
  word: { fontFamily: fonts.bold, fontSize: 20, lineHeight: 28, color: colors.ink, marginHorizontal: 4 },
});
