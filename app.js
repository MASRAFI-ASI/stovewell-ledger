(function () {
  'use strict';
  const C = window.LedgerCore, $ = id => document.getElementById(id);

  const translations = {
  "How it works": "যেভাবে কাজ করে",
  "Workspace": "কাজের জায়গা",
  "Pilot guide": "পাইলট নির্দেশিকা",
  "KITCHEN OPERATIONS": "রান্নাঘরের কার্যক্রম",
  "Waste less.": "অপচয় কমান।",
  "Cook smarter.": "পরিকল্পনা করে রান্না করুন।",
  "Turn everyday kitchen waste into clear, actionable numbers. Log what gets discarded, see what it costs, and decide what to change next.": "প্রতিদিনের খাবারের অপচয় লিখুন, তার খরচ দেখুন এবং পরের পরিবর্তন ঠিক করুন।",
  "Try the workspace": "লগ ব্যবহার করুন",
  "See how it works": "কীভাবে কাজ করে দেখুন",
  "No account needed for the local demo": "এই ডেমো ব্যবহারে অ্যাকাউন্ট লাগে না",
  "Kitchen overview": "রান্নাঘরের সারসংক্ষেপ",
  "SAMPLE DATA": "নমুনা তথ্য",
  "WASTE LOG · LAST 7 DAYS": "অপচয়ের লগ · গত ৭ দিন",
  "Recorded waste": "নথিভুক্ত অপচয়",
  "Estimated cost": "আনুমানিক খরচ",
  "Daily waste": "দৈনিক অপচয়",
  "Mon": "সোম",
  "Tue": "মঙ্গল",
  "Wed": "বুধ",
  "Thu": "বৃহস্পতি",
  "Fri": "শুক্র",
  "Sat": "শনি",
  "Sun": "রবি",
  "Focus on prep waste": "প্রস্তুতির অপচয় দেখুন",
  "Review the largest recorded category": "সবচেয়ে বেশি নথিভুক্ত শ্রেণি দেখুন",
  "THE WORKFLOW": "কাজের ধাপ",
  "From bin to better decisions.": "অপচয়ের হিসাব থেকে সিদ্ধান্ত নিন।",
  "A simple routine for kitchen teams and the people who manage them.": "রান্নাঘরের কর্মী ও ব্যবস্থাপকদের জন্য সহজ প্রক্রিয়া।",
  "Weigh and log": "ওজন করে লিখুন",
  "Record the item, weight, reason and ingredient cost when food is discarded.": "খাবার ফেলার সময় নাম, ওজন, কারণ ও উপকরণের খরচ লিখুন।",
  "Find the pattern": "ধরন খুঁজুন",
  "Compare recorded waste by day and reason to see where to investigate.": "দিন ও কারণ অনুযায়ী অপচয় তুলনা করে দেখুন কোথায় নজর দেওয়া দরকার।",
  "Test a change": "পরিবর্তন পরীক্ষা করুন",
  "Adjust one prep routine, then compare like-for-like periods using your logs.": "প্রস্তুতির একটি পদ্ধতি বদলে লগ দিয়ে একই ধরনের সময়ের তুলনা করুন।",
  "INTERACTIVE WORKSPACE": "অপচয়ের লগ",
  "Kitchen waste log": "রান্নাঘরের অপচয়ের লগ",
  "Explore sample entries or start your own log. Entries stay in this browser on this device.": "নমুনা দেখুন অথবা নিজের লগ শুরু করুন। তথ্য এই ডিভাইসের ব্রাউজারেই থাকে।",
  "Overview": "সারসংক্ষেপ",
  "Sample workspace": "নমুনা লগ",
  "Your workspace": "আপনার লগ",
  "Time period": "সময়কাল",
  "Last 7 days": "গত ৭ দিন",
  "Last 30 days": "গত ৩০ দিন",
  "All dates": "সব তারিখ",
  "Currency": "মুদ্রা",
  "Each currency has its own local log. Switching currencies does not convert amounts.": "প্রতিটি মুদ্রার লগ আলাদা। মুদ্রা বদলালে টাকার পরিমাণ রূপান্তর হয় না।",
  "Recorded weight": "নথিভুক্ত ওজন",
  "Entries": "এন্ট্রি",
  "Waste by reason": "কারণ অনুযায়ী অপচয়",
  "Recent entries": "সাম্প্রতিক এন্ট্রি",
  "Import CSV": "CSV আনুন",
  "Export CSV": "CSV নামান",
  "Add to my log": "আমার লগে যোগ করুন",
  "Cancel": "বাতিল",
  "Date": "তারিখ",
  "Item": "খাবারের নাম",
  "Reason": "কারণ",
  "Cost": "খরচ",
  "Action": "করণীয়",
  "Start my own log": "নিজের লগ শুরু করুন",
  "View sample": "নমুনা দেখুন",
  "Add an entry": "এন্ট্রি যোগ করুন",
  "Use ingredient cost per kilogram for the estimate. Selected currency is": "হিসাবের জন্য প্রতি কেজি উপকরণের খরচ লিখুন। নির্বাচিত মুদ্রা",
  "Over-prep": "বেশি প্রস্তুত করা",
  "Spoilage": "নষ্ট হওয়া",
  "Plate waste": "প্লেটের অপচয়",
  "Trim": "কাটার অংশ",
  "Other": "অন্যান্য",
  "Weight (kg)": "ওজন (কেজি)",
  "Save entry": "এন্ট্রি রাখুন",
  "Saving your first entry switches from sample data to your own log.": "প্রথম এন্ট্রি রাখলে নমুনার বদলে আপনার লগ খুলবে।",
  "PILOT PROGRAM": "পাইলট কর্মসূচি",
  "Run a two-week kitchen pilot.": "দুই সপ্তাহের রান্নাঘর পাইলট চালান।",
  "Start with one station. Measure a baseline, test one change, and review the result with your team.": "একটি স্টেশন দিয়ে শুরু করুন। প্রথমে অপচয় মাপুন, একটি পরিবর্তন পরীক্ষা করুন এবং দলের সঙ্গে ফল দেখুন।",
  "Discuss a pilot on GitHub ↗": "GitHub-এ পাইলট নিয়ে কথা বলুন ↗",
  "This opens a public GitHub issue and requires a GitHub account. Do not include private information.": "এতে প্রকাশ্য GitHub আলোচনা খুলবে এবং অ্যাকাউন্ট লাগবে। ব্যক্তিগত তথ্য দেবেন না।",
  "Suggested pilot checklist": "পাইলটের প্রস্তাবিত তালিকা",
  "Choose a kitchen lead and a consistent weighing method.": "একজন দায়িত্বপ্রাপ্ত কর্মী ও একই ওজন পদ্ধতি ঠিক করুন।",
  "Log waste for seven days without changing the process.": "পদ্ধতি না বদলে সাত দিন অপচয় লিখুন।",
  "Test one adjustment for seven days and compare similar service volumes.": "সাত দিন একটি পরিবর্তন পরীক্ষা করে কাছাকাছি পরিবেশনসংখ্যার তুলনা করুন।",
  "Open the workspace ↑": "লগ খুলুন ↑",
  "Compare two periods": "দুটি সময়ের তুলনা করুন",
  "Enter total waste and meals served for comparable services. The result is a descriptive estimate.": "তুলনাযোগ্য সময়ের মোট অপচয় ও পরিবেশনসংখ্যা দিন। ফলটি একটি আনুমানিক বিবরণ।",
  "Baseline": "প্রথম সময়",
  "Waste (kg)": "অপচয় (কেজি)",
  "Meals served": "পরিবেশনসংখ্যা",
  "Test period": "পরীক্ষার সময়",
  "Compare periods →": "সময় তুলনা করুন →",
  "Local prototype · Estimates depend on the data entered.": "স্থানীয় প্রোটোটাইপ · হিসাব দেওয়া তথ্যের ওপর নির্ভর করে।",
  "No entries in this period.": "এই সময়ে কোনো এন্ট্রি নেই।",
  "Remove": "মুছুন",
  "My log": "আমার লগ",
  "Return to my log": "আমার লগে ফিরুন",
  "Your local log is open.": "আপনার স্থানীয় লগ খোলা হয়েছে।",
  "Sample data shown. Your own entries remain saved.": "নমুনা দেখানো হচ্ছে। আপনার এন্ট্রি সংরক্ষিত আছে।",
  "Check the date, item, weight and cost.": "তারিখ, নাম, ওজন ও খরচ যাচাই করুন।",
  "Entry saved to your local log.": "এন্ট্রি আপনার লগে রাখা হয়েছে।",
  "Entry removed.": "এন্ট্রি মুছে ফেলা হয়েছে।",
  "CSV prepared for download.": "CSV নামানোর জন্য প্রস্তুত।",
  "Import cancelled.": "আমদানি বাতিল হয়েছে।",
  "Local storage could not be read.": "স্থানীয় লগ পড়া যায়নি।",
  "Remove this entry from your local log?": "এই এন্ট্রিটি আপনার লগ থেকে মুছবেন?",
  "Enter valid weights and positive whole meal counts.": "সঠিক ওজন ও শূন্যের বেশি পূর্ণ পরিবেশনসংখ্যা দিন।",
  "Percentage change is undefined with a zero baseline.": "প্রথম সময়ের অপচয় শূন্য হলে শতকরা পরিবর্তন হিসাব করা যায় না।",
  "Browser storage is unavailable. Export before closing.": "ব্রাউজারে তথ্য রাখা যাচ্ছে না। বন্ধ করার আগে CSV নামান।",
  "e.g. Cooked rice": "যেমন রান্না করা ভাত",
  "e.g. 20": "যেমন ২০",
  "e.g. 500": "যেমন ৫০০",
  "e.g. 16": "যেমন ১৬",
  "Cooked rice": "রান্না করা ভাত",
  "Tomatoes": "টমেটো",
  "Pasta": "পাস্তা",
  "Vegetable peel": "সবজির খোসা",
  "Soup": "স্যুপ",
  "Lettuce": "লেটুস",
  "Salad": "সালাদ",
  "Bread": "পাউরুটি",
  "Daily pilot record": "পাইলটের দৈনিক রেকর্ড",
  "Use your own waste log to review each day. A reviewed day with no entries records zero waste. Missing days remain unknown.": "নিজের অপচয়ের লগ দিয়ে প্রতিদিন যাচাই করুন। যাচাই করা দিনে কোনো এন্ট্রি না থাকলে অপচয় শূন্য ধরা হবে। যাচাই না করা দিনের তথ্য অজানা থাকবে।",
  "Baseline starts": "প্রথম সময় শুরু", "Test starts": "পরীক্ষা শুরু", "Test ends": "পরীক্ষা শেষ",
  "What will change?": "কী পরিবর্তন করবেন?", "e.g. Prepare rice in smaller batches": "যেমন অল্প অল্প করে ভাত রান্না",
  "Save pilot dates": "পাইলটের তারিখ রাখুন", "Review a day": "এক দিনের হিসাব যাচাই",
  "Kitchen closed all day": "সারাদিন রান্নাঘর বন্ধ ছিল", "I checked that all waste for this day is logged": "এই দিনের সব অপচয় লগে আছে বলে যাচাই করেছি",
  "Save daily review": "দৈনিক যাচাই রাখুন", "Phase": "পর্যায়", "Status": "অবস্থা",
  "Export pilot CSV": "পাইলটের CSV নামান", "Review": "যাচাই", "baseline": "প্রথম সময়", "test": "পরীক্ষা",
  "future": "আসন্ন", "missing": "তথ্য নেই", "changed": "লগ বদলেছে", "closed": "বন্ধ", "reviewed": "যাচাই হয়েছে",
  "Enter a change and valid dates. Use 2 to 62 consecutive days with at least one day in each period.": "পরিবর্তন ও সঠিক তারিখ দিন। দুই সময়ে অন্তত এক দিন করে মোট ২ থেকে ৬২ দিন রাখুন।",
  "Choose a past or current pilot day and enter meals, or mark the kitchen closed. Check the review box.": "পাইলটের আজকের বা আগের দিন বেছে পরিবেশনসংখ্যা দিন অথবা বন্ধ চিহ্নিত করুন। যাচাইয়ের বাক্সে টিক দিন।",
  "A closed day cannot contain waste entries.": "বন্ধ দিনে অপচয়ের এন্ট্রি থাকা যাবে না।",
  "Pilot dates saved.": "পাইলটের তারিখ রাখা হয়েছে।", "Daily review saved.": "দৈনিক যাচাই রাখা হয়েছে।",
  "Pilot data could not be saved in this browser.": "এই ব্রাউজারে পাইলটের তথ্য রাখা যায়নি।",
  "Pilot CSV prepared for download.": "পাইলটের CSV নামানোর জন্য প্রস্তুত।"
};
  Object.assign(translations,{
  "Weight unit": "ওজনের একক",
  "Suggested next step": "পরবর্তী প্রস্তাবিত পদক্ষেপ",
  "Weight (lb)": "ওজন (পাউন্ড)",
  "Waste (lb)": "অপচয় (পাউন্ড)",
  "Use ingredient cost per selected weight unit. Selected currency is": "নির্বাচিত ওজনের একক অনুযায়ী উপকরণের খরচ দিন। নির্বাচিত মুদ্রা",
  "Compare batch sizes with sales before changing preparation.": "প্রস্তুতি বদলানোর আগে ব্যাচের পরিমাণের সঙ্গে বিক্রি তুলনা করুন।",
  "Review storage dates and stock rotation for the most discarded items.": "বেশি ফেলা উপকরণের সংরক্ষণের তারিখ ও মজুত ব্যবহারের ক্রম দেখুন।",
  "Observe portion sizes and ask staff about plate leftovers.": "পরিবেশনের পরিমাণ দেখুন এবং কর্মীদের কাছে প্লেটের অবশিষ্ট খাবার সম্পর্কে জিজ্ঞেস করুন।",
  "Review trimming practices with the kitchen lead.": "রান্নাঘরের দায়িত্বপ্রাপ্ত ব্যক্তির সঙ্গে কাটার পদ্ধতি দেখুন।",
  "Review the original entries before choosing a change.": "পরিবর্তন বেছে নেওয়ার আগে মূল এন্ট্রিগুলো দেখুন।",
  "Choose a CSV smaller than 2 MB.": "২ MB-এর চেয়ে ছোট CSV বেছে নিন।",
  "Use a Stovewell CSV export.": "Stovewell থেকে নামানো CSV ব্যবহার করুন।",
  "The CSV must contain 1 to 10,000 entries.": "CSV-তে ১ থেকে ১০,০০০ এন্ট্রি থাকতে হবে।",
  "This CSV uses a different currency. Switch to the matching log first.": "CSV-তে অন্য মুদ্রা আছে। আগে সেই মুদ্রার লগ খুলুন।",
  "Malformed CSV.": "CSV-এর বিন্যাস সঠিক নয়।",
  "Unclosed CSV field.": "CSV-এর একটি উদ্ধৃতি অসম্পূর্ণ।"
});
  const world = {
  "ko": {
    "How it works": "이용 방법",
    "Workspace": "작업 공간",
    "Pilot guide": "시범 운영 안내",
    "KITCHEN OPERATIONS": "주방 운영",
    "Waste less.": "음식물 낭비를 줄이세요.",
    "Cook smarter.": "더 효율적으로 조리하세요.",
    "Turn everyday kitchen waste into clear, actionable numbers. Log what gets discarded, see what it costs, and decide what to change next.": "매일 버리는 식품을 기록하고 비용을 확인해 다음 개선점을 정하세요.",
    "Try the workspace": "작업 공간 열기",
    "See how it works": "이용 방법 보기",
    "No account needed for the local demo": "이 기기에서 쓰는 데모는 계정이 필요 없습니다",
    "Kitchen overview": "주방 현황",
    "SAMPLE DATA": "예시 데이터",
    "WASTE LOG · LAST 7 DAYS": "폐기 기록 · 최근 7일",
    "Recorded waste": "기록된 폐기량",
    "Estimated cost": "예상 비용",
    "Daily waste": "일일 폐기량",
    "Mon": "월",
    "Tue": "화",
    "Wed": "수",
    "Thu": "목",
    "Fri": "금",
    "Sat": "토",
    "Sun": "일",
    "Focus on prep waste": "준비 단계 폐기량 확인",
    "Review the largest recorded category": "기록된 항목 중 가장 큰 범주를 확인하세요",
    "THE WORKFLOW": "작업 순서",
    "From bin to better decisions.": "폐기 기록으로 개선점을 찾으세요.",
    "A simple routine for kitchen teams and the people who manage them.": "주방 직원과 관리자를 위한 간단한 절차입니다.",
    "Weigh and log": "무게 측정 및 기록",
    "Record the item, weight, reason and ingredient cost when food is discarded.": "식품을 버릴 때 품목, 무게, 이유, 재료비를 기록하세요.",
    "Find the pattern": "패턴 찾기",
    "Compare recorded waste by day and reason to see where to investigate.": "날짜와 이유별 폐기량을 비교해 살펴볼 부분을 찾으세요.",
    "Test a change": "변경 사항 시험",
    "Adjust one prep routine, then compare like-for-like periods using your logs.": "준비 방식 하나를 바꾸고 비슷한 기간의 기록을 비교하세요.",
    "INTERACTIVE WORKSPACE": "대화형 작업 공간",
    "Kitchen waste log": "주방 폐기 기록",
    "Explore sample entries or start your own log. Entries stay in this browser on this device.": "예시를 살펴보거나 직접 기록하세요. 기록은 이 기기의 브라우저에 저장됩니다.",
    "Overview": "현황",
    "Sample workspace": "예시 기록",
    "Your workspace": "내 기록",
    "Time period": "기간",
    "Last 7 days": "최근 7일",
    "Last 30 days": "최근 30일",
    "All dates": "전체 날짜",
    "Currency": "통화",
    "Weight unit": "무게 단위",
    "Each currency has its own local log. Switching currencies does not convert amounts.": "통화별로 기록이 분리됩니다. 통화를 바꿔도 금액은 환산되지 않습니다.",
    "Recorded weight": "기록된 무게",
    "Entries": "기록 수",
    "Waste by reason": "이유별 폐기량",
    "Suggested next step": "다음 단계 제안",
    "Recent entries": "최근 기록",
    "Import CSV": "CSV 가져오기",
    "Export CSV": "CSV 내보내기",
    "Add to my log": "내 기록에 추가",
    "Cancel": "취소",
    "Date": "날짜",
    "Item": "품목",
    "Reason": "이유",
    "Cost": "비용",
    "Action": "작업",
    "Start my own log": "내 기록 시작",
    "View sample": "예시 보기",
    "Add an entry": "기록 추가",
    "Use ingredient cost per kilogram for the estimate. Selected currency is": "선택한 무게 단위당 재료비로 추정합니다. 선택 통화는",
    "Over-prep": "과다 준비",
    "Spoilage": "변질",
    "Plate waste": "접시 잔반",
    "Trim": "손질 부산물",
    "Other": "기타",
    "Weight (kg)": "무게 (kg)",
    "Weight (lb)": "무게 (lb)",
    "Waste (kg)": "폐기량 (kg)",
    "Waste (lb)": "폐기량 (lb)",
    "Save entry": "기록 저장",
    "Saving your first entry switches from sample data to your own log.": "첫 기록을 저장하면 내 기록으로 전환됩니다.",
    "PILOT PROGRAM": "시범 운영",
    "Run a two-week kitchen pilot.": "2주간 주방 시범 운영을 해보세요.",
    "Start with one station. Measure a baseline, test one change, and review the result with your team.": "한 작업대에서 시작해 기준을 측정하고 한 가지 변경을 시험한 뒤 팀과 검토하세요.",
    "Discuss a pilot on GitHub ↗": "GitHub에서 시범 운영 문의 ↗",
    "This opens a public GitHub issue and requires a GitHub account. Do not include private information.": "공개 GitHub 이슈가 열리며 계정이 필요합니다. 개인정보를 넣지 마세요.",
    "Suggested pilot checklist": "시범 운영 점검표",
    "Choose a kitchen lead and a consistent weighing method.": "담당자와 일정한 계량 방법을 정하세요.",
    "Log waste for seven days without changing the process.": "절차를 바꾸지 않고 7일간 폐기량을 기록하세요.",
    "Test one adjustment for seven days and compare similar service volumes.": "7일간 한 가지를 바꾸고 비슷한 식사 제공량을 비교하세요.",
    "Open the workspace ↑": "작업 공간 열기 ↑",
    "Compare two periods": "두 기간 비교",
    "Enter total waste and meals served for comparable services. The result is a descriptive estimate.": "비교 가능한 서비스의 총 폐기량과 제공 식수를 입력하세요. 결과는 추정치입니다.",
    "Baseline": "기준 기간",
    "Meals served": "제공 식수",
    "Test period": "시험 기간",
    "Compare periods →": "기간 비교 →",
    "Local prototype · Estimates depend on the data entered.": "로컬 시제품 · 추정치는 입력 데이터에 따라 달라집니다.",
    "No entries in this period.": "이 기간에 기록이 없습니다.",
    "Remove": "삭제",
    "My log": "내 기록",
    "Return to my log": "내 기록으로 돌아가기",
    "Your local log is open.": "내 로컬 기록을 열었습니다.",
    "Sample data shown. Your own entries remain saved.": "예시를 표시합니다. 내 기록은 저장되어 있습니다.",
    "Check the date, item, weight and cost.": "날짜, 품목, 무게, 비용을 확인하세요.",
    "Entry saved to your local log.": "기록을 이 기기에 저장했습니다.",
    "Entry removed.": "기록을 삭제했습니다.",
    "CSV prepared for download.": "CSV 다운로드가 준비되었습니다.",
    "Import cancelled.": "가져오기를 취소했습니다.",
    "Local storage could not be read.": "로컬 저장소를 읽을 수 없습니다.",
    "Remove this entry from your local log?": "이 기록을 로컬 기록에서 삭제할까요?",
    "Enter valid weights and positive whole meal counts.": "올바른 무게와 양의 정수 식수를 입력하세요.",
    "Percentage change is undefined with a zero baseline.": "기준이 0이면 변화율을 계산할 수 없습니다.",
    "Browser storage is unavailable. Export before closing.": "브라우저 저장소를 사용할 수 없습니다. 닫기 전에 내보내세요.",
    "e.g. Cooked rice": "예: 지은 밥",
    "e.g. 20": "예: 20",
    "e.g. 500": "예: 500",
    "e.g. 16": "예: 16",
    "Cooked rice": "지은 밥",
    "Tomatoes": "토마토",
    "Pasta": "파스타",
    "Vegetable peel": "채소 껍질",
    "Soup": "수프",
    "Lettuce": "상추",
    "Salad": "샐러드",
    "Bread": "빵",
    "Daily pilot record": "시범 운영 일일 기록",
    "Use your own waste log to review each day. A reviewed day with no entries records zero waste. Missing days remain unknown.": "내 기록으로 매일 확인하세요. 확인한 날에 기록이 없으면 폐기량은 0입니다. 확인하지 않은 날은 미상입니다.",
    "Baseline starts": "기준 시작",
    "Test starts": "시험 시작",
    "Test ends": "시험 종료",
    "What will change?": "무엇을 바꾸나요?",
    "e.g. Prepare rice in smaller batches": "예: 밥을 소량씩 준비",
    "Save pilot dates": "시범 운영 날짜 저장",
    "Review a day": "하루 검토",
    "Kitchen closed all day": "종일 주방 휴무",
    "I checked that all waste for this day is logged": "이날 모든 폐기량이 기록되었음을 확인했습니다",
    "Save daily review": "일일 확인 저장",
    "Phase": "단계",
    "Status": "상태",
    "Export pilot CSV": "시험 CSV 내보내기",
    "Review": "검토",
    "baseline": "기준",
    "test": "시험",
    "future": "예정",
    "missing": "기록 없음",
    "changed": "기록 변경됨",
    "closed": "휴무",
    "reviewed": "확인 완료",
    "Enter a change and valid dates. Use 2 to 62 consecutive days with at least one day in each period.": "변경 내용과 날짜를 입력하세요. 각 기간에 최소 하루씩 총 2~62일을 지정하세요.",
    "Choose a past or current pilot day and enter meals, or mark the kitchen closed. Check the review box.": "오늘 또는 이전 시험일과 식수를 입력하거나 휴무를 표시하고 확인란에 체크하세요.",
    "A closed day cannot contain waste entries.": "휴무일에는 폐기 기록이 있을 수 없습니다.",
    "Pilot dates saved.": "시험 날짜를 저장했습니다.",
    "Daily review saved.": "일일 확인을 저장했습니다.",
    "Pilot data could not be saved in this browser.": "이 브라우저에 시험 데이터를 저장할 수 없습니다.",
    "Pilot CSV prepared for download.": "시험 CSV 다운로드가 준비되었습니다.",
    "Use ingredient cost per selected weight unit. Selected currency is": "선택한 무게 단위당 재료비로 추정합니다. 선택 통화는",
    "Compare batch sizes with sales before changing preparation.": "준비 방식을 바꾸기 전에 생산량과 판매량을 비교하세요.",
    "Review storage dates and stock rotation for the most discarded items.": "많이 버린 품목의 보관 날짜와 재고 순환을 확인하세요.",
    "Observe portion sizes and ask staff about plate leftovers.": "제공량을 관찰하고 직원에게 잔반에 대해 물어보세요.",
    "Review trimming practices with the kitchen lead.": "주방 책임자와 손질 방법을 검토하세요.",
    "Review the original entries before choosing a change.": "변경하기 전에 원래 기록을 검토하세요.",
    "Choose a CSV smaller than 2 MB.": "2MB 미만의 CSV를 선택하세요.",
    "Use a Stovewell CSV export.": "Stovewell에서 내보낸 CSV를 사용하세요.",
    "The CSV must contain 1 to 10,000 entries.": "CSV에는 1~10,000개 기록이 필요합니다.",
    "This CSV uses a different currency. Switch to the matching log first.": "CSV의 통화가 다릅니다. 해당 통화의 기록으로 전환하세요.",
    "Malformed CSV.": "CSV 형식이 잘못되었습니다.",
    "Unclosed CSV field.": "CSV 필드의 따옴표가 닫히지 않았습니다."
  },
  "ja": {
    "How it works": "使い方",
    "Workspace": "作業画面",
    "Pilot guide": "試験運用ガイド",
    "KITCHEN OPERATIONS": "厨房運営",
    "Waste less.": "食品廃棄を減らす。",
  "Cook smarter.": "調理を効率化。",
    "Turn everyday kitchen waste into clear, actionable numbers. Log what gets discarded, see what it costs, and decide what to change next.": "毎日の食品廃棄を記録し、費用を確認して次の改善を決めましょう。",
    "Try the workspace": "作業画面を開く",
    "See how it works": "使い方を見る",
    "No account needed for the local demo": "端末内のデモにアカウントは不要です",
    "Kitchen overview": "厨房の概要",
    "SAMPLE DATA": "サンプルデータ",
    "WASTE LOG · LAST 7 DAYS": "廃棄記録 · 過去7日",
    "Recorded waste": "記録した廃棄量",
    "Estimated cost": "推定費用",
    "Daily waste": "日別の廃棄量",
    "Mon": "月",
    "Tue": "火",
    "Wed": "水",
    "Thu": "木",
    "Fri": "金",
    "Sat": "土",
    "Sun": "日",
    "Focus on prep waste": "仕込み時の廃棄に注目",
    "Review the largest recorded category": "記録した最大の分類を確認",
    "THE WORKFLOW": "作業の流れ",
    "From bin to better decisions.": "廃棄記録から改善を考える。",
    "A simple routine for kitchen teams and the people who manage them.": "厨房チームと管理者のための簡単な手順です。",
    "Weigh and log": "計量して記録",
    "Record the item, weight, reason and ingredient cost when food is discarded.": "食品を廃棄するときに品目、重量、理由、原材料費を記録します。",
    "Find the pattern": "傾向を探す",
    "Compare recorded waste by day and reason to see where to investigate.": "日別、理由別に記録を比較し、調べる点を見つけます。",
    "Test a change": "変更を試す",
    "Adjust one prep routine, then compare like-for-like periods using your logs.": "仕込み方法を一つ変え、条件の似た期間を比較します。",
    "INTERACTIVE WORKSPACE": "操作画面",
    "Kitchen waste log": "厨房の食品廃棄記録",
    "Explore sample entries or start your own log. Entries stay in this browser on this device.": "サンプルを見るか、自分の記録を始めてください。記録はこの端末のブラウザーに保存されます。",
    "Overview": "概要",
    "Sample workspace": "サンプル画面",
    "Your workspace": "自分の記録",
    "Time period": "期間",
    "Last 7 days": "過去7日",
    "Last 30 days": "過去30日",
    "All dates": "全期間",
    "Currency": "通貨",
    "Weight unit": "重量の単位",
    "Each currency has its own local log. Switching currencies does not convert amounts.": "通貨ごとに記録は別です。通貨を切り替えても金額は換算されません。",
    "Recorded weight": "記録重量",
    "Entries": "記録数",
    "Waste by reason": "理由別の廃棄量",
    "Suggested next step": "次の行動案",
    "Recent entries": "最近の記録",
    "Import CSV": "CSVを読み込む",
    "Export CSV": "CSVを書き出す",
    "Add to my log": "自分の記録に追加",
    "Cancel": "キャンセル",
    "Date": "日付",
    "Item": "品目",
    "Reason": "理由",
    "Cost": "費用",
    "Action": "操作",
    "Start my own log": "自分の記録を開始",
    "View sample": "サンプルを見る",
    "Add an entry": "記録を追加",
    "Use ingredient cost per kilogram for the estimate. Selected currency is": "選択した重量単位あたりの材料費で見積もります。選択通貨は",
    "Over-prep": "仕込みすぎ",
    "Spoilage": "腐敗",
    "Plate waste": "食べ残し",
    "Trim": "下処理くず",
    "Other": "その他",
    "Weight (kg)": "重量 (kg)",
    "Weight (lb)": "重量 (lb)",
    "Waste (kg)": "廃棄量 (kg)",
    "Waste (lb)": "廃棄量 (lb)",
    "Save entry": "記録を保存",
    "Saving your first entry switches from sample data to your own log.": "最初の記録を保存すると自分の記録に切り替わります。",
    "PILOT PROGRAM": "試験運用",
    "Run a two-week kitchen pilot.": "厨房で2週間の試験運用を行う。",
    "Start with one station. Measure a baseline, test one change, and review the result with your team.": "一つの作業場で基準を測り、一つ変更して結果をチームで確認します。",
    "Discuss a pilot on GitHub ↗": "GitHubで試験運用を相談 ↗",
    "This opens a public GitHub issue and requires a GitHub account. Do not include private information.": "公開GitHub Issueが開き、アカウントが必要です。個人情報を記載しないでください。",
    "Suggested pilot checklist": "試験運用チェックリスト",
    "Choose a kitchen lead and a consistent weighing method.": "担当者と統一した計量方法を決めます。",
    "Log waste for seven days without changing the process.": "手順を変えずに7日間記録します。",
    "Test one adjustment for seven days and compare similar service volumes.": "7日間一つ変更し、提供食数が似た期間を比較します。",
    "Open the workspace ↑": "作業画面を開く ↑",
    "Compare two periods": "二つの期間を比較",
    "Enter total waste and meals served for comparable services. The result is a descriptive estimate.": "比較可能な営業の廃棄量と提供食数を入力します。結果は記述的な推定です。",
    "Baseline": "基準期間",
    "Meals served": "提供食数",
    "Test period": "試験期間",
    "Compare periods →": "期間を比較 →",
    "Local prototype · Estimates depend on the data entered.": "端末内の試作品 · 推定値は入力データに依存します。",
    "No entries in this period.": "この期間に記録はありません。",
    "Remove": "削除",
    "My log": "自分の記録",
    "Return to my log": "自分の記録に戻る",
    "Your local log is open.": "端末内の記録を開きました。",
    "Sample data shown. Your own entries remain saved.": "サンプルを表示中です。自分の記録は保存されています。",
    "Check the date, item, weight and cost.": "日付、品目、重量、費用を確認してください。",
    "Entry saved to your local log.": "端末内の記録に保存しました。",
    "Entry removed.": "記録を削除しました。",
    "CSV prepared for download.": "CSVをダウンロードできます。",
    "Import cancelled.": "読み込みをキャンセルしました。",
    "Local storage could not be read.": "端末内の保存領域を読み込めませんでした。",
    "Remove this entry from your local log?": "この記録を端末から削除しますか？",
    "Enter valid weights and positive whole meal counts.": "有効な重量と正の整数の食数を入力してください。",
    "Percentage change is undefined with a zero baseline.": "基準がゼロの場合、変化率は計算できません。",
    "Browser storage is unavailable. Export before closing.": "保存領域を利用できません。閉じる前に書き出してください。",
    "e.g. Cooked rice": "例：炊いたご飯",
    "e.g. 20": "例：20",
    "e.g. 500": "例：500",
    "e.g. 16": "例：16",
    "Cooked rice": "炊いたご飯",
    "Tomatoes": "トマト",
    "Pasta": "パスタ",
    "Vegetable peel": "野菜の皮",
    "Soup": "スープ",
    "Lettuce": "レタス",
    "Salad": "サラダ",
    "Bread": "パン",
    "Daily pilot record": "試験運用の日次記録",
    "Use your own waste log to review each day. A reviewed day with no entries records zero waste. Missing days remain unknown.": "自分の廃棄記録で毎日確認します。確認済みで記録がない日はゼロ、未確認日は不明です。",
    "Baseline starts": "基準開始",
    "Test starts": "試験開始",
    "Test ends": "試験終了",
    "What will change?": "何を変更しますか？",
    "e.g. Prepare rice in smaller batches": "例：ご飯を小分けで炊く",
    "Save pilot dates": "試験日程を保存",
    "Review a day": "一日を確認",
    "Kitchen closed all day": "終日休業",
    "I checked that all waste for this day is logged": "この日の廃棄をすべて記録したことを確認しました",
    "Save daily review": "日次確認を保存",
    "Phase": "段階",
    "Status": "状態",
    "Export pilot CSV": "試験CSVを書き出す",
    "Review": "確認",
    "baseline": "基準",
    "test": "試験",
    "future": "予定",
    "missing": "未記録",
    "changed": "記録変更済み",
    "closed": "休業",
    "reviewed": "確認済み",
    "Enter a change and valid dates. Use 2 to 62 consecutive days with at least one day in each period.": "変更内容と有効な日付を入力してください。各期間1日以上、合計2～62日です。",
    "Choose a past or current pilot day and enter meals, or mark the kitchen closed. Check the review box.": "今日または過去の日を選び、食数または休業を入力し、確認欄をチェックしてください。",
    "A closed day cannot contain waste entries.": "休業日に廃棄記録は登録できません。",
    "Pilot dates saved.": "試験日程を保存しました。",
    "Daily review saved.": "日次確認を保存しました。",
    "Pilot data could not be saved in this browser.": "このブラウザーに試験データを保存できませんでした。",
    "Pilot CSV prepared for download.": "試験CSVをダウンロードできます。",
    "Use ingredient cost per selected weight unit. Selected currency is": "選択した重量単位あたりの材料費で見積もります。選択通貨は",
    "Compare batch sizes with sales before changing preparation.": "仕込みを変える前に、調理量と販売量を比較します。",
    "Review storage dates and stock rotation for the most discarded items.": "廃棄の多い品目の保管日と在庫の回転を確認します。",
    "Observe portion sizes and ask staff about plate leftovers.": "盛り付け量を観察し、食べ残しについてスタッフに聞きます。",
    "Review trimming practices with the kitchen lead.": "厨房責任者と下処理の方法を確認します。",
    "Review the original entries before choosing a change.": "変更を選ぶ前に元の記録を確認します。",
    "Choose a CSV smaller than 2 MB.": "2 MB未満のCSVを選択してください。",
    "Use a Stovewell CSV export.": "StovewellのCSVを使用してください。",
    "The CSV must contain 1 to 10,000 entries.": "CSVには1～10,000件の記録が必要です。",
    "This CSV uses a different currency. Switch to the matching log first.": "CSVの通貨が異なります。対応する記録に切り替えてください。",
    "Malformed CSV.": "CSV形式が正しくありません。",
    "Unclosed CSV field.": "CSVの引用符が閉じていません。"
  },
  "ar": {
    "How it works": "طريقة العمل",
    "Workspace": "مساحة العمل",
    "Pilot guide": "دليل التجربة",
    "KITCHEN OPERATIONS": "عمليات المطبخ",
    "Waste less.": "قلّل هدر الطعام.",
    "Cook smarter.": "خطّط للطهي بذكاء.",
    "Turn everyday kitchen waste into clear, actionable numbers. Log what gets discarded, see what it costs, and decide what to change next.": "سجّل الطعام المهدر يومياً وراجع تكلفته وحدّد الخطوة التالية.",
    "Try the workspace": "افتح مساحة العمل",
    "See how it works": "شاهد طريقة العمل",
    "No account needed for the local demo": "لا تحتاج إلى حساب لاستخدام العرض المحلي",
    "Kitchen overview": "نظرة عامة على المطبخ",
    "SAMPLE DATA": "بيانات نموذجية",
    "WASTE LOG · LAST 7 DAYS": "سجل الهدر · آخر 7 أيام",
    "Recorded waste": "الهدر المسجّل",
    "Estimated cost": "التكلفة التقديرية",
    "Daily waste": "الهدر اليومي",
    "Mon": "اثن",
    "Tue": "ثلا",
    "Wed": "أرب",
    "Thu": "خمي",
    "Fri": "جمع",
    "Sat": "سبت",
    "Sun": "أحد",
    "Focus on prep waste": "راجع هدر التحضير",
    "Review the largest recorded category": "راجع أكبر فئة مسجّلة",
    "THE WORKFLOW": "خطوات العمل",
    "From bin to better decisions.": "اتخذ قرارات أفضل من سجلات الهدر.",
    "A simple routine for kitchen teams and the people who manage them.": "إجراء بسيط لفرق المطبخ ومديريها.",
    "Weigh and log": "زِن وسجّل",
    "Record the item, weight, reason and ingredient cost when food is discarded.": "سجّل الصنف والوزن والسبب وتكلفة المكونات عند التخلص من الطعام.",
    "Find the pattern": "اكتشف الأنماط",
    "Compare recorded waste by day and reason to see where to investigate.": "قارن الهدر حسب اليوم والسبب لمعرفة ما يستحق المراجعة.",
    "Test a change": "اختبر تغييراً",
    "Adjust one prep routine, then compare like-for-like periods using your logs.": "غيّر إجراء تحضير واحداً ثم قارن فترات متشابهة باستخدام السجلات.",
    "INTERACTIVE WORKSPACE": "مساحة عمل تفاعلية",
    "Kitchen waste log": "سجل هدر المطبخ",
    "Explore sample entries or start your own log. Entries stay in this browser on this device.": "استعرض الأمثلة أو ابدأ سجلك. تبقى البيانات في متصفح هذا الجهاز.",
    "Overview": "نظرة عامة",
    "Sample workspace": "سجل نموذجي",
    "Your workspace": "سجلك",
    "Time period": "الفترة",
    "Last 7 days": "آخر 7 أيام",
    "Last 30 days": "آخر 30 يوماً",
    "All dates": "كل التواريخ",
    "Currency": "العملة",
    "Weight unit": "وحدة الوزن",
    "Each currency has its own local log. Switching currencies does not convert amounts.": "لكل عملة سجل مستقل. تبديل العملة لا يحوّل المبالغ.",
    "Recorded weight": "الوزن المسجّل",
    "Entries": "عدد السجلات",
    "Waste by reason": "الهدر حسب السبب",
    "Suggested next step": "الخطوة المقترحة",
    "Recent entries": "السجلات الأخيرة",
    "Import CSV": "استيراد CSV",
    "Export CSV": "تصدير CSV",
    "Add to my log": "أضف إلى سجلي",
    "Cancel": "إلغاء",
    "Date": "التاريخ",
    "Item": "الصنف",
    "Reason": "السبب",
    "Cost": "التكلفة",
    "Action": "الإجراء",
    "Start my own log": "ابدأ سجلك",
    "View sample": "عرض المثال",
    "Add an entry": "إضافة سجل",
    "Use ingredient cost per kilogram for the estimate. Selected currency is": "استخدم تكلفة المكونات لكل وحدة وزن مختارة. العملة المختارة",
    "Over-prep": "تحضير زائد",
    "Spoilage": "تلف الطعام",
    "Plate waste": "بقايا الأطباق",
    "Trim": "بقايا التقطيع",
    "Other": "أخرى",
    "Weight (kg)": "الوزن (kg)",
    "Weight (lb)": "الوزن (lb)",
    "Waste (kg)": "الهدر (kg)",
    "Waste (lb)": "الهدر (lb)",
    "Save entry": "احفظ السجل",
    "Saving your first entry switches from sample data to your own log.": "عند حفظ أول سجل ينتقل العرض إلى سجلك.",
    "PILOT PROGRAM": "برنامج التجربة",
    "Run a two-week kitchen pilot.": "نفّذ تجربة في المطبخ لمدة أسبوعين.",
    "Start with one station. Measure a baseline, test one change, and review the result with your team.": "ابدأ بمحطة واحدة وقس خط الأساس واختبر تغييراً وراجع النتيجة مع فريقك.",
    "Discuss a pilot on GitHub ↗": "ناقش التجربة على GitHub ↗",
    "This opens a public GitHub issue and requires a GitHub account. Do not include private information.": "يفتح هذا نقاشاً عاماً على GitHub ويتطلب حساباً. لا تضف معلومات خاصة.",
    "Suggested pilot checklist": "قائمة التجربة المقترحة",
    "Choose a kitchen lead and a consistent weighing method.": "اختر مسؤولاً وطريقة ثابتة للوزن.",
    "Log waste for seven days without changing the process.": "سجّل الهدر سبعة أيام دون تغيير الإجراءات.",
    "Test one adjustment for seven days and compare similar service volumes.": "اختبر تغييراً سبعة أيام وقارن أحجام الخدمة المتشابهة.",
    "Open the workspace ↑": "افتح مساحة العمل ↑",
    "Compare two periods": "قارن فترتين",
    "Enter total waste and meals served for comparable services. The result is a descriptive estimate.": "أدخل إجمالي الهدر وعدد الوجبات لفترات متشابهة. النتيجة تقدير وصفي.",
    "Baseline": "خط الأساس",
    "Meals served": "الوجبات المقدمة",
    "Test period": "فترة الاختبار",
    "Compare periods →": "قارن الفترتين →",
    "Local prototype · Estimates depend on the data entered.": "نموذج محلي · تعتمد التقديرات على البيانات المدخلة.",
    "No entries in this period.": "لا توجد سجلات لهذه الفترة.",
    "Remove": "حذف",
    "My log": "سجلي",
    "Return to my log": "عُد إلى سجلي",
    "Your local log is open.": "فُتح سجلك المحلي.",
    "Sample data shown. Your own entries remain saved.": "تُعرض الأمثلة وسجلك محفوظ.",
    "Check the date, item, weight and cost.": "تحقق من التاريخ والصنف والوزن والتكلفة.",
    "Entry saved to your local log.": "حُفظ السجل محلياً.",
    "Entry removed.": "حُذف السجل.",
    "CSV prepared for download.": "ملف CSV جاهز للتنزيل.",
    "Import cancelled.": "أُلغي الاستيراد.",
    "Local storage could not be read.": "تعذرت قراءة التخزين المحلي.",
    "Remove this entry from your local log?": "هل تحذف هذا السجل المحلي؟",
    "Enter valid weights and positive whole meal counts.": "أدخل أوزاناً صحيحة وأعداد وجبات صحيحة موجبة.",
    "Percentage change is undefined with a zero baseline.": "لا يمكن حساب النسبة عندما يكون خط الأساس صفراً.",
    "Browser storage is unavailable. Export before closing.": "التخزين غير متاح. صدّر البيانات قبل الإغلاق.",
    "e.g. Cooked rice": "مثل الأرز المطبوخ",
    "e.g. 20": "مثل 20",
    "e.g. 500": "مثل 500",
    "e.g. 16": "مثل 16",
    "Cooked rice": "أرز مطبوخ",
    "Tomatoes": "طماطم",
    "Pasta": "معكرونة",
    "Vegetable peel": "قشور الخضار",
    "Soup": "حساء",
    "Lettuce": "خس",
    "Salad": "سلطة",
    "Bread": "خبز",
    "Daily pilot record": "سجل التجربة اليومي",
    "Use your own waste log to review each day. A reviewed day with no entries records zero waste. Missing days remain unknown.": "راجع كل يوم من سجلك. اليوم المراجع بلا سجلات يعني صفراً، والأيام غير المراجعة مجهولة.",
    "Baseline starts": "بداية خط الأساس",
    "Test starts": "بداية الاختبار",
    "Test ends": "نهاية الاختبار",
    "What will change?": "ما الذي سيتغير؟",
    "e.g. Prepare rice in smaller batches": "مثل تحضير الأرز بكميات أصغر",
    "Save pilot dates": "احفظ تواريخ التجربة",
    "Review a day": "راجع يوماً",
    "Kitchen closed all day": "المطبخ مغلق طوال اليوم",
    "I checked that all waste for this day is logged": "تحققت من تسجيل كل الهدر لهذا اليوم",
    "Save daily review": "احفظ المراجعة اليومية",
    "Phase": "المرحلة",
    "Status": "الحالة",
    "Export pilot CSV": "صدّر CSV للتجربة",
    "Review": "مراجعة",
    "baseline": "الأساس",
    "test": "اختبار",
    "future": "قادم",
    "missing": "مفقود",
    "changed": "تغير السجل",
    "closed": "مغلق",
    "reviewed": "تمت المراجعة",
    "Enter a change and valid dates. Use 2 to 62 consecutive days with at least one day in each period.": "أدخل التغيير وتواريخ صحيحة من يومين إلى 62 يوماً، بيوم واحد على الأقل لكل فترة.",
    "Choose a past or current pilot day and enter meals, or mark the kitchen closed. Check the review box.": "اختر يوماً من التجربة حتى اليوم وأدخل الوجبات أو حدّد الإغلاق ثم أكد المراجعة.",
    "A closed day cannot contain waste entries.": "لا يمكن أن يتضمن يوم الإغلاق سجلات هدر.",
    "Pilot dates saved.": "حُفظت تواريخ التجربة.",
    "Daily review saved.": "حُفظت المراجعة اليومية.",
    "Pilot data could not be saved in this browser.": "تعذر حفظ بيانات التجربة في المتصفح.",
    "Pilot CSV prepared for download.": "ملف CSV للتجربة جاهز للتنزيل.",
    "Use ingredient cost per selected weight unit. Selected currency is": "استخدم تكلفة المكونات لكل وحدة وزن مختارة. العملة المختارة",
    "Compare batch sizes with sales before changing preparation.": "قارن حجم الدفعات بالمبيعات قبل تغيير التحضير.",
    "Review storage dates and stock rotation for the most discarded items.": "راجع تواريخ التخزين وتدوير مخزون الأصناف الأكثر هدراً.",
    "Observe portion sizes and ask staff about plate leftovers.": "راقب أحجام الحصص واسأل العاملين عن بقايا الأطباق.",
    "Review trimming practices with the kitchen lead.": "راجع أساليب التقطيع مع مسؤول المطبخ.",
    "Review the original entries before choosing a change.": "راجع السجلات الأصلية قبل اختيار تغيير.",
    "Choose a CSV smaller than 2 MB.": "اختر ملف CSV أصغر من 2 MB.",
    "Use a Stovewell CSV export.": "استخدم ملف CSV مُصدّراً من Stovewell.",
    "The CSV must contain 1 to 10,000 entries.": "يجب أن يحتوي CSV على 1 إلى 10,000 سجل.",
    "This CSV uses a different currency. Switch to the matching log first.": "عملة CSV مختلفة. انتقل أولاً إلى السجل المطابق.",
    "Malformed CSV.": "تنسيق CSV غير صحيح.",
    "Unclosed CSV field.": "حقل CSV غير مكتمل."
  },
  "fr": {
    "How it works": "Mode de fonctionnement",
    "Workspace": "Espace de travail",
    "Pilot guide": "Guide du projet pilote",
    "KITCHEN OPERATIONS": "Gestion des cuisines",
    "Waste less.": "Réduisez le gaspillage.",
    "Cook smarter.": "Cuisinez mieux.",
    "Turn everyday kitchen waste into clear, actionable numbers. Log what gets discarded, see what it costs, and decide what to change next.": "Consignez les aliments jetés chaque jour, consultez leur coût et choisissez la prochaine amélioration.",
    "Try the workspace": "Ouvrir le registre",
    "See how it works": "Voir le fonctionnement",
    "No account needed for the local demo": "Aucun compte requis pour la démo locale",
    "Kitchen overview": "Vue de la cuisine",
    "SAMPLE DATA": "DONNÉES D’EXEMPLE",
    "WASTE LOG · LAST 7 DAYS": "REGISTRE · 7 DERNIERS JOURS",
    "Recorded waste": "Gaspillage consigné",
    "Estimated cost": "Coût estimé",
    "Daily waste": "Gaspillage quotidien",
    "Mon": "Lun",
    "Tue": "Mar",
    "Wed": "Mer",
    "Thu": "Jeu",
    "Fri": "Ven",
    "Sat": "Sam",
    "Sun": "Dim",
    "Focus on prep waste": "Examiner les pertes de préparation",
    "Review the largest recorded category": "Examiner la catégorie la plus importante",
    "THE WORKFLOW": "ÉTAPES",
    "From bin to better decisions.": "Décidez à partir des déchets mesurés.",
    "A simple routine for kitchen teams and the people who manage them.": "Une routine simple pour les équipes de cuisine et leurs responsables.",
    "Weigh and log": "Peser et consigner",
    "Record the item, weight, reason and ingredient cost when food is discarded.": "Notez le produit, le poids, la raison et le coût des ingrédients.",
    "Find the pattern": "Repérer les tendances",
    "Compare recorded waste by day and reason to see where to investigate.": "Comparez les relevés par jour et par raison pour savoir quoi examiner.",
    "Test a change": "Tester un changement",
    "Adjust one prep routine, then compare like-for-like periods using your logs.": "Modifiez une méthode de préparation et comparez des périodes similaires.",
    "INTERACTIVE WORKSPACE": "ESPACE INTERACTIF",
    "Kitchen waste log": "Registre des déchets de cuisine",
    "Explore sample entries or start your own log. Entries stay in this browser on this device.": "Consultez les exemples ou créez votre registre. Les données restent dans ce navigateur sur cet appareil.",
    "Overview": "Aperçu",
    "Sample workspace": "Registre d’exemple",
    "Your workspace": "Votre registre",
    "Time period": "Période",
    "Last 7 days": "7 derniers jours",
    "Last 30 days": "30 derniers jours",
    "All dates": "Toutes les dates",
    "Currency": "Devise",
    "Weight unit": "Unité de poids",
    "Each currency has its own local log. Switching currencies does not convert amounts.": "Chaque devise a son registre. Changer de devise ne convertit pas les montants.",
    "Recorded weight": "Poids consigné",
    "Entries": "Entrées",
    "Waste by reason": "Gaspillage par raison",
    "Suggested next step": "Prochaine étape suggérée",
    "Recent entries": "Entrées récentes",
    "Import CSV": "Importer un CSV",
    "Export CSV": "Exporter le CSV",
    "Add to my log": "Ajouter à mon registre",
    "Cancel": "Annuler",
    "Date": "Date",
    "Item": "Produit",
    "Reason": "Raison",
    "Cost": "Coût",
    "Action": "Action",
    "Start my own log": "Créer mon registre",
    "View sample": "Voir l’exemple",
    "Add an entry": "Ajouter une entrée",
    "Use ingredient cost per kilogram for the estimate. Selected currency is": "Utilisez le coût par unité de poids choisie. Devise sélectionnée",
    "Over-prep": "Préparation excessive",
    "Spoilage": "Altération",
    "Plate waste": "Restes d’assiette",
    "Trim": "Chutes de préparation",
    "Other": "Autre",
    "Weight (kg)": "Poids (kg)",
    "Weight (lb)": "Poids (lb)",
    "Waste (kg)": "Gaspillage (kg)",
    "Waste (lb)": "Gaspillage (lb)",
    "Save entry": "Enregistrer",
    "Saving your first entry switches from sample data to your own log.": "La première entrée remplace l’exemple par votre registre.",
    "PILOT PROGRAM": "PROJET PILOTE",
    "Run a two-week kitchen pilot.": "Lancez un essai de deux semaines.",
    "Start with one station. Measure a baseline, test one change, and review the result with your team.": "Commencez par un poste, mesurez la référence, testez un changement et examinez le résultat en équipe.",
    "Discuss a pilot on GitHub ↗": "Discuter du pilote sur GitHub ↗",
    "This opens a public GitHub issue and requires a GitHub account. Do not include private information.": "Un ticket GitHub public s’ouvre et un compte est requis. N’ajoutez aucune donnée privée.",
    "Suggested pilot checklist": "Liste de contrôle du pilote",
    "Choose a kitchen lead and a consistent weighing method.": "Choisissez un responsable et une méthode de pesée constante.",
    "Log waste for seven days without changing the process.": "Consignez les déchets sept jours sans modifier le processus.",
    "Test one adjustment for seven days and compare similar service volumes.": "Testez un ajustement sept jours et comparez des volumes de service similaires.",
    "Open the workspace ↑": "Ouvrir le registre ↑",
    "Compare two periods": "Comparer deux périodes",
    "Enter total waste and meals served for comparable services. The result is a descriptive estimate.": "Saisissez le gaspillage et les repas de services comparables. Le résultat est une estimation descriptive.",
    "Baseline": "Référence",
    "Meals served": "Repas servis",
    "Test period": "Période d’essai",
    "Compare periods →": "Comparer →",
    "Local prototype · Estimates depend on the data entered.": "Prototype local · Les estimations dépendent des données saisies.",
    "No entries in this period.": "Aucune entrée pour cette période.",
    "Remove": "Supprimer",
    "My log": "Mon registre",
    "Return to my log": "Retour à mon registre",
    "Your local log is open.": "Votre registre local est ouvert.",
    "Sample data shown. Your own entries remain saved.": "Exemple affiché. Vos entrées restent enregistrées.",
    "Check the date, item, weight and cost.": "Vérifiez la date, le produit, le poids et le coût.",
    "Entry saved to your local log.": "Entrée enregistrée localement.",
    "Entry removed.": "Entrée supprimée.",
    "CSV prepared for download.": "CSV prêt à télécharger.",
    "Import cancelled.": "Importation annulée.",
    "Local storage could not be read.": "Impossible de lire le stockage local.",
    "Remove this entry from your local log?": "Supprimer cette entrée locale ?",
    "Enter valid weights and positive whole meal counts.": "Saisissez des poids valides et des nombres entiers positifs de repas.",
    "Percentage change is undefined with a zero baseline.": "La variation en pourcentage est indéfinie si la référence est nulle.",
    "Browser storage is unavailable. Export before closing.": "Stockage indisponible. Exportez avant de fermer.",
    "e.g. Cooked rice": "Ex. riz cuit",
    "e.g. 20": "Ex. 20",
    "e.g. 500": "Ex. 500",
    "e.g. 16": "Ex. 16",
    "Cooked rice": "Riz cuit",
    "Tomatoes": "Tomates",
    "Pasta": "Pâtes",
    "Vegetable peel": "Épluchures",
    "Soup": "Soupe",
    "Lettuce": "Laitue",
    "Salad": "Salade",
    "Bread": "Pain",
    "Daily pilot record": "Suivi quotidien du pilote",
    "Use your own waste log to review each day. A reviewed day with no entries records zero waste. Missing days remain unknown.": "Vérifiez chaque jour avec votre registre. Un jour vérifié sans entrée vaut zéro. Les jours manquants restent inconnus.",
    "Baseline starts": "Début de référence",
    "Test starts": "Début de l’essai",
    "Test ends": "Fin de l’essai",
    "What will change?": "Quel changement tester ?",
    "e.g. Prepare rice in smaller batches": "Ex. cuire le riz en plus petites quantités",
    "Save pilot dates": "Enregistrer les dates",
    "Review a day": "Vérifier une journée",
    "Kitchen closed all day": "Cuisine fermée toute la journée",
    "I checked that all waste for this day is logged": "J’ai vérifié que tous les déchets du jour sont consignés",
    "Save daily review": "Enregistrer la vérification",
    "Phase": "Phase",
    "Status": "État",
    "Export pilot CSV": "Exporter le CSV du pilote",
    "Review": "Vérifier",
    "baseline": "référence",
    "test": "essai",
    "future": "à venir",
    "missing": "manquant",
    "changed": "modifié",
    "closed": "fermé",
    "reviewed": "vérifié",
    "Enter a change and valid dates. Use 2 to 62 consecutive days with at least one day in each period.": "Saisissez le changement et des dates valides, de 2 à 62 jours avec au moins un jour par période.",
    "Choose a past or current pilot day and enter meals, or mark the kitchen closed. Check the review box.": "Choisissez une date passée ou actuelle, saisissez les repas ou indiquez la fermeture, puis cochez la confirmation.",
    "A closed day cannot contain waste entries.": "Une journée fermée ne peut pas contenir de déchets consignés.",
    "Pilot dates saved.": "Dates enregistrées.",
    "Daily review saved.": "Vérification enregistrée.",
    "Pilot data could not be saved in this browser.": "Impossible d’enregistrer les données du pilote dans ce navigateur.",
    "Pilot CSV prepared for download.": "CSV du pilote prêt à télécharger.",
    "Use ingredient cost per selected weight unit. Selected currency is": "Utilisez le coût par unité de poids choisie. Devise sélectionnée",
    "Compare batch sizes with sales before changing preparation.": "Comparez les quantités préparées aux ventes avant de modifier la préparation.",
    "Review storage dates and stock rotation for the most discarded items.": "Vérifiez les dates de stockage et la rotation des produits les plus jetés.",
    "Observe portion sizes and ask staff about plate leftovers.": "Observez les portions et interrogez l’équipe sur les restes.",
    "Review trimming practices with the kitchen lead.": "Examinez les méthodes de préparation avec le responsable.",
    "Review the original entries before choosing a change.": "Examinez les entrées avant de choisir un changement.",
    "Choose a CSV smaller than 2 MB.": "Choisissez un CSV de moins de 2 Mo.",
    "Use a Stovewell CSV export.": "Utilisez un CSV exporté de Stovewell.",
    "The CSV must contain 1 to 10,000 entries.": "Le CSV doit contenir de 1 à 10 000 entrées.",
    "This CSV uses a different currency. Switch to the matching log first.": "Le CSV utilise une autre devise. Ouvrez le registre correspondant.",
    "Malformed CSV.": "CSV mal formé.",
    "Unclosed CSV field.": "Champ CSV non fermé."
  }
};
  const phrases = {
  "Opened the {c} log. Amounts are not converted.": {
    "bn": "{c} লগ খোলা হয়েছে। টাকা রূপান্তর হয়নি।",
    "ko": "{c} 기록을 열었습니다. 금액은 환산되지 않습니다.",
    "ja": "{c}の記録を開きました。金額は換算されません。",
    "ar": "فُتح سجل {c}. لم تُحوّل المبالغ.",
    "fr": "Registre {c} ouvert. Les montants ne sont pas convertis."
  },
  "{n} entries imported to your local log.": {
    "bn": "{n}টি এন্ট্রি আপনার লগে যোগ হয়েছে।",
    "ko": "기록 {n}개를 가져왔습니다.",
    "ja": "{n}件を記録に追加しました。",
    "ar": "استُورد {n} سجل إلى سجلك المحلي.",
    "fr": "{n} entrées importées dans votre registre."
  },
  "{n} new entries will be added. {d} matching entries will be skipped.": {
    "bn": "{n}টি নতুন এন্ট্রি যোগ হবে। মিলে যাওয়া {d}টি বাদ যাবে।",
    "ko": "새 기록 {n}개를 추가하고 일치하는 {d}개는 건너뜁니다.",
    "ja": "新規{n}件を追加し、一致する{d}件を除きます。",
    "ar": "ستُضاف {n} سجلات جديدة وتُتجاوز {d} سجلات مطابقة.",
    "fr": "{n} nouvelles entrées seront ajoutées. {d} entrées identiques seront ignorées."
  },
  "Import failed. {detail}": {
    "bn": "আমদানি ব্যর্থ। {detail}",
    "ko": "가져오지 못했습니다. {detail}",
    "ja": "読み込みに失敗しました。{detail}",
    "ar": "فشل الاستيراد. {detail}",
    "fr": "Échec de l’importation. {detail}"
  },
  "Invalid entry at row {n}.": {
    "bn": "{n} নম্বর সারির তথ্য সঠিক নয়।",
    "ko": "{n}행의 기록이 올바르지 않습니다.",
    "ja": "{n}行目の記録が無効です。",
    "ar": "السجل في الصف {n} غير صالح.",
    "fr": "Entrée invalide à la ligne {n}."
  },
  "Baseline {b} / 100 meals · Test {v} / 100 meals.": {
    "bn": "প্রতি ১০০ পরিবেশনে প্রথম সময় {b} · পরীক্ষা {v}।",
    "ko": "기준 {b} · 시험 {v} / 100식.",
    "ja": "100食あたり基準 {b}・試験 {v}。",
    "ar": "100 وجبة: الأساس {b} والاختبار {v}.",
    "fr": "Pour 100 repas, référence {b} · essai {v}."
  },
  "{n}% lower recorded waste per 100 meals.": {
    "bn": "প্রতি ১০০ পরিবেশনে {n}% কম নথিভুক্ত অপচয়।",
    "ko": "100食あたりの記録廃棄量が{n}%少ない。",
    "ja": "記録した100食あたりの廃棄量が{n}%減少。",
    "ar": "انخفض الهدر المسجّل لكل 100 وجبة بنسبة {n}%.",
    "fr": "{n} % de gaspillage consigné en moins pour 100 repas."
  },
  "{n}% higher recorded waste per 100 meals.": {
    "bn": "প্রতি ১০০ পরিবেশনে {n}% বেশি নথিভুক্ত অপচয়।",
    "ko": "100食あたりの記録廃棄量が{n}%多い。",
    "ja": "記録した100食あたりの廃棄量が{n}%増加。",
    "ar": "زاد الهدر المسجّل لكل 100 وجبة بنسبة {n}%.",
    "fr": "{n} % de gaspillage consigné en plus pour 100 repas."
  },
  "Baseline {n}/{b} days reviewed · Test {m}/{v} days reviewed.": {
    "bn": "প্রথম সময় {b}/{n} নয়, {n}/{b} দিন যাচাই · পরীক্ষা {m}/{v} দিন যাচাই।",
    "ko": "基準 {n}/{b} 日確認・試験 {m}/{v} 日確認。",
    "ja": "基準{n}/{b}日確認・試験{m}/{v}日確認。",
    "ar": "الأساس {n}/{b} يوم والاختبار {m}/{v} يوم تمت مراجعتها.",
    "fr": "Référence {n}/{b} jours vérifiés · essai {m}/{v}."
  },
  "Comparison appears when every day is reviewed.": {
    "bn": "সব দিন যাচাই হলে তুলনা দেখাবে।",
    "ko": "모든 날짜를 확인하면 비교가 표시됩니다.",
    "ja": "全日確認後に比較を表示します。",
    "ar": "تظهر المقارنة بعد مراجعة كل يوم.",
    "fr": "La comparaison apparaît après vérification de chaque jour."
  },
  "Both periods need meals served for comparison.": {
    "bn": "দুই সময়েই পরিবেশনসংখ্যা দরকার।",
    "ko": "비교하려면 두 기간 모두 제공 식수가 필요합니다.",
    "ja": "比較には両期間の提供食数が必要です。",
    "ar": "تحتاج الفترتان إلى وجبات مقدمة للمقارنة.",
    "fr": "Les deux périodes doivent avoir des repas servis."
  },
  "{n}% lower recorded waste.": {
    "bn": "{n}% কম নথিভুক্ত অপচয়।",
    "ko": "기록된 폐기량 {n}% 감소.",
    "ja": "記録廃棄量が{n}%減少。",
    "ar": "الهدر المسجّل أقل بنسبة {n}%.",
    "fr": "{n} % de gaspillage consigné en moins."
  },
  "{n}% higher recorded waste.": {
    "bn": "{n}% বেশি নথিভুক্ত অপচয়।",
    "ko": "기록된 폐기량 {n}% 증가.",
    "ja": "記録廃棄量が{n}%増加。",
    "ar": "الهدر المسجّل أعلى بنسبة {n}%.",
    "fr": "{n} % de gaspillage consigné en plus."
  },
  "{reason} accounts for {n}% of recorded weight. {advice}": {
    "bn": "নথিভুক্ত ওজনের {n}% হলো {reason}। {advice}",
    "ko": "기록 무게 중 {reason} 비중은 {n}%입니다. {advice}",
    "ja": "記録重量の{n}%は{reason}です。{advice}",
    "ar": "يمثل {reason} نسبة {n}% من الوزن المسجّل. {advice}",
    "fr": "{reason} représente {n} % du poids consigné. {advice}"
  }
};
  let lang='en';
  const csvNote='CSV files always use kilograms and cost per kilogram.';
  translations[csvNote]='CSV ফাইলে সবসময় কিলোগ্রাম ও প্রতি কিলোগ্রামের খরচ ব্যবহার হয়।';
  world.ko[csvNote]='CSV 파일은 항상 킬로그램과 kg당 비용을 사용합니다.';
  world.ja[csvNote]='CSVでは常にキログラムと1kgあたりの費用を使用します。';
  world.ar[csvNote]='تستخدم ملفات CSV دائماً الكيلوغرام والتكلفة لكل كيلوغرام.';
  world.fr[csvNote]='Les fichiers CSV utilisent toujours les kilogrammes et le coût par kilogramme.';
  Object.assign(translations,{
    'Install app':'অ্যাপ ইনস্টল করুন',
    'For offline use, open the hosted site once and use your browser’s Install app or Add to Home Screen option when available.':'অফলাইনে ব্যবহারের জন্য সাইটটি একবার খুলুন। ব্রাউজারে Install app বা Add to Home Screen থাকলে সেটি ব্যবহার করুন।'
  });
  Object.assign(world.ko,{'Install app':'앱 설치','For offline use, open the hosted site once and use your browser’s Install app or Add to Home Screen option when available.':'오프라인 사용을 위해 사이트를 한 번 열고 브라우저의 앱 설치 또는 홈 화면에 추가 기능을 이용하세요.'});
  Object.assign(world.ja,{'Install app':'アプリをインストール','For offline use, open the hosted site once and use your browser’s Install app or Add to Home Screen option when available.':'オフライン利用にはサイトを一度開き、ブラウザーのアプリのインストールまたはホーム画面への追加を利用してください。'});
  Object.assign(world.ar,{'Install app':'ثبّت التطبيق','For offline use, open the hosted site once and use your browser’s Install app or Add to Home Screen option when available.':'للاستخدام دون اتصال، افتح الموقع مرة واحدة ثم استخدم خيار تثبيت التطبيق أو الإضافة إلى الشاشة الرئيسية إن توفر.'});
  Object.assign(world.fr,{'Install app':'Installer l’application','For offline use, open the hosted site once and use your browser’s Install app or Add to Home Screen option when available.':'Pour une utilisation hors ligne, ouvrez le site une fois et utilisez l’option d’installation ou d’ajout à l’écran d’accueil du navigateur si elle est disponible.'});
  const offlineLabels={
    checking:['Checking offline availability…','অফলাইন সুবিধা যাচাই হচ্ছে…','오프라인 사용 가능 여부 확인 중…','オフライン利用の準備を確認中…','جارٍ التحقق من توفر العمل دون اتصال…','Vérification du mode hors ligne…'],
    ready:['Offline copy is ready on this device.','এই ডিভাইসে অফলাইন কপি প্রস্তুত।','이 기기에 오프라인 사본이 준비되었습니다.','この端末でオフライン利用の準備ができました。','النسخة دون اتصال جاهزة على هذا الجهاز.','La copie hors ligne est prête sur cet appareil.'],
    unavailable:['Offline setup is unavailable in this browser.','এই ব্রাউজারে অফলাইন ব্যবস্থা পাওয়া যাচ্ছে না।','이 브라우저에서는 오프라인 설정을 사용할 수 없습니다.','このブラウザーではオフライン設定を利用できません。','إعداد العمل دون اتصال غير متاح في هذا المتصفح.','La configuration hors ligne est indisponible dans ce navigateur.']
  };
  const languages=['en','bn','ko','ja','ar','fr'];
  const browserLocale=typeof navigator!=='undefined'?navigator.language:'';
  const browserLanguage=typeof browserLocale==='string'?browserLocale.split('-')[0].toLowerCase():'en';
  if (languages.includes(browserLanguage)) lang=browserLanguage;
  try { const saved=localStorage.getItem('stovewell-language-v1'); if (languages.includes(saved)) lang=saved; } catch (_) {}
  const t = s => lang==='en' ? s : lang==='bn' ? (translations[s] || s) : (world[lang]?.[s] || s);
  function phrase(key,values={}) {
    const template=lang==='en'?key:(phrases[key]?.[lang] || key);
    return template.replace(/\{(\w+)\}/g,(_,name)=>String(values[name]??''));
  }
  function message(s) {
    if (lang==='en') return s;
    if (t(s)!==s) return t(s);
    let m;
    if ((m=s.match(/^Opened the ([A-Z]{3}) log\. Amounts are not converted\.$/))) return phrase('Opened the {c} log. Amounts are not converted.',{c:m[1]});
    if ((m=s.match(/^(\d+) entries imported to your local log\.$/))) return phrase('{n} entries imported to your local log.',{n:m[1]});
    if (s.startsWith('Import failed. ')) {
      const detail=s.slice(15), row=detail.match(/^Invalid entry at row (\d+)\.$/);
      return phrase('Import failed. {detail}',{detail:row?phrase('Invalid entry at row {n}.',{n:row[1]}):t(detail)});
    }
    return s;
  }
  const staticText=[];
  if (document.createTreeWalker && typeof NodeFilter!=='undefined') {
    const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
    let n;
    while ((n=walker.nextNode())) {
      if (['SCRIPT','STYLE'].includes(n.parentElement?.tagName)) continue;
      const raw=n.nodeValue, key=raw.trim();
      if (translations[key] || world.ko[key]) staticText.push({n,raw,key});
    }
  }
  const placeholders=[];
  if (document.querySelectorAll) {
    for (const el of document.querySelectorAll('[placeholder]')) {
      const key=el.getAttribute('placeholder');
      if (translations[key] || world.ko[key]) placeholders.push({el,key});
    }
  }
  function applyLanguage() {
    if (document.documentElement) { document.documentElement.lang=lang; document.documentElement.dir=lang==='ar'?'rtl':'ltr'; }
    for (const {n,raw,key} of staticText) n.nodeValue=raw.replace(key,t(key));
    for (const {el,key} of placeholders) el.setAttribute('placeholder',t(key));
    $('language').value=lang;
  }
  $('language').addEventListener('change',() => {
    lang=languages.includes($('language').value)?$('language').value:'en';
    try { localStorage.setItem('stovewell-language-v1',lang); } catch (_) {}
    applyLanguage(); fillCurrencies(); money=formatter(); render(); renderOfflineStatus();
    if ($('compare-result').textContent) renderComparison();
  });
  applyLanguage();
  let currency = 'USD';
  let weightUnit='kg';
  const key = () => currency === 'USD' ? 'stovewell-ledger-v1' : 'stovewell-ledger-'+currency.toLowerCase()+'-v1';
  const formatter = () => new Intl.NumberFormat(lang==='en'?'en-US':lang,{style:'currency',currency});
  let money = formatter();
  const shownWeight = n => n/C.kgPerUnit(weightUnit);
  const weightNumber = n => shownWeight(n).toLocaleString('en-US',{maximumFractionDigits:3});
  const kg = n => weightNumber(n) + ' '+weightUnit;
  function fillCurrencies() {
    const select=$('currency'); select.replaceChildren();
    let names;
    try { names=new Intl.DisplayNames([lang],{type:'currency'}); } catch (_) {}
    for (const code of C.currencies) {
      const option=element('option',names ? code+' — '+names.of(code) : code);
      option.value=code; select.append(option);
    }
    select.value=currency;
  }
  const advice={
    'Over-prep':'Compare batch sizes with sales before changing preparation.',
    'Spoilage':'Review storage dates and stock rotation for the most discarded items.',
    'Plate waste':'Observe portion sizes and ask staff about plate leftovers.',
    'Trim':'Review trimming practices with the kitchen lead.',
    'Other':'Review the original entries before choosing a change.'
  };
  let own = [], mode = 'sample', storageWorks = true, pendingImport = [], importVersion=0;
  const newId = () => globalThis.crypto?.randomUUID?.() || Date.now()+'-'+Math.random().toString(36).slice(2);
  function read() {
    own=[]; mode='sample';
    try {
      const data = JSON.parse(localStorage.getItem(key()) || '[]');
      own = Array.isArray(data) ? data.filter(e => C.valid(e) && typeof e.id === 'string') : [];
      if (own.length) mode = 'own';
      storageWorks=true;
    } catch (_) { storageWorks = false; }
  }
  function save() {
    try { localStorage.setItem(key(), JSON.stringify(own)); storageWorks = true; }
    catch (_) { storageWorks = false; }
  }
  function announce(s) { $('status').textContent = message(s) + (storageWorks ? '' : ' '+t('Browser storage is unavailable. Export before closing.')); }
  function current() { return C.inPeriod(mode === 'sample' ? C.sample(new Date(),currency) : own, $('period').value).sort((a,b) => b.date.localeCompare(a.date)); }
  function element(tag, text, cls) { const el = document.createElement(tag); if (text != null) el.textContent = text; if (cls) el.className = cls; return el; }
  function render() {
    const entries = current(), s = C.summarize(entries);
    $('hero-cost').textContent=money.format(C.summarize(C.sample(new Date(),currency)).cost);
    $('currency').value=currency; $('form-currency').textContent=currency; $('cost-currency').textContent=currency;
    $('weight-unit').value=weightUnit; $('cost-unit').textContent=weightUnit; $('entry-unit-label').textContent=weightUnit;
    $('weight-label').textContent=t('Weight ('+weightUnit+')');
    $('pilot-weight-label').textContent=t('Waste ('+weightUnit+')');
    $('weight').min=weightUnit==='lb'?'0.003':'0.001';
    if (document.querySelectorAll) for (const label of document.querySelectorAll('label[for="base-kg"],label[for="test-kg"]')) label.textContent=t('Waste ('+weightUnit+')');
    $('mode-label').textContent = t(mode === 'sample' ? 'Sample workspace' : 'Your workspace');
    $('total-weight').textContent = kg(s.weight); $('total-cost').textContent = money.format(s.cost); $('total-count').textContent = s.count;
    const bars = $('reason-bars'); bars.replaceChildren();
    if (!s.weight) bars.append(element('p',t('No entries in this period.'),'empty'));
    const focus=C.focus(entries); $('focus-card').hidden=!focus;
    $('focus-card').dataset.reason=focus?focus.reason:'';
    if (focus) $('focus-text').textContent=phrase('{reason} accounts for {n}% of recorded weight. {advice}',{
      reason:t(focus.reason),n:(focus.share*100).toLocaleString('en-US',{maximumFractionDigits:1}),advice:t(advice[focus.reason])
    });
    for (const reason of C.reasons) {
      if (!s.byReason[reason]) continue;
      const row = element('div',null,'reason-row'), track = element('div',null,'bar-track'), fill = element('div',null,'bar-fill');
      fill.style.width = (s.byReason[reason] / s.weight * 100) + '%'; track.append(fill);
      row.append(element('span',t(reason)),track,element('span',kg(s.byReason[reason]),'reason-value')); bars.append(row);
    }
    const tbody = $('entries'); tbody.replaceChildren();
    if (!entries.length) { const tr = element('tr'), td = element('td',t('No entries in this period.'),'empty'); td.colSpan=6; tr.append(td); tbody.append(tr); }
    for (const e of entries) {
      const tr = element('tr');
      [e.date,mode==='sample'?t(e.item):e.item,t(e.reason),weightNumber(e.weight),money.format(e.weight*e.unitCost)].forEach(v => tr.append(element('td',v)));
      const action = element('td');
      if (mode === 'own') {
        const btn = element('button',t('Remove'),'remove'); btn.type='button'; btn.setAttribute('aria-label','Remove '+e.item+' on '+e.date);
        btn.addEventListener('click',() => { if (!window.confirm(t('Remove this entry from your local log?'))) return; own = own.filter(x => x.id !== e.id); save(); render(); announce('Entry removed.'); }); action.append(btn);
      }
      tr.append(action); tbody.append(tr);
    }
    $('export').disabled = !entries.length;
    $('start-own').textContent = t(mode === 'sample' && own.length ? 'Return to my log' : 'My log');
    $('start-own').disabled = mode === 'own'; $('load-sample').disabled = mode === 'sample';
    renderPilot();
  }
  $('date').value = C.dateKey(); $('date').max = C.dateKey();
  $('period').addEventListener('change',render);
  $('weight-unit').addEventListener('change',()=>{
    const next=$('weight-unit').value; if (!['kg','lb'].includes(next) || next===weightUnit) return;
    weightUnit=next;
    try { localStorage.setItem('stovewell-weight-unit-v1',weightUnit); } catch (_) {}
    for (const id of ['weight','unit-cost','base-kg','test-kg']) $(id).value='';
    $('compare-result').textContent=''; render();
  });
  $('currency').addEventListener('change',() => {
    const next=$('currency').value; if (!C.currencies.includes(next) || next===currency) return;
    currency=next; money=formatter(); $('unit-cost').value=''; clearImport();
    try { localStorage.setItem('stovewell-currency-v1',currency); } catch (_) {}
    read(); readPilot(); render(); announce('Opened the '+currency+' log. Amounts are not converted.');
  });
  $('start-own').addEventListener('click',() => { mode='own'; render(); announce('Your local log is open.'); });
  $('load-sample').addEventListener('click',() => { mode='sample'; render(); announce('Sample data shown. Your own entries remain saved.'); });
  $('entry-form').addEventListener('submit',ev => {
    ev.preventDefault();
    const factor=C.kgPerUnit(weightUnit);
    const e = {id:newId(), date:$('date').value, item:$('item').value.trim(), reason:$('reason').value, weight:Number($('weight').value)*factor, unitCost:Number($('unit-cost').value)/factor};
    if (!C.valid(e)) { announce('Check the date, item, weight and cost.'); return; }
    own.push(e); mode='own'; save(); $('period').value='all'; render();
    $('item').value=''; $('weight').value=''; $('unit-cost').value=''; announce('Entry saved to your local log.');
  });
  $('export').addEventListener('click',() => {
    const entries = current(); if (!entries.length) return;
    const url = URL.createObjectURL(new Blob(['\ufeff',C.csv(entries,currency)],{type:'text/csv;charset=utf-8'}));
    const a = element('a'); a.href=url; a.download='stovewell-'+mode+'-'+currency+'-'+C.dateKey()+'.csv'; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url),1000); announce('CSV prepared for download.');
  });
  function clearImport() {
    importVersion++; pendingImport=[]; $('import-preview').hidden=true; $('csv-file').value='';
  }
  $('import').addEventListener('click',() => $('csv-file').click());
  $('csv-file').addEventListener('change',async () => {
    const file=$('csv-file').files[0]; if (!file) return;
    clearImport(); const version=importVersion, selectedCurrency=currency;
    try {
      if (file.size > 2*1024*1024) throw new Error('Choose a CSV smaller than 2 MB.');
      const text=await file.text(); if (version!==importVersion) return;
      pendingImport=C.importCsv(text,new Date(),selectedCurrency);
      const count=C.mergeEntries(own,pendingImport).length;
      $('import-detail').textContent=phrase('{n} new entries will be added. {d} matching entries will be skipped.',{n:count,d:pendingImport.length-count});
      $('import-confirm').disabled=!count; $('import-preview').hidden=false;
    } catch (err) { if (version===importVersion) { clearImport(); announce('Import failed. '+err.message); } }
  });
  $('import-confirm').addEventListener('click',() => {
    const added=C.mergeEntries(own,pendingImport).map(e=>({...e,id:newId()}));
    own.push(...added); mode='own'; save(); $('period').value='all'; clearImport(); render();
    announce(added.length+' entries imported to your local log.');
  });
  $('import-cancel').addEventListener('click',() => { clearImport(); announce('Import cancelled.'); });
  function renderComparison() {
    const factor=C.kgPerUnit(weightUnit);
    const r = C.compare(Number($('base-kg').value)*factor,Number($('base-meals').value),Number($('test-kg').value)*factor,Number($('test-meals').value));
    const out = $('compare-result');
    if (!r) { out.textContent=t('Enter valid weights and positive whole meal counts.'); return; }
    const fmt = n => n.toLocaleString('en-US',{maximumFractionDigits:2});
    const change=r.change===null?t('Percentage change is undefined with a zero baseline.')
      :phrase(r.change>=0?'{n}% lower recorded waste per 100 meals.':'{n}% higher recorded waste per 100 meals.',{n:fmt(Math.abs(r.change))});
    out.textContent=phrase('Baseline {b} / 100 meals · Test {v} / 100 meals.',{
      b:fmt(shownWeight(r.baseline))+' '+weightUnit,v:fmt(shownWeight(r.test))+' '+weightUnit
    })+' '+change;
  }
  $('compare-form').addEventListener('submit',ev => { ev.preventDefault(); renderComparison(); });
  let pilotConfig=null, pilotDays=[];
  const pilotKey=()=> 'stovewell-pilot-v1-'+currency;
  function pilotNotice(s) { $('pilot-status').textContent=message(s); }
  function savePilot() {
    try { localStorage.setItem(pilotKey(),JSON.stringify({config:pilotConfig,days:pilotDays})); return true; }
    catch (_) { pilotNotice('Pilot data could not be saved in this browser.'); return false; }
  }
  function readPilot() {
    pilotConfig=null; pilotDays=[];
    try {
      const saved=JSON.parse(localStorage.getItem(pilotKey()) || 'null');
      if (saved && C.pilotDates(saved.config)) {
        pilotConfig=saved.config; pilotDays=Array.isArray(saved.days)?saved.days.filter(Boolean):[];
      }
    } catch (_) { pilotNotice('Pilot data could not be saved in this browser.'); }
    const today=C.dateKey();
    $('pilot-start').value=pilotConfig?.start || C.daysAgo(7);
    $('pilot-change').value=pilotConfig?.changeDate || today;
    $('pilot-end').value=pilotConfig?.end || C.daysAgo(-6);
    $('pilot-description').value=pilotConfig?.change || '';
    $('pilot-date').value=today; $('pilot-closed').checked=false;
    $('pilot-confirm').checked=false; $('pilot-meals').value=''; $('pilot-meals').disabled=false;
    $('pilot-status').textContent='';
  }
  function loadReview(date) {
    const record=pilotDays.find(d=>d.date===date);
    $('pilot-date').value=date; $('pilot-closed').checked=!!record?.closed;
    $('pilot-meals').value=record && !record.closed ? record.meals : '';
    $('pilot-meals').disabled=!!record?.closed;
    $('pilot-confirm').checked=false;
  }
  function renderPilot() {
    const report=C.pilotReport(pilotConfig,pilotDays,own);
    $('pilot-work').hidden=!report;
    if (!report) return;
    $('pilot-date').min=pilotConfig.start;
    $('pilot-date').max=pilotConfig.end<C.dateKey()?pilotConfig.end:C.dateKey();
    const {baseline:b,test:v}=report.totals;
    const fmt=n=>n.toLocaleString('en-US',{maximumFractionDigits:2});
    let summary=phrase('Baseline {n}/{b} days reviewed · Test {m}/{v} days reviewed.',{n:b.reviewed,b:b.expected,m:v.reviewed,v:v.expected})+' ';
    if (!report.complete) summary+=phrase('Comparison appears when every day is reviewed.');
    else if (!report.comparison) summary+=phrase('Both periods need meals served for comparison.');
    else {
      const c=report.comparison;
      summary+=phrase('Baseline {b} / 100 meals · Test {v} / 100 meals.',{
        b:fmt(shownWeight(c.baseline))+' '+weightUnit,v:fmt(shownWeight(c.test))+' '+weightUnit
      })+' ';
      summary+=c.change===null ? t('Percentage change is undefined with a zero baseline.')
        : phrase(c.change>=0?'{n}% lower recorded waste.':'{n}% higher recorded waste.',{n:fmt(Math.abs(c.change))});
    }
    $('pilot-summary').textContent=summary;
    const body=$('pilot-rows'); body.replaceChildren();
    for (const r of report.rows) {
      const tr=element('tr');
      [r.date,t(r.phase),t(r.status),r.meals??'—',r.kg===null?'—':weightNumber(r.kg)].forEach(v=>tr.append(element('td',v)));
      const action=element('td'), btn=element('button',t('Review'),'small-button');
      btn.type='button'; btn.disabled=r.status==='future';
      btn.addEventListener('click',()=>{loadReview(r.date); $('pilot-date').focus?.();});
      action.append(btn); tr.append(action); body.append(tr);
    }
  }
  $('pilot-setup').addEventListener('submit',ev=>{
    ev.preventDefault();
    const config={start:$('pilot-start').value,changeDate:$('pilot-change').value,end:$('pilot-end').value,change:$('pilot-description').value.trim()};
    if (!C.pilotDates(config)) {pilotNotice('Enter a change and valid dates. Use 2 to 62 consecutive days with at least one day in each period.');return;}
    pilotConfig=config;
    if (C.dateKey()<config.start || C.dateKey()>config.end) loadReview(config.start); else loadReview(C.dateKey());
    renderPilot(); if (savePilot()) pilotNotice('Pilot dates saved.');
  });
  $('pilot-date').addEventListener('change',()=>loadReview($('pilot-date').value));
  $('pilot-closed').addEventListener('change',()=>{
    $('pilot-meals').disabled=$('pilot-closed').checked; $('pilot-confirm').checked=false;
  });
  $('pilot-review').addEventListener('submit',ev=>{
    ev.preventDefault();
    const date=$('pilot-date').value, closed=$('pilot-closed').checked, meals=Number($('pilot-meals').value);
    const inRange=C.pilotDates(pilotConfig)?.some(d=>d.date===date);
    if (!inRange || !$('pilot-confirm').checked) {pilotNotice('Choose a past or current pilot day and enter meals, or mark the kitchen closed. Check the review box.');return;}
    if (closed && own.some(e=>e.date===date)) {pilotNotice('A closed day cannot contain waste entries.');return;}
    const record=C.pilotDay(date,meals,closed,own);
    if (!record) {pilotNotice('Choose a past or current pilot day and enter meals, or mark the kitchen closed. Check the review box.');return;}
    pilotDays=pilotDays.filter(d=>d.date!==date); pilotDays.push(record);
    $('pilot-confirm').checked=false; renderPilot(); if (savePilot()) pilotNotice('Daily review saved.');
  });
  $('pilot-export').addEventListener('click',()=>{
    const report=C.pilotReport(pilotConfig,pilotDays,own); if (!report) return;
    const url=URL.createObjectURL(new Blob(['\ufeff',C.pilotCsv(report,currency)],{type:'text/csv;charset=utf-8'}));
    const a=element('a'); a.href=url; a.download='stovewell-pilot-'+currency+'-'+C.dateKey()+'.csv'; document.body.append(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url),1000);
    pilotNotice('Pilot CSV prepared for download.');
  });
  let installPrompt=null;
  if (typeof window.addEventListener==='function') {
    window.addEventListener('beforeinstallprompt',ev=>{
      ev.preventDefault(); installPrompt=ev; $('install-app').hidden=false;
    });
    window.addEventListener('appinstalled',()=>{installPrompt=null; $('install-app').hidden=true;});
  }
  $('install-app').addEventListener('click',async ()=>{
    if (!installPrompt) return;
    const prompt=installPrompt; installPrompt=null; $('install-app').hidden=true;
    await prompt.prompt();
  });
  let offlineState='checking';
  function renderOfflineStatus() {
    const i=languages.indexOf(lang);
    $('offline-status').textContent=offlineLabels[offlineState][i<0?0:i];
  }
  if (typeof navigator!=='undefined' && navigator.serviceWorker && typeof location!=='undefined' && location.protocol==='https:') {
    navigator.serviceWorker.register('./sw.js').then(reg=>{
      const worker=reg.installing || reg.waiting;
      if (worker) worker.addEventListener('statechange',()=>{
        if (worker.state==='redundant' && !reg.active) {offlineState='unavailable'; renderOfflineStatus();}
      });
      return navigator.serviceWorker.ready;
    }).then(()=>{offlineState='ready'; renderOfflineStatus();})
      .catch(()=>{offlineState='unavailable'; renderOfflineStatus();});
  } else { offlineState='unavailable'; }
  renderOfflineStatus();
  try {
    const saved=localStorage.getItem('stovewell-currency-v1'), unit=localStorage.getItem('stovewell-weight-unit-v1');
    const existing=localStorage.getItem('stovewell-ledger-v1') || localStorage.getItem('stovewell-ledger-bdt-v1');
    if (C.currencies.includes(saved)) currency=saved;
    else if (!existing) currency=C.localeCurrency(browserLocale) || 'USD';
    if (['kg','lb'].includes(unit)) weightUnit=unit;
    else if (!existing && !saved && C.localeCurrency(browserLocale)==='USD') weightUnit='lb';
  } catch (_) {}
  money=formatter(); fillCurrencies(); read(); readPilot(); render(); if (!storageWorks) announce('Local storage could not be read.');
})();
