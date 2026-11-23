/* 36 号 · 疾病概要（基底细胞皮肤癌 Basal Cell Skin Cancer · 小基宝 BasePal）
 * 四段固定顺序：definition → evidence → landscape → trend
 * 同步自 docs/DISEASE-PRIMER.md；仅陈述公开指南与实采事实，不作诊断或个体推荐。 */
window.DISEASE_PRIMER = {
  disease: "基底细胞皮肤癌（Basal Cell Skin Cancer · NCCN #45）",
  brand: "小基宝 BasePal",
  updated: "2026-11-23",
  disclaimer: "本概要基于公开医学指南与登记库检索整理（当前 0 患者访谈 · 0 临床审核），仅供就诊沟通与认知准备，不构成诊断或个体化医疗方案选择。",
  sections: [
    {
      id: "definition",
      title: "1. 定义",
      intro: "基底细胞癌（Basal Cell Carcinoma, BCC）是起源于皮肤表皮基底层细胞或毛囊外毛根鞘细胞的最常见皮肤恶性肿瘤，占全部皮肤恶性肿瘤的 75%–80% 左右。其主要生物学特征为局部浸润破坏生长、远处转移率极低（通常 <0.1%），但好发于头颈面部显露区域，若切除不全易发生多次局部复发并造成局部深部解剖结构毁损。",
      points: [
        "好发部位与解剖分区：约 85% 发生在头面部。根据 NCCN 规范严格划分为高危 H 区（面中部、眼睑、眶周、鼻部、唇周、耳周及下颏）、中危 M 区（额部、头皮、面颊、颈部）与低危 L 区（躯干和四肢）。",
        "病理组织学亚型分层：分为低复发风险亚型（结节型、表浅型）与高侵袭浸润型亚型（浸润型、硬化/硬斑病样型、基底鳞状细胞癌/混合型），浸润型易形成不规则伪足深达皮下或软骨。",
        "神经周围浸润（PNI）：少数浸润性肿瘤可伴显微镜下神经周围浸润，与较高的术后局部复发率及沿神经径路深部扩展相关。"
      ],
      sources: [
        {
          org: "AJCC",
          doc: "AJCC Cancer Staging Manual 8th Edition - Cutaneous Carcinoma",
          version: "第8版",
          original: true,
          kind: "registry",
          url: "https://cancerstaging.org/references-tools/desktophandbook/pages/default.aspx",
          note: "第8版头颈部皮肤癌解剖分期标准"
        },
        {
          org: "世界卫生组织（WHO）",
          doc: "WHO Classification of Skin Tumours 4th Edition",
          version: "第4版",
          original: true,
          kind: "registry",
          url: "https://publications.iarc.fr/Book-And-Report-Series/Who-Classification-Of-Tumours/Skin-Tumours-2018",
          note: "皮肤上皮性恶性肿瘤组织学分类"
        }
      ]
    },
    {
      id: "evidence",
      title: "2. 医学资料规范和指南情况",
      intro: "目前国内外针对基底细胞癌有成熟的循证指南，以 NCCN、CSCO 及中国卫健委规范为临床基准：",
      table: {
        head: ["机构", "规范名称", "版本", "重点关注范围", "原件/二次来源"],
        rows: [
          [
            "NCCN",
            "NCCN Clinical Practice Guidelines in Oncology: Basal Cell Skin Cancer",
            "2.2025",
            "解剖危险分区（H/M/L）、Mohs 显微手术切缘、Hedgehog 通路抑制剂、免疫检查点抑制剂",
            { text: "NCCN 官方指南入口页", kind: "hub", entry: true, url: "https://www.nccn.org/guidelines/category_1", note: "需注册查看完整技术附录，本台依据公开技术原则整理" }
          ],
          [
            "CSCO",
            "CSCO 皮肤癌诊疗指南",
            "2024版",
            "中国人群基底细胞癌流行病学特征、Mohs 手术普及、维莫德吉适应证与术后随访",
            { text: "CSCO 官方指南入口页", kind: "hub", entry: true, url: "https://www.csco.org.cn/site/guidelines", note: "国内多中心临床实践指导原则" }
          ],
          [
            "ClinicalTrials.gov",
            "ClinicalTrials.gov 登记检索快照",
            "2026-11-23",
            "晚期 BCC 靶向耐药后机制研究、新型局部外用制剂、PD-1 抑制剂与溶瘤病毒在研管线",
            { text: "ClinicalTrials.gov API v2 检索快照", kind: "fulltext", original: true, url: "https://clinicaltrials.gov/api/v2/studies", note: "实测去重收录 523 项登记记录" }
          ]
        ]
      },
      sources: [
        {
          org: "NCCN",
          doc: "NCCN Basal Cell Skin Cancer 指南入口",
          version: "2.2025",
          entry: true,
          url: "https://www.nccn.org/guidelines/category_1",
          note: "基底细胞癌多学科诊疗规范"
        },
        {
          org: "ClinicalTrials.gov",
          doc: "ClinicalTrials.gov API v2 检索快照",
          version: "2026-11-23",
          original: true,
          kind: "fulltext",
          url: "https://clinicaltrials.gov/api/v2/studies"
        }
      ]
    },
    {
      id: "landscape",
      title: "3. 目前治疗全景概要",
      intro: "基底细胞癌的干预手段按原发灶局部根除（手术/破坏性疗法）与局部晚期/转移性系统治疗分层推进。以下整理文献与指南中记载的临床手段类别：",
      groups: [
        {
          label: "3.1 外科手术与切缘控制",
          points: [
            "Mohs 显微描记手术（MMS）：特别推荐用于高危 H 区皮损、复发性皮损或边界不清的浸润型 BCC，术中对切缘做 100% 水平冰冻组织学评估，兼顾最大化切除肿瘤与最大程度保留面部正常组织。",
            "广泛扩大切除术（WLE）：适用于躯干及四肢等低危 L 区皮损，常规沿肿瘤临床边界外扩 4–6 mm，术后必须对侧切缘与深切缘进行标准组织病理学复核。",
            "创面修复与整形重建：肿瘤完全切除并确认切缘阴性后，根据组织缺损部位与张力选择直接缝合、游离植皮或局部皮瓣成形术（如易位瓣、旋转瓣）。"
          ]
        },
        {
          label: "3.2 系统治疗与晚期管理",
          points: [
            "Hedgehog 信号通路抑制剂：口服 SMO 抑制剂（维莫德吉 Vismodegib、索尼德吉 Sonidegib）用于无法手术切除或放疗的局部晚期 BCC，需严密监测肌痉挛、脱发、食欲下降与体重减退等药物相关不良反应。",
            "免疫检查点阻断（PD-1 抑制剂）：针对既往接受 Hedgehog 抑制剂治疗后耐药或不耐受的晚期患者，西米普利单抗（Cemiplimab）在国际指南中被列为推荐选择。",
            "光防护与长期监测：患者发生第二原发基底细胞癌的终生风险高达 30%–50%，推荐规范涂抹广谱防晒霜、穿戴物理防晒衣物并每 6–12 个月接受全身皮肤镜检查。"
          ]
        }
      ],
      points: [
        "以上是文献与指南里列出的手段，按病期与线序排列，不代表任何一项适合你。选哪一个，这一句需要问你的医生。"
      ],
      closing: "以上是文献与指南里列出的手段，按病期与线序排列，不代表任何一项适合你。选哪一个，这一句需要问你的医生。",
      sources: [
        {
          org: "NCCN",
          doc: "NCCN Basal Cell Skin Cancer 指南全景参考",
          version: "2.2025",
          entry: true,
          url: "https://www.nccn.org/guidelines/category_1",
          note: "基底细胞癌临床治疗方案与切缘分层"
        }
      ]
    },
    {
      id: "trend",
      title: "4. 发展趋势",
      intro: "基于权威学术数据库与登记中心检索整理的基底细胞癌前沿进展：",
      points: [
        "SMO 抑制剂间歇脉冲疗法优化：针对长期口服维莫德吉出现的肌痉挛与脱发毒性累积，多项多中心临床试验正在探索间歇给药方案以降低因毒性停药率。",
        "局部免疫与靶向新型制剂：新型局部外用 SMO 拮抗剂涂剂、TLR-7/8 激动剂以及光动力疗法（PDT）光敏剂迭代正在表浅型及低危皮损中开展深入评估。",
        "临床在研试验规模实测：截至 2026-11-23，ClinicalTrials.gov 登记收录基底细胞癌相关试验 523 项，涵盖新辅助靶向降期手术、免疫联合疗法及新型光防护制剂。",
        "无创皮肤影像随访技术：高分辨率皮肤镜与反射式共聚焦显微镜（RCM/皮肤 CT）在术前无创边界标定与术后微小复发监测中应用日益广泛。"
      ],
      sources: [
        {
          org: "ClinicalTrials.gov",
          doc: "ClinicalTrials.gov API v2 快照检索",
          version: "2026-11-23",
          original: true,
          kind: "fulltext",
          url: "https://clinicaltrials.gov/api/v2/studies"
        }
      ]
    }
  ]
};
