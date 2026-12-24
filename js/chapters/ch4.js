/* 第 4 章治理面。欄位依手冊模板整理，不預填參考範例。 */
window.ESG_CH4 = [
  {
    id: "ch4",
    number: "4",
    title: "治理面",
    sections: [
      {
        id: "s401",
        code: "4.01",
        title: "經濟績效",
        intro: "產生及分配的直接經濟價值、退休計畫與政府財務援助。金額與比例請自己填，工具不會加總或換算。",
        parts: [{
          code: "4.01",
          title: "經濟績效",
          showHeading: false,
          clusters: [
            {
              group: "data",
              handbookItem: "產生及分配的直接經濟價值",
              prose: [[
                { year: 0 }, "年，本公司總營收為", { field: "c401_rev" }, "元，全年稅後淨利為",
                { field: "c401_profit" }, "元，每股盈餘為", { field: "c401_eps" },
                "元，其它財務績效說明與分析，可詳閱本公司合併財報。"
              ]],
              fields: [
                { id: "c401_rev", label: "總營收", type: "number", required: true, unit: "元", hint: "XXX" },
                { id: "c401_profit", label: "稅後淨利", type: "number", required: true, unit: "元", hint: "XXX" },
                { id: "c401_eps", label: "每股盈餘", type: "number", required: true, unit: "元", hint: "XXX" },
                {
                  id: "t401_fin",
                  label: "財務表現",
                  type: "table",
                  yearOffsets: [0, -1, -2],
                  tableNote: "金額與比例請自己填，不會計算。",
                  rows: [
                    { id: "asset", label: "資產總額", unit: "元", required: true },
                    { id: "debt", label: "債務比例", unit: "%", required: true },
                    { id: "equity", label: "權益比例", unit: "%", required: true },
                    { id: "income", label: "營業收入", unit: "元", required: true },
                    { id: "cost", label: "營業成本", unit: "元", required: true },
                    { id: "wage", label: "員工薪資福利", unit: "元", required: true },
                    { id: "investor", label: "支付出資人款項", unit: "元", required: true },
                    { id: "gov", label: "支付政府的款項", unit: "元", required: true },
                    { id: "social", label: "社會投資", unit: "元", required: true },
                    { id: "retain", label: "留存的經濟價值", unit: "元", required: true }
                  ]
                }
              ]
            },
            {
              group: "practice",
              handbookItem: "確定給付制義務與其他退休計畫",
              prose: [[{ field: "c401_pension" }]],
              fields: [
                { id: "c401_pension", label: "退休計畫說明", type: "textarea", required: true, rows: 4, hint: "請參考範例並依公司實際情形填寫" }
              ]
            },
            {
              group: "data",
              handbookItem: "取自政府之財務援助",
              variants: [
                { when: { field: "c401_aid", equals: "有補助" }, prose: [[
                  { year: 0 }, "年，本公司共獲得來自政府的財務援助", { field: "c401_aidAmt" },
                  "元，主要用於", { field: "c401_aidUse" }, "。"
                ]] },
                { when: { field: "c401_aid", equals: "無補助" }, prose: [["本公司", { year: 0 }, "年度無取自政府之財務補助。"]] },
                { default: true, prose: [["取自政府之財務援助：", { field: "c401_aid" }]] }
              ],
              fields: [
                { id: "c401_aid", label: "政府財務援助情形", type: "select", required: true, options: ["有補助", "無補助"], hint: "有補助／無補助" },
                { id: "c401_aidAmt", label: "政府財務援助金額", type: "number", required: true, unit: "元", hint: "XXX", visibleWhen: { field: "c401_aid", equals: "有補助" } },
                { id: "c401_aidUse", label: "政府財務援助用途", type: "textarea", required: true, rows: 2, hint: "低碳產品研發創新，以及永續發展相關舉措", visibleWhen: { field: "c401_aid", equals: "有補助" } }
              ]
            }
          ]
        }]
      },
      {
        id: "s402",
        code: "4.02",
        title: "稅務",
        intro: "稅務政策、治理與利害關係人溝通，以及本年度稅務繳納狀況。",
        parts: [{
          code: "4.02",
          title: "稅務",
          showHeading: false,
          clusters: [
            {
              group: "policy",
              handbookItem: "稅務政策",
              prose: [[
                "本公司承諾", { field: "c402_commit" }, "。公司遵循法律規範及立法精神來處理所有稅務事務，並特別制定了《",
                { field: "c402_policy" }, "》作為遵循的準則。"
              ]],
              fields: [
                { id: "c402_commit", label: "稅務相關承諾", type: "textarea", required: true, rows: 3, hint: "稅務相關承諾內容，如不利用租稅天堂及低稅負區進行規避稅負" },
                { id: "c402_policy", label: "稅務相關政策名稱", type: "text", required: true, hint: "公司稅務相關政策名稱" }
              ]
            },
            {
              group: "practice",
              handbookItem: "稅務治理、管控與風險管理",
              prose: [
                ["本公司擁有健全的稅務治理制度，由", { field: "c402_gov" }, "擔任稅務事務之最高之理單位，每",
                  { field: "c402_cycle" }, "檢視各營運據點的稅務遵循狀況與稅法新訊，以充分掌握風險及全球稅務趨勢，同時因應國際趨勢，制定",
                  { field: "c402_govPolicy" }, "，以管理稅務政策及相關事務，政策內容可參閱官網的重要公司規章。"],
                ["為了確保稅務遵循，", { field: "c402_control" }]
              ],
              fields: [
                { id: "c402_gov", label: "稅務最高治理單位", type: "text", required: true, hint: "最高治理單位，如董事會" },
                { id: "c402_cycle", label: "稅務檢視頻率", type: "select", required: true, options: ["季", "半年", "年"], hint: "季/半年/年" },
                { id: "c402_govPolicy", label: "稅務治理政策名稱", type: "text", required: true, hint: "公司稅務治理政策名稱" },
                { id: "c402_control", label: "稅務遵循機制", type: "textarea", required: true, rows: 4, hint: "請依實際狀況說明提升對組織的稅務相關商業行為認知的機制，包含但不限於稅制盤點、教育訓練，以及稅務風險辨識等" }
              ]
            },
            {
              group: "practice",
              handbookItem: "利害關係人稅務議題之溝通與管理",
              prose: [
                ["本公司積極透過多方管道與利害關係人進行交流，並響應國際稅務倡議，以實際行動支持稅制改革，致力於共同建立公平且良善的稅務環境。"],
                [{ field: "c402_engage" }]
              ],
              fields: [
                { id: "c402_engage", label: "稅務議題溝通方式", type: "textarea", required: true, rows: 3, hint: "以下請說明利害關係人對象及與其溝通稅務相關議題之方式" }
              ]
            },
            {
              group: "data",
              handbookItem: "年度稅務繳納狀況",
              prose: [[{ field: "c402_paid" }]],
              fields: [
                { id: "c402_paid", label: "年度稅務繳納狀況", type: "textarea", required: true, rows: 4, hint: "請依公司實際情形填寫，建議涵蓋稅前利益/損失、所得稅費用、支付所得稅" }
              ]
            }
          ]
        }]
      },
      {
        id: "s403",
        code: "4.03",
        title: "誠信經營",
        intro: "誠信政策、反貪腐與反競爭行為。簽署比例、訓練人數與達成率請自己填。",
        parts: [
          {
            code: "4.03.1",
            title: "誠信經營理念、政策、行為規範",
            showHeading: true,
            clusters: [{
              group: "policy",
              handbookItem: "誠信經營理念、政策、行為規範",
              prose: [[
                "本公司參考「上市上櫃公司訂定道德行為準則參考範例」制訂公司誠信經營的政策規範，",
                { field: "c403a_prevent" }, "。本公司所制定之誠信經營守則由", { field: "c403a_approve" }, "核准後實施。"
              ]],
              fields: [
                { id: "c403a_prevent", label: "誠信經營預防與補救措施", type: "textarea", required: true, rows: 4, hint: "請依公司實際情形說明誠信經營相關風險的預防與補救措施" },
                { id: "c403a_approve", label: "誠信經營守則核准單位", type: "text", required: true, hint: "最高治理單位，如董事會" },
                {
                  id: "r403_policy",
                  label: "誠信經營政策承諾",
                  type: "repeater",
                  addLabel: "新增一筆政策規範",
                  itemTitle: "政策規範",
                  fields: [
                    { id: "name", label: "政策規範名稱", type: "text", required: true },
                    { id: "ref", label: "參考文獻", type: "text", required: true },
                    { id: "approve", label: "核准單位", type: "text", required: true },
                    { id: "owner", label: "執行單位", type: "text", required: true },
                    { id: "link", label: "公告連結或未公開原因", type: "text", required: true }
                  ]
                },
                {
                  id: "r403_sign",
                  label: "利害關係人誠信經營標準",
                  type: "repeater",
                  addLabel: "新增一類利害關係人",
                  itemTitle: "利害關係人",
                  fields: [
                    { id: "who", label: "身分", type: "text", required: true },
                    { id: "when", label: "時間點", type: "text", required: true },
                    { id: "doc", label: "須簽署文件", type: "text", required: true },
                    { id: "pct", label: "簽署比例", type: "text", required: true }
                  ]
                }
              ]
            }]
          },
          {
            code: "4.03.2",
            title: "反貪腐機制",
            showHeading: true,
            clusters: [
              {
                group: "practice",
                handbookItem: "反貪腐風險評估",
                prose: [[
                  "本公司設有", { field: "c403b_unit" }, "，每", { field: "c403b_cycle" }, "針對",
                  { field: "c403b_scope" }, "進行反貪腐風險評估，已進行風險評估的營運據點包含",
                  { field: "c403b_sites" }, "，", { year: 0 }, "年本公司反貪腐風險評估結果為",
                  { field: "c403b_result" }, "。"
                ]],
                fields: [
                  { id: "c403b_unit", label: "貪腐風險評估單位", type: "text", required: true, hint: "貪腐風險評估單位，如政風處" },
                  { id: "c403b_cycle", label: "反貪腐風險評估頻率", type: "select", required: true, options: ["季", "半年", "年"], hint: "季/半年/年" },
                  { id: "c403b_scope", label: "反貪腐風險評估對象", type: "textarea", required: true, rows: 2, hint: "進行反貪腐風險評估之對象，如機關組織、業務特性及人員" },
                  { id: "c403b_sites", label: "已評估營運據點與占比", type: "textarea", required: true, rows: 2, hint: "風險評估範疇，如總公司、各責任中心等，以及總數與佔總體營運據點之百分" },
                  { id: "c403b_result", label: "反貪腐風險評估結果", type: "textarea", required: true, rows: 2, hint: "評估結果，如無貪腐風險" }
                ]
              },
              {
                group: "data",
                handbookItem: "貪腐事件處理",
                prose: [[
                  { year: 0 }, "年本公司員工", { field: "c403b_case" }, "。在",
                  { field: "c403b_dept" }, "的協力下，", { field: "c403b_handle" }, "。"
                ]],
                fields: [
                  { id: "c403b_case", label: "員工涉及貪腐不法案件情形", type: "textarea", required: true, rows: 2, hint: "員工涉及貪腐不法案件之情形。沒有請寫明。" },
                  { id: "c403b_dept", label: "貪腐事件處理部門", type: "text", required: true, hint: "事件處理之相關部門" },
                  { id: "c403b_handle", label: "貪腐事件處理結果", type: "textarea", required: true, rows: 2, hint: "事件處理結果" }
                ]
              },
              {
                group: "data",
                handbookItem: "反貪腐教育訓練",
                prose: [[
                  { year: 0 }, "年接受反貪腐教育訓練的", { field: "c403b_who" }, "總人數達",
                  { field: "c403b_n" }, "人，達成率為", { field: "c403b_pct" }, "%，類別及地區詳如下表。"
                ]],
                fields: [
                  { id: "c403b_who", label: "反貪腐訓練受訓對象", type: "text", required: true, hint: "受訓對象，如員工(不含派遣人員)" },
                  { id: "c403b_n", label: "反貪腐訓練總人數", type: "number", required: true, unit: "人", hint: "XXX" },
                  { id: "c403b_pct", label: "反貪腐訓練達成率", type: "number", required: true, unit: "%", hint: "XX。請自己填。" },
                  {
                    id: "r403_train",
                    label: "反貪腐教育訓練明細",
                    type: "repeater",
                    addLabel: "新增一列訓練",
                    itemTitle: "訓練",
                    fields: [
                      { id: "kind", label: "類別", type: "text", required: true },
                      { id: "people", label: "訓練人數", type: "text", required: true },
                      { id: "hours", label: "訓練時數", type: "text", required: true },
                      { id: "rate", label: "達成率", type: "text", required: true }
                    ]
                  }
                ]
              }
            ]
          },
          {
            code: "4.03.3",
            title: "反競爭行為",
            showHeading: true,
            clusters: [{
              group: "data",
              handbookItem: "反競爭行為",
              variants: [
                { when: { field: "c403c_case", equals: "無反競爭行為" }, prose: [[
                  { year: 0 }, "年度，本公司致力於維持公平競爭的市場環境，嚴格遵守相關的反競爭法規和政策。公司未有任何形式的反競爭行為、反托拉斯和壟斷行為。"
                ]] },
                { when: { field: "c403c_case", equals: "有反競爭行為" }, prose: [[
                  "本公司於", { year: 0 }, "年度涉及", { field: "c403c_n" }, "起反托拉斯案，",
                  { field: "c403c_detail" }, "。"
                ]] },
                { default: true, prose: [["反競爭行為情形：", { field: "c403c_case" }]] }
              ],
              fields: [
                { id: "c403c_case", label: "反競爭行為情形", type: "select", required: true, options: ["無反競爭行為", "有反競爭行為"], hint: "無反競爭行為／有反競爭行為" },
                { id: "c403c_n", label: "反托拉斯案件數量", type: "number", required: true, unit: "起", hint: "案件數量", visibleWhen: { field: "c403c_case", equals: "有反競爭行為" } },
                { id: "c403c_detail", label: "反競爭行為訴訟與處理情形", type: "textarea", required: true, rows: 3, hint: "認定涉入的反競爭行為及違反反托拉斯和壟斷法規相關之訴訟內容，以及處理情形", visibleWhen: { field: "c403c_case", equals: "有反競爭行為" } }
              ]
            }]
          }
        ]
      },
      {
        id: "s404",
        code: "4.04",
        title: "溝通管道及申訴機制",
        intro: "申訴機制與檢舉管道。檢舉件數請自己填。",
        parts: [{
          code: "4.04",
          title: "溝通管道及申訴機制",
          showHeading: false,
          clusters: [
            {
              group: "practice",
              handbookItem: "獨立溝通管道及申訴機制",
              prose: [
                ["為即時降低負面衝擊對利害關係人或公司營運的影響，本公司針對各項議題設置申訴機制，當利害關係人發現潛在或已發生的負面衝擊事件時，可與權責單位反映，權責單位於收到申訴案件時，應即時處理制定因應措施。"],
                ["本公司對各重大主題相關之申訴機制如下：", { field: "c404_appeal" }]
              ],
              fields: [
                { id: "c404_appeal", label: "重大主題申訴機制", type: "textarea", required: true, rows: 5, hint: "企業之申訴機制，請參考範例並依公司實際情形填寫，建議涵蓋：申訴管道、處理流程，以及補救措施等" }
              ]
            },
            {
              group: "practice",
              handbookItem: "建議管道及程序",
              prose: [
                ["為建立誠信透明之企業文化及促進健全經營，本公司訂定了", { field: "c404_rule" },
                  "，適用範圍", { field: "c404_scope" }, "。本公司鼓勵員工及相關方透過本公司提供之檢舉機制進行檢舉，無論是對內部員工或外部人員，皆可檢舉不法或不當行為。為確保調查過程之公平性與透明性，公司設立了獨立調查單位，並於公司網站上公開相關資訊，以便外部人員能夠檢舉相關情事。"],
                [{ year: 0 }, "年本公司共受理檢舉案件共計", { field: "c404_n" }, "件，", { field: "c404_handle" }, "。"]
              ],
              fields: [
                { id: "c404_rule", label: "檢舉機制相關內部規章", type: "text", required: true, hint: "檢舉機制相關內部規章" },
                { id: "c404_scope", label: "檢舉規章適用範圍", type: "textarea", required: true, rows: 2, hint: "規章適用範圍" },
                { id: "c404_n", label: "檢舉案件件數", type: "number", required: true, unit: "件", hint: "檢舉案件件數" },
                { id: "c404_handle", label: "重大檢舉案件處理情形", type: "textarea", required: true, rows: 3, hint: "重大檢舉案件處理情形" }
              ]
            }
          ]
        }]
      },
      {
        id: "s405",
        code: "4.05",
        title: "風險管理",
        intro: "風險管理機制與法規遵循。罰鍰件數與金額請自己填，不會加總。",
        parts: [
          {
            code: "4.05.1",
            title: "風險管理機制",
            showHeading: true,
            clusters: [{
              group: "policy",
              handbookItem: "風險管理機制",
              prose: [
                ["本公司建立", { field: "c405a_mech" }, "，以確保風險管理執行狀況符合規範。此外，公司設置", { field: "c405a_unit" }, "。"],
                ["本公司經", { field: "c405a_approve" }, "核准通過", { field: "c405a_policy" }, "，明確規範各風險因子的權責單位。各單位按照風險管理程序，涵蓋", { field: "c405a_flow" }, "，全面掌握風險範疇並採取適當的應對措施，確保相關風險得到有效管理。"],
                ["針對重要危機事件，本公司由", { field: "c405a_crisis" }, "負責統籌指揮及協調，確保應變行動迅速且高效，以降低對營運的潛在影響。"],
                ["本公司將", { field: "c405a_risks" }, "識別為本年度重大風險，採取的因應方式包含", { field: "c405a_action" }, "。"]
              ],
              fields: [
                { id: "c405a_mech", label: "風險管理相關機制", type: "textarea", required: true, rows: 2, hint: "風險管理相關機制，如內控制度、定期查核" },
                { id: "c405a_unit", label: "執行風險管理之單位", type: "text", required: true, hint: "執行風險管理之單位，如功能性委員會及危機處理小組" },
                { id: "c405a_approve", label: "風險政策核准單位", type: "text", required: true, hint: "核准政策之單位，如董事會" },
                { id: "c405a_policy", label: "風險管理相關政策名稱", type: "text", required: true, hint: "風險管理相關政策名稱" },
                { id: "c405a_flow", label: "風險辨識流程", type: "textarea", required: true, rows: 2, hint: "風險辨識流程" },
                { id: "c405a_crisis", label: "危機事件統籌單位或主管", type: "text", required: true, hint: "統籌處理危機事件之單位或主管，如執行長或其指派代表" },
                { id: "c405a_id", label: "風險辨識執行方式", type: "textarea", required: true, rows: 2, hint: "執行方式" },
                { id: "c405a_eval", label: "風險評估執行方式", type: "textarea", required: true, rows: 2, hint: "執行方式" },
                { id: "c405a_ctrl", label: "風險控制及監督執行方式", type: "textarea", required: true, rows: 2, hint: "執行方式" },
                { id: "c405a_comm", label: "風險溝通執行方式", type: "textarea", required: true, rows: 2, hint: "執行方式" },
                { id: "c405a_risks", label: "本年度重大風險項目", type: "textarea", required: true, rows: 3, hint: "重大風險項目" },
                { id: "c405a_action", label: "重大風險因應措施", type: "textarea", required: true, rows: 3, hint: "應對重大風險所採取之措施" }
              ]
            }]
          },
          {
            code: "4.05.2",
            title: "法規遵循",
            showHeading: true,
            clusters: [{
              group: "data",
              handbookItem: "法規遵循",
              prose: [[
                "本公司", { year: 0 }, "年共發生", { field: "c405b_n" }, "件重大違反法規事件(重大性判定標準為",
                { field: "c405b_std" }, ")，其中", { field: "c405b_money" }, "件屬於金錢制裁事件、",
                { field: "c405b_other" }, "件屬於非金錢制裁事件，詳細違規事由、裁處事項及改善措施說明如下："
              ]],
              fields: [
                { id: "c405b_n", label: "重大違反法規事件件數", type: "number", required: true, unit: "件", hint: "XX" },
                { id: "c405b_std", label: "重大違反法規判定標準", type: "textarea", required: true, rows: 2, hint: "判定為重大違反法規事件的標準" },
                { id: "c405b_money", label: "金錢制裁事件件數", type: "number", required: true, unit: "件", hint: "XX。請自己填，不會把明細加總。" },
                { id: "c405b_other", label: "非金錢制裁事件件數", type: "number", required: true, unit: "件", hint: "XX" },
                { id: "c405b_dateStd", label: "罰鍰事件發生日判定標準", type: "textarea", required: true, rows: 2, hint: "事件發生日以收到主管機關函文之日期為判定標準。若發生日採其他標準，請自行修改定義。" },
                {
                  id: "r405_violate",
                  label: "重大違反法規說明",
                  type: "repeater",
                  addLabel: "新增一筆違規",
                  itemTitle: "違規",
                  fields: [
                    { id: "site", label: "發生據點", type: "text", required: true },
                    { id: "law", label: "違反法規條文", type: "text", required: true },
                    { id: "why", label: "違反事由說明", type: "textarea", required: true, rows: 2 },
                    { id: "kind", label: "裁處性質", type: "text", required: true },
                    { id: "penalty", label: "裁處內容", type: "text", required: true },
                    { id: "fix", label: "改善措施", type: "textarea", required: true, rows: 2 }
                  ]
                },
                {
                  id: "t405_fine",
                  label: "罰鍰事件說明",
                  type: "table",
                  columns: [
                    { id: "count", label: "支付件數（件）" },
                    { id: "amount", label: "支付金額（元）" }
                  ],
                  tableNote: "件數與金額請自己填，不會加總。",
                  rows: [
                    { id: "thisYear", label: "報告年度發生之罰鍰事件", required: true },
                    { id: "prior", label: "以前年度發生之罰鍰事件", required: true }
                  ]
                }
              ]
            }]
          }
        ]
      },
      {
        id: "s406",
        code: "4.06",
        title: "資訊安全",
        intro: "資訊安全管理與客戶隱私保護。投訴件數與占比請自己填。",
        parts: [
          {
            code: "4.06.1",
            title: "資訊安全管理",
            showHeading: true,
            clusters: [{
              group: "practice",
              handbookItem: "資訊安全管理",
              prose: [[
                "對資訊安全事件的因應與處理，本公司訂立資安事件通報標準流程，若發生資安事件將由",
                { field: "c406a_unit" }, "擔任通報窗口，且需於目標處理時間內排除及解決資訊安全事件，並在事件處理完畢後進行檢討與分析並提出改正措施，以預防事件重複發生。"
              ], [
                "資安治理、管理措施與投入資源：", { field: "c406a_more" }
              ]],
              fields: [
                { id: "c406a_unit", label: "資安事件處理單位", type: "text", required: true, hint: "資安事件處理單位，如資訊安全委員會" },
                { id: "c406a_more", label: "資安治理與管理措施", type: "textarea", required: true, rows: 4, hint: "請說明資安政策、組織、管理措施與投入資源。如有驗證請寫證書名稱與有效期間。" }
              ]
            }]
          },
          {
            code: "4.06.2",
            title: "客戶隱私保護",
            showHeading: true,
            clusters: [{
              group: "practice",
              handbookItem: "客戶隱私保護",
              variants: [
                { when: { field: "c406b_case", equals: "無投訴或未構成違規" }, prose: [[
                  "為保障顧客線上隱私，遵循台灣「個人資料保護法」在個人資料之蒐集、處理或利用之規範，本公司頒佈",
                  { field: "c406b_policy" }, "供相關單位遵循。", { field: "c406b_none" }
                ]] },
                { when: { field: "c406b_case", equals: "有投訴事件" }, prose: [[
                  "為保障顧客線上隱私，遵循台灣「個人資料保護法」在個人資料之蒐集、處理或利用之規範，本公司頒佈",
                  { field: "c406b_policy" }, "供相關單位遵循。本公司於", { year: 0 }, "年共收到",
                  { field: "c406b_n" }, "件疑似發生資安疑慮的投訴事件（包含來自主管機關或第三方投訴），其中",
                  { field: "c406b_clear" }, "件經釐清無洩漏個資或影響公司營運之情事，而", { field: "c406b_leak" },
                  "件則實際導致", { field: "c406b_people" }, "位/家客戶個資外洩(占", { field: "c406b_pct" },
                  "%)、", { field: "c406b_other" }, "件導致其他資訊(非個資)外洩、遺失或公司資料毀損。"
                ]] },
                { default: true, prose: [["客戶隱私投訴情形：", { field: "c406b_case" }]] }
              ],
              fields: [
                { id: "c406b_policy", label: "客戶隱私保護相關政策辦法", type: "text", required: true, hint: "客戶隱私保護相關政策辦法" },
                { id: "c406b_case", label: "隱私投訴情形", type: "select", required: true, options: ["無投訴或未構成違規", "有投訴事件"], hint: "無投訴或未構成違規／有投訴事件" },
                { id: "c406b_none", label: "無投訴或未構成違規說明", type: "textarea", required: true, rows: 2, hint: "若無發生投訴事件或經調查不屬於違反資安事件，簡要陳述此一事實即可", visibleWhen: { field: "c406b_case", equals: "無投訴或未構成違規" } },
                { id: "c406b_n", label: "資安疑慮投訴件數", type: "number", required: true, unit: "件", hint: "XX", visibleWhen: { field: "c406b_case", equals: "有投訴事件" } },
                { id: "c406b_clear", label: "經釐清無洩漏個資件數", type: "number", required: true, unit: "件", hint: "XX", visibleWhen: { field: "c406b_case", equals: "有投訴事件" } },
                { id: "c406b_leak", label: "實際導致個資外洩件數", type: "number", required: true, unit: "件", hint: "XX", visibleWhen: { field: "c406b_case", equals: "有投訴事件" } },
                { id: "c406b_people", label: "受影響顧客數", type: "number", required: true, hint: "因資訊外洩事件而受影響的顧客數", visibleWhen: { field: "c406b_case", equals: "有投訴事件" } },
                { id: "c406b_pct", label: "個資外洩事件占比", type: "number", required: true, unit: "%", hint: "與個資相關的資訊外洩事件占比。請自己填。", visibleWhen: { field: "c406b_case", equals: "有投訴事件" } },
                { id: "c406b_other", label: "其他資訊外洩或毀損件數", type: "number", required: true, unit: "件", hint: "XX", visibleWhen: { field: "c406b_case", equals: "有投訴事件" } }
              ]
            }]
          }
        ]
      },
      {
        id: "s407",
        code: "4.07",
        title: "參與各類社團組織",
        intro: "列出業務相關公協會。重大專案可補充，沒有可留空。",
        parts: [{
          code: "4.07",
          title: "參與各類社團組織",
          showHeading: false,
          clusters: [{
            group: "practice",
            handbookItem: "參與各類社團組織",
            prose: [
              ["本公司持續參與業務相關之公協會組織，與同業及專業人士互相交流產業知識、資訊與實務經驗，期能一同因應國際局勢變遷，提升產業水準。"],
              ["特定組織重大專案：", { field: "c407_project" }]
            ],
            fields: [
              { id: "c407_project", label: "公協會重大專案說明", type: "textarea", required: false, rows: 3, hint: "若當年度有參與特定組織的重大專案，可於下方補充說明專案內容及公司投入資源或合作項目。沒有可留空。" },
              {
                id: "r407_org",
                label: "業務相關之公協會組織參與情形",
                type: "repeater",
                addLabel: "新增一個公協會",
                itemTitle: "公協會",
                fields: [
                  { id: "name", label: "公協會組織", type: "text", required: true },
                  { id: "role", label: "會員身分", type: "text", required: true }
                ]
              }
            ]
          }]
        }]
      },
      {
        id: "s408",
        code: "4.08",
        title: "產品管理",
        intro: "顧客健康與安全、行銷與標示。評估比例與事件件數請自己填。",
        parts: [
          {
            code: "4.08.1",
            title: "顧客健康與安全",
            showHeading: true,
            clusters: [{
              group: "practice",
              handbookItem: "顧客健康與安全",
              prose: [
                ["本公司", { field: "c408a_mech" }, "。", { year: 0 }, "年，針對", { field: "c408a_scope" },
                  "進行了", { field: "c408a_pct" }, "%的健康和安全影響評估，其評估涵蓋", { field: "c408a_cover" }, "。"],
                ["本公司恪守", { field: "c408a_rule" }, "規定。", { year: 0 }, "年發生", { field: "c408a_n" },
                  "件事件，導致", { field: "c408a_event" }, "。"]
              ],
              fields: [
                { id: "c408a_mech", label: "產品健康安全機制", type: "textarea", required: true, rows: 3, hint: "產品健康安全機制" },
                { id: "c408a_scope", label: "健康安全評估產品範圍", type: "textarea", required: true, rows: 2, hint: "進行健康和安全影響評估之產品範圍或類別，如主要產品線" },
                { id: "c408a_pct", label: "健康安全影響評估比例", type: "number", required: true, unit: "%", hint: "XX。請自己填。" },
                { id: "c408a_cover", label: "健康安全評估涵蓋範圍", type: "textarea", required: true, rows: 2, hint: "評估流程涵蓋範圍，如生產流程、設計、行銷等" },
                { id: "c408a_rule", label: "產品安全依循規定", type: "text", required: true, hint: "XXXX" },
                { id: "c408a_n", label: "產品安全事件件數", type: "number", required: true, unit: "件", hint: "XX" },
                { id: "c408a_event", label: "產品安全事件說明", type: "textarea", required: true, rows: 3, hint: "事件相關資訊。沒有事件請寫明。" }
              ]
            }]
          },
          {
            code: "4.08.2",
            title: "行銷與標示",
            showHeading: true,
            clusters: [{
              group: "practice",
              handbookItem: "行銷與標示",
              variants: [
                { when: { field: "c408b_case", equals: "無違規" }, prose: [
                  ["本公司始終以提供高品質產品及優質服務為目標，致力於符合並超越國內外相關法規標準。", { field: "c408b_mark" }, "，並確保產品品質及標示完全符合國家標準。"],
                  [{ field: "c408b_more" }],
                  [{ year: 0 }, "年本公司未發現商品標示或行銷違規情事。"]
                ] },
                { when: { field: "c408b_case", equals: "有違規" }, prose: [
                  ["本公司始終以提供高品質產品及優質服務為目標，致力於符合並超越國內外相關法規標準。", { field: "c408b_mark" }, "，並確保產品品質及標示完全符合國家標準。"],
                  [{ field: "c408b_more" }],
                  [{ year: 0 }, "年本公司發現部分商品的標示不符合", { field: "c408b_violate" }, "。經提報", { field: "c408b_gov" }, "後，對該情事之改進措施如下：", { field: "c408b_fix" }]
                ] },
                { default: true, prose: [["行銷與標示違規情形：", { field: "c408b_case" }]] }
              ],
              fields: [
                { id: "c408b_mark", label: "產品標記及檢驗情形", type: "textarea", required: true, rows: 3, hint: "產品獲得標記及檢驗之情形，如所有產品均獲得正字標記，每年通過標準檢驗局的查核與認可" },
                { id: "c408b_more", label: "其他行銷與標示措施", type: "textarea", required: false, rows: 2, hint: "可依實際狀況補充其他行銷與標示之相關措施。沒有可留空。" },
                { id: "c408b_case", label: "行銷與標示違規情形", type: "select", required: true, options: ["無違規", "有違規"], hint: "無違規／有違規" },
                { id: "c408b_violate", label: "違反之規範及情形", type: "textarea", required: true, rows: 2, hint: "違反之規範名稱及違反情形", visibleWhen: { field: "c408b_case", equals: "有違規" } },
                { id: "c408b_gov", label: "標示違規提報單位", type: "text", required: true, hint: "相關治理單位，如董事會", visibleWhen: { field: "c408b_case", equals: "有違規" } },
                { id: "c408b_fix", label: "標示違規改進措施", type: "textarea", required: true, rows: 3, hint: "請依公司實際情形說明改進措施", visibleWhen: { field: "c408b_case", equals: "有違規" } }
              ]
            }]
          }
        ]
      },
      {
        id: "s409",
        code: "4.09",
        title: "供應商管理",
        intro: "價值鏈、在地採購與供應商稽核。家數與比例請自己填。",
        parts: [{
          code: "4.09",
          title: "供應商管理",
          showHeading: false,
          clusters: [
            {
              group: "practice",
              handbookItem: "價值鏈",
              prose: [[{ field: "c409_chain" }]],
              fields: [
                { id: "c409_chain", label: "供應鏈價值鏈說明", type: "textarea", required: true, rows: 4, hint: "請說明價值鏈上下游供應商、客戶或合作夥伴之類型，除質化說明外，亦可說明其數量(可概估)。若與前一報導年度相比，公司價值鏈產生重大變化，請說明變化原因。" }
              ]
            },
            {
              group: "data",
              handbookItem: "採購支出比例",
              prose: [[
                "本公司", { year: 0 }, "年共有", { field: "c409_n" }, "家合格供應商，在地採購比為",
                { field: "c409_local" }, "%(在地定義為", { field: "c409_localDef" }, ")。"
              ]],
              fields: [
                { id: "c409_n", label: "合格供應商家數", type: "number", required: true, unit: "家", hint: "XX" },
                { id: "c409_local", label: "在地採購比", type: "number", required: true, unit: "%", hint: "XX。請自己填。" },
                { id: "c409_localDef", label: "在地定義", type: "text", required: true, hint: "請說明定義在地的國家、城市或區域" }
              ]
            },
            {
              group: "practice",
              handbookItem: "評選標準及稽核情形",
              prose: [
                [{ field: "c409_select" }],
                [{ year: 0 }, "年度完成", { field: "c409_auditN" }, "家供應商年度稽核(占全體供應商",
                  { field: "c409_auditPct" }, "%)，稽核項目為", { field: "c409_auditItem" },
                  "。本年度稽核結果為", { field: "c409_auditResult" }, "。"],
                ["負面衝擊供應商及因應：", { field: "c409_neg" }],
                ["環境衝擊評估包括", { field: "c409_env" }, "等；社會衝擊評估包括", { field: "c409_soc" }, "等。"]
              ],
              fields: [
                { id: "c409_select", label: "供應鏈評選標準", type: "textarea", required: true, rows: 3, hint: "請說明公司就供應鏈之評選標準" },
                { id: "c409_auditN", label: "供應商年度稽核家數", type: "number", required: true, unit: "家", hint: "對供應商進行稽核之家數" },
                { id: "c409_auditPct", label: "供應商稽核占比", type: "number", required: true, unit: "%", hint: "對供應商進行稽核之百分比。請自己填。" },
                { id: "c409_auditItem", label: "供應商稽核項目", type: "textarea", required: true, rows: 2, hint: "對供應商進行稽核之稽核項目" },
                { id: "c409_auditResult", label: "供應商稽核結果說明", type: "textarea", required: true, rows: 3, hint: "對供應商進行稽核之稽核結果" },
                { id: "c409_neg", label: "負面衝擊供應商因應", type: "textarea", required: false, rows: 3, hint: "若有負面衝擊之供應商，請說明該負面衝擊及因應措施。沒有可留空。" },
                { id: "c409_env", label: "供應商環境衝擊評估項目", type: "textarea", required: true, rows: 2, hint: "XXXX" },
                { id: "c409_soc", label: "供應商社會衝擊評估項目", type: "textarea", required: true, rows: 2, hint: "XXXX" },
                {
                  id: "t409_audit",
                  label: "對供應商進行稽核之稽核結果",
                  type: "table",
                  columns: [
                    { id: "env", label: "環境衝擊評估" },
                    { id: "soc", label: "社會衝擊評估" }
                  ],
                  tableNote: "家數請自己填，不會加總。",
                  rows: [
                    { id: "screened", label: "被篩選供應商總數", required: true },
                    { id: "negative", label: "鑑別出具有(或可能有)負面衝擊供應商數量", required: true },
                    { id: "improve", label: "同意改善之供應商數量", required: true },
                    { id: "end", label: "終止合作之供應商數量", required: true }
                  ]
                }
              ]
            }
          ]
        }]
      }
    ]
  }
];
