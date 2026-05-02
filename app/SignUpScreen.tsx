import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { colors, MONO_FONT } from '../constants/theme';

interface SignUpScreenProps {
  onRegister: (fullName: string, email: string, password: string) => Promise<string | null>;
  onNavigateSignIn: () => void;
}

export default function SignUpScreen({ onRegister, onNavigateSignIn }: SignUpScreenProps) {
  const [step, setStep] = useState<1 | 2>(1);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleContinue = () => {
    if (!fullName.trim()) {
      Alert.alert('Missing Info', 'Please enter your full name.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      Alert.alert('Invalid Email', 'Please enter a valid email address.');
      return;
    }
    setStep(2);
  };

  const handleCreateAccount = async () => {
    if (!password.trim()) {
      Alert.alert('Missing Info', 'Please enter a password.');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Weak Password', 'Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Password Mismatch', 'Passwords do not match.');
      return;
    }
    setLoading(true);
    const error = await onRegister(fullName.trim(), email.trim(), password);
    setLoading(false);
    if (error) Alert.alert('Registration Failed', error);
  };

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.logoArea}>
          <Text style={styles.logoTitle}>CD Library</Text>
          <Text style={styles.logoSub}>Create your account</Text>
        </View>

        <View style={styles.card}>
          <View style={styles.stepRow}>
            <View style={[styles.stepBar, styles.stepBarActive]} />
            <View style={[styles.stepBar, step === 2 ? styles.stepBarActive : styles.stepBarInactive]} />
          </View>

          <Text style={styles.heading}>Welcome back</Text>
          <Text style={styles.subheading}>
            {step === 1 ? 'Step 1 of 2 — Tell us who you are' : 'Step 2 of 2 — Set your password'}
          </Text>

          {step === 1 ? (
            <>
              <Text style={styles.label}>FULL NAME</Text>
              <TextInput
                style={styles.input}
                value={fullName}
                onChangeText={setFullName}
                autoCapitalize="words"
                placeholderTextColor={colors.text3}
              />
              <Text style={styles.label}>EMAIL</Text>
              <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                placeholderTextColor={colors.text3}
              />
              <TouchableOpacity style={styles.btnPrimary} onPress={handleContinue} activeOpacity={0.85}>
                <Text style={styles.btnPrimaryText}>Continue</Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              <Text style={styles.label}>PASSWORD</Text>
              <View style={styles.passwordContainer}>
                <TextInput
                  style={styles.input}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  placeholderTextColor={colors.text3}
                />
                <TouchableOpacity
                  style={styles.eyeIcon}
                  onPress={() => setShowPassword(!showPassword)}
                  activeOpacity={0.7}
                >
                  <MaterialIcons
                    name={showPassword ? 'visibility' : 'visibility-off'}
                    size={20}
                    color={colors.text2}
                  />
                </TouchableOpacity>
              </View>
              <Text style={styles.label}>CONFIRM PASSWORD</Text>
              <View style={styles.passwordContainer}>
                <TextInput
                  style={styles.input}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  secureTextEntry={!showConfirmPassword}
                  placeholderTextColor={colors.text3}
                />
                <TouchableOpacity
                  style={styles.eyeIcon}
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                  activeOpacity={0.7}
                >
                  <MaterialIcons
                    name={showConfirmPassword ? 'visibility' : 'visibility-off'}
                    size={20}
                    color={colors.text2}
                  />
                </TouchableOpacity>
              </View>
              <TouchableOpacity
                style={styles.btnPrimary}
                onPress={handleCreateAccount}
                activeOpacity={0.85}
                disabled={loading}
              >
                <Text style={styles.btnPrimaryText}>
                  {loading ? 'Creating account...' : 'Create Account'}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setStep(1)} activeOpacity={0.7} style={styles.backBtn}>
                <Text style={styles.backBtnText}>Back</Text>
              </TouchableOpacity>
            </>
          )}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Already have an account? </Text>
          <TouchableOpacity onPress={onNavigateSignIn} activeOpacity={0.7}>
            <Text style={styles.footerLink}>Sign In</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: colors.bg },
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },
  logoArea: {
    alignItems: 'center',
    marginBottom: 32,
  },
  logoTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.accent,
    letterSpacing: -0.5,
  },
  logoSub: {
    fontSize: 13,
    color: colors.text2,
    marginTop: 4,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 24,
    padding: 24,
  },
  stepRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 24,
  },
  stepBar: {
    flex: 1,
    height: 3,
    borderRadius: 2,
  },
  stepBarActive: {
    backgroundColor: colors.accent,
  },
  stepBarInactive: {
    backgroundColor: colors.border,
  },
  heading: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  subheading: {
    fontSize: 13,
    color: colors.text2,
    marginBottom: 28,
  },
  label: {
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 1.5,
    color: colors.text3,
    fontFamily: MONO_FONT,
    marginBottom: 6,
  },
  input: {
    backgroundColor: colors.bg3,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 13,
    color: colors.text,
    fontSize: 14,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: colors.border,
  },
  passwordContainer: {
    position: 'relative',
    marginBottom: 18,
  },
  eyeIcon: {
    position: 'absolute',
    right: 12,
    top: 13,
  },
  btnPrimary: {
    backgroundColor: colors.accent,
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: 'center',
    marginTop: 4,
  },
  btnPrimaryText: {
    color: '#0f0f14',
    fontSize: 15,
    fontWeight: '700',
  },
  backBtn: {
    alignItems: 'center',
    marginTop: 14,
    paddingVertical: 4,
  },
  backBtnText: {
    fontSize: 13,
    color: colors.text3,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 28,
  },
  footerText: {
    fontSize: 13,
    color: colors.text2,
  },
  footerLink: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.accent,
  },
});