import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f4efe6',
  },
  container: {
    padding: 20,
    paddingBottom: 32,
    gap: 18,
  },
  hero: {
    backgroundColor: '#132a44',
    borderRadius: 28,
    padding: 22,
    gap: 12,
  },
  heroActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 6,
  },
  eyebrow: {
    fontSize: 12,
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    fontWeight: '700',
    color: '#f1bf8f',
  },
  title: {
    fontSize: 30,
    lineHeight: 36,
    fontWeight: '800',
    color: '#f8f5ef',
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    color: '#d7e0eb',
  },
  summaryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  summaryPill: {
    minWidth: 92,
    backgroundColor: '#fff2d8',
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 2,
  },
  summaryValue: {
    fontSize: 22,
    fontWeight: '800',
    color: '#7d3419',
  },
  summaryLabel: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    color: '#8f5a38',
  },
  card: {
    backgroundColor: '#fffaf2',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#e7dccc',
    padding: 20,
    gap: 12,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1d2b36',
  },
  cardSubtitle: {
    fontSize: 14,
    lineHeight: 20,
    color: '#675f58',
  },
  cardBody: {
    gap: 12,
  },
  button: {
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 11,
    backgroundColor: '#ece4d7',
  },
  buttonPrimary: {
    backgroundColor: '#c45d2f',
  },
  buttonDanger: {
    backgroundColor: '#7f1d1d',
  },
  buttonLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#3e332b',
  },
  buttonLabelPrimary: {
    color: '#fff7ef',
  },
  buttonLabelDanger: {
    color: '#fff4f4',
  },
  formActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  input: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ddd0bf',
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    color: '#1d2b36',
  },
  multilineInput: {
    minHeight: 120,
    textAlignVertical: 'top',
  },
  segmentRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  segmentButton: {
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: '#efe5d7',
  },
  segmentButtonActive: {
    backgroundColor: '#132a44',
  },
  segmentLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: '#51463d',
  },
  segmentLabelActive: {
    color: '#fff7ef',
  },
  detailBanner: {
    backgroundColor: '#fff2d8',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#ebd6b7',
    padding: 18,
    gap: 6,
  },
  detailBannerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#7d3419',
  },
  detailBannerText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#7f5a3b',
  },
  listRow: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#e7dccc',
    backgroundColor: '#ffffff',
    padding: 16,
    gap: 10,
  },
  listRowHeader: {
    gap: 10,
  },
  listRowCopy: {
    gap: 4,
  },
  listRowTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#1d2b36',
  },
  listRowMeta: {
    fontSize: 14,
    color: '#635a53',
  },
  inlineActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  timestamp: {
    fontSize: 12,
    color: '#8a7f72',
  },
  emptyHint: {
    fontSize: 15,
    lineHeight: 22,
    color: '#6d655e',
  },
  noteComposer: {
    gap: 10,
  },
  subsectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#243341',
  },
  noteRow: {
    borderTopWidth: 1,
    borderTopColor: '#eadfce',
    paddingTop: 12,
    gap: 8,
  },
  noteBody: {
    fontSize: 15,
    lineHeight: 22,
    color: '#2b2621',
  },
  pillRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  pillButton: {
    borderRadius: 999,
    backgroundColor: '#ece4d7',
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  pillButtonActive: {
    backgroundColor: '#132a44',
  },
  pillButtonLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#4f443c',
  },
  pillButtonLabelActive: {
    color: '#fff7ef',
  },
});
