import type { KnowledgeAnswer } from "@/types";

export const sampleQuestions = [
  "من إيليت غلاس؟",
  "ما مجال Elite Glass Industries Co.؟",
  "كيف يعمل محرّك طلبات حماية؟",
  "ماذا نعرف من الموقع فقط؟",
];

export const knowledgeAnswers: KnowledgeAnswer[] = [
  {
    id: "k1",
    question: "من إيليت غلاس؟",
    answer: "إيليت غلاس — Elite Glass Industries Co.. المجال المعلن: زجاج باليستي مدرّع. المصدر: https://eliteglass-ind.com/",
    citations: [{ title: "eliteglass-ind.com", note: "صفحة عامة / من نحن كما فُحصت" }],
  },
  {
    id: "k2",
    question: "ما مجال Elite Glass Industries Co.؟",
    answer: "زجاج باليستي مدرّع — طلب مستوى حماية لا يُسعَّر علناً — الاعتماد أمني ومبيعات معاً",
    citations: [{ title: "eliteglass-ind.com", note: "مجال معلن كما فُحص" }],
  },
  {
    id: "k3",
    question: "كيف يعمل محرّك طلبات حماية؟",
    answer: "الاقتراح يظهر في اللوح. التنفيذ (سعر، عرض، زيارة) لا يتم إلا باعتماد مدير المبيعات. طلب مستوى حماية لا يُسعَّر علناً — الاعتماد أمني ومبيعات معاً",
    citations: [{ title: "هذا التصور", note: "صفحة المحرّك — بيانات تجريبية" }],
  },
  {
    id: "k4",
    question: "ماذا نعرف من الموقع فقط؟",
    answer: "الموقع إنجليزي احترافي. لا مسار عربي سري لتأهيل الطلب قبل الكشف عن المواصفة. أرقام اللوح تجريبية.",
    citations: [{ title: "eliteglass-ind.com", note: "ما هو منشور فقط" }],
  },
];

export const fallbackKnowledgeAnswer: KnowledgeAnswer = {
  id: "fallback",
  question: "",
  answer: "لا إجابة من مصدر معتمد داخل هذا التصور. نعتذر بدل الاختراع. اسأل المبيعات أو راجع الموقع.",
  citations: [{ title: "قاعدة الصدق", note: "المصدر أو الاعتذار" }],
};
