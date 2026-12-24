/* 第 5 章社會面。欄位依手冊模板整理，不預填參考範例。人數、比例與比率請自己填。 */
window.ESG_CH5 = [
  {
    id: "ch5",
    number: "5",
    title: "社會面",
    sections: [
      {
        id: "s501",
        code: "5.01",
        title: "人力發展",
        intro: "人權、人力結構、多元平等、福利、團體協約與人才培育。人數與比例請自己填，工具不會加總或相除。",
        parts: [
          {
            code: "5.01.1",
            title: "人權政策與承諾",
            showHeading: true,
            clusters: [{
              group: "policy",
              handbookItem: "人權政策與承諾",
              prose: [
                ["本公司參考", { field: "c501a_intl" }, "等國際人權公約，制定", { field: "c501a_policy" }, "等各項人權政策，以保障員工與利害關係人之基本權利。"],
                ["本公司人權承諾適用於", { field: "c501a_scope" }, "。"],
                ["為提升所有同仁對人權保護的意識，本公司", { field: "c501a_cycle" }, "辦理人權保護相關教育訓練，並擴及所有商業夥伴，以降低人權事件的發生頻率。", { year: 0 }, "年共", { field: "c501a_people" }, "人次參與課程，總訓練時數達", { field: "c501a_hours" }, "小時；此外，本公司也將人權政策納入供應商管理及新進同仁簽署文件，以確保政策落實。"],
                ["為確保的人權承諾的全面落實，本公司同時制定了", { field: "c501a_appeal" }, "。明確定義申訴流程及處理程序，針對員工可能面臨的人權事件，提出相應的減緩及補償措施。", { year: 0 }, "年人權事件情形：", { field: "c501a_case" }, "。"],
                ["各項政策皆公開揭露於", { field: "c501a_public" }, "中。"]
              ],
              fields: [
                { id: "c501a_intl", label: "國際人權相關規範", type: "textarea", required: true, rows: 3, hint: "國際人權相關規範，如聯合國世界人權宣言、聯合國商業人權規範、聯合國全球盟約、國際勞工組織工作基本原則與權利宣言" },
                { id: "c501a_policy", label: "公司內部人權相關政策與承諾", type: "textarea", required: true, rows: 3, hint: "公司內部人權相關政策與承諾" },
                { id: "c501a_scope", label: "人權承諾適用範疇", type: "textarea", required: true, rows: 2, hint: "承諾適用範疇，如本公司及子公司所有員工" },
                { id: "c501a_cycle", label: "人權教育訓練頻率", type: "select", required: true, options: ["每季", "半年", "年"], hint: "每季/半年/年" },
                { id: "c501a_people", label: "人權訓練參與人次", type: "number", required: true, unit: "人次", hint: "XXX" },
                { id: "c501a_hours", label: "人權訓練總時數", type: "number", required: true, unit: "小時", hint: "XXX" },
                { id: "c501a_appeal", label: "人權議題申訴辦法", type: "text", required: true, hint: "訂定人權議題申訴流程之辦法，如不法侵害通報管理辦法" },
                { id: "c501a_case", label: "人權侵害事件情形", type: "textarea", required: true, rows: 2, hint: "報告年度人權侵害事件情形。沒有請寫明。" },
                { id: "c501a_public", label: "人權政策公開平台", type: "text", required: true, hint: "公開資訊平台，如公司官方網站以及永續報告書" },
                { id: "c501a_top", label: "人權政策最高決策單位", type: "text", required: true, hint: "如董事會、永續發展委員會、人力資源部等" },
                { id: "c501a_watch", label: "人權政策監督單位", type: "text", required: true, hint: "監督單位" },
                { id: "c501a_review", label: "人權政策審核頻率", type: "text", required: true, hint: "如每季、每年、每半年" },
                { id: "c501a_who", label: "人權政策適用對象", type: "textarea", required: true, rows: 2, hint: "所有員工、客戶、供應商、承攬商、妊娠與分娩後女性員工" },
                { id: "c501a_check", label: "人權調查或溝通機制", type: "textarea", required: true, rows: 3, hint: "請條列案件調查或溝通機制，如：內部稽核(每年一次)、員工意見調查、性騷擾申訴處理委員會、供應商稽核等" },
                { id: "c501a_remedy", label: "人權減緩與補償措施", type: "textarea", required: true, rows: 3, hint: "請條列權益受損人員提供之補償措施" },
                { id: "c501a_link", label: "人權政策承諾連結或未公開原因", type: "textarea", required: true, rows: 2, hint: "請放上人權政策連結。如果政策承諾沒有公開，請說明未公開原因" }
              ]
            }]
          },
          {
            code: "5.01.2.1",
            title: "員工結構",
            showHeading: true,
            clusters: [{
              group: "data",
              handbookItem: "員工組成",
              prose: [
                ["截至", { year: 0 }, "年底止，本公司全體員工共計", { field: "c501b_n" }, "人，男女性占比分別為", { field: "c501b_malePct" }, "%及", { field: "c501b_femalePct" }, "%，而女性主管占所有管理職員之占比為", { field: "c501b_mgrPct" }, "%。本公司近二年聘雇人力變化：", { field: "c501b_change" }, "。"],
                ["定義說明：", { field: "c501b_def" }],
                ["無時數保證員工：", { field: "c501b_oncall" }]
              ],
              fields: [
                { id: "c501b_n", label: "全體員工總人數", type: "number", required: true, unit: "人", hint: "XX" },
                { id: "c501b_malePct", label: "男性員工占比", type: "number", required: true, unit: "%", hint: "XX。請自己填。" },
                { id: "c501b_femalePct", label: "女性員工占比", type: "number", required: true, unit: "%", hint: "XX。請自己填。" },
                { id: "c501b_mgrPct", label: "管理職女性主管占比", type: "number", required: true, unit: "%", hint: "管理職女性主管占比。請自己填。" },
                { id: "c501b_change", label: "近二年聘雇人力變化", type: "textarea", required: true, rows: 2, hint: "本公司近二年聘雇人力並無重大變化。若近二年有重大變化，請說明變化原因" },
                { id: "c501b_def", label: "員工類型定義說明", type: "textarea", required: true, rows: 3, hint: "若定義有異，請自行調整之。全職員工、兼職員工、正職員工、臨時員工、無時數保證員工" },
                { id: "c501b_oncall", label: "無時數保證員工說明", type: "textarea", required: true, rows: 2, hint: "本公司未聘任非保證時數員工。若有聘任非保證時數員工，簡要說明工作內容及性質" },
                {
                  id: "t501_emp",
                  label: "員工結構",
                  type: "table",
                  caption: "單位：人。總人數請自己填，不會加總。",
                  columns: [
                    { id: "full", label: "全職員工" },
                    { id: "part", label: "兼職員工" },
                    { id: "perm", label: "正職員工" },
                    { id: "temp", label: "臨時員工" },
                    { id: "all", label: "全體員工" }
                  ],
                  rows: [
                    { id: "male", label: "男性", required: true },
                    { id: "female", label: "女性", required: true },
                    { id: "other", label: "其他(由員工自行認定)", required: true },
                    { id: "total", label: "總人數", required: true }
                  ]
                },
                {
                  id: "r501_region",
                  label: "各地區工作者人數",
                  type: "repeater",
                  addLabel: "新增一個地區",
                  itemTitle: "地區",
                  fields: [
                    { id: "place", label: "地區", type: "text", required: true },
                    { id: "full", label: "全職員工", type: "text", required: true },
                    { id: "part", label: "兼職員工", type: "text", required: true },
                    { id: "perm", label: "正職員工", type: "text", required: true },
                    { id: "temp", label: "臨時員工", type: "text", required: true },
                    { id: "all", label: "全體員工", type: "text", required: true }
                  ]
                }
              ]
            }]
          },
          {
            code: "5.01.2.2",
            title: "非員工結構",
            showHeading: true,
            clusters: [{
              group: "data",
              handbookItem: "非員工組成",
              prose: [
                ["本公司部分事務係委由派遣公司或承包商負責，例如", { field: "c501c_work" }, "等。本公司近二年非員工工作者人數變化：", { field: "c501c_change" }, "。"]
              ],
              fields: [
                { id: "c501c_work", label: "派遣或承包商負責事務", type: "textarea", required: true, rows: 2, hint: "派遣公司或承包商負責之事務，如辦公室及廠區保全、清潔人員、員工餐廳承包商、員工宿舍管理員、交通司機" },
                { id: "c501c_change", label: "近二年非員工工作者變化", type: "textarea", required: true, rows: 2, hint: "本公司近二年非員工工作者人數並無重大變化。若近二年有重大變化，請說明變化原因" },
                {
                  id: "t501_non",
                  label: "非員工組成",
                  type: "table",
                  caption: "單位：人。總人數請自己填，不會加總。",
                  columns: [
                    { id: "coop", label: "協力人員" },
                    { id: "dispatch", label: "派遣人員" }
                  ],
                  rows: [
                    { id: "male", label: "非員工男性", required: true },
                    { id: "female", label: "非員工女性", required: true },
                    { id: "other", label: "非員工其他", required: true },
                    { id: "total", label: "非員工總人數", required: true }
                  ]
                }
              ]
            }]
          },
          {
            code: "5.01.3",
            title: "員工多元包容及平等",
            showHeading: true,
            clusters: [{
              group: "data",
              handbookItem: "員工多元包容及平等",
              prose: [
                ["本公司尊重少數族群與差異化需求，", { year: 0 }, "年共進用身障員工", { field: "c501d_dis" }, "人，占全體員工的", { field: "c501d_disPct" }, "%；並提供", { field: "c501d_indig" }, "名原住民員工", { field: "c501d_indigLeave" }, "，鼓勵員工體現多元文化。在業務人員的招募方面，", { field: "c501d_hire" }, "。"],
                ["為落實性別平等的願景，本公司制定女性員工及主管占比目標，", { field: "c501d_goalYear" }, "任職於本公司之女性員工占全體員工比例應不低於", { field: "c501d_goalEmp" }, "%，女性各階主管職總人數占所有管理職人數應不低於", { field: "c501d_goalMgr" }, "%。", { year: 0 }, "年女性員工占比為", { field: "c501d_empPct" }, "%，較前一年提升", { field: "c501d_empUp" }, "%，女性主管於所有管理職占比為", { field: "c501d_mgrPct" }, "%，較前一年提升", { field: "c501d_mgrUp" }, "%。"],
                ["本公司職員流動情形，", { year: 0 }, "年總人數呈現", { field: "c501d_trend" }, "。員工新進率為", { field: "c501d_inRate" }, "%，員工離職率則為", { field: "c501d_outRate" }, "%；與過去 2 年水準無明顯差異。"],
                ["高階管理階層定義：", { field: "c501d_seniorDef" }],
                ["本公司在", { field: "c501d_country" }, "，薪資水準均高於當地法定基本薪資", { field: "c501d_wageX" }, "倍，並且堅持性別薪酬平等，以確保薪水不因性別而異。"],
                [{ year: 0 }, "年歧視與不對等行為處理情形：", { field: "c501d_disc" }]
              ],
              fields: [
                { id: "c501d_dis", label: "身障員工人數", type: "number", required: true, unit: "人", hint: "XX" },
                { id: "c501d_disPct", label: "身障員工占比", type: "number", required: true, unit: "%", hint: "XX。請自己填。" },
                { id: "c501d_indig", label: "原住民員工人數", type: "number", required: true, unit: "名", hint: "XX" },
                { id: "c501d_indigLeave", label: "原住民員工特殊假別", type: "text", required: true, hint: "原住民員工特殊假別，如祭儀假" },
                { id: "c501d_hire", label: "人才招募策略", type: "textarea", required: true, rows: 2, hint: "人才招募策略，如鼓勵二度就業婦女及退休族群加入" },
                { id: "c501d_goalYear", label: "女性占比目標年度", type: "text", required: true, hint: "目標年度" },
                { id: "c501d_goalEmp", label: "女性員工占比目標", type: "number", required: true, unit: "%", hint: "XX" },
                { id: "c501d_goalMgr", label: "女性主管占比目標", type: "number", required: true, unit: "%", hint: "XX" },
                { id: "c501d_empPct", label: "本年度女性員工占比", type: "number", required: true, unit: "%", hint: "XX" },
                { id: "c501d_empUp", label: "女性員工占比較前年提升", type: "number", required: true, unit: "%", hint: "XX。請自己填。" },
                { id: "c501d_mgrPct", label: "本年度女性主管占比", type: "number", required: true, unit: "%", hint: "管理職女性主管占比" },
                { id: "c501d_mgrUp", label: "女性主管占比較前年提升", type: "number", required: true, unit: "%", hint: "XX。請自己填。" },
                { id: "c501d_trend", label: "人員流動發展趨勢", type: "text", required: true, hint: "人員流動發展趨勢" },
                { id: "c501d_inRate", label: "員工新進率", type: "number", required: true, unit: "%", hint: "XX" },
                { id: "c501d_outRate", label: "員工離職率", type: "number", required: true, unit: "%", hint: "XX" },
                { id: "c501d_seniorDef", label: "高階管理階層定義", type: "text", required: true, hint: "XX 級以上主管" },
                { id: "c501d_country", label: "公司營運國家", type: "text", required: true, hint: "公司營運國家" },
                { id: "c501d_wageX", label: "高於法定薪資之倍數", type: "number", required: true, hint: "高於法定薪資之倍數" },
                { id: "c501d_disc", label: "歧視與不對等行為處理情形", type: "textarea", required: true, rows: 3, hint: "報告年度歧視與不對等行為處理情形" },
                {
                  id: "t501_turn",
                  label: "新進與離職員工資訊",
                  type: "table",
                  columns: [
                    { id: "inN", label: "新進員工(人)" },
                    { id: "inPct", label: "新進占全體員工百分比(%)" },
                    { id: "outN", label: "離職員工(人)" },
                    { id: "outPct", label: "離職占全體員工百分比(%)" }
                  ],
                  tableNote: "人數與百分比請自己填，不會計算。",
                  rows: [
                    { id: "male", label: "新進離職－男性", required: true },
                    { id: "female", label: "新進離職－女性", required: true },
                    { id: "a30", label: "新進離職－30 歲(含)以下", required: true },
                    { id: "a50", label: "新進離職－30-50 歲", required: true },
                    { id: "a51", label: "新進離職－50 歲(含)以上", required: true },
                    { id: "tw", label: "新進離職－臺灣", required: true },
                    { id: "eu", label: "新進離職－歐洲", required: true },
                    { id: "am", label: "新進離職－美洲", required: true },
                    { id: "asia", label: "新進離職－亞洲(不含臺灣)", required: true }
                  ]
                },
                {
                  id: "t501_div",
                  label: "員工多元化",
                  type: "table",
                  columns: [
                    { id: "n", label: "員工(人數)" },
                    { id: "pct", label: "占全體員工百分比(%)" }
                  ],
                  tableNote: "人數與百分比請自己填，不會計算。",
                  rows: [
                    { id: "male", label: "多元化－男性", required: true },
                    { id: "female", label: "多元化－女性", required: true },
                    { id: "other", label: "多元化－其他(由員工自行認定)", required: true },
                    { id: "a30", label: "多元化－30 歲(含)以下", required: true },
                    { id: "a50", label: "多元化－30-50 歲", required: true },
                    { id: "a51", label: "多元化－50 歲(含)以上", required: true },
                    { id: "indig", label: "多元化－原住民", required: true },
                    { id: "dis", label: "多元化－身心障礙", required: true }
                  ]
                },
                {
                  id: "t501_local",
                  label: "雇用當地居民為高階管理階層的比例",
                  type: "table",
                  columns: [{ id: "n", label: "人數或比例" }],
                  tableNote: "比例請自己填，不會相除。",
                  rows: [
                    { id: "senior", label: "高階主管人數", required: true },
                    { id: "local", label: "高階主管為當地人人數", required: true },
                    { id: "pct", label: "當地高階主管比例", unit: "%", required: true }
                  ]
                },
                {
                  id: "r501_wage",
                  label: "基層人員標準薪資與當地最低薪資比率",
                  type: "repeater",
                  addLabel: "新增一個國別",
                  itemTitle: "國別",
                  fields: [
                    { id: "country", label: "國別", type: "text", required: true },
                    { id: "male", label: "男性比率", type: "text", required: true },
                    { id: "female", label: "女性比率", type: "text", required: true }
                  ]
                },
                {
                  id: "t501_pay",
                  label: "非經理人全時員工薪資",
                  type: "table",
                  caption: "單位：新台幣仟元。平均數與變動請自己填，不會計算。",
                  yearOffsets: [0, -1],
                  tableNote: "變動情形請另填下方說明。",
                  rows: [
                    { id: "sum", label: "非經理人之全時員工薪資總額（A）", required: true },
                    { id: "n", label: "非經理人全時員工人數（B）", required: true },
                    { id: "avg", label: "非經理人之全時員工薪資平均數", required: true },
                    { id: "med", label: "非經理人之全時員工薪資中位數", required: true }
                  ]
                },
                { id: "c501d_payChange", label: "非經理人薪資變動情形", type: "textarea", required: true, rows: 2, hint: "變動情形（%）。請自己填。" }
              ]
            }]
          },
          {
            code: "5.01.4",
            title: "員工權益及福利",
            showHeading: true,
            clusters: [{
              group: "practice",
              handbookItem: "員工權益及福利",
              prose: [
                ["本公司相信員工是企業永續經營的核心關鍵，致力於構建一個安居樂業、人才卓越、多元包容、安全健康的工作環境。為達前述願景，本公司並設置", { field: "c501e_unit" }, "，精心策劃各類活動及精進公司各項福利設施，以使員工愉悅無憂地工作，提振員工工作士氣，增進對公司的歸屬感，實工作與生活的和諧。相關福利說明如下："],
                [{ field: "c501e_benefit" }],
                ["本公司鼓勵員工育兒，響應國家生育政策，在員工福利制度上規劃優於產業的福利措施，包括", { field: "c501e_child" }, "。"],
                ["同時，本公司提供適用於", { field: "c501e_who" }, "的育嬰留職停薪制度。", { year: 0 }, "年符合育嬰留停資格的男性員工有", { field: "c501e_male" }, "位、女性員工則有", { field: "c501e_female" }, "位，其中有", { field: "c501e_apply" }, "位員工申請育嬰留停。"],
                ["員工意見調查與改善：", { field: "c501e_survey" }],
                ["經營成果與員工薪酬連結：", { field: "c501e_link" }]
              ],
              fields: [
                { id: "c501e_unit", label: "福利相關單位名稱", type: "text", required: true, hint: "相關單位名稱，如職工福利委員會" },
                { id: "c501e_benefit", label: "福利項目與內容", type: "textarea", required: true, rows: 4, hint: "請依實際狀況填寫福利項目與內容，例如：保險制度、育嬰假、員工持股、社團、健康檢查...等" },
                { id: "c501e_child", label: "育兒相關福利措施", type: "textarea", required: true, rows: 2, hint: "育兒相關福利措施，如育兒津貼、教育補助等" },
                { id: "c501e_who", label: "育嬰留職停薪適用對象", type: "text", required: true, hint: "育嬰留職停薪適用對象" },
                { id: "c501e_male", label: "符合育嬰留停資格男性人數", type: "number", required: true, unit: "位", hint: "XX" },
                { id: "c501e_female", label: "符合育嬰留停資格女性人數", type: "number", required: true, unit: "位", hint: "XX" },
                { id: "c501e_apply", label: "申請育嬰留停人數", type: "number", required: true, unit: "位", hint: "X" },
                { id: "c501e_survey", label: "員工意見調查及改善", type: "textarea", required: true, rows: 3, hint: "本期員工意見調查報告及核定改善計畫" },
                { id: "c501e_link", label: "經營成果與員工薪酬連結", type: "textarea", required: true, rows: 3, hint: "獎酬辦法、獲利與分配依據及核准紀錄" },
                {
                  id: "t501_parent",
                  label: "育嬰假的復職與留任情形",
                  type: "table",
                  columns: [
                    { id: "male", label: "男性" },
                    { id: "female", label: "女性" },
                    { id: "all", label: "合計" }
                  ],
                  tableNote: "復職率與留任率請自己填，不會相除。合計也不會加總。",
                  rows: [
                    { id: "eligible", label: "當年度符合申請育嬰留職停薪人數", required: true },
                    { id: "applied", label: "當年度申請留職停薪人數", required: true },
                    { id: "should", label: "育嬰留職停薪原應復職人數(A)", required: true },
                    { id: "back", label: "育嬰留職停薪原應復職且復職人數(B)", required: true },
                    { id: "backRate", label: "復職率(B/A)", unit: "%", required: true },
                    { id: "priorBack", label: "前一年度育嬰留職停薪應復職且復職人數(C)", required: true },
                    { id: "stay", label: "育嬰留職停薪復職後工作超過 12 個月人數(D)", required: true },
                    { id: "stayRate", label: "留任率(D/C)", unit: "%", required: true }
                  ]
                },
                {
                  id: "t501_gap",
                  label: "各職級男女員工平均年度薪酬差異比率",
                  type: "table",
                  columns: [
                    { id: "pay", label: "年度薪酬(女：男)" },
                    { id: "base", label: "基本薪資(女：男)" }
                  ],
                  tableNote: "比率請自己填，不會計算。",
                  rows: [
                    { id: "mgrTw", label: "主管(臺灣)", required: true },
                    { id: "staffTw", label: "非主管(臺灣)", required: true },
                    { id: "mgrOut", label: "主管(非臺灣)", required: true },
                    { id: "staffOut", label: "非主管(非臺灣)", required: true }
                  ]
                }
              ]
            }]
          },
          {
            code: "5.01.5",
            title: "團體協約",
            showHeading: true,
            clusters: [{
              group: "practice",
              handbookItem: "團體協約",
              variants: [
                { when: { field: "c501f_cba", equals: "已簽訂團體協約" }, prose: [[
                  "本公司於", { field: "c501f_year" }, "年成立工會，除", { field: "c501f_rank" },
                  "職級以上人員外均可加入工會成為會員，工會與公司簽有團體協約，訂定工作規則與勞動條件，協約有效期為",
                  { field: "c501f_term" }, "年，每期屆滿前", { field: "c501f_notice" }, "個月由工會及公司代表協商續約或另訂新約。",
                  { year: 0 }, "年加入工會的員工占比為", { field: "c501f_pct" }, "%，加入工會之員工皆享團體協約保障。",
                  { field: "c501f_cover" }
                ]] },
                { when: { field: "c501f_cba", equals: "未簽訂團體協約" }, prose: [["團體協約省略說明：", { field: "c501f_omit" }]] },
                { default: true, prose: [["團體協約情形：", { field: "c501f_cba" }]] }
              ],
              fields: [
                { id: "c501f_cba", label: "團體協約情形", type: "select", required: true, options: ["已簽訂團體協約", "未簽訂團體協約"], hint: "已簽訂團體協約／未簽訂團體協約" },
                { id: "c501f_year", label: "工會成立年", type: "number", required: true, unit: "年", hint: "XXXX", visibleWhen: { field: "c501f_cba", equals: "已簽訂團體協約" } },
                { id: "c501f_rank", label: "不可加入工會之職級", type: "text", required: true, hint: "XX", visibleWhen: { field: "c501f_cba", equals: "已簽訂團體協約" } },
                { id: "c501f_term", label: "團體協約有效期", type: "number", required: true, unit: "年", hint: "XX", visibleWhen: { field: "c501f_cba", equals: "已簽訂團體協約" } },
                { id: "c501f_notice", label: "團體協約續約協商提前月數", type: "number", required: true, unit: "個月", hint: "XX", visibleWhen: { field: "c501f_cba", equals: "已簽訂團體協約" } },
                { id: "c501f_pct", label: "加入工會員工占比", type: "number", required: true, unit: "%", hint: "XX。請自己填。", visibleWhen: { field: "c501f_cba", equals: "已簽訂團體協約" } },
                { id: "c501f_cover", label: "團體協約涵蓋說明", type: "textarea", required: true, rows: 3, hint: "建議揭露團體協約涵蓋員工人數比例，若員工加入工會比例非 100%，請說明公司是否根據其他團體協約決定員工的工作條件和僱用條件。", visibleWhen: { field: "c501f_cba", equals: "已簽訂團體協約" } },
                { id: "c501f_omit", label: "未簽訂團體協約說明", type: "textarea", required: true, rows: 3, hint: "未成立工會，或已成立公會但未簽訂團體協約者：提供省略理由和說明(含揭露未能簽訂團體協約之原因)。", visibleWhen: { field: "c501f_cba", equals: "未簽訂團體協約" } }
              ]
            }]
          },
          {
            code: "5.01.6",
            title: "人才培育與發展",
            showHeading: true,
            clusters: [
              {
                group: "practice",
                handbookItem: "績效考核",
                prose: [
                  ["績效評核不僅是管理層調整員工薪資的重要依據，更是實現公司打造卓越職涯發展環境和支持員工達成個人目標的重要工具。本公司對於績效優異的員工，公司將提供晉升機會，鼓勵他們不僅展現個人才能，更希望他們能擔負起帶領團隊提升績效的責任，發揮更大的影響力。"],
                  ["根據公司內部的「員工考核辦法」，本公司每", { field: "c501g_cycle" }, "進行一次績效評核，每年共計", { field: "c501g_times" }, "次。這些評核適用於", { field: "c501g_who" }, "。在每次評核中，公司會與員工深入討論目標的執行情況，並以具體行為案例檢視與改進員工行為，確保符合公司願景的期待。", { year: 0 }, "年度績效考核覆蓋率達", { field: "c501g_cover" }, "%。"],
                  ["未達 100% 時的分性別及員工類別比例：", { field: "c501g_detail" }]
                ],
                fields: [
                  { id: "c501g_cycle", label: "績效評核頻率", type: "select", required: true, options: ["季", "半年", "年"], hint: "季/半年/年" },
                  { id: "c501g_times", label: "每年績效評核次數", type: "number", required: true, unit: "次", hint: "XX" },
                  { id: "c501g_who", label: "績效評核適用對象", type: "textarea", required: true, rows: 2, hint: "評核適用對象，如試用期結束的新進員工和現有員工" },
                  { id: "c501g_cover", label: "績效考核覆蓋率", type: "number", required: true, unit: "%", hint: "XX。請自己填。" },
                  { id: "c501g_detail", label: "績效考核分性別及類別比例", type: "textarea", required: false, rows: 2, hint: "未達 100%者請依員工性別及員工類別揭露績效考核比例。已達 100% 可留空。" }
                ]
              },
              {
                group: "data",
                handbookItem: "教育訓練",
                prose: [[
                  "本公司提供員工職涯成長所需培訓，", { year: 0 }, "年主管層級每人平均受訓時數為",
                  { field: "c501g_mgrHrs" }, "小時，較去年增加", { field: "c501g_mgrUp" },
                  "小時；非主管部分，每人平均受訓時數為", { field: "c501g_staffHrs" },
                  "小時，較前一年", { field: "c501g_staffChg" }, "，本公司期盼由主管們營造鼓勵學習精進的工作氛圍，同時鼓勵所帶領的同仁受訓與教育，以提升公司整體學習氛圍，共同向上。"
                ]],
                fields: [
                  { id: "c501g_mgrHrs", label: "主管平均受訓時數", type: "number", required: true, unit: "小時", hint: "XX。請自己填。" },
                  { id: "c501g_mgrUp", label: "主管平均受訓時數較去年增加", type: "number", required: true, unit: "小時", hint: "XX。請自己填。" },
                  { id: "c501g_staffHrs", label: "非主管平均受訓時數", type: "number", required: true, unit: "小時", hint: "XX。請自己填。" },
                  { id: "c501g_staffChg", label: "非主管受訓時數變化幅度", type: "text", required: true, hint: "時數變化幅度" },
                  {
                    id: "t501_train",
                    label: "員工教育訓練平均時數",
                    type: "table",
                    columns: [
                      { id: "mgr", label: "主管" },
                      { id: "staff", label: "非主管" }
                    ],
                    caption: "單位：小時。合計請自己填，不會平均。",
                    rows: [
                      { id: "male", label: "訓練平均時數－男性", required: true },
                      { id: "female", label: "訓練平均時數－女性", required: true },
                      { id: "all", label: "訓練平均時數－合計", required: true }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      {
        id: "s502",
        code: "5.02",
        title: "職業安全及衛生",
        intro: "職安衛政策與職業傷害。人數、占比與比率請自己填，工具不會用總工時計算。",
        parts: [
          {
            code: "5.02.1",
            title: "職業安全及衛生政策",
            showHeading: true,
            clusters: [{
              group: "policy",
              handbookItem: "職業安全及衛生政策",
              prose: [
                ["本公司依職業安全衛生法規定，建立實施職業安全衛生管理系統、提供安全和健康的工作條件、遵守職安衛法令和相關要求、消除危害和降低職安衛風險、推動工作者職安衛諮商和參與。本公司各營運據點的職業安全衛生人員依照", { field: "c502a_std" }, "標準進行管理，且管理系統涵蓋適用於", { field: "c502a_sites" }, "，涵蓋的工作者包含員工（", { field: "c502a_empN" }, "人，占比", { field: "c502a_empPct" }, "%）、非員工工作者（", { field: "c502a_nonN" }, "人，占比", { field: "c502a_nonPct" }, "%）、供應商及承攬商（", { field: "c502a_supN" }, "人，占比", { field: "c502a_supPct" }, "%）等利害關係人。"],
                ["本公司各生產據點在每", { field: "c502a_cycle" }, "進行外部稽核前，會先執行內部稽核，以自我檢視環安衛的執行成效，透過管理循環來落實各項工作計畫，達成持續改善並減少職業災害的目標，並於", { field: "c502a_certWhen" }, "取得", { field: "c502a_cert" }, "認證，認證範圍包括", { field: "c502a_certScope" }, "，內部稽核比例", { field: "c502a_inPct" }, "%，外部稽核比例", { field: "c502a_outPct" }, "%。"],
                ["排除工作者說明：", { field: "c502a_exclude" }],
                ["本公司設有", { field: "c502a_rule" }, "規範，並由", { field: "c502a_owner" }, "每", { field: "c502a_riskCycle" }, "進行例行性風險評估，如有作業流程改變、法規的變動、危害及職安衛風險的知識及資訊之改變、新知識與技術等變動原因時，則需進行非例行性評估。為因應這些風險，本公司採取", { field: "c502a_ctrl" }, "。此外，為進一步提升職場安全，本公司建立完整的事故調查流程，確保每一個事件都能被妥善處理並改善，調查流程包括：", { field: "c502a_invest" }, "。"],
                ["在", { field: "c502a_trainName" }, "中，公司強調員工在安全衛生方面的義務以及自我保護的重要性。本公司遵守職業安全衛生相關法規，並告知所有員工在工作期間如發現有立即發生危險之虞的情況，除立即通報外，亦可自行退避至安全場所。", { year: 0 }, "年，公司無員工因通報安全疑慮或因安全疑慮自行退避至安全場所而受到懲處的記錄。"],
                ["本公司依據職業安全衛生管理辦法規定設置", { field: "c502a_committee" }, "，委員會共計", { field: "c502a_seats" }, "名委員，由", { field: "c502a_staff" }, "與相關部門主管及勞工代表共同組成，其中勞工代表人數計", { field: "c502a_labor" }, "人。公司每", { field: "c502a_meetCycle" }, "定期召開職業安全衛生委員會議", { field: "c502a_meetN" }, "次。"],
                [{ year: 0 }, "年總受訓人數共", { field: "c502a_trainN" }, "人次，每人受訓時數至少", { field: "c502a_trainMin" }, "小時，所有工作者總受訓時數為", { field: "c502a_trainHrs" }, "小時。本年度重視", { field: "c502a_focus" }, "，故加強該類知識傳達，有效減少", { field: "c502a_reduce" }, "事件發生。"],
                ["職業健康服務與健康促進：", { field: "c502a_health" }],
                ["本公司視承攬商為重要的工作夥伴，為確保承攬商人員的工作安全，各生產據點除依據職業安全衛生相關法令規定實施危害告知及監督外，並推動各項管理機制。同時將", { field: "c502a_check" }, "進行安全檢查，並將發現的缺失通報給", { field: "c502a_notify" }, "，促使其進行安全改進。"]
              ],
              fields: [
                { id: "c502a_std", label: "職安衛管理系統標準", type: "text", required: true, hint: "ISO 45001 或同等級的國際" },
                { id: "c502a_sites", label: "職安衛管理系統適用據點", type: "textarea", required: true, rows: 2, hint: "管理系統適用據點" },
                { id: "c502a_empN", label: "職安系統涵蓋員工人數", type: "number", required: true, unit: "人", hint: "XXXX" },
                { id: "c502a_empPct", label: "職安系統涵蓋員工占比", type: "number", required: true, unit: "%", hint: "XX。請自己填。" },
                { id: "c502a_nonN", label: "職安系統涵蓋非員工工作者人數", type: "number", required: true, unit: "人", hint: "XXXX" },
                { id: "c502a_nonPct", label: "職安系統涵蓋非員工占比", type: "number", required: true, unit: "%", hint: "XX。請自己填。" },
                { id: "c502a_supN", label: "職安系統涵蓋供應商及承攬商人數", type: "number", required: true, unit: "人", hint: "XXXX" },
                { id: "c502a_supPct", label: "職安系統涵蓋供應商及承攬商占比", type: "number", required: true, unit: "%", hint: "XX。請自己填。" },
                { id: "c502a_cycle", label: "職安外部稽核頻率", type: "select", required: true, options: ["季", "半年", "年"], hint: "季/半年/年" },
                { id: "c502a_certWhen", label: "職安認證取得年月", type: "text", required: true, hint: "XX 年 XX 月" },
                { id: "c502a_cert", label: "職安認證名稱", type: "text", required: true, hint: "ISO 45001" },
                { id: "c502a_certScope", label: "職安認證範圍", type: "textarea", required: true, rows: 2, hint: "認證範圍" },
                { id: "c502a_inPct", label: "職安內部稽核比例", type: "number", required: true, unit: "%", hint: "XX" },
                { id: "c502a_outPct", label: "職安外部稽核比例", type: "number", required: true, unit: "%", hint: "XX" },
                { id: "c502a_exclude", label: "職安系統排除工作者說明", type: "textarea", required: false, rows: 2, hint: "如有排除任何工作者，請說明其原因。沒有排除可留空。" },
                { id: "c502a_rule", label: "職業安全衛生管理相關政策或辦法", type: "text", required: true, hint: "職業安全衛生管理相關政策或辦法" },
                { id: "c502a_owner", label: "職業安全衛生負責單位", type: "text", required: true, hint: "職業安全衛生負責單位" },
                { id: "c502a_riskCycle", label: "職安例行風險評估頻率", type: "select", required: true, options: ["季", "半年", "年"], hint: "季/半年/年" },
                { id: "c502a_ctrl", label: "職安風險管控措施", type: "textarea", required: true, rows: 2, hint: "職業安全衛生風險管控措施，如風險減緩會議、環境監測等" },
                { id: "c502a_invest", label: "職業安全事故調查流程", type: "textarea", required: true, rows: 3, hint: "發生職業安全事故調查流程" },
                { id: "c502a_trainName", label: "職業安全衛生相關教育訓練名稱", type: "text", required: true, hint: "職業安全衛生相關教育訓練" },
                { id: "c502a_committee", label: "職業安全衛生相關委員會名稱", type: "text", required: true, hint: "職業安全衛生相關委員會名稱" },
                { id: "c502a_seats", label: "職安委員會委員人數", type: "number", required: true, unit: "名", hint: "XX" },
                { id: "c502a_staff", label: "職安委員會組成之職業安全衛生人員", type: "text", required: true, hint: "職業安全衛生人員" },
                { id: "c502a_labor", label: "職安委員會勞工代表人數", type: "number", required: true, unit: "人", hint: "XX" },
                { id: "c502a_meetCycle", label: "職安委員會議頻率", type: "select", required: true, options: ["季", "半年", "年"], hint: "季/半年/年" },
                { id: "c502a_meetN", label: "職安委員會議次數", type: "number", required: true, unit: "次", hint: "XX" },
                { id: "c502a_trainN", label: "職安訓練總受訓人次", type: "number", required: true, unit: "人次", hint: "XX" },
                { id: "c502a_trainMin", label: "職安訓練每人至少時數", type: "number", required: true, unit: "小時", hint: "XX" },
                { id: "c502a_trainHrs", label: "職安訓練總受訓時數", type: "number", required: true, unit: "小時", hint: "XX" },
                { id: "c502a_focus", label: "本年度職安訓練重點", type: "text", required: true, hint: "例如：防火演練" },
                { id: "c502a_reduce", label: "職安訓練欲減少之事件", type: "text", required: true, hint: "XXX" },
                { id: "c502a_health", label: "職業健康服務與健康促進", type: "textarea", required: true, rows: 4, hint: "請根據公司實際情況撰寫，且建議補充量化資訊，例如舉辦活動類型、舉辦次數、參與人次等" },
                { id: "c502a_check", label: "承攬商安全檢查頻率", type: "text", required: true, hint: "不定期" },
                { id: "c502a_notify", label: "承攬商缺失通報對象", type: "text", required: true, hint: "發包單位或承辦人" }
              ]
            }]
          },
          {
            code: "5.02.2",
            title: "職業傷害",
            showHeading: true,
            clusters: [{
              group: "data",
              handbookItem: "職業傷害",
              prose: [
                ["本公司", { year: 0 }, "年度總工時為", { field: "c502b_hours" }, "小時，發生", { field: "c502b_n" }, "件職業傷害事件，導致", { field: "c502b_people" }, "人傷亡、占全體員工", { field: "c502b_pct" }, "%，職災事件類型主要為", { field: "c502b_type" }, "。專責單位皆已完成事故調查並檢討擬定改善措施，透過政策宣導與實施教育訓練，防止類似事故再發生。"],
                ["職業病部分，本公司由人事醫護人員、安衛、各部人員會同辦理工作者健康保護及促進事項，並規範承包商應對其員工實施健康檢查，自主控管其轄下施工人員，避免從事其不適宜作業，以降低職業病發生之機率。職業病由", { field: "c502b_judge" }, "認定，", { field: "c502b_disease" }, "。"],
                ["嚴重職業傷害定義：", { field: "c502b_severeDef" }],
                ["非員工工時紀錄說明：", { field: "c502b_nonNote" }]
              ],
              fields: [
                { id: "c502b_hours", label: "員工總工時", type: "number", required: true, unit: "小時", hint: "XXXXXXX" },
                { id: "c502b_n", label: "職業傷害事件件數", type: "number", required: true, unit: "件", hint: "XX" },
                { id: "c502b_people", label: "職業災害人數", type: "number", required: true, unit: "人", hint: "職業災害人數" },
                { id: "c502b_pct", label: "職業災害人數比率", type: "number", required: true, unit: "%", hint: "職業災害人數比率。請自己填。" },
                { id: "c502b_type", label: "職業災害類別", type: "textarea", required: true, rows: 2, hint: "職業災害類別" },
                { id: "c502b_judge", label: "職業病認定單位", type: "text", required: true, hint: "勞工局或職安署" },
                { id: "c502b_disease", label: "職業病說明", type: "textarea", required: true, rows: 3, hint: "請說明造成職業病之原因、人數比例及判斷依據/本年度無職業病死亡或未有經職業醫學科專科醫師判定確診職業病或工作相關疾病個案" },
                { id: "c502b_severeDef", label: "嚴重職業傷害定義", type: "textarea", required: true, rows: 2, hint: "嚴重的職業傷害定義為工作者無法恢復的其他傷害（如截肢）、或無法/難以於六個月內恢復至受傷前健康狀態的傷害（如併發性骨折）" },
                { id: "c502b_nonNote", label: "非員工工時紀錄說明", type: "textarea", required: true, rows: 2, hint: "本公司未紀錄非員工工作者之工作總時數，未來將規劃建立承攬商管理制度，紀錄廠區工作者人數、工作時數及工傷件數。若已紀錄請改寫實際作法。" },
                {
                  id: "t502_emp",
                  label: "員工職業傷害與職業病資訊",
                  type: "table",
                  columns: [
                    { id: "deathN", label: "死亡人數" },
                    { id: "deathPct", label: "死亡比例" },
                    { id: "sevN", label: "屬嚴重之人數(不含死亡)" },
                    { id: "sevPct", label: "屬嚴重之比例(不含死亡)" },
                    { id: "recN", label: "可記錄之人數" },
                    { id: "recPct", label: "可記錄之比例" }
                  ],
                  tableNote: "人數與比例請自己填，不會用總工時計算。",
                  rows: [
                    { id: "injury", label: "員工職業傷害", required: true },
                    { id: "disease", label: "員工職業病", required: true }
                  ]
                },
                {
                  id: "t502_non",
                  label: "非員工職業傷害與職業病資訊",
                  type: "table",
                  columns: [
                    { id: "deathN", label: "死亡人數" },
                    { id: "deathPct", label: "死亡比例" },
                    { id: "sevN", label: "屬嚴重之人數(不含死亡)" },
                    { id: "sevPct", label: "屬嚴重之比例(不含死亡)" },
                    { id: "recN", label: "可記錄之人數" },
                    { id: "recPct", label: "可記錄之比例" }
                  ],
                  tableNote: "人數與比例請自己填，不會用總工時計算。",
                  rows: [
                    { id: "injury", label: "非員工職業傷害", required: true },
                    { id: "disease", label: "非員工職業病", required: true }
                  ]
                }
              ]
            }]
          }
        ]
      },
      {
        id: "s503",
        code: "5.03",
        title: "社區參與",
        intro: "基礎設施投資與當地社區。件數請自己填。",
        parts: [
          {
            code: "5.03.1",
            title: "對基礎設施的投資與支援服務",
            showHeading: true,
            clusters: [{
              group: "practice",
              handbookItem: "對基礎設施的投資與支援服務",
              prose: [[{ field: "c503a_invest" }]],
              fields: [
                { id: "c503a_invest", label: "基礎設施投資與支援服務", type: "textarea", required: true, rows: 5, hint: "請參考範例並依公司實際情形填寫，建議涵蓋：對基礎設施的投資與支援服務程度、對當地之預期影響等" }
              ]
            }]
          },
          {
            code: "5.03.2",
            title: "當地社區",
            showHeading: true,
            clusters: [{
              group: "practice",
              handbookItem: "當地社區",
              prose: [
                ["本公司致力於與社區共榮共好。在新廠設立或擴建前，會進行周邊環境及設施影響評估，開工後持續進行安全監測，確保營運對周邊環境影響降至最低。", { year: 0 }, "年公司因", { field: "c503b_cause" }, "造成鄰損事件", { field: "c503b_n" }, "件，其中", { field: "c503b_closed" }, "件已結案，", { field: "c503b_open" }, "件正在處理中。"],
                ["為提升透明度與社會責任，公司將現有實務對照國際揭露標準，進一步納入全面的社會影響評估，包括", { field: "c503b_group" }, "需求。同時，公司將公開", { field: "c503b_monitor" }, "監控數據，並定期向利害關係人說明影響評估與緩解措施。"],
                ["在社區參與方面，公司將與當地代表合作，推動", { field: "c503b_plan" }, "。為強化溝通，計劃設立利害關係人溝通機制，包含", { field: "c503b_talk" }, "。"],
                ["社區風險與機會、地方創生，以及文化、運動或社會教育支持：", { field: "c503b_more" }]
              ],
              fields: [
                { id: "c503b_cause", label: "鄰損事件成因", type: "textarea", required: true, rows: 2, hint: "鄰損事件成因。沒有鄰損請寫明。" },
                { id: "c503b_n", label: "鄰損事件件數", type: "number", required: true, unit: "件", hint: "XX" },
                { id: "c503b_closed", label: "已結案鄰損件數", type: "number", required: true, unit: "件", hint: "XX。請自己填。" },
                { id: "c503b_open", label: "處理中鄰損件數", type: "number", required: true, unit: "件", hint: "X。請自己填。" },
                { id: "c503b_group", label: "社會影響評估考量之弱勢群體", type: "textarea", required: true, rows: 2, hint: "考量之弱勢群體，如性別及弱勢群體" },
                { id: "c503b_monitor", label: "鄰損相關監控數據項目", type: "textarea", required: true, rows: 2, hint: "造成鄰損事件之相關監控數據，如噪音、空氣品質、廢水排放等" },
                { id: "c503b_plan", label: "社區發展計畫內容", type: "textarea", required: true, rows: 2, hint: "發展計畫內容，如基礎設施建設及教育資源" },
                { id: "c503b_talk", label: "社區溝通機制內容", type: "textarea", required: true, rows: 2, hint: "機制內容，如舉辦社區座談會或問卷調查" },
                { id: "c503b_more", label: "社區風險機會與地方支持成果", type: "textarea", required: true, rows: 4, hint: "社區風險與機會、地方創生、文化、運動或社會教育支持" }
              ]
            }]
          }
        ]
      }
    ]
  }
];
