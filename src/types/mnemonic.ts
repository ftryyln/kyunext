export interface MnemonicCard {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  analogy: string; // Analogi bahasa sehari-hari yang mudah dibayangkan
  rule: string;
  wrongExample: string;
  rightExample: string;
  whyWrong: string;
  quickCheck: string;
  category: 'formula' | 'auxiliary' | 'trap' | 'spelling';
}
