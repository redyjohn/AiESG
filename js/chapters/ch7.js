/* 第 7 章附錄。7.02 與 6.01 一併檢視。不預填參考範例。 */
window.ESG_CH7 = [
  {
    id: "ch7",
    number: "7",
    title: "附錄",
    sections: [
      {
        id: "s701",
        code: "7.01",
        title: "附錄一、GRI 內容索引表",
        intro: "請依實際揭露調整索引。GRI 2-1 至 2-5 不可省略；其他未揭露應說明原因。索引列請自行新增，不會預填參考範例頁碼。",
        parts: [{
          code: "7.01",
          title: "附錄一、GRI 內容索引表",
          showHeading: false,
          clusters: [{
            group: "data",
            handbookItem: "GRI 內容索引表",
            prose: [
              [{ field: "c701_short" }, "已依循 GRI 準則報導", { field: "c701_period" }, "期間的內容。"],
              ["使用的 GRI 1：", { field: "c701_gri1" }],
              ["適用的 GRI 行業準則：", { field: "c701_sector" }]
            ],
            fields: [
              { id: "c701_short", label: "索引表所稱公司簡稱", type: "text", required: true, hint: "公司簡稱" },
              { id: "c701_period", label: "GRI 報導期間", type: "text", required: true, hint: "手冊模板示例為年度起迄日，請依本期實際期間填寫" },
              { id: "c701_gri1", label: "使用的 GRI 1", type: "text", required: true, hint: "GRI 1：基礎 2021" },
              { id: "c701_sector", label: "適用的 GRI 行業準則", type: "text", required: true, hint: "若有適用 GRI 行業準則，請填寫行業名稱。不適用請寫不適用。" },
              {
                id: "r701_gri",
                label: "GRI 內容索引",
                type: "repeater",
                addLabel: "新增一筆 GRI 索引",
                itemTitle: "揭露項目",
                fields: [
                  { id: "code", label: "編號", type: "text", required: true },
                  { id: "item", label: "揭露項目", type: "text", required: true },
                  { id: "chapter", label: "對應章節", type: "text", required: true },
                  { id: "page", label: "頁碼", type: "text", required: false },
                  { id: "note", label: "備註或省略說明", type: "textarea", required: false, rows: 2 }
                ]
              }
            ]
          }]
        }]
      },
      {
        id: "s702",
        code: "7.02",
        title: "附錄二、氣候相關資訊",
        intro: "附錄二出自作業辦法附表。請與 6.01、6.02 一起看。年報附表的氣候相關資訊，數字要和永續報告書一致。本節不另填一套氣候數字。",
        parts: [{
          code: "7.02",
          title: "附錄二、氣候相關資訊",
          showHeading: false,
          clusters: [{
            group: "data",
            handbookItem: "氣候相關資訊對照",
            prose: [
              ["附錄二係出自「上市公司編製與申報永續報告書作業辦法」附表，公司應自行辨識是否已揭露相關項目，並調整附錄內容。"],
              ["與 6.01、6.02 的對照說明：", { field: "c702_map" }],
              ["附表各項對應頁碼或省略說明：", { field: "c702_pages" }]
            ],
            fields: [
              { id: "c702_map", label: "氣候相關資訊與 6.01、6.02 對照說明", type: "textarea", required: true, rows: 4, hint: "請核對治理、策略、風險管理、指標與目標是否已在 6.01、6.02 揭露。不要另填一套不同的數字。" },
              { id: "c702_pages", label: "氣候附表項目對應頁碼", type: "textarea", required: true, rows: 4, hint: "項目 1 至 9-2 的對應章節與頁碼。尚未定稿可先寫章節編號。" }
            ]
          }]
        }]
      },
      {
        id: "s703",
        code: "7.03",
        title: "附錄三、產業別永續指標資訊",
        intro: "按產業別參考作業辦法附表揭露。沒有適用指標可說明原因。",
        parts: [{
          code: "7.03",
          title: "附錄三、產業別永續指標資訊",
          showHeading: false,
          clusters: [{
            group: "data",
            handbookItem: "產業別永續指標資訊",
            prose: [
              ["公司可按產業別參考「上市公司編製與申報永續報告書作業辦法」附表，揭露相符產業之永續揭露指標。"],
              ["適用產業別：", { field: "c703_industry" }],
              [{ field: "c703_sasb" }]
            ],
            fields: [
              { id: "c703_industry", label: "適用產業別", type: "text", required: true, hint: "請填本期判定的產業別" },
              { id: "c703_sasb", label: "產業別永續指標資訊", type: "textarea", required: true, rows: 6, hint: "若有產業別永續指標資訊建議於此揭露" }
            ]
          }]
        }]
      },
      {
        id: "s704",
        code: "7.04",
        title: "附錄四、其他準則(如 TCFD/SASB)內容索引表",
        intro: "若有其他準則索引，請在此說明。沒有可寫無。",
        parts: [{
          code: "7.04",
          title: "附錄四、其他準則(如 TCFD/SASB)內容索引表",
          showHeading: false,
          clusters: [{
            group: "data",
            handbookItem: "其他準則內容索引表",
            optional: true,
            uiNote: "手冊寫「若有」。沒有其他準則索引就留空。",
            prose: [[{ field: "c704_index" }]],
            fields: [
              { id: "c704_index", label: "其他準則內容索引", type: "textarea", required: false, rows: 5, hint: "若有其他準則（如 TCFD／SASB）建議於此揭露" }
            ]
          }]
        }]
      },
      {
        id: "s705",
        code: "7.05",
        title: "附錄五、確信機構意見書",
        intro: "請與 1.03.5 一起看。意見書全文或存放位置請自行填寫。",
        parts: [{
          code: "7.05",
          title: "附錄五、確信機構意見書",
          showHeading: false,
          clusters: [{
            group: "data",
            handbookItem: "確信機構意見書",
            optional: true,
            uiNote: "手冊寫「若有確信相關資料」。沒有就留空。",
            prose: [["確信機構意見書：", { field: "c705_letter" }]],
            fields: [
              { id: "c705_letter", label: "確信機構意見書說明或存放位置", type: "textarea", required: false, rows: 4, hint: "若有確信相關資料建議於此揭露" }
            ]
          }]
        }]
      },
      {
        id: "s706",
        code: "7.06",
        title: "附錄六、其他",
        intro: "自行補充其他附錄，例如績效摘要、名詞解釋或意見回饋。沒有可留空。",
        parts: [{
          code: "7.06",
          title: "附錄六、其他",
          showHeading: false,
          clusters: [{
            group: "data",
            handbookItem: "其他附錄",
            optional: true,
            uiNote: "手冊寫「自行補充其他附錄」。沒有就留空。",
            prose: [[{ field: "c706_other" }]],
            fields: [
              { id: "c706_other", label: "其他附錄", type: "textarea", required: false, rows: 4, hint: "自行補充其他附錄" }
            ]
          }]
        }]
      }
    ]
  }
];
