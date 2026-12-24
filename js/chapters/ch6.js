/* 第 6 章環境面。欄位 id 與第二版相同，既有備份仍可匯入。
   參考範例的公司名稱與數字不要寫進 value，這裡沒有預設答案。 */
window.ESG_CH6 = [
  {
    id: "ch6",
    number: "6",
    title: "環境面",
    sections: [
      {
        id: "s601",
        code: "6.01",
        title: "氣候變遷",
        intro: "本節依手冊 6.01 模板，以治理、策略、風險流程、情境與指標為主，沒有數值表。寫著「若有」「若使用」的項目可以留空；留空不會出現在草稿，也不算缺漏。",
        parts: [
          {
            code: "6.01",
            title: "氣候變遷",
            showHeading: false,
            clusters: [
              {
                group: "policy",
                handbookItem: "氣候監督及治理架構",
                prose: [[
                  "本公司設立",
                  { field: "c601_committee" },
                  "，負責制定永續發展策略、推動 ESG 相關工作，並定期執行 TCFD 框架下的氣候風險與機遇評估。針對識別出的風險和機遇，每",
                  { field: "c601_cycle" },
                  "向",
                  { field: "c601_supervisor" },
                  "報告工作進度，",
                  { field: "c601_supervisor" },
                  "負責監督執行情況，並統籌各相關部門按照",
                  { field: "c601_rules" },
                  "，進行相關的營運風險評估。"
                ]],
                fields: [
                  { id: "c601_committee", label: "氣候變遷管理相關委員會名稱", type: "text", required: true, hint: "氣候變遷管理相關委員會名稱" },
                  { id: "c601_cycle", label: "向監督單位報告的頻率", type: "select", required: true, options: ["季", "半年", "年"], hint: "季/半年/年" },
                  { id: "c601_supervisor", label: "負責氣候風險機會監督單位", type: "text", required: true, hint: "負責氣候風險機會監督單位" },
                  { id: "c601_rules", label: "參照之相關規定", type: "textarea", required: true, rows: 3, hint: "參照之相關規定，如「巴黎氣候協定」、2050 年淨零排放目標" }
                ]
              },
              {
                group: "policy",
                handbookItem: "指標目標",
                prose: [["本公司依據短、中、長期氣候相關風險暨機會關鍵策略，制定包含溫室氣體、能資源使用與水資源等氣候相關指標，以追蹤管理成效。"]],
                fields: []
              },
              {
                group: "policy",
                handbookItem: "轉型計畫",
                optional: true,
                uiNote: "手冊寫「若有」。沒有轉型計畫就留空，這一段不會進入草稿。",
                prose: [["因應管理氣候相關風險之轉型計畫，及用於辨識及管理實體風險及轉型風險之指標與目標：", { field: "c601_transition" }]],
                fields: [
                  { id: "c601_transition", label: "轉型計畫、指標與目標", type: "textarea", required: false, rows: 4, hint: "若有因應管理氣候相關風險之轉型計畫，說明該計畫內容，及用於辨識及管理實體風險及轉型風險之指標與目標。" }
                ]
              },
              {
                group: "policy",
                handbookItem: "氣候相關目標",
                optional: true,
                uiNote: "手冊寫「若有設定」。沒有設定就留空。",
                prose: [["氣候相關目標：", { field: "c601_targets" }]],
                fields: [
                  { id: "c601_targets", label: "氣候相關目標", type: "textarea", required: false, rows: 4, hint: "若有設定氣候相關目標，應說明所涵蓋之活動、溫室氣體排放範疇、規劃期程，每年達成進度等資訊；若使用碳抵換或再生能源憑證(RECs)，應說明所抵換之減碳額度來源及數量或再生能源憑證(RECs)數量。" }
                ]
              },
              {
                group: "policy",
                handbookItem: "內部碳定價",
                optional: true,
                uiNote: "手冊寫「若使用」。沒有使用就留空。",
                prose: [["內部碳定價：", { field: "c601_carbon" }]],
                fields: [
                  { id: "c601_carbon", label: "內部碳定價", type: "textarea", required: false, rows: 3, hint: "若使用內部碳定價作為規劃工具，應說明價格制定基礎。" }
                ]
              },
              {
                group: "practice",
                handbookItem: "氣候相關風險鑑別、評估與管理",
                prose: [[
                  "本公司",
                  { field: "c601_supervisor" },
                  "審視並核准風險策略執行與風險控管的優先順序後，由",
                  { field: "c601_identify" },
                  "召開氣候風險鑑別會議，透過跨功能的組織溝通，依照實體風險、轉型風險、機會等指標，評估氣候變遷事件之立即性／長期性模式對公司營運與價值鏈活動的衝擊，並探討公司在不同地區所受到的風險災害或機會，以鑑別各項風險與機會對本公司的財務影響與適用性。"
                ], [
                  "氣候風險之辨識、評估及管理流程如何整合於整體風險管理制度：",
                  { field: "c601_integrate" }
                ]],
                fields: [
                  { id: "c601_identify", label: "負責氣候風險機會鑑別單位", type: "text", required: true, hint: "負責氣候風險機會鑑別單位" },
                  { id: "c601_integrate", label: "與整體風險管理制度的整合", type: "textarea", required: true, rows: 4, hint: "氣候風險之辨識、評估及管理流程如何整合於整體風險管理制度" }
                ]
              },
              {
                group: "practice",
                handbookItem: "情境分析",
                optional: true,
                uiNote: "手冊寫「若使用情境分析」。沒有做情境分析就留空。",
                prose: [[
                  "本公司參照 IPCC AR6 五項氣候情境（SSP1、SSP2、SSP3、SSP4 與 SSP5），分別檢視可能面臨之實體風險與轉型風險，分析氣候風險可能帶來的財務衝擊。其分析情境說明、轉型暨實體風險鑑別結果與採取之因應作為如下："
                ], [
                  { field: "c601_scenario" }
                ]],
                fields: [
                  { id: "c601_scenario", label: "情境、參數、假設、分析因子及主要財務影響", type: "textarea", required: false, rows: 5, hint: "若使用情境分析評估面對氣候變遷風險之韌性，應說明所使用之情境、參數、假設、分析因子及主要財務影響。" }
                ]
              },
              {
                group: "data",
                handbookItem: "氣候策略",
                uiNote: "本節模板沒有數字表。這裡填的是風險與機會對業務、策略及財務的影響。",
                prose: [[
                  "本公司鑑別出的氣候風險與機會項目，以及該項目或轉型行動對本公司業務、策略及財務的影響："
                ], [
                  { field: "c601_impact" }
                ], [
                  "極端氣候事件及轉型行動對財務之影響：",
                  { field: "c601_extreme" }
                ]],
                fields: [
                  { id: "c601_impact", label: "對業務、策略及財務的影響", type: "textarea", required: true, rows: 5, hint: "辨識之氣候風險與機會如何影響企業之業務、策略及財務(短期、中期、長期)" },
                  { id: "c601_extreme", label: "極端氣候與轉型行動的財務影響", type: "textarea", required: true, rows: 4, hint: "極端氣候事件及轉型行動對財務之影響" }
                ]
              }
            ]
          }
        ]
      },
      {
        id: "s602",
        code: "6.02",
        title: "溫室氣體管理",
        intro: "請填基準年、2030 目標、2050 目標，以及範疇一、範疇二、範疇三、排放強度。排放量單位沿用手冊的 tCO2e；排放密集度手冊寫 tCO2e/百萬元營業額，單位若不同請改填。總排放量與密集度請自己填，工具不會加總或相除。",
        parts: [
          {
            code: "6.02.1",
            title: "溫室氣體管理之策略、方法、目標",
            showHeading: true,
            clusters: [
              {
                group: "policy",
                handbookItem: "溫室氣體管理及減量目標",
                uiNote: "2030 目標與 2050 目標請分開填。不會用基準年排放量試算減幅。",
                prose: [
                  ["本公司選用之基準年為", { field: "c602a_baseYear" }, "年。"],
                  ["選定基準年之原因：", { field: "c602a_baseReason" }],
                  ["基準年排放數據：", { field: "c602a_baseData" }],
                  ["2030 目標：", { field: "c602a_t2030" }],
                  ["2050 目標：", { field: "c602a_t2050" }]
                ],
                fields: [
                  { id: "c602a_baseYear", label: "基準年", type: "number", required: true, unit: "年", hint: "XX年" },
                  { id: "c602a_baseReason", label: "選定基準年之原因", type: "textarea", required: true, rows: 3, hint: "因考量選定基準年之原因，如合併財務報告邊界完成盤查之年度" },
                  { id: "c602a_baseData", label: "基準年排放數據", type: "textarea", required: true, rows: 4, hint: "溫室氣體減量基準年及其數據。2030 與 2050 目標請填後面兩欄。請自己填，不會代算。" },
                  { id: "c602a_t2030", label: "2030 目標", type: "textarea", required: true, rows: 3, hint: "溫室氣體減量目標中的 2030 目標。請寫範疇、比較基準與減幅，不會代算。" },
                  { id: "c602a_t2050", label: "2050 目標", type: "textarea", required: true, rows: 3, hint: "溫室氣體減量目標中的 2050 目標。請自己填寫。" }
                ]
              },
              {
                group: "practice",
                handbookItem: "溫室氣體策略及具體行動計畫",
                prose: [
                  ["溫室氣體減量策略及具體行動計畫：", { field: "c602a_strategy" }],
                  ["本公司採用", { field: "c602a_method" }, "方法學及計算工具，以", { field: "c602a_methodType" }, "方式，評估減量目標達成情形。"]
                ],
                fields: [
                  { id: "c602a_strategy", label: "減量策略及具體行動計畫", type: "textarea", required: true, rows: 5, hint: "溫室氣體減量策略及具體行動計畫" },
                  { id: "c602a_method", label: "方法學或計算工具", type: "text", required: true, hint: "計算溫室氣體排放量減少的方法學或計算工具" },
                  { id: "c602a_methodType", label: "評估方式", type: "select", required: true, options: ["估算", "模式分析", "直接量測"], hint: "估算、模式分析或直接量測" }
                ]
              },
              {
                group: "data",
                handbookItem: "溫室氣體減量目標達成情形",
                prose: [["減量目標達成情形：", { field: "c602a_achieve" }]],
                fields: [
                  { id: "c602a_achieve", label: "減量目標達成情形", type: "textarea", required: true, rows: 4, hint: "溫室氣體減量目標達成情形" }
                ]
              }
            ]
          },
          {
            code: "6.02.2",
            title: "溫室氣體排放量",
            showHeading: true,
            clusters: [
              {
                group: "practice",
                handbookItem: "盤查標準、彙編與係數",
                prose: [[
                  "盤查所採用的標準為",
                  { field: "c602_standard" },
                  "。彙編方式為",
                  { field: "c602_consolidation" },
                  "。計算的溫室氣體種類包括",
                  { field: "c602_gases" },
                  "。排放係數來源為",
                  { field: "c602_factor" },
                  "，GWP 採用",
                  { field: "c602_gwp" },
                  "之數值。"
                ]],
                fields: [
                  { id: "c602_standard", label: "盤查標準", type: "text", required: true, hint: "ISO 14064-1：2018 溫室氣體盤查標準" },
                  { id: "c602_consolidation", label: "彙編方式", type: "select", required: true, options: ["股權比例法", "財務控制法", "營運控制法"], hint: "股權比例法、財務控制法、營運控制法" },
                  { id: "c602_gases", label: "溫室氣體種類", type: "checks", required: true, options: ["二氧化碳", "甲烷", "氧化亞氮", "氫氟碳化物", "全氟碳化物", "六氟化硫", "三氟化氮"], hint: "二氧化碳、甲烷、氧化亞氮、氫氟碳化物、全氟碳化物、六氟化硫、三氟化氮" },
                  { id: "c602_factor", label: "排放係數來源", type: "textarea", required: true, rows: 2, hint: "係數來源參考資料，如行政院環境部最新公告之「溫室氣體排放係數」" },
                  { id: "c602_gwp", label: "GWP 來源", type: "textarea", required: true, rows: 2, hint: "GWP 值參考資料，如 IPCC 公告 GWP 值（IPCC 第五次評估報告）或（IPCC 第六次評估報告）" }
                ]
              },
              {
                group: "practice",
                handbookItem: "資料邊界",
                prose: [[
                  "範疇一資料範圍：",
                  { field: "c602_b1" },
                  "。範疇二資料範圍：",
                  { field: "c602_b2" },
                  "。範疇三資料範圍：",
                  { field: "c602_b3" },
                  "。範疇三包含",
                  { field: "c602_s3src" },
                  "排放源。"
                ]],
                fields: [
                  { id: "c602_b1", label: "範疇一資料邊界", type: "textarea", required: true, rows: 2, hint: "直接(範疇一)溫室氣體-資料邊界" },
                  { id: "c602_b2", label: "範疇二資料邊界", type: "textarea", required: true, rows: 2, hint: "能源間接(範疇二)溫室氣體-資料邊界" },
                  { id: "c602_b3", label: "範疇三資料邊界", type: "textarea", required: true, rows: 2, hint: "其他間接(範疇三)溫室氣體-資料邊界" },
                  { id: "c602_s3src", label: "範疇三排放源", type: "textarea", required: true, rows: 3, hint: "活動類型，如員工商務交通、上下游運輸與配送、產品購買與使用、廢棄物處置等" }
                ]
              },
              {
                group: "data",
                handbookItem: "溫室氣體排放量分析表",
                uiNote: "範疇一、範疇二、範疇三、總排放量、排放密集度（排放強度）都要自己填。前兩年不會自動抄本年度的數字。",
                prose: [[
                  "本公司依循",
                  { field: "c602_standard" },
                  "計算溫室氣體排放量，",
                  { year: 0 },
                  "年盤查結果為範疇一 ",
                  { cell: { table: "t602_ghg", row: "scope1", col: "y0" } },
                  " tCO2e、範疇二 ",
                  { cell: { table: "t602_ghg", row: "scope2", col: "y0" } },
                  " tCO2e以及範疇三 ",
                  { cell: { table: "t602_ghg", row: "scope3", col: "y0" } },
                  " tCO2e，排放密集度為 ",
                  { cell: { table: "t602_ghg", row: "intensity", col: "y0" } },
                  "（單位：",
                  { field: "c602_unit" },
                  "）。"
                ], [
                  "本年度排放量較基準年",
                  { field: "c602_emDir" },
                  " ",
                  { field: "c602_emPct" },
                  "%，主要原因為",
                  { field: "c602_emWhy" },
                  "；而本年度溫室氣體排放密集度較基準年",
                  { field: "c602_inDir" },
                  " ",
                  { field: "c602_inPct" },
                  "%，主要原因為",
                  { field: "c602_inWhy" },
                  "。"
                ]],
                footnotes: [
                  ["註：範疇一生質溫室氣體排放量為", { field: "c602_bio1" }, " tCO2e。"],
                  ["註：範疇二依據", { field: "c602_s2basis" }, "排放量為", { field: "c602_s2amt" }, " tCO2e。此數請另行填寫，不會自動帶入上表的範疇二。"],
                  ["註：範疇三生質溫室氣體排放量為", { field: "c602_bio3" }, " tCO2e。"],
                  ["註：排放密集度計算範圍：", { field: "c602_intensityScope" }]
                ],
                fields: [
                  { id: "c602_unit", label: "排放密集度（排放強度）單位", type: "text", required: true, hint: "tCO2e/百萬元營業額" },
                  { id: "c602_intensityScope", label: "排放密集度計算範圍", type: "textarea", required: true, rows: 2, hint: "手冊註 9 寫：溫室氣體排放密集度計算範圍包含範疇一、範疇二及範疇三所產生之溫室氣體。若範圍不同請改寫。" },
                  {
                    id: "t602_ghg",
                    label: "溫室氣體排放量分析表",
                    type: "table",
                    yearOffsets: [0, -1, -2],
                    caption: "排放量單位 tCO2e。排放密集度（排放強度）單位見上方。",
                    tableNote: "總排放量與排放密集度請自行填寫。不會把範疇一、二、三相加，也不會用排放量除以營業額。",
                    rows: [
                      { id: "scope1", label: "範疇一", unit: "tCO2e", required: true },
                      { id: "scope2", label: "範疇二", unit: "tCO2e", required: true },
                      { id: "scope3", label: "範疇三", unit: "tCO2e", required: true },
                      { id: "total", label: "總排放量", unit: "tCO2e", required: true },
                      { id: "intensity", label: "排放密集度（排放強度）", required: true }
                    ]
                  },
                  { id: "c602_emDir", label: "排放量較基準年", type: "select", required: true, options: ["上升", "下降"], hint: "上升或下降" },
                  { id: "c602_emPct", label: "排放量變動幅度", type: "number", required: true, unit: "%", hint: "XXX" },
                  { id: "c602_emWhy", label: "排放量變動原因", type: "textarea", required: true, rows: 3, hint: "係因哪些活動、事件、政策或計算範疇改變等因素，導致排放量的變動" },
                  { id: "c602_inDir", label: "排放密集度較基準年", type: "select", required: true, options: ["上升", "下降"], hint: "上升或下降" },
                  { id: "c602_inPct", label: "排放密集度變動幅度", type: "number", required: true, unit: "%", hint: "XXX" },
                  { id: "c602_inWhy", label: "排放強度變動原因", type: "textarea", required: true, rows: 3, hint: "係因哪些活動、事件、政策或計算範疇改變等因素，導致排放強度的變動" },
                  { id: "c602_bio1", label: "範疇一生質溫室氣體排放量", type: "number", required: true, unit: "tCO2e", hint: "XXX" },
                  { id: "c602_s2basis", label: "範疇二排放量基準", type: "select", required: true, options: ["地點基準", "市場基準"], hint: "地點基準、市場基準" },
                  { id: "c602_s2amt", label: "範疇二依該基準之排放量", type: "number", required: true, unit: "tCO2e", hint: "XXX。不會自動帶入表上的範疇二。" },
                  { id: "c602_bio3", label: "範疇三生質溫室氣體排放量", type: "number", required: true, unit: "tCO2e", hint: "XXX" }
                ]
              },
              {
                group: "data",
                handbookItem: "確信",
                uiNote: "手冊第 6.02.2 模板第二段。百分比請自己填。",
                prose: [[
                  "上述溫室氣體總排放量中，",
                  { year: 0 }, "、", { year: -1 }, "及", { year: -2 },
                  "年度執行確信範圍屬本公司個體者，分別占各該年度本公司個體總排放量之",
                  { cell: { table: "t602_assure", row: "ind", col: "y0" } }, "%、",
                  { cell: { table: "t602_assure", row: "ind", col: "y-1" } }, "%及",
                  { cell: { table: "t602_assure", row: "ind", col: "y-2" } },
                  "%；",
                  { year: 0 }, "、", { year: -1 }, "及", { year: -2 },
                  "年度執行確信範圍屬合併財務報告子公司者，分別占各該年度合併財務報告子公司總排放量之",
                  { cell: { table: "t602_assure", row: "con", col: "y0" } }, "%、",
                  { cell: { table: "t602_assure", row: "con", col: "y-1" } }, "%及",
                  { cell: { table: "t602_assure", row: "con", col: "y-2" } },
                  "%，業經",
                  { field: "c602_assurer" },
                  "依照",
                  { field: "c602_assureStd" },
                  "執行確信，確信意見為",
                  { field: "c602_level" },
                  "程度之",
                  { field: "c602_opinion" },
                  "。"
                ]],
                footnotes: [
                  { whenField: "c602_assureExclude", parts: ["合併財務報告子公司確信範圍之排除說明：", { field: "c602_assureExclude" }] }
                ],
                fields: [
                  {
                    id: "t602_assure",
                    label: "確信範圍占比",
                    type: "table",
                    yearOffsets: [0, -1, -2],
                    caption: "單位：%",
                    tableNote: "百分比請自行填寫，不會依排放量計算。",
                    rows: [
                      { id: "ind", label: "個體確信範圍占該年度個體總排放量", unit: "%", required: true },
                      { id: "con", label: "合併子公司確信範圍占該年度合併子公司總排放量", unit: "%", required: true }
                    ]
                  },
                  { id: "c602_assurer", label: "確信機構", type: "text", required: true, hint: "XX" },
                  { id: "c602_assureStd", label: "確信準則", type: "textarea", required: true, rows: 2, hint: "確信準則 3410 號「溫室氣體聲明之確信案件」／ISO 14064-3:2019（敘明版本）" },
                  { id: "c602_level", label: "確信程度", type: "select", required: true, options: ["合理確信", "有限確信", "合理保證", "有限保證"], hint: "合理確信/有限確信/合理保證/有限保證" },
                  { id: "c602_opinion", label: "確信意見", type: "text", required: true, hint: "請依實際結論類型撰寫，如無保留結論／意見" },
                  { id: "c602_assureExclude", label: "合併範圍排除說明", type: "textarea", required: false, rows: 2, hint: "有排除部份併同說明。沒有排除可留空。" }
                ]
              },
              {
                group: "data",
                handbookItem: "空污防制－無排放 ODS",
                uiNote: "請選擇無排放或有排放。選無排放時套用手冊模板文字；選有排放時請自己寫，不會帶入參考範例。",
                variants: [
                  {
                    when: { field: "c602_ods", equals: "無排放" },
                    prose: [[
                      "本公司對空污排放皆已設有處理防治設備，並持續落實源頭管理，改善製程設備，以降低空氣污染排放造成之環境衝擊。",
                      { year: 0 },
                      "年本公司嚴格依循《蒙特婁議定書》與法規要求，並無排放臭氧層破壞物質（ODS），同時公司內亦無任何臭氧層破壞物質之產生源。"
                    ]]
                  },
                  {
                    when: { field: "c602_ods", equals: "有排放" },
                    prose: [[
                      { year: 0 },
                      "年臭氧層破壞物質（ODS）排放情形：",
                      { field: "c602_odsDetail" }
                    ]]
                  },
                  {
                    default: true,
                    prose: [["臭氧層破壞物質（ODS）排放情形：", { field: "c602_ods" }]]
                  }
                ],
                fields: [
                  { id: "c602_ods", label: "臭氧層破壞物質（ODS）", type: "select", required: true, options: ["無排放", "有排放"], hint: "無排放 ODS；若有排放請調整揭露內容" },
                  { id: "c602_odsDetail", label: "ODS 排放說明", type: "textarea", required: true, rows: 4, hint: "若有排放，請自行說明種類與數量。", visibleWhen: { field: "c602_ods", equals: "有排放" } }
                ]
              }
            ]
          }
        ]
      },
      {
        id: "s603",
        code: "6.03",
        title: "能源管理",
        intro: "能源政策、節能成效與使用量都依手冊模板。公升、公斤、kWh 不會被換算成 GJ，占比也不會自動計算。",
        parts: [
          {
            code: "6.03.1",
            title: "能源使用政策",
            showHeading: true,
            clusters: [
              {
                group: "policy",
                handbookItem: "提升能源使用效率政策",
                prose: [
                  [{ field: "c603a_policy" }],
                  ["節能專案自", { field: "c603a_start" }, "年開始導入，節約量之基準年為", { field: "c603a_base" }, "年。"]
                ],
                fields: [
                  { id: "c603a_policy", label: "提升能源使用效率政策", type: "textarea", required: true, rows: 4, hint: "提升能源使用效率政策" },
                  { id: "c603a_start", label: "開始導入節能專案之年度", type: "number", required: true, unit: "年", hint: "XXXX" },
                  { id: "c603a_base", label: "節約量基準年", type: "number", required: true, unit: "年", hint: "XXXX" }
                ]
              },
              {
                group: "practice",
                handbookItem: "能源管理權責單位",
                prose: [["為提升能源使用效率及減少整體能耗，本公司導入能源管理系統，並由", { field: "c603a_owner" }, "負責統合各營運據點的能源使用狀況，瞭解各場域大宗能源類型，以制定節能改善計畫及短中長期目標。"]],
                fields: [
                  { id: "c603a_owner", label: "能源管理權責單位", type: "text", required: true, hint: "能源管理權責單位" }
                ]
              },
              {
                group: "data",
                handbookItem: "節能成效",
                footnotes: [
                  ["註 1：因", { field: "c603a_start" }, "年起開始導入節能專案，故將基準年設為", { field: "c603a_base" }, "年，節約量為較基準年減少之能源使用量。"],
                  ["註 2：熱值係數依據行政院環境部最新公告之「溫室氣體排放係數」，天然氣為 8,000 千卡/立方公尺。此段為手冊模板註記，不是由本工具換算。"],
                  ["註 3：1 千兆焦耳（GJ）＝10^9 焦耳（J）；1 千卡（kcal）＝4,186.8 焦耳（J）；1 度（kWh）＝3.6×10^6 焦耳（J）。此段為手冊模板註記，不是由本工具換算。"]
                ],
                fields: [
                  {
                    id: "t603_save",
                    label: "節能成效",
                    type: "table",
                    columns: [
                      { id: "saved", label: "節約量" },
                      { id: "gj", label: "減少能耗（千兆焦耳）" }
                    ],
                    caption: "節約量單位見列名。",
                    tableNote: "減少能耗請自己填千兆焦耳，不會用立方公尺或 kWh 換算。熱值係數見手冊註記，不會代填進格子。",
                    rows: [
                      { id: "gas", label: "天然氣", unit: "立方公尺", required: true },
                      { id: "power", label: "電力", unit: "kWh", required: true }
                    ]
                  }
                ]
              }
            ]
          },
          {
            code: "6.03.2",
            title: "能源使用情況",
            showHeading: true,
            clusters: [
              {
                group: "practice",
                handbookItem: "自產能源",
                prose: [["本公司於", { field: "c603b_site" }, "架設", { field: "c603b_equip" }, "，替代過去使用之", { field: "c603b_fuel" }, "。"]],
                fields: [
                  { id: "c603b_site", label: "廠區", type: "text", required: true, hint: "XX 廠區" },
                  { id: "c603b_equip", label: "自產能源設備", type: "text", required: true, hint: "自產能源設備，如太陽能板、沼氣發電等" },
                  { id: "c603b_fuel", label: "所替代的能源或燃料", type: "text", required: true, hint: "非再生能源或燃料" }
                ]
              },
              {
                group: "data",
                handbookItem: "能源消耗分析表",
                uiNote: "外購電力占比、再生能源占比、消耗能源總量、能源密集度、自發自用量都請自己填。",
                prose: [
                  ["本公司", { year: 0 }, "年度消耗的能源總量為", { cell: { table: "t603_use", row: "total", col: "y0" } }, "十億焦耳（GJ），其中外購電力占", { field: "c603b_buyPct" }, "%、再生能源占", { field: "c603b_rePct" }, "%。"],
                  [{ year: 0 }, "年度共自發自用", { field: "c603b_self" }, "十億焦耳（GJ）。"],
                  ["能源密集度單位與計算方式：", { field: "c603b_unit" }, "。", { field: "c603b_method" }]
                ],
                footnotes: [
                  ["註 1：熱值採用經濟部能源局網站公告之最新能源產品單位熱值表。各項 GJ 與總量請使用者自行換算後填寫，本工具未進行換算。"],
                  { whenField: "c603b_heat", parts: ["註：自訂熱值說明：", { field: "c603b_heat" }] },
                  { whenField: "c603b_sold", parts: ["出售能源：", { field: "c603b_sold" }] },
                  ["註：組織外部的能源消耗量，以本公司", { year: 0 }, "年銷售之主要產品計算出售產品使用壽命之使用階段總耗電量，再轉換為能量單位。組織外部能源密集度以該消耗量為分子，以", { year: 0 }, "年主要產品營收為分母。數值請自行填寫，本工具未代為計算。"]
                ],
                fields: [
                  { id: "c603b_buyPct", label: "外購電力占比", type: "number", required: true, unit: "%", hint: "外購電力百分比" },
                  { id: "c603b_rePct", label: "再生能源占比", type: "number", required: true, unit: "%", hint: "再生能源使用率" },
                  { id: "c603b_self", label: "自發自用能源總量", type: "number", required: true, unit: "十億焦耳（GJ）", hint: "自發自用能源總量" },
                  { id: "c603b_unit", label: "能源密集度單位", type: "text", required: true, hint: "手冊表格寫能源密集度(GJ)，並請說明實際單位" },
                  { id: "c603b_method", label: "能源密集度計算方式", type: "textarea", required: true, rows: 3, hint: "請說明能源密集度計算方式，包含度量標準(分母)" },
                  {
                    id: "t603_use",
                    label: "能源消耗分析表",
                    type: "table",
                    yearOffsets: [0, -1, -2],
                    allowExtraRows: true,
                    extraLabel: "新增一列能源項目",
                    caption: "各列單位見列名。總量單位為 GJ。",
                    tableNote: "手冊另留可自行新增的列，例如天然氣。總量與密集度請自己填，不會加總或換算。",
                    rows: [
                      { id: "petrol", label: "汽油", unit: "公升", required: true },
                      { id: "diesel", label: "柴油", unit: "公升", required: true },
                      { id: "lpg", label: "液化石油氣", unit: "公斤", required: true },
                      { id: "re", label: "電力－再生能源", unit: "kWh", required: true },
                      { id: "nonre", label: "電力－非再生能源", unit: "kWh", required: true }
                    ],
                    footerRows: [
                      { id: "total", label: "消耗能源總量", unit: "GJ", required: true },
                      { id: "intensity", label: "能源密集度", required: true }
                    ]
                  },
                  { id: "c603b_heat", label: "自訂熱值說明", type: "textarea", required: false, rows: 2, hint: "自訂熱值說明。沒有可留空。" },
                  { id: "c603b_sold", label: "出售能源說明", type: "textarea", required: false, rows: 2, hint: "若有出售能源，請說明報導期間出售之能源，例如出售太陽能發電之十億焦耳(GJ)。沒有可留空。" },
                  {
                    id: "t603_out",
                    label: "組織外部能源",
                    type: "table",
                    yearOffsets: [0],
                    caption: "僅報告年度。",
                    tableNote: "請自己填，不會用銷量或營收計算。",
                    rows: [
                      { id: "outGj", label: "組織外部能源消耗量", unit: "GJ", required: true },
                      { id: "outInt", label: "組織外部能源密集度", unit: "GJ／新台幣", required: true }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: "s604",
        code: "6.04",
        title: "水資源管理",
        intro: "取水、排水、耗水的單位沿用手冊為千立方公尺。總量請自己填。手冊公式「總耗水量＝總取水量－總排水量」只是提醒，工具不會代算，也不會把全公司的水自動填進水資源壓力地區。",
        parts: [
          {
            code: "6.04.1",
            title: "水資源管理或減量目標",
            showHeading: true,
            clusters: [
              {
                group: "policy",
                handbookItem: "水資源管理",
                prose: [
                  ["本公司定期評估與審查水資源影響及排水相關衝擊，依據水資源風險與影響路徑評估結果，制定相對應的管理政策與目標，以減少各據點水資源風險性與對環境或社會的衝擊程度。本公司使用", { field: "c604a_tool" }, "分析", { field: "c604a_region" }, "的水資源狀況，顯示目前處於", { field: "c604a_risk" }, "。"],
                  ["水資源管理或減量目標：本公司依據", { field: "c604a_process" }, "，訂定", { field: "c604a_target" }, "。"]
                ],
                fields: [
                  { id: "c604a_tool", label: "水風險評估工具", type: "text", required: true, hint: "水風險評估工具" },
                  { id: "c604a_region", label: "營運地區", type: "text", required: true, hint: "營運地區" },
                  { id: "c604a_risk", label: "風險程度", type: "text", required: true, hint: "風險程度" },
                  { id: "c604a_process", label: "目標制定流程", type: "textarea", required: true, rows: 3, hint: "水資源相關目標制定流程" },
                  { id: "c604a_target", label: "水資源管理或減量目標", type: "textarea", required: true, rows: 3, hint: "水資源管理或減量目標" }
                ]
              },
              {
                group: "practice",
                handbookItem: "排放水管理",
                prose: [
                  ["本公司用水主要來自", { field: "c604a_source" }, "，主要用於", { field: "c604a_use" }, "。本公司排水系統放流水質", { field: "c604a_comply" }, "，以確保對環境", { field: "c604a_impact" }, "。"],
                  ["本公司參加", { field: "c604a_meeting" }, "，將公共政策與本公司之減量目標結合。"],
                  ["本公司各廠區使用後之廢水", { field: "c604a_waste" }, "，避免廢水排放對環境造成影響，確保廢水水質均符合當地放流水標準。"]
                ],
                fields: [
                  { id: "c604a_source", label: "用水來源", type: "textarea", required: true, rows: 2, hint: "用水來源，如台灣自來水公司供應之自來水" },
                  { id: "c604a_use", label: "水資源用途", type: "textarea", required: true, rows: 2, hint: "水資源用途" },
                  { id: "c604a_comply", label: "放流水質符合程度與廢水處理方式", type: "textarea", required: true, rows: 3, hint: "環保要求符合程度與廢水處理方式" },
                  { id: "c604a_impact", label: "對環境的影響程度", type: "text", required: true, hint: "影響程度" },
                  { id: "c604a_meeting", label: "參加的外部會議", type: "text", required: true, hint: "水資源管理相關外部會議，如水利署舉辦之水資源溝通會議" },
                  { id: "c604a_waste", label: "廢水處理方式與檢測情形", type: "textarea", required: true, rows: 3, hint: "廢水處理方式與檢測情形" }
                ]
              }
            ]
          },
          {
            code: "6.04.2",
            title: "用水情況",
            showHeading: true,
            clusters: [
              {
                group: "data",
                handbookItem: "用水情況",
                uiNote: "總耗水量請自己填。不會用總取水量減總排水量。",
                prose: [[
                  "本公司",
                  { year: 0 },
                  "年總取水量為",
                  { cell: { table: "t604_in", row: "total", col: "y0" } },
                  "千立方公尺，總排水量為",
                  { cell: { table: "t604_out", row: "total", col: "y0" } },
                  "千立方公尺，依法規要求或自願揭露之廢（污）水排放量為",
                  { field: "c604_reg" },
                  "千立方公尺，總耗水量為",
                  { field: "c604_cons" },
                  "千立方公尺，用水密集度為",
                  { field: "c604_int" },
                  { field: "c604_unit" },
                  "。"
                ], [
                  "總耗水量由填寫人自行記入。手冊公式為總取水量減總排水量，本工具沒有代為計算。"
                ]],
                fields: [
                  { id: "c604_reg", label: "依法規要求或自願揭露之廢（污）水排放量", type: "number", required: true, unit: "千立方公尺", hint: "依法規要求或自願揭露之廢(污)水排放量" },
                  { id: "c604_cons", label: "總耗水量", type: "number", required: true, unit: "千立方公尺", hint: "總耗水量" },
                  { id: "c604_int", label: "用水密集度", type: "number", required: true, hint: "用水密集度" },
                  { id: "c604_unit", label: "用水密集度單位", type: "text", required: true, hint: "水資源管理-密集度單位" }
                ]
              },
              {
                group: "data",
                handbookItem: "取水情形",
                footnotes: [
                  ["註：取水量來源為", { field: "c604_sourceNote" }, "。"],
                  ["淡水或非淡水說明：", { field: "c604_fresh" }]
                ],
                fields: [
                  {
                    id: "t604_in",
                    label: "取水情形",
                    type: "table",
                    yearOffsets: [0, -1, -2],
                    caption: "單位：千立方公尺",
                    tableNote: "總取水量請自己填，不會把各列相加。",
                    rows: [
                      { id: "surface", label: "地表水", required: true },
                      { id: "ground", label: "地下水", required: true },
                      { id: "sea", label: "海水", required: true },
                      { id: "produced", label: "產出水", required: true },
                      { id: "third", label: "第三方的水", required: true },
                      { id: "total", label: "總取水量", required: true }
                    ]
                  },
                  { id: "c604_sourceNote", label: "取水量數據來源", type: "textarea", required: true, rows: 2, hint: "請說明數據來源，例如水費單、水表紀錄、管理員區表(申報單)" },
                  { id: "c604_fresh", label: "淡水或非淡水說明", type: "textarea", required: true, rows: 2, hint: "類別皆屬於淡水(≤1,000 mg/L 總溶解固體)。如有非屬淡水者，請自行補充說明。取水、排水與水資源壓力地區可在此一次說明。" }
                ]
              },
              {
                group: "data",
                handbookItem: "排水情形",
                footnotes: [
                  ["優先關注物質之排放處理：", { field: "c604_priority" }],
                  ["未符合排放限值的事件數量：", { field: "c604_events" }, "件。"]
                ],
                fields: [
                  {
                    id: "t604_out",
                    label: "排水情形",
                    type: "table",
                    yearOffsets: [0, -1, -2],
                    caption: "單位：千立方公尺",
                    tableNote: "總排水量請自己填，不會把各列相加。",
                    rows: [
                      { id: "surface", label: "地表水", required: true },
                      { id: "ground", label: "地下水", required: true },
                      { id: "sea", label: "海水", required: true },
                      { id: "third", label: "第三方的水", required: true },
                      { id: "total", label: "總排水量", required: true }
                    ]
                  },
                  { id: "c604_priority", label: "優先關注物質的排放處理方式", type: "textarea", required: true, rows: 3, hint: "請說明優先關注物質的排放處理方式，例如環境部公布化工業放流水草案，針對煉焦業納入高氨氮化工業，故氨氣需低於法規標準後使得排放。" },
                  { id: "c604_events", label: "未符合排放限值的事件數量", type: "number", required: true, unit: "件", hint: "請說明本公司未符合排放限值的事件數量" }
                ]
              },
              {
                group: "data",
                handbookItem: "水資源壓力地區之取水量與耗水量",
                footnotes: [
                  ["儲水量變化為", { field: "c604_storage" }, "千立方公尺。其計算方式為報導期間結束時的總儲水量減報導期間開始時的總儲水量，數值由填寫人自行計算。"]
                ],
                fields: [
                  {
                    id: "t604_stress",
                    label: "水資源壓力地區之取水量與耗水量",
                    type: "table",
                    yearOffsets: [0, -1, -2],
                    caption: "單位：千立方公尺",
                    tableNote: "此表是水資源壓力地區，不會從全公司取水量自動帶入。總量請自己填。",
                    rows: [
                      { id: "surface", label: "地表水", required: true },
                      { id: "ground", label: "地下水", required: true },
                      { id: "sea", label: "海水", required: true },
                      { id: "third", label: "第三方的水", required: true },
                      { id: "inTotal", label: "總取水量", required: true },
                      { id: "outTotal", label: "總排水量", required: true },
                      { id: "cons", label: "總耗水量", required: true }
                    ]
                  },
                  { id: "c604_storage", label: "儲水量變化", type: "number", required: true, unit: "千立方公尺", hint: "XXX。請自行以期末總儲水量減期初總儲水量。" }
                ]
              },
              {
                group: "data",
                handbookItem: "用水數據之確信或查證",
                optional: true,
                uiNote: "手冊寫「若有確信/查驗證，可依實際情況揭露」。沒有就留空。",
                prose: [["用水數據之確信或查證：", { field: "c604_verify" }]],
                fields: [
                  { id: "c604_verify", label: "確信或查證說明", type: "textarea", required: false, rows: 3, hint: "若有確信/查驗證，可依實際情況揭露" }
                ]
              }
            ]
          }
        ]
      },
      {
        id: "s605",
        code: "6.05",
        title: "廢棄物管理",
        intro: "重量單位沿用手冊為公噸。有害、非有害、總量、現場、離場、合計與百分比都請自己填，工具不會加總，也不會用重量換算百分比。",
        parts: [
          {
            code: "6.05.1",
            title: "廢棄物管理或減量目標",
            showHeading: true,
            clusters: [
              {
                group: "policy",
                handbookItem: "廢棄物管理政策或減量目標",
                prose: [[
                  "本公司依循",
                  { field: "c605a_iso" },
                  "設立專責管理單位，有效掌握廢棄物的來源、產出與管理措施，並針對廢棄物相關的實際與潛在衝擊進行詳細分析與回應。本公司之廢棄物",
                  { field: "c605a_kind" },
                  "為",
                  { field: "c605a_policy" },
                  "。"
                ]],
                fields: [
                  { id: "c605a_iso", label: "所依循的管理程序", type: "text", required: true, hint: "ISO14001 管理程序" },
                  { id: "c605a_kind", label: "政策或目標", type: "select", required: true, options: ["管理政策", "減量目標", "管理政策與減量目標"], hint: "管理政策/減量目標" },
                  { id: "c605a_policy", label: "廢棄物管理政策或減量目標", type: "textarea", required: true, rows: 4, hint: "廢棄物管理政策或減量目標" }
                ]
              },
              {
                group: "practice",
                handbookItem: "廢棄物衝擊與處理",
                prose: [
                  ["在投入方面，", { field: "c605a_input" }, "，這些材料在物流與生產過程中可能導致廢棄物的產生；在活動方面，", { field: "c605a_activity" }, "；在產出方面，", { field: "c605a_output" }, "，對環境可能帶來潛在衝擊。這些衝擊既與公司自身營運活動中產生的廢棄物相關，也與價值鏈上游供應商所產生的廢棄物密切相關。"],
                  ["公司建立完善的廢棄物分類與回收體系，最大化資源回收利用效率，減少對天然資源的依賴並優化廢棄物管理流程。"],
                  ["對於自身營運活動及供應商產生的廢棄物，", { field: "c605a_method" }, "。為確保第三方處理商按照合約與法律義務妥善管理廢棄物，公司", { field: "c605a_third" }, "。"],
                  ["在數據管理方面，公司建立完整的廢棄物數據蒐集與監測流程，", { field: "c605a_data" }, "。"]
                ],
                fields: [
                  { id: "c605a_input", label: "可能產生廢棄物之投入", type: "textarea", required: true, rows: 3, hint: "可能產生廢棄物之投入，如使用上游供應商提供的原料及包裝材料（如棧板、紙箱、塑膠）" },
                  { id: "c605a_activity", label: "可能產生廢棄物之活動", type: "textarea", required: true, rows: 3, hint: "可能產生廢棄物之活動" },
                  { id: "c605a_output", label: "可能產生廢棄物之產出", type: "textarea", required: true, rows: 3, hint: "可能產生廢棄物之產出" },
                  { id: "c605a_method", label: "廢棄物處理方式", type: "textarea", required: true, rows: 3, hint: "廢棄物處理方式，如委託第三方進行焚化" },
                  { id: "c605a_third", label: "確保第三方妥為處理的方式", type: "textarea", required: true, rows: 3, hint: "確保第三方組織根據合約或法律義務處理廢棄物之方式，如進行嚴格的資格審查、定期現場稽核等" },
                  { id: "c605a_data", label: "數據蒐集與監測流程", type: "textarea", required: true, rows: 3, hint: "廢棄物數據蒐集與監測之流程" }
                ]
              }
            ]
          },
          {
            code: "6.05.2",
            title: "廢棄物產生情況",
            showHeading: true,
            clusters: [
              {
                group: "data",
                handbookItem: "廢棄物產生情況",
                prose: [
                  ["本公司", { year: 0 }, "年產生之廢棄物總量為", { cell: { table: "t605_year", row: "genTotal", col: "y0" } }, "公噸，範圍為", { field: "c605_bound" }, "，廢棄物密集度為", { field: "c605_int" }, { field: "c605_unit" }, "。其中", { cell: { table: "t605_year", row: "genHaz", col: "y0" } }, "公噸為有害事業廢棄物、占", { field: "c605_hazPct" }, "%；", { cell: { table: "t605_year", row: "genNon", col: "y0" } }, "公噸為非有害事業廢棄物、占", { field: "c605_nonPct" }, "%。"],
                  ["本公司主要採", { field: "c605_main" }, "處理廢棄物。"],
                  ["本公司採用回收方式處理的廢棄物主要有", { field: "c605_types" }, "，回收方式以", { field: "c605_recycleHow" }, "為主。", { year: 0 }, "年處置移轉的廢棄物量共", { cell: { table: "t605_year", row: "trTotal", col: "y0" } }, "公噸，有害廢棄物中經回收處理者占", { field: "c605_hazRecPct" }, "%。"],
                  ["除上述廢棄物外，其餘廢棄物以", { field: "c605_directHow" }, "方式直接處置，本公司", { year: 0 }, "年直接處置的廢棄物量共", { cell: { table: "t605_year", row: "diTotal", col: "y0" } }, "公噸。"],
                  ["百分比與各表總量、合計都請自行填寫，本工具不會加總，也不會用重量換算百分比。"]
                ],
                fields: [
                  { id: "c605_bound", label: "資料邊界", type: "textarea", required: true, rows: 2, hint: "廢棄物管理-資料邊界" },
                  { id: "c605_int", label: "廢棄物密集度", type: "number", required: true, hint: "廢棄物密集度" },
                  { id: "c605_unit", label: "廢棄物密集度單位", type: "text", required: true, hint: "廢棄物管理-密集度單位" },
                  { id: "c605_hazPct", label: "有害廢棄物占比", type: "number", required: true, unit: "%", hint: "有害廢棄物之百分比" },
                  { id: "c605_nonPct", label: "非有害廢棄物占比", type: "number", required: true, unit: "%", hint: "非有害廢棄物之百分比" },
                  { id: "c605_main", label: "主要處理方式", type: "textarea", required: true, rows: 2, hint: "廢棄物處理方式，如回收、焚化、掩埋等" },
                  { id: "c605_types", label: "採回收處理的廢棄物種類", type: "textarea", required: true, rows: 2, hint: "採回收處理的廢棄物種類" },
                  { id: "c605_recycleHow", label: "回收處理方式", type: "textarea", required: true, rows: 3, hint: "廢棄物回收處理的方式，可分別說明有害及非有害的處理方式" },
                  { id: "c605_hazRecPct", label: "有害廢棄物回收百分比", type: "number", required: true, unit: "%", hint: "產品生產過程所製造之有害廢棄物回收百分比" },
                  { id: "c605_directHow", label: "直接處置方式", type: "textarea", required: true, rows: 3, hint: "廢棄物直接處置的方式，可分別說明有害及非有害的處理方式" }
                ]
              },
              {
                group: "data",
                handbookItem: "近三年事業廢棄物產生、處置中移轉及直接處置總表",
                footnotes: [
                  ["註 1：有害及非有害之分類方式係依照各據點當地法規而定。"],
                  ["註 2：盤查數據來源為", { field: "c605_source" }, "。"]
                ],
                fields: [
                  {
                    id: "t605_year",
                    label: "近三年事業廢棄物總表",
                    type: "table",
                    yearOffsets: [0, -1, -2],
                    caption: "單位：公噸",
                    tableNote: "三列「總量」請自己填，不會把有害與非有害相加。",
                    rows: [
                      { id: "genHaz", label: "產生量－有害廢棄物", required: true },
                      { id: "genNon", label: "產生量－非有害廢棄物", required: true },
                      { id: "genTotal", label: "產生量－總量", required: true },
                      { id: "trHaz", label: "處置移轉（回收）量－有害廢棄物", required: true },
                      { id: "trNon", label: "處置移轉（回收）量－非有害廢棄物", required: true },
                      { id: "trTotal", label: "處置移轉（回收）量－總量", required: true },
                      { id: "diHaz", label: "直接處置量－有害廢棄物", required: true },
                      { id: "diNon", label: "直接處置量－非有害廢棄物", required: true },
                      { id: "diTotal", label: "直接處置量－總量", required: true }
                    ]
                  },
                  { id: "c605_source", label: "統計數據來源", type: "textarea", required: true, rows: 2, hint: "統計數據來源，如廢棄物清運聯單申報資訊" }
                ]
              },
              {
                group: "data",
                handbookItem: "按回收作業從處置中移轉的廢棄物",
                fields: [
                  {
                    id: "t605_rec",
                    label: "按回收作業從處置中移轉的廢棄物",
                    type: "table",
                    columns: [
                      { id: "onsite", label: "現場處理" },
                      { id: "offsite", label: "離場處理" },
                      { id: "sum", label: "合計" }
                    ],
                    caption: "單位：公噸",
                    tableNote: "合計請自己填，不會把現場與離場相加。總量列也不會由細項加總。",
                    rows: [
                      { id: "hPrep", label: "有害事業廢棄物－再使用準備", required: true },
                      { id: "hRec", label: "有害事業廢棄物－再生利用", required: true },
                      { id: "hOther", label: "有害事業廢棄物－其他回收作業", required: true },
                      { id: "hTot", label: "有害事業廢棄物－總量", required: true },
                      { id: "nPrep", label: "非有害事業廢棄物－再使用準備", required: true },
                      { id: "nRec", label: "非有害事業廢棄物－再生利用", required: true },
                      { id: "nOther", label: "非有害事業廢棄物－其他回收作業", required: true },
                      { id: "nTot", label: "非有害事業廢棄物－總量", required: true }
                    ]
                  }
                ]
              },
              {
                group: "data",
                handbookItem: "按處置作業直接處置的廢棄物",
                fields: [
                  {
                    id: "t605_dir",
                    label: "按處置作業直接處置的廢棄物",
                    type: "table",
                    columns: [
                      { id: "onsite", label: "現場處理" },
                      { id: "offsite", label: "離場處理" },
                      { id: "sum", label: "合計" }
                    ],
                    caption: "單位：公噸",
                    tableNote: "合計請自己填，不會把現場與離場相加。總量列也不會由細項加總。",
                    rows: [
                      { id: "hBurnE", label: "有害事業廢棄物－焚化處理（含能源回收）", required: true },
                      { id: "hBurn", label: "有害事業廢棄物－焚化處理（不含能源回收）", required: true },
                      { id: "hLand", label: "有害事業廢棄物－掩埋處理", required: true },
                      { id: "hOther", label: "有害事業廢棄物－其他直接處理", required: true },
                      { id: "hTot", label: "有害事業廢棄物－總量", required: true },
                      { id: "nBurnE", label: "非有害事業廢棄物－焚化處理（含能源回收）", required: true },
                      { id: "nBurn", label: "非有害事業廢棄物－焚化處理（不含能源回收）", required: true },
                      { id: "nLand", label: "非有害事業廢棄物－掩埋處理", required: true },
                      { id: "nOther", label: "非有害事業廢棄物－其他直接處理", required: true },
                      { id: "nTot", label: "非有害事業廢棄物－總量", required: true }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: "s606",
        code: "6.06",
        title: "生物多樣性",
        intro: "手冊在 6.06 前面有一段「主題背景說明」（生物多樣性的定義與驅動因子）。那是手冊的觀念說明，不是公司要填的模板，所以沒有做成欄位。面積若分場址填寫，單位為公頃。",
        parts: [
          {
            code: "6.06.1",
            title: "生物多樣性政策與衝擊管理",
            showHeading: true,
            clusters: [
              {
                group: "policy",
                handbookItem: "生物多樣性政策",
                prose: [[
                  "本公司深刻了解生物多樣性及防止毀林對於維護生態平衡與氣候穩定的關鍵性影響。在擴展營運規模的同時，嚴格遵守維護生物多樣性及避免毀林的原則，並積極推動自然正向行動。本公司承諾",
                  { field: "c606a_commit" },
                  "。"
                ]],
                fields: [
                  { id: "c606a_commit", label: "生物多樣性相關承諾與政策", type: "textarea", required: true, rows: 5, hint: "生物多樣性相關承諾與政策內容，建議涵蓋其適用的經濟活動與商業關係範圍、停止和扭轉生物多樣性喪失的目標" }
                ]
              },
              {
                group: "practice",
                handbookItem: "生物多樣性衝擊管理",
                prose: [
                  ["本公司設有", { field: "c606a_sites" }, "，在規劃與執行時，皆於專案開始前審慎評估對生物多樣性之潛在衝擊及影響，並盡可能避免於生態敏感區域進行營運活動，若無法完全避免，則會", { field: "c606a_avoid" }, "。"],
                  ["對於仍可能產生的負面影響，我們採取", { field: "c606a_mitigate" }, "。"],
                  ["針對無法於場址內完全恢復的殘餘影響，我們也致力於推動", { field: "c606a_offset" }, "。"]
                ],
                fields: [
                  { id: "c606a_sites", label: "涉及生物多樣性的營運活動場址", type: "textarea", required: true, rows: 3, hint: "涉及生物多樣性相關之營運活動場址，如再生能源發電案場" },
                  { id: "c606a_avoid", label: "降低衝擊的措施", type: "textarea", required: true, rows: 3, hint: "降低生物多樣性影響衝擊之相關措施，如調整施工方式與時間" },
                  { id: "c606a_mitigate", label: "減緩、復育修復與監控措施", type: "textarea", required: true, rows: 3, hint: "減緩、復育修復與監控措施，如避免外來物種擴散、進行生態復育" },
                  { id: "c606a_offset", label: "補償措施與管理計畫", type: "textarea", required: true, rows: 4, hint: "生物多樣性補償措施與管理計畫，建議涵蓋其目標、地理位置，以及是否經第三方驗證等" }
                ]
              },
              {
                group: "practice",
                handbookItem: "獲取與惠益分享（ABS）",
                prose: [[
                  "本公司在開發與提供再生能源解決方案時，極力遵守各國獲取與惠益分享（access and benefit-sharing，ABS）法規與措施，並確保使用遺傳資源及相關傳統知識時，所得之利益能公平且公正地分享給原住民與當地社區。",
                  { field: "c606a_abs" }
                ]],
                fields: [
                  { id: "c606a_abs", label: "符合 ABS 的措施或不適用原因", type: "textarea", required: true, rows: 4, hint: "確保符合 ABS 之法規所採取之措施，如由廠區確認當地法規，並彙整資訊提報至相關職責單位進行討論。若經評估營運未涉及遺傳資源利用或相關傳統知識，得說明不適用原因。" }
                ]
              },
              {
                group: "practice",
                handbookItem: "變革行動或額外保育行動",
                optional: true,
                uiNote: "手冊寫「若有」。沒有就留空。",
                prose: [["生物多樣性相關之變革行動或額外保育行動：", { field: "c606a_extra" }]],
                fields: [
                  { id: "c606a_extra", label: "變革行動或額外保育行動", type: "textarea", required: false, rows: 3, hint: "若有生物多樣性相關之變革行動或額外保育行動，可依實際情況揭露" }
                ]
              }
            ]
          },
          {
            code: "6.06.2",
            title: "生物多樣性衝擊鑑別結果",
            showHeading: true,
            clusters: [
              {
                group: "practice",
                handbookItem: "生物多樣性衝擊鑑別",
                prose: [
                  ["本公司致力於鑑別自身場址及供應鏈中哪些產品和服務可能對生物多樣性造成顯著衝擊，鑑別地點涵蓋", { field: "c606b_scope" }, "。"],
                  ["造成生物多樣性衝擊之活動：", { field: "c606b_activity" }],
                  ["本公司於追蹤並統合上述資訊時，採用", { field: "c606b_method" }, "。"]
                ],
                fields: [
                  { id: "c606b_scope", label: "鑑別涵蓋範圍及鑑別方式", type: "textarea", required: true, rows: 4, hint: "生物多樣性衝擊鑑別涵蓋範圍及鑑別方式" },
                  { id: "c606b_activity", label: "造成衝擊之活動", type: "textarea", required: true, rows: 3, hint: "造成生物多樣性衝擊之活動涵蓋廣泛，相關活動如土地使用、噪音汙染，以及廢棄物處理等" },
                  { id: "c606b_method", label: "方法學、假設與不確定性", type: "textarea", required: true, rows: 4, hint: "相關資料所使用的方法學、假設、不確定性等" }
                ]
              },
              {
                group: "data",
                handbookItem: "衝擊鑑別結果",
                uiNote: "上面的文字框是手冊要求的說明，必填。下面的場址表可自行新增，不會預先放進範例場址；沒有新增就不會出現在草稿，也不算缺漏。面積單位為公頃。",
                prose: [["經評估，現今最具生物多樣性衝擊之地點為：", { field: "c606b_place" }]],
                fields: [
                  { id: "c606b_place", label: "最具衝擊的地點說明", type: "textarea", required: true, rows: 6, hint: "實際營運據點與經濟活動、該地點之場址位置和規模（以公頃計算）、其生態系統服務及其受益對象、生物多樣性狀態改變情形（與所設定之基期比較），以及生物多樣性喪失之驅動因子等資訊，建議參考範例或 GRI 101 表 3 進行資訊編製" },
                  {
                    id: "r606_sites",
                    label: "場址明細",
                    type: "repeater",
                    addLabel: "新增場址",
                    itemTitle: "場址",
                    fields: [
                      { id: "place", label: "地點", type: "text", required: true },
                      { id: "area", label: "面積", type: "number", required: true, unit: "公頃" },
                      { id: "activity", label: "經濟活動", type: "text", required: true },
                      { id: "sensitive", label: "是否設置於或鄰近生態敏感區", type: "text", required: false },
                      { id: "distance", label: "距離", type: "text", required: false },
                      { id: "sensitiveType", label: "生態敏感區類型", type: "text", required: false },
                      { id: "ecosystem", label: "生態系統", type: "textarea", required: false, rows: 2 },
                      { id: "ecoArea", label: "生態系統規模", type: "number", required: false, unit: "公頃" },
                      { id: "baseYear", label: "生態系狀態基準年", type: "text", required: false },
                      { id: "baseState", label: "基準年生態系狀態", type: "textarea", required: false, rows: 2 },
                      { id: "periodState", label: "報導期間生態系狀態", type: "textarea", required: false, rows: 2 },
                      { id: "service", label: "生態系統服務", type: "textarea", required: false, rows: 2 },
                      { id: "beneficiary", label: "受益者", type: "text", required: false },
                      { id: "driver", label: "生物多樣性喪失之驅動因子", type: "textarea", required: false, rows: 2 }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  }
];
