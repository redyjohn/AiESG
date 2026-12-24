/* 章節定義彙整。各章欄位在 js/chapters/ch1.js 到 ch7.js。
   以一般 script 載入，雙擊 index.html 即可離線運作，不必使用 ES module。
   group 只能是 policy（政策與目標）、practice（作法）、data（數據與成果）。
   欄位 type：text、textarea、number、select、checks、table、repeater。
   說明見 README.md。
   參考範例的公司名稱與數字不要寫進 value，這裡沒有預設答案。 */
window.ESG_CHAPTERS = []
  .concat(window.ESG_CH1 || [])
  .concat(window.ESG_CH2 || [])
  .concat(window.ESG_CH3 || [])
  .concat(window.ESG_CH4 || [])
  .concat(window.ESG_CH5 || [])
  .concat(window.ESG_CH6 || [])
  .concat(window.ESG_CH7 || []);
