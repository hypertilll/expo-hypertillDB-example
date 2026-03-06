import type { ReactNode } from 'react';
import { Pressable, ScrollView, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BOOK_STATUS_OPTIONS, type BookStatus } from '../db';
import { styles } from './styles';

type ActionTone = 'primary' | 'secondary' | 'danger';

export function ActionButton({
  label,
  onPress,
  tone = 'secondary',
}: {
  label: string;
  onPress: () => void;
  tone?: ActionTone;
}) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.button,
        tone === 'primary' && styles.buttonPrimary,
        tone === 'danger' && styles.buttonDanger,
      ]}
    >
      <Text
        style={[
          styles.buttonLabel,
          tone === 'primary' && styles.buttonLabelPrimary,
          tone === 'danger' && styles.buttonLabelDanger,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

export function SummaryPill({ label, value }: { label: string; value: number }) {
  return (
    <View style={styles.summaryPill}>
      <Text style={styles.summaryValue}>{value}</Text>
      <Text style={styles.summaryLabel}>{label}</Text>
    </View>
  );
}

export function StatusPicker({
  value,
  onChange,
}: {
  value: BookStatus;
  onChange: (value: BookStatus) => void;
}) {
  return (
    <View style={styles.segmentRow}>
      {BOOK_STATUS_OPTIONS.map((option) => {
        const active = option.value === value;

        return (
          <Pressable
            key={option.value}
            onPress={() => onChange(option.value)}
            style={[styles.segmentButton, active && styles.segmentButtonActive]}
          >
            <Text style={[styles.segmentLabel, active && styles.segmentLabelActive]}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function FormCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{title}</Text>
      <Text style={styles.cardSubtitle}>{subtitle}</Text>
      <View style={styles.cardBody}>{children}</View>
    </View>
  );
}

export function PillButton({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={[styles.pillButton, active && styles.pillButtonActive]}>
      <Text style={[styles.pillButtonLabel, active && styles.pillButtonLabelActive]}>{label}</Text>
    </Pressable>
  );
}

export function ScreenShell({
  eyebrow,
  title,
  description,
  backLabel = 'Back',
  onBack,
  actions,
  children,
  contentContainerStyle,
}: {
  eyebrow: string;
  title: string;
  description: string;
  backLabel?: string;
  onBack?: () => void;
  actions?: ReactNode;
  children: ReactNode;
  contentContainerStyle?: StyleProp<ViewStyle>;
}) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={[styles.container, contentContainerStyle]}>
        <View style={styles.hero}>
          {onBack || actions ? (
            <View style={styles.heroActions}>
              {onBack ? <ActionButton label={backLabel} onPress={onBack} /> : null}
              {actions}
            </View>
          ) : null}
          <Text style={styles.eyebrow}>{eyebrow}</Text>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.description}>{description}</Text>
        </View>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}
