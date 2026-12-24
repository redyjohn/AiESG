/* 第 1 章關於本報告書。欄位依手冊模板與【】提示整理，不預填參考範例。 */
window.ESG_CH1 = [
  {
    id: "ch1",
    number: "1",
    title: "關於本報告書",
    sections: [
      {
        id: "s101",
        code: "1.01",
        title: "經營者的話",
        intro: "手冊模板寫「請依公司實際情形填寫」。請用本期核定的致詞稿，不要沿用參考範例的句子。",
        parts: [{
          code: "1.01",
          title: "經營者的話",
          showHeading: false,
          clusters: [{
            group: "policy",
            handbookItem: "經營者的話",
            prose: [[{ field: "c101_letter" }]],
            fields: [
              { id: "c101_letter", label: "經營者的話", type: "textarea", required: true, rows: 8, hint: "請依公司實際情形填寫" }
            ]
          }]
        }]
      },
      {
        id: "s102",
        code: "1.02",
        title: "關於本公司",
        intro: "公司簡介、基本資料表與價值鏈依手冊 1.02。實收資本額單位沿用手冊為仟元。數量可概估，但請自己填，工具不會估算。",
        parts: [{
          code: "1.02",
          title: "關於本公司",
          showHeading: false,
          clusters: [
            {
              group: "policy",
              handbookItem: "公司簡介",
              prose: [[
                { field: "c102_name" }, "成立於", { field: "c102_year" }, "年，",
                { field: "c102_business" }, "，總部位於", { field: "c102_hq" }, "。",
                { field: "c102_more" }
              ]],
              fields: [
                { id: "c102_name", label: "簡介用公司名稱", type: "text", required: true, hint: "公司名稱" },
                { id: "c102_year", label: "成立年", type: "number", required: true, unit: "年", hint: "XXXX" },
                { id: "c102_business", label: "主要業務", type: "textarea", required: true, rows: 3, hint: "從事 XXX 產品之研發與製造；提供 XXX 服務項目" },
                { id: "c102_hq", label: "總部所在國家及城市", type: "text", required: true, hint: "公司所在國家及城市" },
                { id: "c102_more", label: "公司基本介紹補充", type: "textarea", required: false, rows: 3, hint: "可自行擴充公司基本介紹" }
              ]
            },
            {
              group: "data",
              handbookItem: "公司簡介表",
              fields: [
                { id: "c102_legal", label: "公司型態", type: "text", required: true, hint: "公司的所有權性質與法律形式" },
                { id: "c102_founded", label: "組織創立時間", type: "text", required: true, hint: "XXXX" },
                { id: "c102_place", label: "總部位置", type: "text", required: true, hint: "XXXX" },
                { id: "c102_industry", label: "產業類別", type: "text", required: true, hint: "XXXX" },
                { id: "c102_products", label: "主要產品及服務", type: "textarea", required: true, rows: 3, hint: "XXXX" },
                { id: "c102_capital", label: "實收資本額", type: "number", required: true, unit: "仟元", hint: "XXXX 仟元" },
                { id: "c102_sales", label: "淨銷售額", type: "number", required: true, unit: "仟元", hint: "XXXX 仟元" },
                { id: "c102_staff", label: "員工人數", type: "number", required: true, unit: "人", hint: "XXXX 人" }
              ]
            },
            {
              group: "practice",
              handbookItem: "價值鏈簡介",
              prose: [
                [{ field: "c102_chain" }],
                ["若與前一報導年度相比價值鏈產生重大變化：", { field: "c102_chainChange" }]
              ],
              fields: [
                { id: "c102_chain", label: "價值鏈上下游說明", type: "textarea", required: true, rows: 4, hint: "請說明價值鏈上下游供應商、客戶或合作夥伴之類型，除質化說明外，亦可說明其數量（可概估）。若與前一報導年度相比，公司價值鏈產生重大變化，請說明變化原因。" },
                { id: "c102_chainChange", label: "價值鏈重大變化說明", type: "textarea", required: false, rows: 3, hint: "若與前一報導年度相比，公司價值鏈產生重大變化，請說明變化原因。沒有變化可留空。" },
                {
                  id: "t102_chain",
                  label: "價值鏈簡介表",
                  type: "table",
                  columns: [
                    { id: "kind", label: "類型" },
                    { id: "qty", label: "數量" }
                  ],
                  caption: "數量可概估，請自己填。",
                  tableNote: "手冊表格為示意，可自由新增列。類型欄可寫文字。",
                  rows: [
                    { id: "contractor", label: "供應商－承包商", required: true },
                    { id: "dealer", label: "供應商－經銷商", required: true },
                    { id: "wholesale", label: "供應商－批發商", required: true },
                    { id: "corp", label: "客戶－公司行號", required: true },
                    { id: "enduser", label: "客戶－終端消費者", required: true },
                    { id: "partner", label: "其他商業關係－合作夥伴", required: true }
                  ]
                }
              ]
            }
          ]
        }]
      },
      {
        id: "s103",
        code: "1.03",
        title: "報告書資訊",
        intro: "本節含編製依據、期間頻率、邊界、重編、確信與責任單位。空白日期與數字顯示待補。",
        parts: [
          {
            code: "1.03.1",
            title: "編製依據",
            showHeading: true,
            clusters: [{
              group: "policy",
              handbookItem: "編製依據",
              prose: [[
                "本報告書依永續性報告倡議組織（Global Reporting Initiative, GRI）所發布之 GRI 準則（GRI Standards）、臺灣證券交易所「上市公司編製與申報永續報告書作業辦法」／財團法人中華民國證券櫃檯買賣中心「上櫃公司編製與申報永續報告書作業辦法」等規範撰寫，相關對照表可詳見附錄。"
              ], [
                "本期實際採用的準則與版本：", { field: "c103a_basis" }
              ]],
              fields: [
                { id: "c103a_basis", label: "編製依據補充", type: "textarea", required: true, rows: 3, hint: "請依實際採用的準則、版本與作業辦法填寫。模板未指定揭露編號。" }
              ]
            }]
          },
          {
            code: "1.03.2",
            title: "報告涵蓋期間、頻率",
            showHeading: true,
            clusters: [{
              group: "practice",
              handbookItem: "報告涵蓋期間、頻率",
              prose: [
                ["本報告書報導期間與合併財務報表一致，為", { field: "c103b_fromY" }, "年", { field: "c103b_fromM" }, "月", { field: "c103b_fromD" }, "日至", { field: "c103b_toY" }, "年", { field: "c103b_toM" }, "月", { field: "c103b_toD" }, "日，為求報告的完整性與可比較性，部分章節內容會涵蓋本報導期間以外之資訊，並於該章節附註說明。"],
                ["本公司將定期", { field: "c103b_freq" }, "出版永續報告書，並公布於本公司網站。"],
                ["本次報告書發行時間：", { field: "c103b_pubY" }, "年", { field: "c103b_pubM" }, "月"]
              ],
              fields: [
                { id: "c103b_fromY", label: "報導期間起始年", type: "number", required: true, unit: "年", hint: "XXXX" },
                { id: "c103b_fromM", label: "報導期間起始月", type: "number", required: true, unit: "月", hint: "XX" },
                { id: "c103b_fromD", label: "報導期間起始日", type: "number", required: true, unit: "日", hint: "XX" },
                { id: "c103b_toY", label: "報導期間結束年", type: "number", required: true, unit: "年", hint: "XXXX" },
                { id: "c103b_toM", label: "報導期間結束月", type: "number", required: true, unit: "月", hint: "XX" },
                { id: "c103b_toD", label: "報導期間結束日", type: "number", required: true, unit: "日", hint: "XX" },
                { id: "c103b_freq", label: "發行週期", type: "text", required: true, hint: "發行週期，例如每年" },
                { id: "c103b_pubY", label: "本次發行年", type: "number", required: true, unit: "年", hint: "XXXX" },
                { id: "c103b_pubM", label: "本次發行月", type: "number", required: true, unit: "月", hint: "XX" }
              ]
            }]
          },
          {
            code: "1.03.3",
            title: "報告邊界與範疇",
            showHeading: true,
            clusters: [{
              group: "practice",
              handbookItem: "報告邊界與範疇",
              prose: [
                ["本報告書資訊揭露範疇與合併財務報告中之合併個體一致，包含：", { field: "c103c_sites" }, "。完整公司列表請詳本公司合併財報（", { field: "c103c_fs" }, "）。"],
                ["若本報告書範疇與合併財務報告不一致，差異清單：", { field: "c103c_diff" }],
                ["本報告書各章節揭露範疇若與前述有異，將於各章節補充說明。"],
                ["環境數據盤查標準：", { field: "c103c_env" }]
              ],
              fields: [
                { id: "c103c_sites", label: "報告涵蓋據點", type: "textarea", required: true, rows: 4, hint: "據點 1（以下簡稱據點 1 簡稱）、據點 2……" },
                { id: "c103c_fs", label: "合併財報連結或出處", type: "text", required: true, hint: "合併財報連結" },
                { id: "c103c_diff", label: "與合併財報範疇差異", type: "textarea", required: false, rows: 3, hint: "若本報告書範疇與合併財務報告不一致，請說明差異清單。一致可留空。" },
                { id: "c103c_env", label: "環境數據計算基礎", type: "textarea", required: true, rows: 3, hint: "ISO 14064-1：2018 或其他盤查標準（自行說明）。水資源與廢棄物統計資料為各營運據點申報予當地主管機關之數據。" }
              ]
            }]
          },
          {
            code: "1.03.4",
            title: "資訊重編",
            showHeading: true,
            clusters: [{
              group: "data",
              handbookItem: "資訊重編",
              variants: [
                { when: { field: "c103d_restate", equals: "無重編" }, prose: [["本報告書未有資訊重編情形。"]] },
                { when: { field: "c103d_restate", equals: "有重編" }, prose: [["資訊重編情形：", { field: "c103d_detail" }]] },
                { default: true, prose: [["資訊重編情形：", { field: "c103d_restate" }]] }
              ],
              fields: [
                { id: "c103d_restate", label: "資訊重編情形", type: "select", required: true, options: ["無重編", "有重編"], hint: "無重編／有重編" },
                { id: "c103d_detail", label: "重編資訊、原因、影響與章節", type: "textarea", required: true, rows: 4, hint: "重編資訊、重編原因、重編影響、報告章節", visibleWhen: { field: "c103d_restate", equals: "有重編" } },
                {
                  id: "r103_restate",
                  label: "重編明細",
                  type: "repeater",
                  addLabel: "新增一筆重編",
                  itemTitle: "重編",
                  fields: [
                    { id: "item", label: "重編資訊", type: "text", required: true },
                    { id: "reason", label: "重編原因", type: "text", required: true },
                    { id: "impact", label: "重編影響", type: "text", required: true },
                    { id: "chapter", label: "報告章節", type: "text", required: true }
                  ]
                }
              ]
            }]
          },
          {
            code: "1.03.5",
            title: "外部確信/保證情形",
            showHeading: true,
            clusters: [{
              group: "practice",
              handbookItem: "外部確信/保證情形",
              variants: [
                { when: { field: "c103e_assure", equals: "未確信" }, prose: [["本報告書未經獨立之第三方查驗證機構確信。"]] },
                { when: { field: "c103e_assure", equals: "有確信" }, prose: [[
                  "本報告書經核決定稿後，由管理階層委任外部獨立之第三方", { field: "c103e_kind" },
                  "機構，確認報告書", { field: "c103e_scope" }, "。本年度委託", { field: "c103e_org" },
                  "依循", { field: "c103e_std" }, "執行", { field: "c103e_level" },
                  "等級作業，相關聲明書或報告請參閱附錄。"
                ]] },
                { default: true, prose: [["外部確信／保證情形：", { field: "c103e_assure" }]] }
              ],
              fields: [
                { id: "c103e_assure", label: "外部確信或保證", type: "select", required: true, options: ["未確信", "有確信"], hint: "未確信／有確信" },
                { id: "c103e_kind", label: "查證或確信", type: "select", required: true, options: ["查證", "確信"], hint: "查證／確信", visibleWhen: { field: "c103e_assure", equals: "有確信" } },
                { id: "c103e_scope", label: "確認範圍", type: "textarea", required: true, rows: 2, hint: "請填寫確認範圍", visibleWhen: { field: "c103e_assure", equals: "有確信" } },
                { id: "c103e_org", label: "外部查證機構名稱", type: "text", required: true, hint: "外部查證機構名稱", visibleWhen: { field: "c103e_assure", equals: "有確信" } },
                { id: "c103e_std", label: "保證或確信標準", type: "textarea", required: true, rows: 2, hint: "保證／確信標準", visibleWhen: { field: "c103e_assure", equals: "有確信" } },
                { id: "c103e_level", label: "保證或確信類型及等級", type: "text", required: true, hint: "保證／確信類型及等級", visibleWhen: { field: "c103e_assure", equals: "有確信" } }
              ]
            }]
          },
          {
            code: "1.03.6",
            title: "永續報告之責任單位",
            showHeading: true,
            clusters: [{
              group: "practice",
              handbookItem: "永續報告之責任單位",
              prose: [
                ["若對本報告書內容有疑義，可透過以下管道聯繫："],
                ["聯絡單位：", { field: "c103f_unit" }],
                ["聯絡窗口：", { field: "c103f_person" }],
                ["電話：", { field: "c103f_phone" }],
                ["電子信箱：", { field: "c103f_email" }],
                ["公司 ESG 專區網站：", { field: "c103f_web" }],
                ["公司地址：", { field: "c103f_addr" }]
              ],
              fields: [
                { id: "c103f_unit", label: "聯絡單位", type: "text", required: true, hint: "XXXX" },
                { id: "c103f_person", label: "聯絡窗口", type: "text", required: true, hint: "XXXX" },
                { id: "c103f_phone", label: "聯絡電話", type: "text", required: true, hint: "XXXX" },
                { id: "c103f_email", label: "聯絡電子信箱", type: "text", required: true, hint: "XXXX" },
                { id: "c103f_web", label: "公司 ESG 專區網站", type: "text", required: true, hint: "XXXX" },
                { id: "c103f_addr", label: "公司地址", type: "text", required: true, hint: "XXXX" }
              ]
            }]
          }
        ]
      }
    ]
  }
];
