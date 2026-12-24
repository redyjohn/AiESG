/* 第 2 章永續經營。欄位依手冊模板整理，不預填參考範例。 */
window.ESG_CH2 = [
  {
    id: "ch2",
    number: "2",
    title: "永續經營",
    sections: [
      {
        id: "s201",
        code: "2.01",
        title: "永續發展策略",
        intro: "請依公司實際情形填寫永續策略。建議涵蓋對經濟、環境及人群衝擊的策略目的與宏觀趨勢。",
        parts: [{
          code: "2.01",
          title: "永續發展策略",
          showHeading: false,
          clusters: [{
            group: "policy",
            handbookItem: "永續發展策略",
            prose: [[{ field: "c201_strategy" }]],
            fields: [
              { id: "c201_strategy", label: "永續發展策略", type: "textarea", required: true, rows: 8, hint: "請參考範例並依公司實際情形填寫（建議涵蓋：應對公司經濟活動與商業關係中對經濟、環境及人群的衝擊之策略，包含但不限於策略的目的、對永續發展貢獻的宏觀趨勢等）" }
            ]
          }]
        }]
      },
      {
        id: "s202",
        code: "2.02",
        title: "推動永續發展機制",
        intro: "治理架構與運作情形分手冊 2.02.1、2.02.2。開會次數、出席率請自己填，工具不會計算。",
        parts: [
          {
            code: "2.02.1",
            title: "推動永續發展之治理架構",
            showHeading: true,
            clusters: [{
              group: "policy",
              handbookItem: "推動永續發展之治理架構",
              prose: [
                ["為實踐 ESG 願景與使命，", { field: "c202a_co" }, "成立", { field: "c202a_committee" }, "，做為公司內部的永續發展治理單位，", { field: "c202a_committee" }, "由", { field: "c202a_members" }, "組成。", { field: "c202a_committee" }, "訂定", { field: "c202a_rules" }, "並經由董事會通過，規範", { field: "c202a_committee" }, "之權責義務，主要為負責管理、決議及監督公司營運相關之重大 ESG 議題治理策略、政策執行有效性及目標達成率，", { field: "c202a_boardCycle" }, "定期向董事會報告執行成果。"],
                [{ field: "c202a_committee" }, "由", { field: "c202a_chair" }, "擔任主任委員，委員會轄下按照功能權責成立", { field: "c202a_groups" }, "個執行小組，包含", { field: "c202a_groupNames" }, "，各組指派", { field: "c202a_leads" }, "名主管擔任小組組長。小組組長定期檢視執行績效與目標達成度，並", { field: "c202a_groupCycle" }, "向", { field: "c202a_committee" }, "報告。"],
                ["組織圖說明：", { field: "c202a_chart" }]
              ],
              fields: [
                { id: "c202a_co", label: "治理架構所稱公司名稱", type: "text", required: true, hint: "公司名稱" },
                { id: "c202a_committee", label: "永續發展委員會名稱", type: "text", required: true, hint: "永續發展委員會名稱" },
                { id: "c202a_members", label: "委員會組成", type: "textarea", required: true, rows: 3, hint: "永續長；總經理；XX 名獨立董事；XX 名其他成員（請填寫人數及職稱）" },
                { id: "c202a_rules", label: "ESG 相關規範名稱", type: "text", required: true, hint: "ESG 相關規範名稱" },
                { id: "c202a_boardCycle", label: "向董事會報告頻率", type: "select", required: true, options: ["每年", "每季", "每月"], hint: "每年；每季；每月" },
                { id: "c202a_chair", label: "主任委員職稱", type: "text", required: true, hint: "請填寫職稱" },
                { id: "c202a_groups", label: "執行小組數量", type: "number", required: true, unit: "個", hint: "XX" },
                { id: "c202a_groupNames", label: "執行小組名稱", type: "textarea", required: true, rows: 2, hint: "列出所有執行小組名稱" },
                { id: "c202a_leads", label: "各組小組組長人數", type: "number", required: true, unit: "名", hint: "XX" },
                { id: "c202a_groupCycle", label: "小組向委員會報告頻率", type: "select", required: true, options: ["每年", "每季", "每月"], hint: "每年；每季；每月" },
                { id: "c202a_chart", label: "永續治理組織圖說明", type: "textarea", required: false, rows: 3, hint: "建議放置永續發展委員會或公司永續治理之組織圖" }
              ]
            }]
          },
          {
            code: "2.02.2",
            title: "運作情形",
            showHeading: true,
            clusters: [{
              group: "practice",
              handbookItem: "運作情形",
              prose: [[
                "除例行的 ESG 策略執行成果報告，當發生重大 ESG 事件時，例如重大申訴案件或嚴重的負面衝擊事件等，",
                { field: "c202a_committee" }, "須將相關部門調查結果及因應措施提報董事會討論。",
                { year: 0 }, "年", { field: "c202a_committee" }, "共召開", { field: "c202b_meet" },
                "次會議，成員平均出席率為", { field: "c202b_attend" }, "%，其中與董事會溝通重大事項有",
                { field: "c202b_items" }, "件，主要為", { field: "c202b_major" }, "。"
              ]],
              fields: [
                { id: "c202b_meet", label: "永續委員會會議次數", type: "number", required: true, unit: "次", hint: "XX" },
                { id: "c202b_attend", label: "永續委員會平均出席率", type: "number", required: true, unit: "%", hint: "XX" },
                { id: "c202b_items", label: "與董事會溝通重大事項件數", type: "number", required: true, unit: "件", hint: "XX" },
                { id: "c202b_major", label: "本年度重大事件性質與議案結果", type: "textarea", required: true, rows: 4, hint: "請簡要說明本年度重大事件性質，並敘述議案討論結果" },
                {
                  id: "r202_board",
                  label: "董事會歷次開會溝通事項",
                  type: "repeater",
                  addLabel: "新增一筆溝通事項",
                  itemTitle: "溝通事項",
                  fields: [
                    { id: "date", label: "開會日期", type: "text", required: true },
                    { id: "topic", label: "溝通事項", type: "textarea", required: true, rows: 2 },
                    { id: "result", label: "決議結果", type: "textarea", required: true, rows: 2 }
                  ]
                }
              ]
            }]
          }
        ]
      },
      {
        id: "s203",
        code: "2.03",
        title: "董事會及功能性委員會",
        intro: "董事會督導、績效評估、進修、成員多元化、運作、提名、利益迴避、薪酬與功能性委員會，依手冊 2.03 各小節。比例與次數請自己填。",
        parts: [
          {
            code: "2.03.1.1",
            title: "永續治理之角色及督導情形",
            showHeading: true,
            clusters: [{
              group: "policy",
              handbookItem: "董事會監督永續專案推動",
              prose: [
                ["董事會負責指導長期經營策略與具有監督責任，每年由", { field: "c202a_committee" }, "根據重大議題與公司經營願景，制定永續策略方針並且向", { field: "c203a_gov" }, "報告，經核准後發布相關政策。"],
                ["本公司定期每年由", { field: "c202a_committee" }, "負責重大議題評估，", { field: "c203a_survey" }, "，分析出當年的重大議題，並將議題呈報給", { field: "c203a_gov" }, "。"],
                ["永續報導管理：每年度由", { field: "c202a_committee" }, "各小組蒐集相關內容及數據資料，再由各小組", { field: "c203a_reviewer" }, "檢核資料，而後由", { field: "c203a_office" }, "進行資訊彙整，每年上報給", { field: "c203a_approver" }, "審核與檢視，經核定後發行。"]
              ],
              fields: [
                { id: "c203a_gov", label: "最高治理單位", type: "text", required: true, hint: "最高治理單位，如董事會" },
                { id: "c203a_survey", label: "重大議題評估方式", type: "textarea", required: true, rows: 3, hint: "向內部高層及利害關係人發放重大議題問卷，調查各項 ESG 議題對經濟、環境與人群的衝擊" },
                { id: "c203a_reviewer", label: "資料檢核角色", type: "text", required: true, hint: "經理" },
                { id: "c203a_office", label: "資訊彙整單位", type: "text", required: true, hint: "主任委員辦公室" },
                { id: "c203a_approver", label: "報告書核定單位", type: "text", required: true, hint: "董事會" }
              ]
            }]
          },
          {
            code: "2.03.1.2",
            title: "督導永續管理之績效評估",
            showHeading: true,
            clusters: [{
              group: "practice",
              handbookItem: "董事會績效評估",
              prose: [[
                "為落實公司治理提升董事會功能，本公司訂定", { field: "c203b_rule" }, "。定期",
                { field: "c203b_freq" }, "執行董事會、功能性委員會自評及個別董事成員的績效評估，內容包含",
                { field: "c203b_scope" }, "。", { year: 0 }, "年度整體董事會與功能性委員會的自評結果均為",
                { field: "c203b_result" }, "，並提報至", { field: "c203b_reportTo" }, "。此外，本公司",
                { field: "c203b_extFreq" }, "聘請外部評估機構進行董事會績效評估一次，最近一次評估時間為",
                { field: "c203b_extYear" }, "，其結果被用來", { field: "c203b_use" }, "。"
              ], [
                "績效評估內容包含以下面向：", { field: "c203b_dims" }
              ]],
              fields: [
                { id: "c203b_rule", label: "董事會績效評估辦法或政策", type: "text", required: true, hint: "董事會績效評估依循之辦法／政策" },
                { id: "c203b_freq", label: "績效評估執行頻率", type: "text", required: true, hint: "執行頻率" },
                { id: "c203b_scope", label: "績效評估涵蓋面向", type: "textarea", required: true, rows: 3, hint: "請依實際涵蓋面向撰寫" },
                { id: "c203b_result", label: "自評結果", type: "text", required: true, hint: "實際評估結果" },
                { id: "c203b_reportTo", label: "評估結果提報對象", type: "text", required: true, hint: "評估結果提報對象" },
                { id: "c203b_extFreq", label: "外部績效評估頻率", type: "text", required: true, hint: "外部績效評估之頻率" },
                { id: "c203b_extYear", label: "最近一次外部評估年度", type: "text", required: true, hint: "執行年度" },
                { id: "c203b_use", label: "績效評估結果應用方式", type: "textarea", required: true, rows: 2, hint: "績效評估結果應用方式" },
                { id: "c203b_dims", label: "績效評估面向說明", type: "textarea", required: true, rows: 4, hint: "請參考範例並依公司實際情形填寫" }
              ]
            }]
          },
          {
            code: "2.03.1.3",
            title: "對永續發展之持續進修",
            showHeading: true,
            clusters: [{
              group: "practice",
              handbookItem: "董事進修",
              prose: [[
                "本公司每年安排董事進修課程，提高在", { field: "c203c_topics" }, "。",
                { year: 0 }, "年董事會全體董事進修時數達", { field: "c203c_hours" },
                "小時，平均每位董事進修時數超過", { field: "c203c_avg" }, "小時，董事會進修情形可參閱",
                { field: "c203c_short" }, "股東會年報第", { field: "c203c_page" }, "頁。"
              ]],
              fields: [
                { id: "c203c_topics", label: "董事進修涵蓋議題", type: "textarea", required: true, rows: 2, hint: "公司治理、經濟、環境和社會等議題上的知識，增加董事會面對風險之管理能力" },
                { id: "c203c_hours", label: "全體董事進修時數", type: "number", required: true, unit: "小時", hint: "XXX" },
                { id: "c203c_avg", label: "平均每位董事進修時數", type: "number", required: true, unit: "小時", hint: "XX。請自己填，不會用總時數除以人數。" },
                { id: "c203c_short", label: "年報所稱公司簡稱", type: "text", required: true, hint: "公司簡稱" },
                { id: "c203c_page", label: "年報進修情形頁碼", type: "text", required: true, hint: "XX" },
                {
                  id: "r203_train",
                  label: "董事參與永續發展相關進修情形",
                  type: "repeater",
                  addLabel: "新增一筆進修",
                  itemTitle: "進修",
                  fields: [
                    { id: "kind", label: "類型", type: "text", required: true },
                    { id: "date", label: "日期", type: "text", required: true },
                    { id: "course", label: "課程或研討會名稱", type: "text", required: true },
                    { id: "hours", label: "時數", type: "text", required: true }
                  ]
                }
              ]
            }]
          },
          {
            code: "2.03.2.1",
            title: "成員及多元化",
            showHeading: true,
            clusters: [{
              group: "data",
              handbookItem: "董事會成員結構",
              prose: [[
                "本屆董事會任期為", { field: "c203d_from" }, "至", { field: "c203d_to" },
                "，由", { field: "c203d_seats" }, "位董事（含", { field: "c203d_ind" },
                "位獨立董事）組成，其中女性董事有", { field: "c203d_female" }, "位，占比為",
                { field: "c203d_femalePct" }, "%。個別成員之詳細資料請詳股東會年報第",
                { field: "c203d_page" }, "頁。"
              ]],
              fields: [
                { id: "c203d_from", label: "本屆董事會任期起日", type: "text", required: true, hint: "XXXX 年 XX 月 XX 日" },
                { id: "c203d_to", label: "本屆董事會任期迄日", type: "text", required: true, hint: "XXXX 年 XX 月 XX 日" },
                { id: "c203d_seats", label: "董事會席次", type: "number", required: true, unit: "位", hint: "董事會席次" },
                { id: "c203d_ind", label: "獨立董事席次", type: "number", required: true, unit: "位", hint: "獨立董事席次" },
                { id: "c203d_female", label: "女性董事席次", type: "number", required: true, unit: "位", hint: "女性董事席次" },
                { id: "c203d_femalePct", label: "女性董事比例", type: "number", required: true, unit: "%", hint: "女性董事比例。請自己填，不會用席次相除。" },
                { id: "c203d_page", label: "年報董事資料頁碼", type: "text", required: true, hint: "XXX" },
                { id: "c203d_divPolicy", label: "董事會多元化政策及目標", type: "textarea", required: true, rows: 3, hint: "現行董事會多元化政策及具體目標" },
                {
                  id: "t203_div",
                  label: "董事會成員結構",
                  type: "table",
                  columns: [{ id: "pct", label: "占比" }],
                  caption: "單位：%",
                  tableNote: "占比請自己填，不會計算。",
                  rows: [
                    { id: "male", label: "性別－男性", unit: "%", required: true },
                    { id: "female", label: "性別－女性", unit: "%", required: true },
                    { id: "a29", label: "年齡－29 歲（含）以下", unit: "%", required: true },
                    { id: "a50", label: "年齡－30-50 歲", unit: "%", required: true },
                    { id: "a51", label: "年齡－51 歲（含）以上", unit: "%", required: true }
                  ]
                }
              ]
            }]
          },
          {
            code: "2.03.2.2",
            title: "董事會運作情形",
            showHeading: true,
            clusters: [{
              group: "practice",
              handbookItem: "董事會運作情形",
              prose: [[
                "本公司原則上每季召開一次董事會，", { year: 0 }, "年累積召開",
                { field: "c203e_regular" }, "次董事常會及", { field: "c203e_temp" },
                "次臨時董事會議，平均出席率為", { field: "c203e_attend" }, "%。"
              ]],
              fields: [
                { id: "c203e_regular", label: "董事常會次數", type: "number", required: true, unit: "次", hint: "XXX" },
                { id: "c203e_temp", label: "臨時董事會議次數", type: "number", required: true, unit: "次", hint: "XXX" },
                { id: "c203e_attend", label: "董事出席董事會出席率", type: "number", required: true, unit: "%", hint: "董事出席董事會出席率" }
              ]
            }]
          },
          {
            code: "2.03.2.3",
            title: "提名與遴選",
            showHeading: true,
            clusters: [{
              group: "practice",
              handbookItem: "提名與遴選",
              prose: [[
                "本公司董事成員採候選人提名制，由股東會就候選人名單選任",
                { field: "c203f_num" }, "人，董事任期為", { field: "c203f_term" },
                "年，提名及遴選標準為候選人的獨立性、專業背景與公司營運發展的關連性，並考量董事會組成之多元性。"
              ], [
                "提名與遴選補充說明：", { field: "c203f_note" }
              ]],
              fields: [
                { id: "c203f_num", label: "本屆選任董事人數", type: "number", required: true, unit: "人", hint: "XXX" },
                { id: "c203f_term", label: "董事任期", type: "number", required: true, unit: "年", hint: "XXX" },
                { id: "c203f_note", label: "提名與遴選補充說明", type: "textarea", required: false, rows: 3, hint: "可補充提名委員會審查與利害關係人意見。沒有可留空。" }
              ]
            }]
          },
          {
            code: "2.03.2.4",
            title: "利益迴避",
            showHeading: true,
            clusters: [{
              group: "practice",
              handbookItem: "利益迴避",
              prose: [
                ["董事長與高階管理階層職位安排：", { field: "c203g_chair" }],
                ["本公司董事會議事規範及功能性委員會之組織規程中，皆有利益迴避之規定。董事議案若涉及自身、配偶與二等親以內血親或董事具有控制從屬關係之公司之利害關係時，應於當次董事會說明其利害關係，如有害於公司利益之虞時，不得加入討論及表決，且討論及表決時應予迴避，並不得代理其他董事行使其表決權；相關董事姓名、重要內容說明及迴避情形均載明於會議記錄。董事及經理人亦須完成年度關係人交易聲明，於審計委員會報告結果。"],
                ["本公司利益衝突之相關資訊，請詳本公司", { year: 0 }, "年股東會年報第", { field: "c203g_page" }, "頁。"],
                ["本期利益迴避執行情形：", { field: "c203g_case" }]
              ],
              fields: [
                { id: "c203g_chair", label: "董事長是否身兼高階管理階層", type: "textarea", required: true, rows: 3, hint: "本公司董事長無身兼高階管理階層職位。若有，請說明理由及如何避免與減緩利益衝突" },
                { id: "c203g_page", label: "年報利益衝突資訊頁碼", type: "text", required: true, hint: "XXX" },
                { id: "c203g_case", label: "本期利益迴避執行情形", type: "textarea", required: true, rows: 3, hint: "請依實際議事錄說明。沒有利益衝突案件也請寫明。" }
              ]
            }]
          },
          {
            code: "2.03.2.5",
            title: "薪酬政策",
            showHeading: true,
            clusters: [
              {
                group: "policy",
                handbookItem: "董事會薪酬結構與薪酬決定流程",
                prose: [
                  ["本公司董事薪酬", { field: "c203h_rule" }, "，董事薪酬包含", { field: "c203h_items" }, "等，依", { field: "c203h_basis" }, "規定，由", { field: "c203h_committee" }, "參考同業水準及董事個人績效，作為調整個人薪酬之依據。", { year: 0 }, "年董事之酬金、董事酬金級距表及發放標準請參考本公司", { year: 0 }, "年年報", { field: "c203h_page" }, "頁。"],
                  ["本公司高階管理階層薪酬制度由", { field: "c203h_committee" }, "提請建議予董事會，並由董事會核定。高階管理階層之退職制度與其他員工相同。", { field: "c203h_retire" }, { year: 0 }, "年高階管理階層之薪資、級距表請參考本公司", { year: 0 }, "年年報", { field: "c203h_page2" }, "頁。"],
                  ["索回機制：為確保公司永續及誠信經營，依本公司", { field: "c203h_claw" }, "規定，董事及任何員工如因發生弊端而受懲處時，原核定之薪酬或獎勵應予撤銷，並依相關規定收回已領之獎金。"],
                  ["薪酬與永續績效的連結：本公司亦將 ESG 策略目標納入董事變動薪酬的評量項目之一。本公司訂定", { field: "c203h_esgPay" }, "獎金制度，針對其個人對 ESG 議題的參與程度及部門 ESG 目標的達成情形計算該獎金。"],
                  ["董事及高階管理階層離職與退休政策：", { field: "c203h_leave" }]
                ],
                fields: [
                  { id: "c203h_rule", label: "董事薪酬依循規定", type: "textarea", required: true, rows: 2, hint: "依「XXXXX」規定辦理，經薪酬委員會議並提董事會決議" },
                  { id: "c203h_items", label: "董事薪酬項目", type: "textarea", required: true, rows: 2, hint: "現金報酬（固定）、董事酬勞（變動）、認股權、分紅入股、退休福利或離職給付及各項津貼" },
                  { id: "c203h_basis", label: "薪酬調整依據規定", type: "text", required: true, hint: "XXXXXXXX" },
                  { id: "c203h_committee", label: "薪酬委員會名稱", type: "text", required: true, hint: "薪酬委員會" },
                  { id: "c203h_page", label: "年報董事酬金頁碼", type: "text", required: true, hint: "XX" },
                  { id: "c203h_retire", label: "高階主管退職制度差異說明", type: "textarea", required: false, rows: 2, hint: "若高階主管退職制度不同，請說明差異項目。相同可留空。" },
                  { id: "c203h_page2", label: "年報高階薪酬頁碼", type: "text", required: true, hint: "XX" },
                  { id: "c203h_claw", label: "薪酬索回機制依據", type: "text", required: true, hint: "XXXX 標準" },
                  { id: "c203h_esgPay", label: "連結 ESG 績效之獎金名稱", type: "text", required: true, hint: "連結 ESG 績效之獎金名稱" },
                  { id: "c203h_leave", label: "董事及高階離職與退休政策", type: "textarea", required: true, rows: 3, hint: "本公司董事與高階管理階層之離職預告期係依照當地政府法規而定……" }
                ]
              },
              {
                group: "data",
                handbookItem: "薪酬比率",
                prose: [[
                  { year: 0 }, "年度本公司最高個人之年度總薪酬與公司年度總薪酬中位數（排除該最高薪酬個人）的比率為",
                  { cell: { table: "t203_pay", row: "ratio", col: "y0" } },
                  "；最高薪酬個人之年度總薪酬增加百分比與公司總薪酬中位數增加百分比（排除該最高薪酬個人）的比率為",
                  { cell: { table: "t203_pay", row: "raise", col: "y0" } }, "。",
                  { field: "c203h_ratioNote" }
                ]],
                fields: [
                  {
                    id: "t203_pay",
                    label: "薪酬比率",
                    type: "table",
                    yearOffsets: [0, -1, -2],
                    tableNote: "比率請自己填，不會計算。",
                    rows: [
                      { id: "ratio", label: "最高薪酬與員工總薪酬中位數的比率", required: true },
                      { id: "raise", label: "最高薪酬增加百分比與員工增加百分比中位數的比率", required: true }
                    ]
                  },
                  { id: "c203h_ratioNote", label: "薪酬比率背景資訊", type: "textarea", required: true, rows: 3, hint: "請說明該比率之背景資訊，例如可說明最高薪酬個人的職稱、最高個人與中位數的薪酬結構相異之處或其他可幫助閱讀者理解該比率意義的資訊" }
                ]
              }
            ]
          },
          {
            code: "2.03.3",
            title: "功能性委員會結構及運作情形",
            showHeading: true,
            clusters: [{
              group: "practice",
              handbookItem: "功能性委員會",
              prose: [
                ["本公司薪酬委員會成員共", { field: "c203i_payN" }, "位（其中", { field: "c203i_payInd" }, "位為獨立董事），男女比例為", { field: "c203i_paySex" }, "。本屆薪酬委員會任期為", { field: "c203i_payFrom" }, "至", { field: "c203i_payTo" }, "，薪酬委員會至少每", { field: "c203i_payCycle" }, "召開一次會議，", { year: 0 }, "年薪酬委員會共舉行了", { field: "c203i_payMeet" }, "次會議，整體出席率為", { field: "c203i_payAtt" }, "%，個別成員詳細資料及委員會運作情形請詳股東會年報第", { field: "c203i_payPage" }, "頁。"],
                ["本公司審計委員會成員共", { field: "c203i_audN" }, "位，男女比例為", { field: "c203i_audSex" }, "。本屆審計委員會任期為", { field: "c203i_audFrom" }, "至", { field: "c203i_audTo" }, "，審計委員會至少每", { field: "c203i_audCycle" }, "召開一次會議，", { year: 0 }, "年審計委員會共舉行了", { field: "c203i_audMeet" }, "次會議，整體出席率為", { field: "c203i_audAtt" }, "%，個別成員詳細資料委員會運作情形請詳股東會年報第", { field: "c203i_audPage" }, "頁。"],
                ["提名委員會、獨立董事與內部稽核主管及會計師溝通、會計師獨立性評估：", { field: "c203i_other" }]
              ],
              fields: [
                { id: "c203i_payN", label: "薪酬委員會席次", type: "number", required: true, unit: "位", hint: "薪酬委員會席次" },
                { id: "c203i_payInd", label: "薪酬委員會獨立董事席次", type: "number", required: true, unit: "位", hint: "薪酬委員會獨立董事席次" },
                { id: "c203i_paySex", label: "薪酬委員會男女比例", type: "text", required: true, hint: "XX：XX" },
                { id: "c203i_payFrom", label: "薪酬委員會任期起日", type: "text", required: true, hint: "XXXX 年 XX 月 XX 日" },
                { id: "c203i_payTo", label: "薪酬委員會任期迄日", type: "text", required: true, hint: "XXXX 年 XX 月 XX 日" },
                { id: "c203i_payCycle", label: "薪酬委員會開會頻率", type: "text", required: true, hint: "季" },
                { id: "c203i_payMeet", label: "薪酬委員會會議次數", type: "number", required: true, unit: "次", hint: "X" },
                { id: "c203i_payAtt", label: "薪酬委員會整體出席率", type: "number", required: true, unit: "%", hint: "XX" },
                { id: "c203i_payPage", label: "年報薪酬委員會頁碼", type: "text", required: true, hint: "XXX" },
                { id: "c203i_audN", label: "審計委員會席次", type: "number", required: true, unit: "位", hint: "審計委員會席次" },
                { id: "c203i_audSex", label: "審計委員會男女比例", type: "text", required: true, hint: "XX：XX" },
                { id: "c203i_audFrom", label: "審計委員會任期起日", type: "text", required: true, hint: "XXXX 年 XX 月 XX 日" },
                { id: "c203i_audTo", label: "審計委員會任期迄日", type: "text", required: true, hint: "XXXX 年 XX 月 XX 日" },
                { id: "c203i_audCycle", label: "審計委員會開會頻率", type: "text", required: true, hint: "季" },
                { id: "c203i_audMeet", label: "審計委員會會議次數", type: "number", required: true, unit: "次", hint: "X" },
                { id: "c203i_audAtt", label: "審計委員會整體出席率", type: "number", required: true, unit: "%", hint: "XX" },
                { id: "c203i_audPage", label: "年報審計委員會頁碼", type: "text", required: true, hint: "XXX" },
                { id: "c203i_other", label: "提名委員會與獨董溝通及會計師評估", type: "textarea", required: true, rows: 4, hint: "請說明提名委員會組成及運作、獨立董事與稽核主管及會計師單獨溝通、會計師獨立性及適任性評估" }
              ]
            }]
          }
        ]
      }
    ]
  }
];
