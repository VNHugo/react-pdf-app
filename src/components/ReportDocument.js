import React from 'react';
import { Document, Page, Text, View, StyleSheet, Image } from '@react-pdf/renderer';

// Create styles
const styles = StyleSheet.create({
  page: {
    fontFamily: 'NotoSansJP',
    fontSize: 11,
    padding: 40,
    lineHeight: 1.6,
  },
  header: {
    textAlign: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 16,
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 12,
  },
  recordTitle: {
    textAlign: 'center',
    marginBottom: 20,
  },
  date: {
    textAlign: 'right',
    marginBottom: 40,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  dateItem: {
    width: 20,
    marginHorizontal: 5,
    textAlign: 'center',
  },
  dateLabel: {
    marginLeft: 2,
  },
  intro: {
    marginBottom: 40,
  },
  section: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  checkbox: {
    width: 15,
    height: 15,
    borderWidth: 1,
    borderColor: 'black',
    marginRight: 15,
    marginTop: 2,
  },
  note: {
    marginTop: 10,
    fontSize: 10,
    lineHeight: 1.5,
  },
  formSection: {
    marginTop: 20,
  },
  formItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  formLabel: {
    width: 150,
  },
  formInput: {
    flexGrow: 1,
    borderBottomWidth: 1,
    borderBottomColor: 'black',
    padding: 2,
  },
  endMark: {
    textAlign: 'right',
    marginTop: 40,
    fontSize: 10,
  },
});

// Create Document Component
const ReportDocument = () => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.title}>記載内容に関する確認書</Text>
        <Text style={styles.subtitle}>申請等に関する同意書</Text>
        <Text style={styles.subtitle}>（育児休業給付・出生後休業支援給付用）</Text>
      </View>

      <View style={styles.date}>
        <Text>令和</Text>
        <Text style={styles.dateItem}></Text>
        <Text style={styles.dateLabel}>年</Text>
        <Text style={styles.dateItem}></Text>
        <Text style={styles.dateLabel}>月</Text>
        <Text style={styles.dateItem}></Text>
        <Text style={styles.dateLabel}>日</Text>
      </View>

      <View style={styles.intro}>
        <Text>私は、下記の事業主が行う</Text>
      </View>

      <View>
      <Text style={styles.recordTitle}>記</Text>
        <View style={styles.section}>
          <View style={styles.checkbox}></View>
          <Text>育児休業給付の受給資格の確認の申請について同意します。</Text>
        </View>
        <View style={styles.section}>
          <View style={styles.checkbox}></View>
          <Text>
            雇用保険法施行規則第 101 条の 30・第 101 条の 33・第 101 条の 42 の規定による育児休業給付・出生後休業支援給付の支給申請について同意します（今回の申請に続く今後行う支給申請を含む。）
          </Text>
        </View>
        <Text>（該当する項目にチェック。複数項目にチェック可）</Text>
        <View style={styles.note}>
          <Text>※本同意書の保存期限は、雇用保険法施行規則 第 143 条の規定により本継続給付に係る完結の日から4年間とします。</Text>
        </View>
      </View>

      <View style={styles.formSection}>
        <View style={styles.formItem}>
          <Text style={styles.formLabel}>事業所名称</Text>
          <View style={styles.formInput}></View>
        </View>
        <View style={styles.formItem}>
          <Text style={styles.formLabel}>事業主氏名</Text>
          <View style={styles.formInput}></View>
        </View>
        <View style={styles.formItem}>
          <Text style={styles.formLabel}>被保険者番号</Text>
          <View style={styles.formInput}></View>
        </View>
        <View style={styles.formItem}>
          <Text style={styles.formLabel}>被保険者氏名</Text>
          <View style={styles.formInput}></View>
        </View>
      </View>

      <View style={styles.endMark}>
        <Text>以上</Text>
      </View>
    </Page>
  </Document>
);

export default ReportDocument;
