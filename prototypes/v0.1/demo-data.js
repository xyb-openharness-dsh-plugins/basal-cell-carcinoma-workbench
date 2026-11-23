/* 基底细胞皮肤癌（小基宝 BasePal）合成演示档案数据 · 含 ClinicalTrials 523 条真实快照代表性样本 */
window.DEMO_DATA = {
  "TODAY": "2026-11-23",
  "metricDefs": [
    {
      "key": "TUMOR_SIZE_MM",
      "title": "肿瘤最大径 (皮损最大径)",
      "category": "primary_lesion",
      "unit": "mm",
      "dec": 1,
      "cat_type": "lesion_mm",
      "band_low": 0,
      "band_high": 20,
      "color": "#2d7a6e",
      "sort_order": 1
    },
    {
      "key": "LATERAL_MARGIN_MM",
      "title": "外侧组织学切缘距离",
      "category": "resection_margins",
      "unit": "mm",
      "dec": 1,
      "cat_type": "lesion_mm",
      "band_low": 1,
      "band_high": 10,
      "color": "#399384",
      "sort_order": 2
    },
    {
      "key": "DEEP_MARGIN_MM",
      "title": "深面组织学切缘距离",
      "category": "resection_margins",
      "unit": "mm",
      "dec": 1,
      "cat_type": "lesion_mm",
      "band_low": 1,
      "band_high": 10,
      "color": "#4ab3a1",
      "sort_order": 3
    },
    {
      "key": "CPK_U_L",
      "title": "肌酸激酶 (CPK)",
      "category": "targeted_safety",
      "unit": "U/L",
      "dec": 0,
      "cat_type": "lab_uln",
      "band_low": 24,
      "band_high": 170,
      "color": "#d97736",
      "sort_order": 4
    },
    {
      "key": "ALT_U_L",
      "title": "丙氨酸氨基转移酶 (ALT)",
      "category": "targeted_safety",
      "unit": "U/L",
      "dec": 0,
      "cat_type": "lab_uln",
      "band_low": 7,
      "band_high": 40,
      "color": "#e09848",
      "sort_order": 5
    },
    {
      "key": "WEIGHT_KG",
      "title": "体重",
      "category": "targeted_safety",
      "unit": "kg",
      "dec": 1,
      "cat_type": "body_weight",
      "band_low": 45,
      "band_high": 80,
      "color": "#e8af68",
      "sort_order": 6
    },
    {
      "key": "SPASMS_SEVERITY",
      "title": "肌痉挛严重度评分",
      "category": "self_lifestyle",
      "unit": "分",
      "dec": 0,
      "cat_type": "self_node",
      "band_low": 0,
      "band_high": 10,
      "color": "#c85040",
      "sort_order": 7
    },
    {
      "key": "SUN_PROTECT_SCORE",
      "title": "每日紫外线光防护指数",
      "category": "self_lifestyle",
      "unit": "分",
      "dec": 0,
      "cat_type": "self_node",
      "band_low": 0,
      "band_high": 10,
      "color": "#5b7ec2",
      "sort_order": 8
    }
  ],
  "profiles": [
    {
      "id": "demo_a_chen",
      "profileKey": "demo_a_chen",
      "name": "陈康平",
      "age": 63,
      "meta": "63 岁 · 男 · 鼻背部 H 区 · 结节溃疡型 BCC · Mohs 显微切除术后早期恢复期",
      "tag": "63 岁 · 男 · 鼻背部 H 区 · 结节溃疡型 BCC · Mohs 显微切除术后早期恢复期",
      "headline": "高危 H 区鼻背部结节溃疡型 BCC 行 Mohs 显微外科手术（两刀切缘阴性）+ 局部皮瓣推进修复术后",
      "actionPlan": "术后 2 周复查伤口拆线与皮瓣血运，术后每 3-6 个月皮肤专科随访与全身体表筛查（医生原话）",
      "dashKeys": [
        "TUMOR_SIZE_MM",
        "LATERAL_MARGIN_MM",
        "DEEP_MARGIN_MM",
        "SUN_PROTECT_SCORE"
      ],
      "createdOn": "2026-10-16",
      "isDemo": true,
      "facts": {
        "解剖分区": "H区（高危）",
        "手术方式": "Mohs显微切除术"
      },
      "metricDefs": [
        {
          "key": "TUMOR_SIZE_MM",
          "title": "肿瘤最大径 (皮损最大径)",
          "category": "primary_lesion",
          "unit": "mm",
          "dec": 1,
          "cat_type": "lesion_mm",
          "band_low": 0,
          "band_high": 20,
          "color": "#2d7a6e",
          "sort_order": 1
        },
        {
          "key": "LATERAL_MARGIN_MM",
          "title": "外侧组织学切缘距离",
          "category": "resection_margins",
          "unit": "mm",
          "dec": 1,
          "cat_type": "lesion_mm",
          "band_low": 1,
          "band_high": 10,
          "color": "#399384",
          "sort_order": 2
        },
        {
          "key": "DEEP_MARGIN_MM",
          "title": "深面组织学切缘距离",
          "category": "resection_margins",
          "unit": "mm",
          "dec": 1,
          "cat_type": "lesion_mm",
          "band_low": 1,
          "band_high": 10,
          "color": "#4ab3a1",
          "sort_order": 3
        },
        {
          "key": "CPK_U_L",
          "title": "肌酸激酶 (CPK)",
          "category": "targeted_safety",
          "unit": "U/L",
          "dec": 0,
          "cat_type": "lab_uln",
          "band_low": 24,
          "band_high": 170,
          "color": "#d97736",
          "sort_order": 4
        },
        {
          "key": "ALT_U_L",
          "title": "丙氨酸氨基转移酶 (ALT)",
          "category": "targeted_safety",
          "unit": "U/L",
          "dec": 0,
          "cat_type": "lab_uln",
          "band_low": 7,
          "band_high": 40,
          "color": "#e09848",
          "sort_order": 5
        },
        {
          "key": "WEIGHT_KG",
          "title": "体重",
          "category": "targeted_safety",
          "unit": "kg",
          "dec": 1,
          "cat_type": "body_weight",
          "band_low": 45,
          "band_high": 80,
          "color": "#e8af68",
          "sort_order": 6
        },
        {
          "key": "SPASMS_SEVERITY",
          "title": "肌痉挛严重度评分",
          "category": "self_lifestyle",
          "unit": "分",
          "dec": 0,
          "cat_type": "self_node",
          "band_low": 0,
          "band_high": 10,
          "color": "#c85040",
          "sort_order": 7
        },
        {
          "key": "SUN_PROTECT_SCORE",
          "title": "每日紫外线光防护指数",
          "category": "self_lifestyle",
          "unit": "分",
          "dec": 0,
          "cat_type": "self_node",
          "band_low": 0,
          "band_high": 10,
          "color": "#5b7ec2",
          "sort_order": 8
        }
      ],
      "metricGroups": [
        {
          "category": "primary_lesion",
          "title": "原发皮损负荷",
          "sort_order": 1
        },
        {
          "category": "resection_margins",
          "title": "手术切缘安全",
          "sort_order": 2
        },
        {
          "category": "targeted_safety",
          "title": "靶向毒性与机体负荷",
          "sort_order": 3
        },
        {
          "category": "self_lifestyle",
          "title": "自评症状与光防护",
          "sort_order": 4
        }
      ],
      "pathology": [
        {
          "id": "path-a-1",
          "recordId": "path-a-1",
          "biopsyDate": "2026-08-25",
          "specimenSite": "鼻背部正中",
          "hmlRiskZone": "H区",
          "histologicalSubtype": "结节型伴浅表溃疡",
          "depthBreslowMm": 3.2,
          "clarkLevel": "IV级",
          "ulcerationPresent": true,
          "perineuralInvasion": false,
          "sourceFacility": "复旦大学附属华山医院皮肤科",
          "reportDocId": "doc-a-path-01"
        }
      ],
      "mohsSurgeries": [
        {
          "id": "mohs-a-1",
          "surgeryId": "mohs-a-1",
          "surgeryDate": "2026-09-18",
          "anatomicalLocation": "鼻背部",
          "defectSizeMm": 18,
          "stagesCount": 2,
          "lateralMarginMm": 2.5,
          "deepMarginMm": 1.8,
          "marginClearStatus": "组织学切缘阴性 (100%全周底边缘评估)",
          "surgeonName": "徐医生",
          "hospitalName": "复旦大学附属华山医院皮肤外科",
          "notes": "第1阶段切缘外下方查见肿瘤巢残留；第2阶段扩切后外侧与深面切缘均阴性。"
        }
      ],
      "reconstructionRecords": [
        {
          "id": "recon-a-1",
          "reconId": "recon-a-1",
          "surgeryDate": "2026-09-18",
          "reconstructionType": "局部皮瓣修复",
          "graftOrFlapName": "双叶推进皮瓣 (Bilobed flap)",
          "donorSite": "鼻唇沟与鼻背侧邻近皮肤",
          "woundHealingStatus": "皮瓣血运良好，边缘轻度红肿，愈合中",
          "hospitalName": "复旦大学附属华山医院皮肤外科"
        }
      ],
      "hedgehogTherapies": [],
      "immuneTherapies": [],
      "spasmsLogs": [],
      "sunProtectionLogs": [
        {
          "id": "sun-a-1",
          "logId": "sun-a-1",
          "recordedOn": "2026-10-16",
          "recordedScore": 8,
          "outdoorHours": 1.5,
          "uvIndexValue": 3.2,
          "sunscreenApplied": true,
          "physicalShielding": true,
          "is_private": 0,
          "private": false
        }
      ],
      "skinSelfExamLogs": [
        {
          "id": "exam-a-1",
          "examId": "exam-a-1",
          "examDate": "2026-10-16",
          "bodyRegion": "面部及颈部",
          "newLesionSuspected": false,
          "dermoscopyPerformed": true,
          "is_private": 0,
          "private": false
        }
      ],
      "labs": [
        {
          "id": "lab-a-1",
          "resultId": "lab-a-1",
          "metricKey": "TUMOR_SIZE_MM",
          "metric": "肿瘤最大径 (皮损最大径)",
          "date": "2026-08-25",
          "value": 14,
          "numericValue": 14,
          "unit": "mm",
          "refLow": 0,
          "refHigh": 20,
          "method": "皮肤病理标本大体测量",
          "org": "华山医院病理科",
          "reportId": "PATH-20260825-01",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-a-2",
          "resultId": "lab-a-2",
          "metricKey": "LATERAL_MARGIN_MM",
          "metric": "外侧组织学切缘距离",
          "date": "2026-09-18",
          "value": 2.5,
          "numericValue": 2.5,
          "unit": "mm",
          "refLow": 1,
          "refHigh": 10,
          "method": "Mohs冰冻切片显微测量",
          "org": "华山医院Mohs手术室",
          "reportId": "MOHS-20260918-02",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-a-3",
          "resultId": "lab-a-3",
          "metricKey": "DEEP_MARGIN_MM",
          "metric": "深面组织学切缘距离",
          "date": "2026-09-18",
          "value": 1.8,
          "numericValue": 1.8,
          "unit": "mm",
          "refLow": 1,
          "refHigh": 10,
          "method": "Mohs冰冻切片显微测量",
          "org": "华山医院Mohs手术室",
          "reportId": "MOHS-20260918-02",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-a-4",
          "resultId": "lab-a-4",
          "metricKey": "CPK_U_L",
          "metric": "肌酸激酶 (CPK)",
          "date": "2026-10-16",
          "value": 78,
          "numericValue": 78,
          "unit": "U/L",
          "refLow": 24,
          "refHigh": 195,
          "method": "生化酶学法",
          "org": "华山医院检验科",
          "reportId": "BIO-20261016-01",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-a-5",
          "resultId": "lab-a-5",
          "metricKey": "ALT_U_L",
          "metric": "丙氨酸氨基转移酶 (ALT)",
          "date": "2026-10-16",
          "value": 22,
          "numericValue": 22,
          "unit": "U/L",
          "refLow": 9,
          "refHigh": 50,
          "method": "速率法",
          "org": "华山医院检验科",
          "reportId": "BIO-20261016-01",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-a-6",
          "resultId": "lab-a-6",
          "metricKey": "WEIGHT_KG",
          "metric": "体重",
          "date": "2026-10-16",
          "value": 68.5,
          "numericValue": 68.5,
          "unit": "kg",
          "refLow": 45,
          "refHigh": 80,
          "method": "标准体重计",
          "org": "门诊分诊台",
          "reportId": "WT-20261016-01",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-a-7",
          "resultId": "lab-a-7",
          "metricKey": "SPASMS_SEVERITY",
          "metric": "肌痉挛严重度评分",
          "date": "2026-10-16",
          "value": 0,
          "numericValue": 0,
          "unit": "分",
          "refLow": 0,
          "refHigh": 10,
          "method": "患者自评0-10 NRS",
          "org": "自评",
          "reportId": "SELF-20261016-01",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-a-8",
          "resultId": "lab-a-8",
          "metricKey": "SUN_PROTECT_SCORE",
          "metric": "每日紫外线光防护指数",
          "date": "2026-10-16",
          "value": 8,
          "numericValue": 8,
          "unit": "分",
          "refLow": 0,
          "refHigh": 10,
          "method": "每日光防护自评",
          "org": "自测",
          "reportId": "SELF-20261016-02",
          "is_private": 0,
          "private": false
        }
      ],
      "feelings": [
        {
          "id": "feel-a-3",
          "feelingId": "feel-a-3",
          "date": "2026-10-16",
          "topic": "门诊拆线复查",
          "body": "术后一个月门诊复查，医生说皮瓣存活良好，叮嘱做好鼻部防晒",
          "author": "本人",
          "is_private": 0,
          "private": false
        },
        {
          "id": "feel-a-2",
          "feelingId": "feel-a-2",
          "date": "2026-10-12",
          "topic": "夜间伤口紧绷牵拉",
          "body": "夜里伤口周围偶尔牵拉刺痛，总担心是不是没切干净复发了，没敢跟老伴说",
          "author": "本人",
          "is_private": 1,
          "private": true
        },
        {
          "id": "feel-a-1",
          "feelingId": "feel-a-1",
          "date": "2026-09-20",
          "topic": "术后面容焦虑",
          "body": "鼻梁上的皮瓣缝线看着很明显，出门总怕别人盯着看，心情很低落",
          "author": "本人",
          "is_private": 1,
          "private": true
        }
      ],
      "visitPrepItems": [
        {
          "id": "prep-a-1",
          "itemId": "prep-a-1",
          "category": "伤口与护理",
          "questionText": "鼻部皮瓣缝合处拆线后多久可以涂抹硅酮祛疤凝胶？",
          "sourceRef": "术后医嘱记录",
          "isSelected": true,
          "isAnswered": false,
          "is_private": 0,
          "private": false
        },
        {
          "id": "prep-a-2",
          "itemId": "prep-a-2",
          "category": "日常防护",
          "questionText": "出门戴遮阳帽会压到鼻梁伤口，是否有推荐的无压迫防晒方式？",
          "sourceRef": "自诉记录",
          "isSelected": true,
          "isAnswered": false,
          "is_private": 0,
          "private": false
        }
      ],
      "reports": [
        {
          "id": "rep-a-2",
          "reportId": "rep-a-2",
          "date": "2026-09-18",
          "reportDate": "2026-09-18",
          "reportKind": "手术记录",
          "title": "鼻背部Mohs显微描绘手术及局部双叶皮瓣成形术记录",
          "keyFindings": "Mohs第二阶段达组织学切缘阴性，创面以邻近推进皮瓣整复。",
          "hospital": "复旦大学附属华山医院",
          "docId": "doc-a-2",
          "is_private": 0,
          "private": false,
          "fullText": "【复旦大学附属华山医院 · Mohs 显微描记手术及即刻皮瓣修复记录】\n手术日期：2026-09-18\n受检/手术患者：陈康平（男，64 岁）\n部位：鼻背部高危 H 区\n冰冻切片切缘记录：第 1 轮第 12–6 点方向外侧切缘见残余肿瘤细胞巢；第 2 轮扩切 2.0 mm 后，外侧切缘（最近 2.5 mm）及深面切缘（最近 1.8 mm）各象限均未见肿瘤细胞残留，达到 R0 组织学阴性。\n修复方式：鼻背滑行皮瓣无张力对合缝合。\n提示：记录来自合成示例，仅供工作台整理演示，实际临床处理以主诊医生医嘱为准。"
        },
        {
          "id": "rep-a-1",
          "reportId": "rep-a-1",
          "date": "2026-08-25",
          "reportDate": "2026-08-25",
          "reportKind": "病理报告",
          "title": "鼻背部皮肤活检组织病理诊断报告",
          "keyFindings": "结节型基底细胞癌，基底细胞团巢状浸润至真皮网状层，边缘局灶溃疡形成。",
          "hospital": "复旦大学附属华山医院",
          "docId": "doc-a-1",
          "is_private": 0,
          "private": false,
          "fullText": "【复旦大学附属华山医院 · 皮肤活检组织病理诊断报告】\n检查日期：2026-08-25\n临床部位：鼻背部 14 mm × 11 mm 珍珠样隆起伴中央浅表溃疡\n镜下所见：表皮下方真皮层内见大小不等基底细胞样肿瘤细胞团巢，周边呈栅栏状排列，肿瘤巢与周围间质之间可见特征性收缩间隙；未见明确神经周围浸润。\n病理类型记述：结节型基底细胞癌（低危亚型），位于高危 H 区，记录皮损最大径 14.0 mm。\n提示：合成示例报告原文。"
        }
      ],
      "documents": [
        {
          "id": "doc-a-2",
          "docId": "doc-a-2",
          "name": "huashan-mohs-surgery-20260918.pdf",
          "fileName": "huashan-mohs-surgery-20260918.pdf",
          "docKind": "手术记录单",
          "date": "2026-09-18",
          "docDate": "2026-09-18",
          "fileSizeBytes": 2097152,
          "mimeType": "application/pdf",
          "storagePath": "/docs/demo/a_surgery.pdf",
          "isVerified": true,
          "is_private": 0,
          "private": false
        },
        {
          "id": "doc-a-1",
          "docId": "doc-a-1",
          "name": "huashan-pathology-20260825.pdf",
          "fileName": "huashan-pathology-20260825.pdf",
          "docKind": "病理报告扫描件",
          "date": "2026-08-25",
          "docDate": "2026-08-25",
          "fileSizeBytes": 1048576,
          "mimeType": "application/pdf",
          "storagePath": "/docs/demo/a_pathology.pdf",
          "isVerified": true,
          "is_private": 0,
          "private": false
        }
      ],
      "meds": [
        {
          "id": "med-a-1",
          "medId": "med-a-1",
          "drugName": "重组人表皮生长因子凝胶",
          "name": "重组人表皮生长因子凝胶",
          "dosage": "适量",
          "frequency": "外用 bid",
          "startedOn": "2026-09-19",
          "endedOn": null,
          "reasonText": "促进术后皮瓣创面愈合"
        }
      ],
      "savedTrials": [
        {
          "id": "trial-a-1",
          "matchId": "trial-a-1",
          "recordId": "NCT05230001",
          "rankTier": "字段都对得上",
          "matchRatioPct": 85,
          "comparedCount": 6,
          "criteriaNotes": "入排标准包含术后切缘阴性随访队列，年龄符合要求，无免疫缺陷",
          "savedStatus": false
        },
        {
          "id": "trial-a-2",
          "matchId": "trial-a-2",
          "recordId": "NCT05230002",
          "rankTier": "部分对得上",
          "matchRatioPct": 60,
          "comparedCount": 5,
          "criteriaNotes": "招募头面部皮肤恶性肿瘤术后防晒干预研究，需补充近3个月日照时数",
          "savedStatus": false
        }
      ]
    },
    {
      "id": "demo_b_zhang",
      "profileKey": "demo_b_zhang",
      "name": "张爱珍",
      "age": 71,
      "meta": "71 岁 · 女 · 左面颊部 M 区 · 局部晚期浸润型不可手术切除 · 口服维莫德吉靶向治疗第 18 个月",
      "tag": "71 岁 · 女 · 左面颊部 M 区 · 局部晚期浸润型不可手术切除 · 口服维莫德吉靶向治疗第 18 个月",
      "headline": "局部晚期浸润型 BCC 侵及眶下区不耐受扩大切除，口服维莫德吉 150mg qd 靶向维持治疗 18 个月全周期毒性随访",
      "actionPlan": "持续每日口服维莫德吉，每月监测 CPK 与肝肾功能，每 3 个月面部增强 MRI 评估病灶并警惕严重肌痉挛与恶液质（医生原话）",
      "dashKeys": [
        "CPK_U_L",
        "ALT_U_L",
        "WEIGHT_KG",
        "SPASMS_SEVERITY"
      ],
      "createdOn": "2026-11-15",
      "isDemo": true,
      "facts": {
        "解剖分区": "M区（中危）",
        "治疗方式": "Hedgehog抑制剂靶向治疗"
      },
      "metricDefs": [
        {
          "key": "TUMOR_SIZE_MM",
          "title": "肿瘤最大径 (皮损最大径)",
          "category": "primary_lesion",
          "unit": "mm",
          "dec": 1,
          "cat_type": "lesion_mm",
          "band_low": 0,
          "band_high": 20,
          "color": "#2d7a6e",
          "sort_order": 1
        },
        {
          "key": "LATERAL_MARGIN_MM",
          "title": "外侧组织学切缘距离",
          "category": "resection_margins",
          "unit": "mm",
          "dec": 1,
          "cat_type": "lesion_mm",
          "band_low": 1,
          "band_high": 10,
          "color": "#399384",
          "sort_order": 2
        },
        {
          "key": "DEEP_MARGIN_MM",
          "title": "深面组织学切缘距离",
          "category": "resection_margins",
          "unit": "mm",
          "dec": 1,
          "cat_type": "lesion_mm",
          "band_low": 1,
          "band_high": 10,
          "color": "#4ab3a1",
          "sort_order": 3
        },
        {
          "key": "CPK_U_L",
          "title": "肌酸激酶 (CPK)",
          "category": "targeted_safety",
          "unit": "U/L",
          "dec": 0,
          "cat_type": "lab_uln",
          "band_low": 24,
          "band_high": 170,
          "color": "#d97736",
          "sort_order": 4
        },
        {
          "key": "ALT_U_L",
          "title": "丙氨酸氨基转移酶 (ALT)",
          "category": "targeted_safety",
          "unit": "U/L",
          "dec": 0,
          "cat_type": "lab_uln",
          "band_low": 7,
          "band_high": 40,
          "color": "#e09848",
          "sort_order": 5
        },
        {
          "key": "WEIGHT_KG",
          "title": "体重",
          "category": "targeted_safety",
          "unit": "kg",
          "dec": 1,
          "cat_type": "body_weight",
          "band_low": 45,
          "band_high": 80,
          "color": "#e8af68",
          "sort_order": 6
        },
        {
          "key": "SPASMS_SEVERITY",
          "title": "肌痉挛严重度评分",
          "category": "self_lifestyle",
          "unit": "分",
          "dec": 0,
          "cat_type": "self_node",
          "band_low": 0,
          "band_high": 10,
          "color": "#c85040",
          "sort_order": 7
        },
        {
          "key": "SUN_PROTECT_SCORE",
          "title": "每日紫外线光防护指数",
          "category": "self_lifestyle",
          "unit": "分",
          "dec": 0,
          "cat_type": "self_node",
          "band_low": 0,
          "band_high": 10,
          "color": "#5b7ec2",
          "sort_order": 8
        }
      ],
      "metricGroups": [
        {
          "category": "primary_lesion",
          "title": "原发皮损负荷",
          "sort_order": 1
        },
        {
          "category": "resection_margins",
          "title": "手术切缘安全",
          "sort_order": 2
        },
        {
          "category": "targeted_safety",
          "title": "靶向毒性与机体负荷",
          "sort_order": 3
        },
        {
          "category": "self_lifestyle",
          "title": "自评症状与光防护",
          "sort_order": 4
        }
      ],
      "pathology": [
        {
          "id": "path-b-1",
          "recordId": "path-b-1",
          "biopsyDate": "2025-04-20",
          "specimenSite": "左面颊部近下眼睑",
          "hmlRiskZone": "M区",
          "histologicalSubtype": "浸润型伴硬化型基底细胞癌",
          "depthBreslowMm": 8.5,
          "clarkLevel": "V级",
          "ulcerationPresent": true,
          "perineuralInvasion": true,
          "sourceFacility": "中国医学科学院皮肤病医院",
          "reportDocId": "doc-b-path-01"
        }
      ],
      "mohsSurgeries": [],
      "reconstructionRecords": [],
      "hedgehogTherapies": [
        {
          "id": "hedge-b-1",
          "therapyId": "hedge-b-1",
          "drugName": "维莫德吉胶囊 (Vismodegib)",
          "dailyDoseMg": 150,
          "startedOn": "2025-05-10",
          "endedOn": null,
          "adherenceStatus": "规律按时每日服药，偶因轻度恶心于晚餐后服用",
          "prescriber": "李主任医师",
          "notes": "用于不可手术切除的局部晚期基底细胞癌 (laBCC)"
        }
      ],
      "immuneTherapies": [],
      "spasmsLogs": [
        {
          "id": "spasm-b-8",
          "logId": "spasm-b-8",
          "recordedOn": "2026-11-15",
          "recordedScore": 2,
          "affectedMuscle": "小腿腓肠肌及下肢肌肉",
          "durationMinutes": 5,
          "triggerFactor": "夜间受凉或活动后",
          "is_private": 0,
          "private": false
        },
        {
          "id": "spasm-b-7",
          "logId": "spasm-b-7",
          "recordedOn": "2026-09-20",
          "recordedScore": 2,
          "affectedMuscle": "小腿腓肠肌及下肢肌肉",
          "durationMinutes": 5,
          "triggerFactor": "夜间受凉或活动后",
          "is_private": 0,
          "private": false
        },
        {
          "id": "spasm-b-6",
          "logId": "spasm-b-6",
          "recordedOn": "2026-07-18",
          "recordedScore": 3,
          "affectedMuscle": "小腿腓肠肌及下肢肌肉",
          "durationMinutes": 5,
          "triggerFactor": "夜间受凉或活动后",
          "is_private": 0,
          "private": false
        },
        {
          "id": "spasm-b-5",
          "logId": "spasm-b-5",
          "recordedOn": "2026-04-16",
          "recordedScore": 4,
          "affectedMuscle": "小腿腓肠肌及下肢肌肉",
          "durationMinutes": 15,
          "triggerFactor": "夜间受凉或活动后",
          "is_private": 0,
          "private": false
        },
        {
          "id": "spasm-b-4",
          "logId": "spasm-b-4",
          "recordedOn": "2026-01-20",
          "recordedScore": 6,
          "affectedMuscle": "小腿腓肠肌及下肢肌肉",
          "durationMinutes": 15,
          "triggerFactor": "夜间受凉或活动后",
          "is_private": 0,
          "private": false
        },
        {
          "id": "spasm-b-3",
          "logId": "spasm-b-3",
          "recordedOn": "2025-10-18",
          "recordedScore": 8,
          "affectedMuscle": "小腿腓肠肌及下肢肌肉",
          "durationMinutes": 15,
          "triggerFactor": "夜间受凉或活动后",
          "is_private": 0,
          "private": false
        },
        {
          "id": "spasm-b-2",
          "logId": "spasm-b-2",
          "recordedOn": "2025-07-15",
          "recordedScore": 3,
          "affectedMuscle": "小腿腓肠肌及下肢肌肉",
          "durationMinutes": 5,
          "triggerFactor": "夜间受凉或活动后",
          "is_private": 0,
          "private": false
        },
        {
          "id": "spasm-b-1",
          "logId": "spasm-b-1",
          "recordedOn": "2025-05-10",
          "recordedScore": 0,
          "affectedMuscle": "小腿腓肠肌及下肢肌肉",
          "durationMinutes": 5,
          "triggerFactor": "夜间受凉或活动后",
          "is_private": 0,
          "private": false
        }
      ],
      "sunProtectionLogs": [
        {
          "id": "sun-b-8",
          "logId": "sun-b-8",
          "recordedOn": "2026-11-15",
          "recordedScore": 9,
          "outdoorHours": 1,
          "uvIndexValue": 4,
          "sunscreenApplied": true,
          "physicalShielding": true,
          "is_private": 0,
          "private": false
        },
        {
          "id": "sun-b-7",
          "logId": "sun-b-7",
          "recordedOn": "2026-09-20",
          "recordedScore": 9,
          "outdoorHours": 1,
          "uvIndexValue": 4,
          "sunscreenApplied": true,
          "physicalShielding": true,
          "is_private": 0,
          "private": false
        },
        {
          "id": "sun-b-6",
          "logId": "sun-b-6",
          "recordedOn": "2026-07-18",
          "recordedScore": 9,
          "outdoorHours": 1,
          "uvIndexValue": 4,
          "sunscreenApplied": true,
          "physicalShielding": true,
          "is_private": 0,
          "private": false
        },
        {
          "id": "sun-b-5",
          "logId": "sun-b-5",
          "recordedOn": "2026-04-16",
          "recordedScore": 8,
          "outdoorHours": 1,
          "uvIndexValue": 4,
          "sunscreenApplied": true,
          "physicalShielding": true,
          "is_private": 0,
          "private": false
        },
        {
          "id": "sun-b-4",
          "logId": "sun-b-4",
          "recordedOn": "2026-01-20",
          "recordedScore": 8,
          "outdoorHours": 1,
          "uvIndexValue": 4,
          "sunscreenApplied": true,
          "physicalShielding": true,
          "is_private": 0,
          "private": false
        },
        {
          "id": "sun-b-3",
          "logId": "sun-b-3",
          "recordedOn": "2025-10-18",
          "recordedScore": 7,
          "outdoorHours": 1,
          "uvIndexValue": 4,
          "sunscreenApplied": true,
          "physicalShielding": true,
          "is_private": 0,
          "private": false
        },
        {
          "id": "sun-b-2",
          "logId": "sun-b-2",
          "recordedOn": "2025-07-15",
          "recordedScore": 6,
          "outdoorHours": 1,
          "uvIndexValue": 4,
          "sunscreenApplied": true,
          "physicalShielding": true,
          "is_private": 0,
          "private": false
        },
        {
          "id": "sun-b-1",
          "logId": "sun-b-1",
          "recordedOn": "2025-05-10",
          "recordedScore": 4,
          "outdoorHours": 1,
          "uvIndexValue": 4,
          "sunscreenApplied": true,
          "physicalShielding": true,
          "is_private": 0,
          "private": false
        }
      ],
      "skinSelfExamLogs": [],
      "labs": [
        {
          "id": "lab-b-cpk-1",
          "resultId": "lab-b-cpk-1",
          "metricKey": "CPK_U_L",
          "metric": "肌酸激酶 (CPK)",
          "date": "2025-05-10",
          "value": 85,
          "numericValue": 85,
          "unit": "U/L",
          "refLow": 24,
          "refHigh": 170,
          "method": "酶动力学法",
          "org": "皮研所生化室",
          "reportId": "BIO-2025-1",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-alt-1",
          "resultId": "lab-b-alt-1",
          "metricKey": "ALT_U_L",
          "metric": "丙氨酸氨基转移酶 (ALT)",
          "date": "2025-05-10",
          "value": 26,
          "numericValue": 26,
          "unit": "U/L",
          "refLow": 7,
          "refHigh": 40,
          "method": "速率法",
          "org": "皮研所生化室",
          "reportId": "BIO-2025-1",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-wt-1",
          "resultId": "lab-b-wt-1",
          "metricKey": "WEIGHT_KG",
          "metric": "体重",
          "date": "2025-05-10",
          "value": 62,
          "numericValue": 62,
          "unit": "kg",
          "refLow": 45,
          "refHigh": 80,
          "method": "医院门诊标准体重计",
          "org": "门诊分诊台",
          "reportId": "WT-2025-1",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-size-1",
          "resultId": "lab-b-size-1",
          "metricKey": "TUMOR_SIZE_MM",
          "metric": "肿瘤最大径 (皮损最大径)",
          "date": "2025-05-10",
          "value": 38,
          "numericValue": 38,
          "unit": "mm",
          "refLow": 0,
          "refHigh": 20,
          "method": "临床卡尺测量",
          "org": "皮肤科门诊",
          "reportId": "SIZE-2025-1",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-spasm-1",
          "resultId": "lab-b-spasm-1",
          "metricKey": "SPASMS_SEVERITY",
          "metric": "肌痉挛严重度评分",
          "date": "2025-05-10",
          "value": 0,
          "numericValue": 0,
          "unit": "分",
          "refLow": 0,
          "refHigh": 10,
          "method": "肌痉挛0-10 NRS自评",
          "org": "自评",
          "reportId": "SELF-S-1",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-sun-1",
          "resultId": "lab-b-sun-1",
          "metricKey": "SUN_PROTECT_SCORE",
          "metric": "每日紫外线光防护指数",
          "date": "2025-05-10",
          "value": 4,
          "numericValue": 4,
          "unit": "分",
          "refLow": 0,
          "refHigh": 10,
          "method": "每日防晒行为综合评分",
          "org": "自评",
          "reportId": "SELF-P-1",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-cpk-2",
          "resultId": "lab-b-cpk-2",
          "metricKey": "CPK_U_L",
          "metric": "肌酸激酶 (CPK)",
          "date": "2025-07-15",
          "value": 165,
          "numericValue": 165,
          "unit": "U/L",
          "refLow": 24,
          "refHigh": 170,
          "method": "酶动力学法",
          "org": "皮研所生化室",
          "reportId": "BIO-2025-2",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-alt-2",
          "resultId": "lab-b-alt-2",
          "metricKey": "ALT_U_L",
          "metric": "丙氨酸氨基转移酶 (ALT)",
          "date": "2025-07-15",
          "value": 38,
          "numericValue": 38,
          "unit": "U/L",
          "refLow": 7,
          "refHigh": 40,
          "method": "速率法",
          "org": "皮研所生化室",
          "reportId": "BIO-2025-2",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-wt-2",
          "resultId": "lab-b-wt-2",
          "metricKey": "WEIGHT_KG",
          "metric": "体重",
          "date": "2025-07-15",
          "value": 60.5,
          "numericValue": 60.5,
          "unit": "kg",
          "refLow": 45,
          "refHigh": 80,
          "method": "医院门诊标准体重计",
          "org": "门诊分诊台",
          "reportId": "WT-2025-2",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-size-2",
          "resultId": "lab-b-size-2",
          "metricKey": "TUMOR_SIZE_MM",
          "metric": "肿瘤最大径 (皮损最大径)",
          "date": "2025-07-15",
          "value": 32,
          "numericValue": 32,
          "unit": "mm",
          "refLow": 0,
          "refHigh": 20,
          "method": "临床卡尺测量",
          "org": "皮肤科门诊",
          "reportId": "SIZE-2025-2",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-spasm-2",
          "resultId": "lab-b-spasm-2",
          "metricKey": "SPASMS_SEVERITY",
          "metric": "肌痉挛严重度评分",
          "date": "2025-07-15",
          "value": 3,
          "numericValue": 3,
          "unit": "分",
          "refLow": 0,
          "refHigh": 10,
          "method": "肌痉挛0-10 NRS自评",
          "org": "自评",
          "reportId": "SELF-S-2",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-sun-2",
          "resultId": "lab-b-sun-2",
          "metricKey": "SUN_PROTECT_SCORE",
          "metric": "每日紫外线光防护指数",
          "date": "2025-07-15",
          "value": 6,
          "numericValue": 6,
          "unit": "分",
          "refLow": 0,
          "refHigh": 10,
          "method": "每日防晒行为综合评分",
          "org": "自评",
          "reportId": "SELF-P-2",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-cpk-3",
          "resultId": "lab-b-cpk-3",
          "metricKey": "CPK_U_L",
          "metric": "肌酸激酶 (CPK)",
          "date": "2025-10-18",
          "value": 340,
          "numericValue": 340,
          "unit": "U/L",
          "refLow": 24,
          "refHigh": 170,
          "method": "酶动力学法",
          "org": "皮研所生化室",
          "reportId": "BIO-2025-3",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-alt-3",
          "resultId": "lab-b-alt-3",
          "metricKey": "ALT_U_L",
          "metric": "丙氨酸氨基转移酶 (ALT)",
          "date": "2025-10-18",
          "value": 65,
          "numericValue": 65,
          "unit": "U/L",
          "refLow": 7,
          "refHigh": 40,
          "method": "速率法",
          "org": "皮研所生化室",
          "reportId": "BIO-2025-3",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-wt-3",
          "resultId": "lab-b-wt-3",
          "metricKey": "WEIGHT_KG",
          "metric": "体重",
          "date": "2025-10-18",
          "value": 58.2,
          "numericValue": 58.2,
          "unit": "kg",
          "refLow": 45,
          "refHigh": 80,
          "method": "医院门诊标准体重计",
          "org": "门诊分诊台",
          "reportId": "WT-2025-3",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-size-3",
          "resultId": "lab-b-size-3",
          "metricKey": "TUMOR_SIZE_MM",
          "metric": "肿瘤最大径 (皮损最大径)",
          "date": "2025-10-18",
          "value": 24,
          "numericValue": 24,
          "unit": "mm",
          "refLow": 0,
          "refHigh": 20,
          "method": "临床卡尺测量",
          "org": "皮肤科门诊",
          "reportId": "SIZE-2025-3",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-spasm-3",
          "resultId": "lab-b-spasm-3",
          "metricKey": "SPASMS_SEVERITY",
          "metric": "肌痉挛严重度评分",
          "date": "2025-10-18",
          "value": 8,
          "numericValue": 8,
          "unit": "分",
          "refLow": 0,
          "refHigh": 10,
          "method": "肌痉挛0-10 NRS自评",
          "org": "自评",
          "reportId": "SELF-S-3",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-sun-3",
          "resultId": "lab-b-sun-3",
          "metricKey": "SUN_PROTECT_SCORE",
          "metric": "每日紫外线光防护指数",
          "date": "2025-10-18",
          "value": 7,
          "numericValue": 7,
          "unit": "分",
          "refLow": 0,
          "refHigh": 10,
          "method": "每日防晒行为综合评分",
          "org": "自评",
          "reportId": "SELF-P-3",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-cpk-4",
          "resultId": "lab-b-cpk-4",
          "metricKey": "CPK_U_L",
          "metric": "肌酸激酶 (CPK)",
          "date": "2026-01-20",
          "value": 280,
          "numericValue": 280,
          "unit": "U/L",
          "refLow": 24,
          "refHigh": 170,
          "method": "酶动力学法",
          "org": "皮研所生化室",
          "reportId": "BIO-2025-4",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-alt-4",
          "resultId": "lab-b-alt-4",
          "metricKey": "ALT_U_L",
          "metric": "丙氨酸氨基转移酶 (ALT)",
          "date": "2026-01-20",
          "value": 52,
          "numericValue": 52,
          "unit": "U/L",
          "refLow": 7,
          "refHigh": 40,
          "method": "速率法",
          "org": "皮研所生化室",
          "reportId": "BIO-2025-4",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-wt-4",
          "resultId": "lab-b-wt-4",
          "metricKey": "WEIGHT_KG",
          "metric": "体重",
          "date": "2026-01-20",
          "value": 56.8,
          "numericValue": 56.8,
          "unit": "kg",
          "refLow": 45,
          "refHigh": 80,
          "method": "医院门诊标准体重计",
          "org": "门诊分诊台",
          "reportId": "WT-2025-4",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-size-4",
          "resultId": "lab-b-size-4",
          "metricKey": "TUMOR_SIZE_MM",
          "metric": "肿瘤最大径 (皮损最大径)",
          "date": "2026-01-20",
          "value": 18,
          "numericValue": 18,
          "unit": "mm",
          "refLow": 0,
          "refHigh": 20,
          "method": "临床卡尺测量",
          "org": "皮肤科门诊",
          "reportId": "SIZE-2025-4",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-spasm-4",
          "resultId": "lab-b-spasm-4",
          "metricKey": "SPASMS_SEVERITY",
          "metric": "肌痉挛严重度评分",
          "date": "2026-01-20",
          "value": 6,
          "numericValue": 6,
          "unit": "分",
          "refLow": 0,
          "refHigh": 10,
          "method": "肌痉挛0-10 NRS自评",
          "org": "自评",
          "reportId": "SELF-S-4",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-sun-4",
          "resultId": "lab-b-sun-4",
          "metricKey": "SUN_PROTECT_SCORE",
          "metric": "每日紫外线光防护指数",
          "date": "2026-01-20",
          "value": 8,
          "numericValue": 8,
          "unit": "分",
          "refLow": 0,
          "refHigh": 10,
          "method": "每日防晒行为综合评分",
          "org": "自评",
          "reportId": "SELF-P-4",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-cpk-5",
          "resultId": "lab-b-cpk-5",
          "metricKey": "CPK_U_L",
          "metric": "肌酸激酶 (CPK)",
          "date": "2026-04-16",
          "value": 195,
          "numericValue": 195,
          "unit": "U/L",
          "refLow": 24,
          "refHigh": 170,
          "method": "酶动力学法",
          "org": "皮研所生化室",
          "reportId": "BIO-2025-5",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-alt-5",
          "resultId": "lab-b-alt-5",
          "metricKey": "ALT_U_L",
          "metric": "丙氨酸氨基转移酶 (ALT)",
          "date": "2026-04-16",
          "value": 44,
          "numericValue": 44,
          "unit": "U/L",
          "refLow": 7,
          "refHigh": 40,
          "method": "速率法",
          "org": "皮研所生化室",
          "reportId": "BIO-2025-5",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-wt-5",
          "resultId": "lab-b-wt-5",
          "metricKey": "WEIGHT_KG",
          "metric": "体重",
          "date": "2026-04-16",
          "value": 56,
          "numericValue": 56,
          "unit": "kg",
          "refLow": 45,
          "refHigh": 80,
          "method": "医院门诊标准体重计",
          "org": "门诊分诊台",
          "reportId": "WT-2025-5",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-size-5",
          "resultId": "lab-b-size-5",
          "metricKey": "TUMOR_SIZE_MM",
          "metric": "肿瘤最大径 (皮损最大径)",
          "date": "2026-04-16",
          "value": 14,
          "numericValue": 14,
          "unit": "mm",
          "refLow": 0,
          "refHigh": 20,
          "method": "临床卡尺测量",
          "org": "皮肤科门诊",
          "reportId": "SIZE-2025-5",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-spasm-5",
          "resultId": "lab-b-spasm-5",
          "metricKey": "SPASMS_SEVERITY",
          "metric": "肌痉挛严重度评分",
          "date": "2026-04-16",
          "value": 4,
          "numericValue": 4,
          "unit": "分",
          "refLow": 0,
          "refHigh": 10,
          "method": "肌痉挛0-10 NRS自评",
          "org": "自评",
          "reportId": "SELF-S-5",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-sun-5",
          "resultId": "lab-b-sun-5",
          "metricKey": "SUN_PROTECT_SCORE",
          "metric": "每日紫外线光防护指数",
          "date": "2026-04-16",
          "value": 8,
          "numericValue": 8,
          "unit": "分",
          "refLow": 0,
          "refHigh": 10,
          "method": "每日防晒行为综合评分",
          "org": "自评",
          "reportId": "SELF-P-5",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-cpk-6",
          "resultId": "lab-b-cpk-6",
          "metricKey": "CPK_U_L",
          "metric": "肌酸激酶 (CPK)",
          "date": "2026-07-18",
          "value": 180,
          "numericValue": 180,
          "unit": "U/L",
          "refLow": 24,
          "refHigh": 170,
          "method": "酶动力学法",
          "org": "皮研所生化室",
          "reportId": "BIO-2025-6",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-alt-6",
          "resultId": "lab-b-alt-6",
          "metricKey": "ALT_U_L",
          "metric": "丙氨酸氨基转移酶 (ALT)",
          "date": "2026-07-18",
          "value": 36,
          "numericValue": 36,
          "unit": "U/L",
          "refLow": 7,
          "refHigh": 40,
          "method": "速率法",
          "org": "皮研所生化室",
          "reportId": "BIO-2025-6",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-wt-6",
          "resultId": "lab-b-wt-6",
          "metricKey": "WEIGHT_KG",
          "metric": "体重",
          "date": "2026-07-18",
          "value": 55.5,
          "numericValue": 55.5,
          "unit": "kg",
          "refLow": 45,
          "refHigh": 80,
          "method": "医院门诊标准体重计",
          "org": "门诊分诊台",
          "reportId": "WT-2025-6",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-size-6",
          "resultId": "lab-b-size-6",
          "metricKey": "TUMOR_SIZE_MM",
          "metric": "肿瘤最大径 (皮损最大径)",
          "date": "2026-07-18",
          "value": 11,
          "numericValue": 11,
          "unit": "mm",
          "refLow": 0,
          "refHigh": 20,
          "method": "临床卡尺测量",
          "org": "皮肤科门诊",
          "reportId": "SIZE-2025-6",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-spasm-6",
          "resultId": "lab-b-spasm-6",
          "metricKey": "SPASMS_SEVERITY",
          "metric": "肌痉挛严重度评分",
          "date": "2026-07-18",
          "value": 3,
          "numericValue": 3,
          "unit": "分",
          "refLow": 0,
          "refHigh": 10,
          "method": "肌痉挛0-10 NRS自评",
          "org": "自评",
          "reportId": "SELF-S-6",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-sun-6",
          "resultId": "lab-b-sun-6",
          "metricKey": "SUN_PROTECT_SCORE",
          "metric": "每日紫外线光防护指数",
          "date": "2026-07-18",
          "value": 9,
          "numericValue": 9,
          "unit": "分",
          "refLow": 0,
          "refHigh": 10,
          "method": "每日防晒行为综合评分",
          "org": "自评",
          "reportId": "SELF-P-6",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-cpk-7",
          "resultId": "lab-b-cpk-7",
          "metricKey": "CPK_U_L",
          "metric": "肌酸激酶 (CPK)",
          "date": "2026-09-20",
          "value": 160,
          "numericValue": 160,
          "unit": "U/L",
          "refLow": 24,
          "refHigh": 170,
          "method": "酶动力学法",
          "org": "皮研所生化室",
          "reportId": "BIO-2025-7",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-alt-7",
          "resultId": "lab-b-alt-7",
          "metricKey": "ALT_U_L",
          "metric": "丙氨酸氨基转移酶 (ALT)",
          "date": "2026-09-20",
          "value": 32,
          "numericValue": 32,
          "unit": "U/L",
          "refLow": 7,
          "refHigh": 40,
          "method": "速率法",
          "org": "皮研所生化室",
          "reportId": "BIO-2025-7",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-wt-7",
          "resultId": "lab-b-wt-7",
          "metricKey": "WEIGHT_KG",
          "metric": "体重",
          "date": "2026-09-20",
          "value": 55.8,
          "numericValue": 55.8,
          "unit": "kg",
          "refLow": 45,
          "refHigh": 80,
          "method": "医院门诊标准体重计",
          "org": "门诊分诊台",
          "reportId": "WT-2025-7",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-size-7",
          "resultId": "lab-b-size-7",
          "metricKey": "TUMOR_SIZE_MM",
          "metric": "肿瘤最大径 (皮损最大径)",
          "date": "2026-09-20",
          "value": 9,
          "numericValue": 9,
          "unit": "mm",
          "refLow": 0,
          "refHigh": 20,
          "method": "临床卡尺测量",
          "org": "皮肤科门诊",
          "reportId": "SIZE-2025-7",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-spasm-7",
          "resultId": "lab-b-spasm-7",
          "metricKey": "SPASMS_SEVERITY",
          "metric": "肌痉挛严重度评分",
          "date": "2026-09-20",
          "value": 2,
          "numericValue": 2,
          "unit": "分",
          "refLow": 0,
          "refHigh": 10,
          "method": "肌痉挛0-10 NRS自评",
          "org": "自评",
          "reportId": "SELF-S-7",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-sun-7",
          "resultId": "lab-b-sun-7",
          "metricKey": "SUN_PROTECT_SCORE",
          "metric": "每日紫外线光防护指数",
          "date": "2026-09-20",
          "value": 9,
          "numericValue": 9,
          "unit": "分",
          "refLow": 0,
          "refHigh": 10,
          "method": "每日防晒行为综合评分",
          "org": "自评",
          "reportId": "SELF-P-7",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-cpk-8",
          "resultId": "lab-b-cpk-8",
          "metricKey": "CPK_U_L",
          "metric": "肌酸激酶 (CPK)",
          "date": "2026-11-15",
          "value": 145,
          "numericValue": 145,
          "unit": "U/L",
          "refLow": 24,
          "refHigh": 170,
          "method": "酶动力学法",
          "org": "皮研所生化室",
          "reportId": "BIO-2025-8",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-alt-8",
          "resultId": "lab-b-alt-8",
          "metricKey": "ALT_U_L",
          "metric": "丙氨酸氨基转移酶 (ALT)",
          "date": "2026-11-15",
          "value": 28,
          "numericValue": 28,
          "unit": "U/L",
          "refLow": 7,
          "refHigh": 40,
          "method": "速率法",
          "org": "皮研所生化室",
          "reportId": "BIO-2025-8",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-wt-8",
          "resultId": "lab-b-wt-8",
          "metricKey": "WEIGHT_KG",
          "metric": "体重",
          "date": "2026-11-15",
          "value": 56.2,
          "numericValue": 56.2,
          "unit": "kg",
          "refLow": 45,
          "refHigh": 80,
          "method": "医院门诊标准体重计",
          "org": "门诊分诊台",
          "reportId": "WT-2025-8",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-size-8",
          "resultId": "lab-b-size-8",
          "metricKey": "TUMOR_SIZE_MM",
          "metric": "肿瘤最大径 (皮损最大径)",
          "date": "2026-11-15",
          "value": 8.5,
          "numericValue": 8.5,
          "unit": "mm",
          "refLow": 0,
          "refHigh": 20,
          "method": "临床卡尺测量",
          "org": "皮肤科门诊",
          "reportId": "SIZE-2025-8",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-spasm-8",
          "resultId": "lab-b-spasm-8",
          "metricKey": "SPASMS_SEVERITY",
          "metric": "肌痉挛严重度评分",
          "date": "2026-11-15",
          "value": 2,
          "numericValue": 2,
          "unit": "分",
          "refLow": 0,
          "refHigh": 10,
          "method": "肌痉挛0-10 NRS自评",
          "org": "自评",
          "reportId": "SELF-S-8",
          "is_private": 0,
          "private": false
        },
        {
          "id": "lab-b-sun-8",
          "resultId": "lab-b-sun-8",
          "metricKey": "SUN_PROTECT_SCORE",
          "metric": "每日紫外线光防护指数",
          "date": "2026-11-15",
          "value": 9,
          "numericValue": 9,
          "unit": "分",
          "refLow": 0,
          "refHigh": 10,
          "method": "每日防晒行为综合评分",
          "org": "自评",
          "reportId": "SELF-P-8",
          "is_private": 0,
          "private": false
        }
      ],
      "feelings": [
        {
          "id": "feel-b-5",
          "feelingId": "feel-b-5",
          "date": "2026-11-15",
          "topic": "18个月复查平稳",
          "body": "18 个月复查，面部鼓起来的包块平下去了大半，能正常买菜做饭了",
          "author": "本人",
          "is_private": 0,
          "private": false
        },
        {
          "id": "feel-b-3",
          "feelingId": "feel-b-3",
          "date": "2026-09-22",
          "topic": "复查前焦虑失眠",
          "body": "每次去医院抽血复查前几天就失眠，生怕肿瘤又长起来耐药了",
          "author": "本人",
          "is_private": 1,
          "private": true
        },
        {
          "id": "feel-b-2",
          "feelingId": "feel-b-2",
          "date": "2026-04-18",
          "topic": "厌食体重下降",
          "body": "吃什么都没有味道，吃两口就饱，体重掉了十几斤，总觉得自己撑不下去",
          "author": "本人",
          "is_private": 1,
          "private": true
        },
        {
          "id": "feel-b-4",
          "feelingId": "feel-b-4",
          "date": "2025-10-25",
          "topic": "对症缓解调护",
          "body": "医生给开了钙剂并交代温水泡脚，女儿买了个按摩仪，抽筋稍微缓解了些",
          "author": "家属记录",
          "is_private": 0,
          "private": false
        },
        {
          "id": "feel-b-1",
          "feelingId": "feel-b-1",
          "date": "2025-10-22",
          "topic": "半夜抽筋剧痛",
          "body": "半夜小腿抽筋疼得直哭，头发大把大把掉，心里特别沮丧，甚至想过停药算了",
          "author": "本人",
          "is_private": 1,
          "private": true
        }
      ],
      "visitPrepItems": [
        {
          "id": "prep-b-1",
          "itemId": "prep-b-1",
          "category": "不良反应控制",
          "questionText": "针对维莫德吉引起的夜间肌痉挛，是否可以联合辅酶Q10或左卡尼汀缓解？",
          "sourceRef": "患者自述",
          "isSelected": true,
          "isAnswered": false,
          "is_private": 0,
          "private": false
        },
        {
          "id": "prep-b-2",
          "itemId": "prep-b-2",
          "category": "疗效复查",
          "questionText": "下一次面部增强MRI预约在什么时候，是否需要停药后检查？",
          "sourceRef": "医生建议备忘",
          "isSelected": true,
          "isAnswered": false,
          "is_private": 0,
          "private": false
        }
      ],
      "reports": [
        {
          "id": "rep-b-2",
          "reportId": "rep-b-2",
          "date": "2026-01-20",
          "reportDate": "2026-01-20",
          "reportKind": "生化全项化验单",
          "title": "门诊生化检验报告单",
          "keyFindings": "CPK 280 U/L (升高)，ALT 52 U/L (轻度偏高)，血肌酐 68 umol/L 正常。",
          "hospital": "中国医学科学院皮肤病医院",
          "docId": "doc-b-2",
          "is_private": 0,
          "private": false,
          "fullText": "【中国医学科学院皮肤病医院（皮研所）· 门诊生化检验报告单】\n检验日期：2026-01-20（维莫德吉靶向治疗第 8 个月）\n肌酸激酶 (CPK)：280 U/L（参考区间 24–170 U/L）↑\n丙氨酸氨基转移酶 (ALT)：52 U/L（参考区间 7–40 U/L）↑\n血肌酐 (Cr)：68 umol/L（参考区间 45–84 umol/L）正常\n空腹血糖：5.4 mmol/L\n备注：伴中度夜间小腿肌痉挛与味觉减退，已记录随诊由主治医生评估剂量与对症支持。"
        },
        {
          "id": "rep-b-1",
          "reportId": "rep-b-1",
          "date": "2025-04-20",
          "reportDate": "2025-04-20",
          "reportKind": "穿刺活检病理报告",
          "title": "左面颊部溃疡穿刺病理组织学检查",
          "keyFindings": "浸润型基底细胞癌，侵及骨膜深面纤维软组织，神经周围浸润阳性。",
          "hospital": "中国医学科学院皮肤病医院",
          "docId": "doc-b-1",
          "is_private": 0,
          "private": false,
          "fullText": "【中国医学科学院皮肤病医院（皮研所）· 穿刺活检组织病理报告】\n报告日期：2025-04-20\n患者：张爱珍（女，71 岁） · 左侧面颊部眶下 M 区\n病理所见：肿瘤细胞呈细条索状、分支状浸润真皮全层并深达骨膜浅面纤维软组织，周边栅栏状结构局部缺失，伴间质促纤维增生及局灶神经周围浸润阳性（PNI+）。\n亚型记述：浸润型基底细胞癌（高侵袭亚型），基线最大径 32.0 mm。\n提示：合成示例报告原文。"
        }
      ],
      "documents": [
        {
          "id": "doc-b-2",
          "docId": "doc-b-2",
          "name": "p研所-biochem-20260120.pdf",
          "fileName": "p研所-biochem-20260120.pdf",
          "docKind": "化验单",
          "date": "2026-01-20",
          "docDate": "2026-01-20",
          "fileSizeBytes": 838860,
          "mimeType": "application/pdf",
          "storagePath": "/docs/demo/b_biochem.pdf",
          "isVerified": true,
          "is_private": 0,
          "private": false
        },
        {
          "id": "doc-b-1",
          "docId": "doc-b-1",
          "name": "p研所-path-20250420.pdf",
          "fileName": "p研所-path-20250420.pdf",
          "docKind": "病理报告",
          "date": "2025-04-20",
          "docDate": "2025-04-20",
          "fileSizeBytes": 1572864,
          "mimeType": "application/pdf",
          "storagePath": "/docs/demo/b_path.pdf",
          "isVerified": true,
          "is_private": 0,
          "private": false
        }
      ],
      "meds": [
        {
          "id": "med-b-1",
          "medId": "med-b-1",
          "drugName": "维莫德吉胶囊",
          "name": "维莫德吉胶囊",
          "dosage": "150mg",
          "frequency": "口服 qd",
          "startedOn": "2025-05-10",
          "endedOn": null,
          "reasonText": "局部晚期基底细胞癌靶向治疗"
        }
      ],
      "savedTrials": [
        {
          "id": "trial-b-1",
          "matchId": "trial-b-1",
          "recordId": "NCT05230003",
          "rankTier": "字段都对得上",
          "matchRatioPct": 90,
          "comparedCount": 7,
          "criteriaNotes": "招募口服Hedgehog抑制剂经治局部晚期BCC患者，年龄71岁符合，无活动性肝炎",
          "savedStatus": false
        },
        {
          "id": "trial-b-2",
          "matchId": "trial-b-2",
          "recordId": "NCT05230004",
          "rankTier": "部分对得上",
          "matchRatioPct": 70,
          "comparedCount": 6,
          "criteriaNotes": "PD-1联合靶向二线队列，需确认病灶近期RECIST评估是否进展",
          "savedStatus": false
        }
      ]
    }
  ],
  "TRIAL_SNAPSHOT_META": {
    "disease": "基底细胞癌 (Basal Cell Carcinoma)",
    "snapshotDate": "2026-11-23",
    "source": "ClinicalTrials.gov API v2",
    "totalCount": 523,
    "recruitingCount": 83,
    "chinaSiteCount": 7
  },
  "TRIAL_SAMPLES": [
    {
      "nctId": "NCT07241585",
      "briefTitle": "Vitamin D Effects on Immune Microenvironment of Nonmelanoma Skin Cancer After Photodynamic Therapy (PDT)",
      "title": "Vitamin D Effects on Immune Microenvironment of Nonmelanoma Skin Cancer After Photodynamic Therapy (PDT)",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Case Comprehensive Cancer Center",
      "overallStatus": "RECRUITING",
      "status": "RECRUITING",
      "phase": "NA",
      "conditions": [
        "Nonmelanoma Skin Cancer",
        "Basal Cell Carcinoma",
        "Squamous Cell Carcinoma"
      ],
      "interventions": [
        "Vitamin D (VitD)",
        "Placebo",
        "Photodynamic therapy (PDT)",
        "Mohs surgery or electrodessication & curettage (ED&C) (standard of care)"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT07241585"
    },
    {
      "nctId": "NCT07381972",
      "briefTitle": "Photodynamic Therapy Associated With Sonodynamic Therapy for the Treatment of Nodular Basal Cell Carcinoma",
      "title": "Photodynamic Therapy Associated With Sonodynamic Therapy for the Treatment of Nodular Basal Cell Carcinoma",
      "studyType": "INTERVENTIONAL",
      "sponsor": "University of Sao Paulo",
      "overallStatus": "RECRUITING",
      "status": "RECRUITING",
      "phase": "PHASE3",
      "conditions": [
        "Nodular Basal Cell Carcinoma of Skin"
      ],
      "interventions": [
        "Control Arm (Conventional Therapy)",
        "Experimental arm"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT07381972"
    },
    {
      "nctId": "NCT07682831",
      "briefTitle": "Machine Learning Analysis of Two-photon Fluorescence Microscopy of Dermatologic Biopsies",
      "title": "Machine Learning Analysis of Two-photon Fluorescence Microscopy of Dermatologic Biopsies",
      "studyType": "INTERVENTIONAL",
      "sponsor": "University of Rochester",
      "overallStatus": "RECRUITING",
      "status": "RECRUITING",
      "phase": "NA",
      "conditions": [
        "Basal Cell Carcinoma of Skin",
        "Squamous Cell Carcinoma (Skin)"
      ],
      "interventions": [
        "Two photon microscopy imaging"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT07682831"
    },
    {
      "nctId": "NCT03889899",
      "briefTitle": "Alpha Radiation Emitters Device (DaRT) for the Treatment of Cutaneous, Mucosal or Superficial Soft Tissue Neoplasia.",
      "title": "Alpha Radiation Emitters Device (DaRT) for the Treatment of Cutaneous, Mucosal or Superficial Soft Tissue Neoplasia.",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Alpha Tau Medical LTD.",
      "overallStatus": "RECRUITING",
      "status": "RECRUITING",
      "phase": "NA",
      "conditions": [
        "Skin Cancer",
        "Mucosal Neoplasm of Oral Cavity",
        "Soft Tissue Neoplasm"
      ],
      "interventions": [
        "Radiation: Diffusing Alpha Radiation Emitters Therapy (DaRT)"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT03889899"
    },
    {
      "nctId": "NCT06398418",
      "briefTitle": "R-5780-01 In Combination With PD-1 Checkpoint Inhibitors (Checkpoint Protein on Immune Cells Called T Cells) in Patients With Solid Tumors",
      "title": "R-5780-01 In Combination With PD-1 Checkpoint Inhibitors (Checkpoint Protein on Immune Cells Called T Cells) in Patients With Solid Tumors",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Rise Therapeutics LLC",
      "overallStatus": "RECRUITING",
      "status": "RECRUITING",
      "phase": "PHASE1",
      "conditions": [
        "Solid Tumor, Adult",
        "Solid Tumor",
        "Melanoma",
        "Basal Cell Cancer",
        "Squamous Cell Cancer",
        "Adenoma"
      ],
      "interventions": [
        "R-5780"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT06398418"
    },
    {
      "nctId": "NCT07803406",
      "briefTitle": "Multimodal Imaging of Basal Cell Carcinoma: A Usability Study",
      "title": "Multimodal Imaging of Basal Cell Carcinoma: A Usability Study",
      "studyType": "OBSERVATIONAL",
      "sponsor": "Bispebjerg Hospital",
      "overallStatus": "RECRUITING",
      "status": "RECRUITING",
      "phase": "NA",
      "conditions": [
        "Basal Cell Carcinoma of Skin"
      ],
      "interventions": [
        "Non-invasive multimodal skin imaging"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT07803406"
    },
    {
      "nctId": "NCT07182240",
      "briefTitle": "Pilot Study of Line-Field Confocal Optical Coherence Tomography for Detection of Mohs Micrographic Surgery Margins of Basal Cell Carcinomas",
      "title": "Pilot Study of Line-Field Confocal Optical Coherence Tomography for Detection of Mohs Micrographic Surgery Margins of Basal Cell Carcinomas",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Roswell Park Cancer Institute",
      "overallStatus": "RECRUITING",
      "status": "RECRUITING",
      "phase": "NA",
      "conditions": [
        "Basal Cell Carcinoma"
      ],
      "interventions": [
        "LC-OCT Imaging"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT07182240"
    },
    {
      "nctId": "NCT07720726",
      "briefTitle": "Impact of Dysport on PMFF Donor Scar",
      "title": "Impact of Dysport on PMFF Donor Scar",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Vanderbilt University Medical Center",
      "overallStatus": "NOT_YET_RECRUITING",
      "status": "NOT_YET_RECRUITING",
      "phase": "PHASE4",
      "conditions": [
        "Skin Cancer Excision Site",
        "Basal Cell Carcinoma",
        "Squamous Cell Carcinoma",
        "Melanoma"
      ],
      "interventions": [
        "Abobotulinumtoxin-A",
        "Control- Saline injection"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT07720726"
    },
    {
      "nctId": "NCT06330324",
      "briefTitle": "Reproductive Options in Inherited Skin Diseases",
      "title": "Reproductive Options in Inherited Skin Diseases",
      "studyType": "OBSERVATIONAL",
      "sponsor": "Maastricht University Medical Center",
      "overallStatus": "ENROLLING_BY_INVITATION",
      "status": "ENROLLING_BY_INVITATION",
      "phase": "NA",
      "conditions": [
        "Ichthyosis",
        "Palmoplantar Keratoses",
        "Epidermolysis Bullosa",
        "Ectodermal Dysplasia",
        "Basal Cell Nevus Syndrome",
        "Birt-Hogg-Dube Syndrome"
      ],
      "interventions": [],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT06330324"
    },
    {
      "nctId": "NCT07808515",
      "briefTitle": "A Study Comparing Cemiplimab-based Treatments for Adult Participants With Locally Advanced Basal Cell Skin Cancer (laBCC)",
      "title": "A Study Comparing Cemiplimab-based Treatments for Adult Participants With Locally Advanced Basal Cell Skin Cancer (laBCC)",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Regeneron Pharmaceuticals",
      "overallStatus": "NOT_YET_RECRUITING",
      "status": "NOT_YET_RECRUITING",
      "phase": "PHASE2",
      "conditions": [
        "Locally Advanced Basal Cell Carcinoma"
      ],
      "interventions": [
        "Cemiplimab",
        "Vidutolimod",
        "Fianlimab"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT07808515"
    },
    {
      "nctId": "NCT03210935",
      "briefTitle": "French National Database of Rare Dermatological Cancers",
      "title": "French National Database of Rare Dermatological Cancers",
      "studyType": "OBSERVATIONAL",
      "sponsor": "University Hospital, Lille",
      "overallStatus": "RECRUITING",
      "status": "RECRUITING",
      "phase": "NA",
      "conditions": [
        "Adnexal Tumor of Skin",
        "Merkel Cell Carcinoma",
        "Advanced Basal Cell Carcinoma Requiring Systemic Treatment"
      ],
      "interventions": [],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT03210935"
    },
    {
      "nctId": "NCT07358637",
      "briefTitle": "AI-enhanced OCT Imaging for Pre-surgical Margin Detection of Basal Cell Carcinoma",
      "title": "AI-enhanced OCT Imaging for Pre-surgical Margin Detection of Basal Cell Carcinoma",
      "studyType": "OBSERVATIONAL",
      "sponsor": "Henry Ford Health System",
      "overallStatus": "NOT_YET_RECRUITING",
      "status": "NOT_YET_RECRUITING",
      "phase": "NA",
      "conditions": [
        "Basal Cell Carcinoma of Skin"
      ],
      "interventions": [
        "AI-OCT"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT07358637"
    },
    {
      "nctId": "NCT06981325",
      "briefTitle": "Evaluation of Efficacy and Safety of Cemiplimab as First Line Treatment for Advanced Basal Cell Carcinoma (BCC) Patients",
      "title": "Evaluation of Efficacy and Safety of Cemiplimab as First Line Treatment for Advanced Basal Cell Carcinoma (BCC) Patients",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Institut für Klinische Krebsforschung IKF GmbH at Krankenhaus Nordwest",
      "overallStatus": "RECRUITING",
      "status": "RECRUITING",
      "phase": "PHASE2",
      "conditions": [
        "Basal Cell Carcinoma (BCC)",
        "First Line Treatment"
      ],
      "interventions": [
        "Cemiplimab"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT06981325"
    },
    {
      "nctId": "NCT06384053",
      "briefTitle": "Skin Cancer and Hyperthermia and Radiotherapy",
      "title": "Skin Cancer and Hyperthermia and Radiotherapy",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Kantonsspital Winterthur KSW",
      "overallStatus": "RECRUITING",
      "status": "RECRUITING",
      "phase": "NA",
      "conditions": [
        "Basal Cell Carcinoma",
        "Squamous Cell Carcinoma Skin",
        "Non-melanoma Skin Cancer"
      ],
      "interventions": [
        "Water-filtered infrared-A-hyperthermia (wIRA) hyperthermia combined",
        "Radiotherapy (RT)"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT06384053"
    },
    {
      "nctId": "NCT07677124",
      "briefTitle": "AI-Based Risk Classification and Histopathological Subtype Prediction of Basal Cell Carcinoma Using Dermoscopic Images",
      "title": "AI-Based Risk Classification and Histopathological Subtype Prediction of Basal Cell Carcinoma Using Dermoscopic Images",
      "studyType": "OBSERVATIONAL",
      "sponsor": "Istanbul Training and Research Hospital",
      "overallStatus": "RECRUITING",
      "status": "RECRUITING",
      "phase": "NA",
      "conditions": [
        "Basal Cell Carcinoma"
      ],
      "interventions": [],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT07677124"
    },
    {
      "nctId": "NCT07773688",
      "briefTitle": "Two-photon Fluorescence Microscopy of Dermatologic Biopsies",
      "title": "Two-photon Fluorescence Microscopy of Dermatologic Biopsies",
      "studyType": "INTERVENTIONAL",
      "sponsor": "University of Rochester",
      "overallStatus": "RECRUITING",
      "status": "RECRUITING",
      "phase": "NA",
      "conditions": [
        "Basal Cell Carcinoma of Skin",
        "Squamous Cell Carcinoma",
        "Melanocytic Lesion, Adult"
      ],
      "interventions": [
        "Two photon microscopy imaging"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT07773688"
    },
    {
      "nctId": "NCT07251413",
      "briefTitle": "Cemiplimab Plus Imiquimod and Laser Therapy As Neoadjuvant Treatment In Cutaneous Basal Cell Carcinoma",
      "title": "Cemiplimab Plus Imiquimod and Laser Therapy As Neoadjuvant Treatment In Cutaneous Basal Cell Carcinoma",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Instituto Oncológico Dr Rosell",
      "overallStatus": "RECRUITING",
      "status": "RECRUITING",
      "phase": "PHASE1/PHASE2",
      "conditions": [
        "Cutaneous Basal Cell Carcinoma"
      ],
      "interventions": [
        "cemiplimab",
        "Topical imiquimod"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT07251413"
    },
    {
      "nctId": "NCT07010692",
      "briefTitle": "Treating Basal and Squamous Cell Carcinomas With Fractional Laser and Tirbanibulin Ointment",
      "title": "Treating Basal and Squamous Cell Carcinomas With Fractional Laser and Tirbanibulin Ointment",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Bruce Robinson, MD",
      "overallStatus": "RECRUITING",
      "status": "RECRUITING",
      "phase": "PHASE1/PHASE2",
      "conditions": [
        "Keratinocyte Carcinoma",
        "Basal Cell Carcinomas",
        "Squamous Cell Carcinoma",
        "Skin Cancer"
      ],
      "interventions": [
        "Tirbanibulin ointment 1%",
        "non-ablative fractional laser"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT07010692"
    },
    {
      "nctId": "NCT07227870",
      "briefTitle": "L19IL2/TNF in Patients With Basal Cell Carcinoma",
      "title": "L19IL2/TNF in Patients With Basal Cell Carcinoma",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Philogen S.p.A.",
      "overallStatus": "RECRUITING",
      "status": "RECRUITING",
      "phase": "PHASE2",
      "conditions": [
        "Locally Advanced Basal Cell Carcinoma"
      ],
      "interventions": [
        "L19IL2/L19TNF"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT07227870"
    },
    {
      "nctId": "NCT07940036",
      "briefTitle": "Skin Cancer Detection in Primary Care With and Without DermaSensor",
      "title": "Skin Cancer Detection in Primary Care With and Without DermaSensor",
      "studyType": "INTERVENTIONAL",
      "sponsor": "DermaSensor, Inc.",
      "overallStatus": "NOT_YET_RECRUITING",
      "status": "NOT_YET_RECRUITING",
      "phase": "NA",
      "conditions": [
        "Skin Cancer",
        "Basal Cell Cancer",
        "Squamous Cell Carcinoma",
        "Melanoma (Skin Cancer)",
        "Melanoma In Situ",
        "Melanoma Detection"
      ],
      "interventions": [
        "DermaSensor"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT07940036"
    },
    {
      "nctId": "NCT07227350",
      "briefTitle": "L19IL2 or L19TNF or L19IL2/TNF in Patients With Basal Cell Carcinoma (BCC)",
      "title": "L19IL2 or L19TNF or L19IL2/TNF in Patients With Basal Cell Carcinoma (BCC)",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Philogen S.p.A.",
      "overallStatus": "RECRUITING",
      "status": "RECRUITING",
      "phase": "PHASE2",
      "conditions": [
        "Locally Advanced Basal Cell Carcinoma"
      ],
      "interventions": [
        "L19IL2",
        "L19TNF",
        "L19IL2/L19TNF"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT07227350"
    },
    {
      "nctId": "NCT05381597",
      "briefTitle": "5-Fluorouracil and Calcipotriene for Treatment of Low Grade Skin Cancer",
      "title": "5-Fluorouracil and Calcipotriene for Treatment of Low Grade Skin Cancer",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Boston University",
      "overallStatus": "RECRUITING",
      "status": "RECRUITING",
      "phase": "PHASE2/PHASE3",
      "conditions": [
        "Superficial Basal Cell Carcinoma",
        "Squamous Cell Carcinoma in Situ"
      ],
      "interventions": [
        "Combination cream of 5-fluorouracil and calcipotriene",
        "5-fluorouracil cream"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT05381597"
    },
    {
      "nctId": "NCT06793423",
      "briefTitle": "TruScore Standalone Clinical Study",
      "title": "TruScore Standalone Clinical Study",
      "studyType": "INTERVENTIONAL",
      "sponsor": "VeriSkin, Inc.",
      "overallStatus": "ENROLLING_BY_INVITATION",
      "status": "ENROLLING_BY_INVITATION",
      "phase": "NA",
      "conditions": [
        "Melanoma and Other Malignant Neoplasms of Skin",
        "Basal Cell Carcinoma of Skin",
        "Squamous Cell Carcinoma of the Skin"
      ],
      "interventions": [
        "Skin lesion diagnostic device evaluation"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT06793423"
    },
    {
      "nctId": "NCT04534127",
      "briefTitle": "Alpha Radiation Emitters Device (DaRT) for the Treatment of Cutaneous, Mucosal or Superficial Soft Tissue Neoplasia",
      "title": "Alpha Radiation Emitters Device (DaRT) for the Treatment of Cutaneous, Mucosal or Superficial Soft Tissue Neoplasia",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Alpha Tau Medical LTD.",
      "overallStatus": "RECRUITING",
      "status": "RECRUITING",
      "phase": "NA",
      "conditions": [
        "Skin Cancer",
        "Mucosal Neoplasm of Oral Cavity",
        "Soft Tissue Neoplasm"
      ],
      "interventions": [
        "Radiation: Diffusing Alpha Radiation Emitters Therapy (DaRT)"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT04534127"
    },
    {
      "nctId": "NCT05592626",
      "briefTitle": "A Study of a Selective T Cell Receptor (TCR) Targeting, Bifunctional Antibody-fusion Molecule STAR0602 in Participants With Advanced Solid Tumors",
      "title": "A Study of a Selective T Cell Receptor (TCR) Targeting, Bifunctional Antibody-fusion Molecule STAR0602 in Participants With Advanced Solid Tumors",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Marengo Therapeutics, Inc.",
      "overallStatus": "RECRUITING",
      "status": "RECRUITING",
      "phase": "PHASE1/PHASE2",
      "conditions": [
        "Advanced Solid Tumors",
        "Genital Neoplasm, Female",
        "Urogenital Neoplasms",
        "Lung Neoplasm",
        "Neoplasms by Site",
        "Papillomavirus Infection"
      ],
      "interventions": [
        "STAR0602",
        "Irinotecan (Camptosar)",
        "Docetaxel (Taxotere)"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT05592626"
    },
    {
      "nctId": "NCT07786376",
      "briefTitle": "AI in Histipathological Diagnosis of Bcc",
      "title": "AI in Histipathological Diagnosis of Bcc",
      "studyType": "OBSERVATIONAL",
      "sponsor": "Al-Azhar University",
      "overallStatus": "NOT_YET_RECRUITING",
      "status": "NOT_YET_RECRUITING",
      "phase": "NA",
      "conditions": [
        "Basal Cell Cancer"
      ],
      "interventions": [],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT07786376"
    },
    {
      "nctId": "NCT00898638",
      "briefTitle": "Tissue Sample Collection From Patients With Head and Neck Cancer and From Healthy Participants",
      "title": "Tissue Sample Collection From Patients With Head and Neck Cancer and From Healthy Participants",
      "studyType": "OBSERVATIONAL",
      "sponsor": "Vanderbilt University Medical Center",
      "overallStatus": "RECRUITING",
      "status": "RECRUITING",
      "phase": "NA",
      "conditions": [
        "Head and Neck Cancer"
      ],
      "interventions": [
        "biologic sample preservation procedure",
        "medical chart review"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT00898638"
    },
    {
      "nctId": "NCT06907095",
      "briefTitle": "Cohort Evaluation of Body Fluids Early Detection of Cancer in High-risk Individuals",
      "title": "Cohort Evaluation of Body Fluids Early Detection of Cancer in High-risk Individuals",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Gustave Roussy, Cancer Campus, Grand Paris",
      "overallStatus": "RECRUITING",
      "status": "RECRUITING",
      "phase": "NA",
      "conditions": [
        "Risk of Breast Cancer",
        "Risk of Gynaecological Cancer",
        "Risk of Colorectal Cancer",
        "Risk of Upper Gastrointestinal Cancers",
        "Risk of Hepatic Cancers",
        "Risk of Lung Cancer"
      ],
      "interventions": [
        "biological samples"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT06907095"
    },
    {
      "nctId": "NCT07215988",
      "briefTitle": "Studying Off Label Insurance Coverage for Patients With Cutaneous Cancers a \"Filter\" Observational Study",
      "title": "Studying Off Label Insurance Coverage for Patients With Cutaneous Cancers a \"Filter\" Observational Study",
      "studyType": "OBSERVATIONAL",
      "sponsor": "Ohio State University Comprehensive Cancer Center",
      "overallStatus": "RECRUITING",
      "status": "RECRUITING",
      "phase": "NA",
      "conditions": [
        "Clinical Stage II Cutaneous Merkel Cell Carcinoma AJCC v8",
        "Clinical Stage III Cutaneous Merkel Cell Carcinoma AJCC v8",
        "Clinical Stage IV Cutaneous Merkel Cell Carcinoma AJCC v8",
        "Locally Advanced Basal Cell Carcinoma",
        "Locally Advanced Malignant Skin Neoplasm",
        "Locally Advanced Merkel Cell Carcinoma"
      ],
      "interventions": [
        "Non-Interventional Study"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT07215988"
    },
    {
      "nctId": "NCT06309836",
      "briefTitle": "Retrospective and Prospective Observational Study in Patients With Advanced Basal Cell Carcinoma",
      "title": "Retrospective and Prospective Observational Study in Patients With Advanced Basal Cell Carcinoma",
      "studyType": "OBSERVATIONAL",
      "sponsor": "Societa Italiana di Dermatologia Medica, Chirurgica, Estetica e di Malattie Sessualmente Trasmesse",
      "overallStatus": "RECRUITING",
      "status": "RECRUITING",
      "phase": "NA",
      "conditions": [
        "Basal Cell Carcinoma"
      ],
      "interventions": [],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT06309836"
    },
    {
      "nctId": "NCT07361666",
      "briefTitle": "Impact of Preoperative High-Frequency Ultrasound Cutaneous Lesion Extent Assessment on Excision Margin Positivity in Head and Neck Skin Cancer, and the Relationship Between Preoperative Assessment Methods, Inadequate Excision Margins, and Tumor Recurrence",
      "title": "Impact of Preoperative High-Frequency Ultrasound Cutaneous Lesion Extent Assessment on Excision Margin Positivity in Head and Neck Skin Cancer, and the Relationship Between Preoperative Assessment Methods, Inadequate Excision Margins, and Tumor Recurrence",
      "studyType": "OBSERVATIONAL",
      "sponsor": "Państwowy Instytut Medyczny Ministerstwa Spraw Wewnętrznych i Administracji",
      "overallStatus": "NOT_YET_RECRUITING",
      "status": "NOT_YET_RECRUITING",
      "phase": "NA",
      "conditions": [
        "Basal Cell Carcinoma of Skin",
        "Cutaneous Squamous Cell Carcinoma (CSCC)",
        "Cutaneous Squamous Cell Carcinoma in Situ (CSCCis)",
        "Cutaneous Squamous Cell Carcinoma of the Head and Neck",
        "Basal Cell Carcinoma (BCC)",
        "Basal Cell Carcinoma of the Head and Neck"
      ],
      "interventions": [
        "High-Frequency Ultrasound",
        "Dermoscopy"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT07361666"
    },
    {
      "nctId": "NCT05896839",
      "briefTitle": "Immunotherapy in Combination With Prednisone and Sirolimus for Kidney Transplant Recipients With Unresectable or Metastatic Skin Cancer",
      "title": "Immunotherapy in Combination With Prednisone and Sirolimus for Kidney Transplant Recipients With Unresectable or Metastatic Skin Cancer",
      "studyType": "INTERVENTIONAL",
      "sponsor": "National Cancer Institute (NCI)",
      "overallStatus": "RECRUITING",
      "status": "RECRUITING",
      "phase": "PHASE1/PHASE2",
      "conditions": [
        "Clinical Stage III Cutaneous Melanoma AJCC v8",
        "Clinical Stage III Cutaneous Merkel Cell Carcinoma AJCC v8",
        "Clinical Stage IV Cutaneous Melanoma AJCC v8",
        "Clinical Stage IV Cutaneous Merkel Cell Carcinoma AJCC v8",
        "Metastatic Basal Cell Carcinoma",
        "Metastatic Carcinoma in the Skin"
      ],
      "interventions": [
        "Biopsy Procedure",
        "Biospecimen Collection",
        "Computed Tomography",
        "Ipilimumab",
        "Kidney Biopsy"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT05896839"
    },
    {
      "nctId": "NCT07891949",
      "briefTitle": "Plasmonic PhotoThermal Therapy (PPTT) With Glucose-Coated Gold Nanoparticles (TSK-001) in Patients With Nodular Basal Cell Carcinoma (nBCC)",
      "title": "Plasmonic PhotoThermal Therapy (PPTT) With Glucose-Coated Gold Nanoparticles (TSK-001) in Patients With Nodular Basal Cell Carcinoma (nBCC)",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Torskal SAS",
      "overallStatus": "NOT_YET_RECRUITING",
      "status": "NOT_YET_RECRUITING",
      "phase": "NA",
      "conditions": [
        "Nodular BCC"
      ],
      "interventions": [
        "TSK-001. Injectable solution of glucose-functionalised plasmonic gold nanoparticles (0.3 mg in 1 mL water for injection) for intratumoural administration.",
        "808 nm near-infrared (NIR) diode laser (Hyper Diode 808)"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT07891949"
    },
    {
      "nctId": "NCT07384078",
      "briefTitle": "High Intensity Focused Ultrasound vs. Cryotherapy in the Treatment of Basal Cell Carcinomas and Bowen's Disease in Adults",
      "title": "High Intensity Focused Ultrasound vs. Cryotherapy in the Treatment of Basal Cell Carcinomas and Bowen's Disease in Adults",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Jussi Salonen",
      "overallStatus": "NOT_YET_RECRUITING",
      "status": "NOT_YET_RECRUITING",
      "phase": "NA",
      "conditions": [
        "Superficial Basal Cell Carcinoma",
        "Nodular Basal Cell Carcinoma",
        "Bowen's Disease",
        "BCC",
        "BD"
      ],
      "interventions": [
        "High Intensity Focused Ultrasound",
        "Cryotherapy"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT07384078"
    },
    {
      "nctId": "NCT07455331",
      "briefTitle": "Flash Radiotherapy for Skin Cancer",
      "title": "Flash Radiotherapy for Skin Cancer",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Jules Bordet Institute",
      "overallStatus": "RECRUITING",
      "status": "RECRUITING",
      "phase": "PHASE2",
      "conditions": [
        "Cutaneous Squamous Cell Carcinoma (CSCC)",
        "Basal Cell Carcinoma (BCC)"
      ],
      "interventions": [
        "FLASH radiotherapy",
        "Conventional radiotherapy"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT07455331"
    },
    {
      "nctId": "NCT05072327",
      "briefTitle": "Mohs Surgery Combind With Cryotherapy for Eyelid Malignant Tumors.",
      "title": "Mohs Surgery Combind With Cryotherapy for Eyelid Malignant Tumors.",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Sun Yat-sen University",
      "overallStatus": "UNKNOWN",
      "status": "UNKNOWN",
      "phase": "NA",
      "conditions": [
        "Eyelid Tumor"
      ],
      "interventions": [
        "Mohs surgery",
        "cryotherapy"
      ],
      "hasChinaSite": true,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT05072327"
    },
    {
      "nctId": "NCT07670403",
      "briefTitle": "Digital Phenotyping of Psychological Distress in Skin Cancer Patients",
      "title": "Digital Phenotyping of Psychological Distress in Skin Cancer Patients",
      "studyType": "OBSERVATIONAL",
      "sponsor": "West China Hospital",
      "overallStatus": "WITHDRAWN",
      "status": "WITHDRAWN",
      "phase": "NA",
      "conditions": [
        "Skin Cancer",
        "Melanoma (Skin Cancer)",
        "Squamous Cell Carcinoma Head and Neck Cancer (HNSCC)",
        "Basal Cell Carcinoma of Skin"
      ],
      "interventions": [],
      "hasChinaSite": true,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT07670403"
    },
    {
      "nctId": "NCT06880848",
      "briefTitle": "Sonidegib in Adult Patients With Locally Advanced Basal Cell Carcinoma (laBCC) in China",
      "title": "Sonidegib in Adult Patients With Locally Advanced Basal Cell Carcinoma (laBCC) in China",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Jemincare",
      "overallStatus": "COMPLETED",
      "status": "COMPLETED",
      "phase": "PHASE4",
      "conditions": [
        "Carcinoma, Basal Cell (BCC)"
      ],
      "interventions": [
        "Sonidegib Phosphate Capsules"
      ],
      "hasChinaSite": true,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT06880848"
    },
    {
      "nctId": "NCT03734913",
      "briefTitle": "A Phase 1 Study of ZSP1602 in Participants With Advanced Solid Tumors",
      "title": "A Phase 1 Study of ZSP1602 in Participants With Advanced Solid Tumors",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Guangdong Zhongsheng Pharmaceutical Co., Ltd.",
      "overallStatus": "UNKNOWN",
      "status": "UNKNOWN",
      "phase": "PHASE1",
      "conditions": [
        "Basal Cell Carcinoma",
        "Medulloblastoma",
        "Adenocarcinoma of Esophagogastric Junction",
        "Small Cell Lung Cancer",
        "Neuroendocrine Neoplasm",
        "Glioblastoma"
      ],
      "interventions": [
        "ZSP1602"
      ],
      "hasChinaSite": true,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT03734913"
    },
    {
      "nctId": "NCT03771625",
      "briefTitle": "Evaluating Structural and Functional Changes of Brain by fMRI and DTI in Patients With Intracranial Germ Cell Tumors",
      "title": "Evaluating Structural and Functional Changes of Brain by fMRI and DTI in Patients With Intracranial Germ Cell Tumors",
      "studyType": "OBSERVATIONAL",
      "sponsor": "Beijing Neurosurgical Institute",
      "overallStatus": "UNKNOWN",
      "status": "UNKNOWN",
      "phase": "NA",
      "conditions": [
        "Intracranial Germ Cell Tumor"
      ],
      "interventions": [
        "radiotherapy"
      ],
      "hasChinaSite": true,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT03771625"
    },
    {
      "nctId": "NCT05124951",
      "briefTitle": "The Efficacy of WVI in Patients With Localized Basal Ganglia Intracranial Germ Cell Tumors",
      "title": "The Efficacy of WVI in Patients With Localized Basal Ganglia Intracranial Germ Cell Tumors",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Beijing Tiantan Hospital",
      "overallStatus": "UNKNOWN",
      "status": "UNKNOWN",
      "phase": "PHASE2",
      "conditions": [
        "Intracranial Germ Cell CNS Tumor, Childhood"
      ],
      "interventions": [
        "Whole-ventricle irradiation",
        "Carboplatin/etoposide",
        "Ifosfamide/cisplatin/etoposide",
        "Second-look surgery"
      ],
      "hasChinaSite": true,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT05124951"
    },
    {
      "nctId": "NCT00019331",
      "briefTitle": "Vaccine Therapy Plus Biological Therapy in Treating Adults With Metastatic Solid Tumors",
      "title": "Vaccine Therapy Plus Biological Therapy in Treating Adults With Metastatic Solid Tumors",
      "studyType": "INTERVENTIONAL",
      "sponsor": "National Cancer Institute (NCI)",
      "overallStatus": "COMPLETED",
      "status": "COMPLETED",
      "phase": "PHASE2",
      "conditions": [
        "Colorectal Cancer",
        "Endometrial Cancer",
        "Head and Neck Cancer",
        "Liver Cancer",
        "Lung Cancer",
        "Melanoma (Skin)"
      ],
      "interventions": [
        "aldesleukin",
        "ras peptide cancer vaccine",
        "sargramostim",
        "DetoxPC"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT00019331"
    },
    {
      "nctId": "NCT04916002",
      "briefTitle": "A Trial To Find Out If Vidutolimod Together With Cemiplimab Is Safe And If It Works In Adult Participants With Advanced Cancer Or Metastatic Cancer",
      "title": "A Trial To Find Out If Vidutolimod Together With Cemiplimab Is Safe And If It Works In Adult Participants With Advanced Cancer Or Metastatic Cancer",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Regeneron Pharmaceuticals",
      "overallStatus": "TERMINATED",
      "status": "TERMINATED",
      "phase": "PHASE2",
      "conditions": [
        "Merkel Cell Carcinoma",
        "Cutaneous Squamous Cell Carcinoma",
        "Basal Cell Carcinoma",
        "Triple Negative Breast Cancer",
        "Non-Small Cell Lung Cancer",
        "Oropharynx Squamous Cell Carcinoma"
      ],
      "interventions": [
        "vidutolimod",
        "cemiplimab"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT04916002"
    },
    {
      "nctId": "NCT02587819",
      "briefTitle": "Investigation of the Safety and Tolerability of BSCT (Anti-nf-P2X7) 10% Ointment",
      "title": "Investigation of the Safety and Tolerability of BSCT (Anti-nf-P2X7) 10% Ointment",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Biosceptre",
      "overallStatus": "COMPLETED",
      "status": "COMPLETED",
      "phase": "PHASE1",
      "conditions": [
        "Carcinoma, Basal Cell (BCC)"
      ],
      "interventions": [
        "Treatment with BSCT"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT02587819"
    },
    {
      "nctId": "NCT04349436",
      "briefTitle": "Study to Investigate the Efficacy and Safety of RP1 in Adult Patients With Organ Transplants and Advanced Skin Malignancies",
      "title": "Study to Investigate the Efficacy and Safety of RP1 in Adult Patients With Organ Transplants and Advanced Skin Malignancies",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Replimune, Inc.",
      "overallStatus": "ACTIVE_NOT_RECRUITING",
      "status": "ACTIVE_NOT_RECRUITING",
      "phase": "PHASE1/PHASE2",
      "conditions": [
        "Merkel Cell Carcinoma",
        "Basal Cell Carcinoma",
        "Locally Advanced Cutaneous Squamous Cell Carcinoma",
        "Cancer"
      ],
      "interventions": [
        "RP1, intra-tumoral injection, oncolytic virus"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT04349436"
    },
    {
      "nctId": "NCT00555633",
      "briefTitle": "Use of an SPF30 Sunscreen and an After-sun-lotion in Skin Cancer Risk Patients",
      "title": "Use of an SPF30 Sunscreen and an After-sun-lotion in Skin Cancer Risk Patients",
      "studyType": "OBSERVATIONAL",
      "sponsor": "Medical University of Graz",
      "overallStatus": "COMPLETED",
      "status": "COMPLETED",
      "phase": "NA",
      "conditions": [
        "Skin Cancer",
        "Xeroderma Pigmentosum",
        "Basal Cell Nevus Syndrome"
      ],
      "interventions": [],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT00555633"
    },
    {
      "nctId": "NCT00005884",
      "briefTitle": "Eflornithine to Prevent Skin Cancer in Patients With Previously Treated Early Stage Skin Cancer",
      "title": "Eflornithine to Prevent Skin Cancer in Patients With Previously Treated Early Stage Skin Cancer",
      "studyType": "INTERVENTIONAL",
      "sponsor": "University of Wisconsin, Madison",
      "overallStatus": "COMPLETED",
      "status": "COMPLETED",
      "phase": "PHASE3",
      "conditions": [
        "Non-melanomatous Skin Cancer"
      ],
      "interventions": [
        "eflornithine"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT00005884"
    },
    {
      "nctId": "NCT03180528",
      "briefTitle": "Topical Remetinostat in Treating Patient With Cutaneous Basal Cell Cancer",
      "title": "Topical Remetinostat in Treating Patient With Cutaneous Basal Cell Cancer",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Kavita Sarin",
      "overallStatus": "COMPLETED",
      "status": "COMPLETED",
      "phase": "PHASE2",
      "conditions": [
        "Skin Basal Cell Carcinoma"
      ],
      "interventions": [
        "Remetinostat"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT03180528"
    },
    {
      "nctId": "NCT03769285",
      "briefTitle": "Skin Cancer Prevention With Nicotinamide in Transplant Recipients - Pilot Trial",
      "title": "Skin Cancer Prevention With Nicotinamide in Transplant Recipients - Pilot Trial",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Women's College Hospital",
      "overallStatus": "UNKNOWN",
      "status": "UNKNOWN",
      "phase": "PHASE2",
      "conditions": [
        "Non-melanoma Skin Cancer",
        "Carcinoma, Squamous Cell",
        "Carcinoma, Basal Cell"
      ],
      "interventions": [
        "Nicotinamide",
        "Placebo oral capsule"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT03769285"
    },
    {
      "nctId": "NCT02017964",
      "briefTitle": "Combination Chemotherapy in Treating Younger Patients With Newly Diagnosed, Non-metastatic Desmoplastic Medulloblastoma",
      "title": "Combination Chemotherapy in Treating Younger Patients With Newly Diagnosed, Non-metastatic Desmoplastic Medulloblastoma",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Children's Oncology Group",
      "overallStatus": "COMPLETED",
      "status": "COMPLETED",
      "phase": "PHASE2",
      "conditions": [
        "Desmoplastic/Nodular Medulloblastoma",
        "Medulloblastoma",
        "Medulloblastoma With Extensive Nodularity",
        "Nevoid Basal Cell Carcinoma Syndrome"
      ],
      "interventions": [
        "Carboplatin",
        "Cognitive Assessment",
        "Cyclophosphamide",
        "Etoposide",
        "Laboratory Biomarker Analysis"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT02017964"
    },
    {
      "nctId": "NCT01015898",
      "briefTitle": "Short Term Effects of Photodynamic Therapy in Basal Cell Carcinoma",
      "title": "Short Term Effects of Photodynamic Therapy in Basal Cell Carcinoma",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Shahid Beheshti University of Medical Sciences",
      "overallStatus": "COMPLETED",
      "status": "COMPLETED",
      "phase": "PHASE1",
      "conditions": [
        "Basal Cell Carcinoma"
      ],
      "interventions": [
        "photodynamic therapy"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT01015898"
    },
    {
      "nctId": "NCT05634421",
      "briefTitle": "Training Health Care Professional in Detecting BCC on OCT Using E-learning and CUSUM-analysis",
      "title": "Training Health Care Professional in Detecting BCC on OCT Using E-learning and CUSUM-analysis",
      "studyType": "OBSERVATIONAL",
      "sponsor": "Maastricht University Medical Center",
      "overallStatus": "COMPLETED",
      "status": "COMPLETED",
      "phase": "NA",
      "conditions": [
        "Basal Cell Carcinoma"
      ],
      "interventions": [
        "E-learning"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT05634421"
    },
    {
      "nctId": "NCT05581342",
      "briefTitle": "Added Value of OCT for Diagnosing Recurrent BCC After Non-invasive Treatment",
      "title": "Added Value of OCT for Diagnosing Recurrent BCC After Non-invasive Treatment",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Maastricht University Medical Center",
      "overallStatus": "COMPLETED",
      "status": "COMPLETED",
      "phase": "NA",
      "conditions": [
        "Basal Cell Carcinoma"
      ],
      "interventions": [
        "Punch biopsy (3mm)"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT05581342"
    },
    {
      "nctId": "NCT03467789",
      "briefTitle": "Vitamin D as a Nutritional Neoadjuvant During Photodynamic Therapy of Basal Cell Carcinoma",
      "title": "Vitamin D as a Nutritional Neoadjuvant During Photodynamic Therapy of Basal Cell Carcinoma",
      "studyType": "INTERVENTIONAL",
      "sponsor": "Case Comprehensive Cancer Center",
      "overallStatus": "COMPLETED",
      "status": "COMPLETED",
      "phase": "PHASE1",
      "conditions": [
        "Basal Cell Carcinoma",
        "Basal Cell Nevus Syndrome"
      ],
      "interventions": [
        "Dietary Vitamin D3 pre-treatment",
        "Photodynamic therapy",
        "Serum Maintenance Vitamin D3"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT03467789"
    },
    {
      "nctId": "NCT01212549",
      "briefTitle": "Comparison of Two Schemes of Cryosurgery and Imiquimod Combination Treatment for Basal Cell Carcinoma",
      "title": "Comparison of Two Schemes of Cryosurgery and Imiquimod Combination Treatment for Basal Cell Carcinoma",
      "studyType": "INTERVENTIONAL",
      "sponsor": "University of Ioannina",
      "overallStatus": "COMPLETED",
      "status": "COMPLETED",
      "phase": "PHASE3",
      "conditions": [
        "Basal Cell Carcinoma"
      ],
      "interventions": [
        "Immunocryosurgery",
        "Cryoimmunotherapy"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT01212549"
    },
    {
      "nctId": "NCT02666833",
      "briefTitle": "Optical Imaging for Preoperative Delineation of Nonmelanoma Skin Cancers",
      "title": "Optical Imaging for Preoperative Delineation of Nonmelanoma Skin Cancers",
      "studyType": "OBSERVATIONAL",
      "sponsor": "Massachusetts General Hospital",
      "overallStatus": "UNKNOWN",
      "status": "UNKNOWN",
      "phase": "NA",
      "conditions": [
        "Carcinoma, Basal Cell",
        "Carcinoma, Squamous Cell"
      ],
      "interventions": [
        "Polarization Enhanced Reflectance and Fluorescence System"
      ],
      "hasChinaSite": false,
      "locations": [],
      "eligibilityCriteria": "",
      "url": "https://clinicaltrials.gov/study/NCT02666833"
    }
  ]
};
