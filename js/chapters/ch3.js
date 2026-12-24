/* 第 3 章利害關係人與重大議題。不預填參考範例。 */
window.ESG_CH3 = [
  {
    id: "ch3",
    number: "3",
    title: "利害關係人與重大議題",
    sections: [
      {
        id: "s301",
        code: "3.01",
        title: "利害關係人議合",
        intro: "依手冊參考 AA1000 SES 五大原則鑑別利害關係人，並以明細表列出溝通機制。",
        parts: [{
          code: "3.01",
          title: "利害關係人議合",
          showHeading: false,
          clusters: [
            {
              group: "practice",
              handbookItem: "利害關係人鑑別",
              prose: [
                ["本公司參考 AA1000 SES 利害關係人議合標準（2015）的依賴程度、責任度、急迫性、影響力及多元觀點等五大原則，判斷對本公司具有影響性及受本公司影響的團體或組織。經鑑別與本公司直接相關的利害關係人分別為", { field: "c301_groups" }, "。"],
                ["為了瞭解及回應利害關係人關注的事項，本公司提供不同的溝通管道與利害關係人溝通與議合，讓利害關係人能夠隨時提出意見，以瞭解不同利害關係人所關心的永續議題並給予回應。"]
              ],
              fields: [
                { id: "c301_groups", label: "利害關係人群體", type: "textarea", required: true, rows: 3, hint: "請列舉利害關係人群體" }
              ]
            },
            {
              group: "data",
              handbookItem: "各利害關係人溝通機制及關注議題",
              fields: [{
                id: "r301_engage",
                label: "各利害關係人溝通機制及關注議題",
                type: "repeater",
                addLabel: "新增一類利害關係人",
                itemTitle: "利害關係人",
                fields: [
                  { id: "name", label: "利害關係人", type: "text", required: true },
                  { id: "relation", label: "關係說明", type: "textarea", required: true, rows: 2 },
                  { id: "channel", label: "溝通管道", type: "textarea", required: true, rows: 2 },
                  { id: "freq", label: "溝通頻率", type: "text", required: true },
                  { id: "issues", label: "主要關注議題", type: "textarea", required: true, rows: 2 },
                  { id: "owner", label: "負責單位", type: "text", required: true },
                  { id: "result", label: "溝通結果", type: "textarea", required: true, rows: 2 }
                ]
              }]
            }
          ]
        }]
      },
      {
        id: "s302",
        code: "3.02",
        title: "決定重大主題的流程",
        intro: "依手冊四步驟：了解組織脈絡、鑑別衝擊、排定優先順序、確定重大主題。議題數量請自己填，工具不會加總。",
        parts: [{
          code: "3.02",
          title: "決定重大主題的流程",
          showHeading: false,
          clusters: [{
            group: "practice",
            handbookItem: "決定重大主題的流程",
            prose: [
              ["本公司參考 AA1000 當責性四大原則：重大性、包容性、回應性及衝擊性，並依循 GRI 3：重大主題 2021，進一步評估重大主題在經濟、環境、人權等方面衝擊的顯著性，執行步驟如下："],
              ["一、了解組織脈絡。本公司考量", { field: "c302_how" }, "，最終彙整出涵蓋", { field: "c302_g" }, "治理面向、", { field: "c302_s" }, "社會面向及", { field: "c302_e" }, "環境面向共", { field: "c302_n" }, "永續議題。"],
              ["二、鑑別衝擊並評估顯著性。根據前項步驟識別出之永續議題清單，本公司進一步對各永續議題評估實際與潛在之正面及負面衝擊。"],
              ["三、排定衝擊優先順序。本公司", { field: "c302_rank" }, "，有效評估各議題對公司營運的重要性。"],
              ["排序結果說明：", { field: "c302_chart" }],
              ["四、確定重大主題。本公司根據分析方法的流程，整併永續議題衝擊的顯著程度以及利害關係人關注度，歸納出本公司共", { field: "c302_topics" }, "重大主題，包括", { field: "c302_list" }, "。本公司將針對重大主題擬定相對應的政策及目標，並規劃實際行動時所應對的方案。"]
            ],
            fields: [
              { id: "c302_how", label: "永續議題清單的決定方式", type: "textarea", required: true, rows: 3, hint: "永續議題清單的決定方式" },
              { id: "c302_g", label: "治理面向永續議題數量", type: "number", required: true, hint: "治理面向永續議題數量" },
              { id: "c302_s", label: "社會面向永續議題數量", type: "number", required: true, hint: "社會面向永續議題數量" },
              { id: "c302_e", label: "環境面向永續議題數量", type: "number", required: true, hint: "環境面向永續議題數量" },
              { id: "c302_n", label: "永續議題數量", type: "number", required: true, hint: "永續議題數量。請自己填，不會把三個面向加總。" },
              { id: "c302_rank", label: "如何從永續議題清單中決定重大主題", type: "textarea", required: true, rows: 3, hint: "說明如何從永續議題清單中決定重大主題" },
              { id: "c302_chart", label: "永續議題排序結果", type: "textarea", required: true, rows: 4, hint: "以圖表說明永續議題排序結果" },
              { id: "c302_topics", label: "重大主題數量", type: "number", required: true, hint: "重大主題數量" },
              { id: "c302_list", label: "所鑑別之重大主題", type: "textarea", required: true, rows: 3, hint: "列示所鑑別之重大主題" },
              {
                id: "r302_rank",
                label: "永續議題排序",
                type: "repeater",
                addLabel: "新增一項永續議題",
                itemTitle: "永續議題",
                fields: [
                  { id: "topic", label: "永續議題", type: "text", required: true },
                  { id: "pos", label: "正向排序", type: "text", required: true },
                  { id: "neg", label: "負向排序", type: "text", required: true },
                  { id: "picked", label: "選定為重大主題", type: "text", required: true }
                ]
              }
            ]
          }]
        }]
      },
      {
        id: "s303",
        code: "3.03",
        title: "重大主題列表",
        intro: "列出本年度重大主題，並說明與前一年相比的新增與刪除。",
        parts: [{
          code: "3.03",
          title: "重大主題列表",
          showHeading: false,
          clusters: [{
            group: "data",
            handbookItem: "重大主題列表",
            prose: [[
              "根據分析方法的流程，永續小組整併永續議題衝擊的顯著程度以及利害關係人關注度，歸納出",
              { field: "c303_n" }, "重大主題。", { year: 0 }, "年重大主題與前一年相比，新增",
              { field: "c303_add" }, "，刪除", { field: "c303_del" }, "。"
            ]],
            fields: [
              { id: "c303_n", label: "本年度重大主題數量", type: "number", required: true, hint: "重大主題數量" },
              { id: "c303_add", label: "新增重大主題", type: "textarea", required: true, rows: 2, hint: "XXX 重大主題。若無新增請寫無。" },
              { id: "c303_del", label: "刪除重大主題", type: "textarea", required: true, rows: 2, hint: "XXX 重大主題。若無刪除請寫無。" },
              {
                id: "r303_list",
                label: "重大主題清單",
                type: "repeater",
                addLabel: "新增一項重大主題",
                itemTitle: "重大主題",
                fields: [
                  { id: "now", label: "本年度重大主題", type: "text", required: true },
                  { id: "prev", label: "前一年度重大主題清單", type: "text", required: true },
                  { id: "change", label: "變動說明", type: "text", required: true }
                ]
              }
            ]
          }]
        }]
      },
      {
        id: "s304",
        code: "3.04",
        title: "重大議題之管理",
        intro: "逐項說明各重大主題的衝擊、政策、管理行動、評量機制與指標目標。",
        parts: [{
          code: "3.04",
          title: "重大議題之管理",
          showHeading: false,
          clusters: [{
            group: "practice",
            handbookItem: "重大主題管理",
            prose: [
              ["本公司依照各項重大主題的衝擊性質，制定對應的政策與管理行動，由專責單位負責追蹤政策與策略執行之有效性，並訂定指標目標，定期檢視目標達成率。以下按照各重大議題，分別說明其管理措施："],
              [{ field: "c304_manage" }]
            ],
            fields: [
              { id: "c304_manage", label: "各重大主題管理方針總說明", type: "textarea", required: true, rows: 5, hint: "逐項說明各重大主題管理方針，請參考範例並依公司實際情形填寫（建議涵蓋：各重大主題之衝擊說明、相應政策或承諾、管理行動、評量機制，以及指標目標）" },
              {
                id: "r304_dma",
                label: "重大主題管理方針明細",
                type: "repeater",
                addLabel: "新增一項重大主題管理方針",
                itemTitle: "重大主題",
                fields: [
                  { id: "topic", label: "重大主題", type: "text", required: true },
                  { id: "impact", label: "衝擊說明", type: "textarea", required: true, rows: 2 },
                  { id: "policy", label: "政策或承諾", type: "textarea", required: true, rows: 2 },
                  { id: "action", label: "管理行動", type: "textarea", required: true, rows: 2 },
                  { id: "track", label: "追蹤行動有效流程", type: "textarea", required: true, rows: 2 },
                  { id: "target", label: "指標目標", type: "textarea", required: true, rows: 2 }
                ]
              }
            ]
          }]
        }]
      }
    ]
  }
];
