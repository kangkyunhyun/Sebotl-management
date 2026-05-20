(function () {
  "use strict";

  const root = document.getElementById("root");
  const STORE_KEY = "tl_management_clone_v1";
  const SESSION_KEY = "tl_user";
  const SPECS = ["7.8m급", "10m급", "12m급", "기타"];
  const BLOCKS = ["1BL", "2BL"];
  const TL_STATUSES = ["전체", "정상", "점검", "고장", "사용않함"];
  const IMPORT_SOURCE = "26-05-19 TL 리스트REV2.xlsx";
  const IMPORTED_TEAMS = [
    {
      "id": "team_01",
      "name": "서정현팀(보온)",
      "leader": "서정현팀(보온)",
      "bl": "1BL"
    },
    {
      "id": "team_02",
      "name": "김치우팀(소방)",
      "leader": "김치우팀(소방)",
      "bl": "1BL"
    },
    {
      "id": "team_03",
      "name": "이봉도팀(소화)",
      "leader": "이봉도팀(소화)",
      "bl": "1BL"
    },
    {
      "id": "team_04",
      "name": "박상두팀(위생)",
      "leader": "박상두팀(위생)",
      "bl": "1BL"
    },
    {
      "id": "team_05",
      "name": "직영 권동근",
      "leader": "직영 권동근",
      "bl": "1BL"
    },
    {
      "id": "team_06",
      "name": "이정조팀",
      "leader": "이정조팀",
      "bl": "2BL"
    },
    {
      "id": "team_07",
      "name": "양종윤팀(렉)",
      "leader": "양종윤팀(렉)",
      "bl": "2BL"
    },
    {
      "id": "team_08",
      "name": "덕트(구본훈)",
      "leader": "덕트(구본훈)",
      "bl": "2BL"
    },
    {
      "id": "team_09",
      "name": "덕트(이덕성)",
      "leader": "덕트(이덕성)",
      "bl": "2BL"
    },
    {
      "id": "team_10",
      "name": "덕트(백장훈)",
      "leader": "덕트(백장훈)",
      "bl": "2BL"
    },
    {
      "id": "team_11",
      "name": "김정욱팀",
      "leader": "김정욱팀",
      "bl": "2BL"
    },
    {
      "id": "team_12",
      "name": "김용안팀(소방)",
      "leader": "김용안팀(소방)",
      "bl": "2BL"
    },
    {
      "id": "team_13",
      "name": "이광태팀(소화)",
      "leader": "이광태팀(소화)",
      "bl": "2BL"
    },
    {
      "id": "team_14",
      "name": "유인하",
      "leader": "유인하",
      "bl": "2BL"
    }
  ];
  const IMPORTED_TLS = [
    {
      "id": "tl_001",
      "sn": "G8222",
      "spec": "7.8m급",
      "location": "지하 2층 CMS",
      "team": "서정현팀(보온)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "소방배관 보온 작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_002",
      "sn": "G8093",
      "spec": "7.8m급",
      "location": "지하 2층 CMS",
      "team": "서정현팀(보온)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "소방배관 보온 작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_003",
      "sn": "G8166",
      "spec": "7.8m급",
      "location": "지하 2층 CMS",
      "team": "서정현팀(보온)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "소방배관 보온 작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_004",
      "sn": "G8328",
      "spec": "7.8m급",
      "location": "지하 2층 CMS",
      "team": "서정현팀(보온)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "소방배관 보온 작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_005",
      "sn": "G06083",
      "spec": "7.8m급",
      "location": "지하 1층 CMS shop장",
      "team": "서정현팀(보온)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "5/7 신규자 대비용",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_006",
      "sn": "G06084",
      "spec": "7.8m급",
      "location": "지하 1층 CMS shop장",
      "team": "서정현팀(보온)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "5/7 신규자 대비용",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_007",
      "sn": "G06085",
      "spec": "7.8m급",
      "location": "지하 1층 CMS shop장",
      "team": "서정현팀(보온)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "5/7 신규자 대비용",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_008",
      "sn": "G06086",
      "spec": "7.8m급",
      "location": "지하 1층 CMS shop장",
      "team": "서정현팀(보온)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "5/7 신규자 대비용",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_009",
      "sn": "G19187",
      "spec": "7.8m급",
      "location": "데이터 센터 B2F D2~D6",
      "team": "김치우팀(소방)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "세트앙카 시공 및 배관 설치작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_010",
      "sn": "G19113",
      "spec": "7.8m급",
      "location": "데이터 센터 B2F D2~D6",
      "team": "김치우팀(소방)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "세트앙카 시공 및 배관 설치작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_011",
      "sn": "G8455",
      "spec": "7.8m급",
      "location": "데이터 센터 B2F D2~D6",
      "team": "김치우팀(소방)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "세트앙카 시공 및 배관 설치작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_012",
      "sn": "G06066",
      "spec": "7.8m급",
      "location": "데이터 센터 B2F D2~D6",
      "team": "김치우팀(소방)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "세트앙카 시공 및 배관 설치작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_013",
      "sn": "G19118",
      "spec": "7.8m급",
      "location": "데이터 센터 B2F D2~D6",
      "team": "김치우팀(소방)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "세트앙카 시공 및 배관 설치작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_014",
      "sn": "G06054",
      "spec": "7.8m급",
      "location": "데이터 센터 B2F D2~D6",
      "team": "김치우팀(소방)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "세트앙카 시공 및 배관 설치작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_015",
      "sn": "G0932",
      "spec": "7.8m급",
      "location": "CMS -  B1F 4,5,6구역전체",
      "team": "김치우팀(소방)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "세트앙카 시공 및 배관 설치작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_016",
      "sn": "G8175",
      "spec": "7.8m급",
      "location": "CMS -  B1F 4,5,6구역전체",
      "team": "김치우팀(소방)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "세트앙카 시공 및 배관 설치작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_017",
      "sn": "G8153",
      "spec": "7.8m급",
      "location": "CMS -  B1F 4,5,6구역전체",
      "team": "김치우팀(소방)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "세트앙카 시공 및 배관 설치작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_018",
      "sn": "G0948",
      "spec": "7.8m급",
      "location": "CMS -  B1F 4,5,6구역전체",
      "team": "김치우팀(소방)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "세트앙카 시공 및 배관 설치작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_019",
      "sn": "G06078",
      "spec": "7.8m급",
      "location": "CMS -  B1F 4,5,6구역전체",
      "team": "김치우팀(소방)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "세트앙카 시공 및 배관 설치작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_020",
      "sn": "G06075",
      "spec": "7.8m급",
      "location": "CMS -  B1F 4,5,6구역전체",
      "team": "김치우팀(소방)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "세트앙카 시공 및 배관 설치작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_021",
      "sn": "G06076",
      "spec": "7.8m급",
      "location": "CMS -  B1F 4,5,6구역전체",
      "team": "김치우팀(소방)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "세트앙카 시공 및 배관 설치작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_022",
      "sn": "G06077",
      "spec": "7.8m급",
      "location": "CMS -  B1F 4,5,6구역전체",
      "team": "김치우팀(소방)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "세트앙카 시공 및 배관 설치작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_023",
      "sn": "G06044",
      "spec": "7.8m급",
      "location": "CMS - 1F 4구역",
      "team": "김치우팀(소방)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "세트앙카 시공 및 배관 설치작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_024",
      "sn": "G2440",
      "spec": "10m급",
      "location": "CMS - 1F 4구역",
      "team": "김치우팀(소방)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "세트앙카 시공 및 배관 설치작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_025",
      "sn": "G2434",
      "spec": "10m급",
      "location": "CMS - B1F 4구역",
      "team": "김치우팀(소방)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "메인 배관 설치작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_026",
      "sn": "G08002",
      "spec": "10m급",
      "location": "CMS - B1F 4구역",
      "team": "김치우팀(소방)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "메인 배관 설치작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_027",
      "sn": "G2445",
      "spec": "12m급",
      "location": "데이터센터 B1F D1~D3구역",
      "team": "이봉도팀(소화)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "신규 입고 예정",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_028",
      "sn": "G2480",
      "spec": "10m급",
      "location": "데이터센터 B1F D1~D3구역",
      "team": "이봉도팀(소화)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "신규 입고 예정",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_029",
      "sn": "G2404",
      "spec": "12m급",
      "location": "데이터센터 B1F D1~D3구역",
      "team": "이봉도팀(소화)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "신규 입고 예정",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_030",
      "sn": "G2474",
      "spec": "10m급",
      "location": "데이터센터 B1F D1~D3구역",
      "team": "이봉도팀(소화)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "신규 입고 예정",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_031",
      "sn": "G06067",
      "spec": "7.8m급",
      "location": "지하 1층 CMS",
      "team": "박상두팀(위생)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "위생 가대설치",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_032",
      "sn": "G19133",
      "spec": "7.8m급",
      "location": "지하 1층 CMS",
      "team": "박상두팀(위생)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "위생 가대설치",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_033",
      "sn": "G19195",
      "spec": "7.8m급",
      "location": "지하 1층 CMS",
      "team": "박상두팀(위생)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "위생 가대설치",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_034",
      "sn": "G8080",
      "spec": "7.8m급",
      "location": "지하 1층 CMS",
      "team": "박상두팀(위생)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "위생 가대설치",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_035",
      "sn": "G8167",
      "spec": "7.8m급",
      "location": "지하 1층 CMS",
      "team": "박상두팀(위생)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "위생 가대설치",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_036",
      "sn": "G8164",
      "spec": "7.8m급",
      "location": "지하 1층 CMS",
      "team": "박상두팀(위생)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "위생 가대설치",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_037",
      "sn": "G2511",
      "spec": "10m급",
      "location": "지하 1층 CMS",
      "team": "박상두팀(위생)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "위생 가대설치",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_038",
      "sn": "G08041",
      "spec": "10m급",
      "location": "지하 1층 CMS",
      "team": "박상두팀(위생)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "위생 가대설치",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_039",
      "sn": "G2464",
      "spec": "10m급",
      "location": "지하 1층 CMS",
      "team": "박상두팀(위생)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "위생배관 용접 작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_040",
      "sn": "G8042",
      "spec": "10m급",
      "location": "지하 1층 D/C",
      "team": "박상두팀(위생)",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "위생배관 용접 작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_041",
      "sn": "G06045",
      "spec": "7.8m급",
      "location": "지하1층 CMS 구간",
      "team": "직영 권동근",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "슬리브 설치",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_042",
      "sn": "G06068",
      "spec": "7.8m급",
      "location": "지하2층 D/C 구간",
      "team": "직영 권동근",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "슬리브 설치",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_043",
      "sn": "G06069",
      "spec": "7.8m급",
      "location": "지하1층 CMS 구간",
      "team": "직영 권동근",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "슬리브 설치",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_044",
      "sn": "G19185",
      "spec": "7.8m급",
      "location": "지하2층 D/C 구간",
      "team": "직영 권동근",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "슬리브 설치",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_045",
      "sn": "G2448",
      "spec": "10m급",
      "location": "지상2층 D/C 구간",
      "team": "직영 권동근",
      "bl": "1BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "슬리브 설치",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_046",
      "sn": "G06042",
      "spec": "7.8m급",
      "location": "2BL 3F",
      "team": "이정조팀",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "슬리브작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_047",
      "sn": "G06043",
      "spec": "7.8m급",
      "location": "2BL3F",
      "team": "이정조팀",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "슬리브작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_048",
      "sn": "G8393",
      "spec": "7.8m급",
      "location": "2BL 3F",
      "team": "이정조팀",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "슬리브작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_049",
      "sn": "G19190",
      "spec": "7.8m급",
      "location": "2BL B2F",
      "team": "이정조팀",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "위생배관작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_050",
      "sn": "G19193",
      "spec": "7.8m급",
      "location": "2BL B2F",
      "team": "이정조팀",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "위생배관작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_051",
      "sn": "G06100",
      "spec": "7.8m급",
      "location": "2BL B1F",
      "team": "이정조팀",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "위생배관작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_052",
      "sn": "G06101",
      "spec": "7.8m급",
      "location": "2BL B1F",
      "team": "이정조팀",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "위생배관작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_053",
      "sn": "G06102",
      "spec": "7.8m급",
      "location": "2BL B1F",
      "team": "이정조팀",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "위생배관작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_054",
      "sn": "G06103",
      "spec": "7.8m급",
      "location": "2BL B1F",
      "team": "이정조팀",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "위생배관작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_055",
      "sn": "G2489",
      "spec": "10m급",
      "location": "2BL B1F",
      "team": "이정조팀",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "위생배관작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_056",
      "sn": "G19188",
      "spec": "7.8m급",
      "location": "2BL B2F",
      "team": "이정조팀",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "위생배관작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_057",
      "sn": "G08025",
      "spec": "10m급",
      "location": "B1F  x42열,Y8~9열",
      "team": "양종윤팀(렉)",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "브라캣 용접",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_058",
      "sn": "G2447",
      "spec": "10m급",
      "location": "B1F  x42열,Y8~9열",
      "team": "양종윤팀(렉)",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "빔포스트 설치",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_059",
      "sn": "G08017",
      "spec": "10m급",
      "location": "B1F  x42열,Y8~9열",
      "team": "양종윤팀(렉)",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "빔포스트 설치",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_060",
      "sn": "G08021",
      "spec": "10m급",
      "location": "B1F  x42열,Y8~9열",
      "team": "양종윤팀(렉)",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "브라캣용접",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_061",
      "sn": "G08004",
      "spec": "10m급",
      "location": "B2F  X34열,Y7~9열",
      "team": "양종윤팀(렉)",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "브라캣용접",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_062",
      "sn": "G19119",
      "spec": "7.8m급",
      "location": "B2F  X34열,Y7~9열",
      "team": "양종윤팀(렉)",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "엠베드마킹및청소",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_063",
      "sn": "G2396",
      "spec": "10m급",
      "location": "저수조실",
      "team": "덕트(구본훈)",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "덕트 설치",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_064",
      "sn": "G2417",
      "spec": "10m급",
      "location": "전기실",
      "team": "덕트(구본훈)",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "덕트 설치",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_065",
      "sn": "G2500",
      "spec": "10m급",
      "location": "전기실",
      "team": "덕트(구본훈)",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "덕트 설치",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_066",
      "sn": "G2435",
      "spec": "10m급",
      "location": "전기실",
      "team": "덕트(구본훈)",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "덕트 설치",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_067",
      "sn": "G080220",
      "spec": "10m급",
      "location": "기계실",
      "team": "덕트(이덕성)",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "덕트 설치",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_068",
      "sn": "G08012",
      "spec": "10m급",
      "location": "기계실",
      "team": "덕트(이덕성)",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "덕트 설치",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_069",
      "sn": "G06035",
      "spec": "7.8m급",
      "location": "지하 2층",
      "team": "덕트(백장훈)",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "덕트 설치",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_070",
      "sn": "G06036",
      "spec": "7.8m급",
      "location": "지하 1층",
      "team": "덕트(백장훈)",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "덕트 설치",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_071",
      "sn": "G060689",
      "spec": "7.8m급",
      "location": "지하 1층",
      "team": "덕트(백장훈)",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "덕트 설치",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_072",
      "sn": "G32023",
      "spec": "12m급",
      "location": "기계실",
      "team": "김정욱팀",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "세트 앙카시공 및 배관 설치작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_073",
      "sn": "G10029",
      "spec": "12m급",
      "location": "기계실",
      "team": "김정욱팀",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "세트 앙카시공 및 배관 설치작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_074",
      "sn": "H3353",
      "spec": "12m급",
      "location": "기계실",
      "team": "김정욱팀",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "세트 앙카시공 및 배관 설치작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_075",
      "sn": "H3401",
      "spec": "12m급",
      "location": "기계실",
      "team": "김정욱팀",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "세트 앙카시공 및 배관 설치작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_076",
      "sn": "H3413",
      "spec": "12m급",
      "location": "기계실",
      "team": "김정욱팀",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "세트 앙카시공 및 배관 설치작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_077",
      "sn": "H3410",
      "spec": "12m급",
      "location": "기계실",
      "team": "김정욱팀",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "세트 앙카시공 및 배관 설치작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_078",
      "sn": "H3437",
      "spec": "12m급",
      "location": "기계실",
      "team": "김정욱팀",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "세트 앙카시공 및 배관 설치작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_079",
      "sn": "H3438",
      "spec": "12m급",
      "location": "기계실",
      "team": "김정욱팀",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "세트 앙카시공 및 배관 설치작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_080",
      "sn": "H3363",
      "spec": "12m급",
      "location": "기계실",
      "team": "김정욱팀",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "세트 앙카시공 및 배관 설치작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_081",
      "sn": "H3402",
      "spec": "12m급",
      "location": "기계실",
      "team": "김정욱팀",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "세트 앙카시공 및 배관 설치작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_082",
      "sn": "H3399",
      "spec": "12m급",
      "location": "기계실",
      "team": "김정욱팀",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "세트 앙카시공 및 배관 설치작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_083",
      "sn": "G19116",
      "spec": "7.8m급",
      "location": "B2F",
      "team": "김용안팀(소방)",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "소방 설치 및 가대설치 작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_084",
      "sn": "G19197",
      "spec": "7.8m급",
      "location": "B2F",
      "team": "김용안팀(소방)",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "소방 설치 및 가대설치 작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_085",
      "sn": "G19177",
      "spec": "7.8m급",
      "location": "B2F",
      "team": "김용안팀(소방)",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "소방 설치 및 가대설치 작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_086",
      "sn": "G19181",
      "spec": "7.8m급",
      "location": "B2F",
      "team": "김용안팀(소방)",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "소방 설치 및 가대설치 작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_087",
      "sn": "G19146",
      "spec": "7.8m급",
      "location": "B2F",
      "team": "김용안팀(소방)",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "소방 설치 및 가대설치 작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_088",
      "sn": "G19194",
      "spec": "7.8m급",
      "location": "B1F",
      "team": "김용안팀(소방)",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "소방 설치 및 가대설치 작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_089",
      "sn": "G19125",
      "spec": "7.8m급",
      "location": "B1F",
      "team": "김용안팀(소방)",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "소방 설치 및 가대설치 작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_090",
      "sn": "G19132",
      "spec": "7.8m급",
      "location": "B1F",
      "team": "김용안팀(소방)",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "소방 설치 및 가대설치 작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_091",
      "sn": "G0929",
      "spec": "7.8m급",
      "location": "B1F",
      "team": "김용안팀(소방)",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "소방 설치 및 가대설치 작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_092",
      "sn": "G0967",
      "spec": "7.8m급",
      "location": "B1F",
      "team": "김용안팀(소방)",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "소방 설치 및 가대설치 작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_093",
      "sn": "G8141",
      "spec": "7.8m급",
      "location": "B1F",
      "team": "김용안팀(소방)",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "소방 설치 및 가대설치 작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_094",
      "sn": "G8203",
      "spec": "7.8m급",
      "location": "B1F",
      "team": "김용안팀(소방)",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "소방 설치 및 가대설치 작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_095",
      "sn": "G8360",
      "spec": "7.8m급",
      "location": "B1F",
      "team": "김용안팀(소방)",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "소방 설치 및 가대설치 작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_096",
      "sn": "G8388",
      "spec": "7.8m급",
      "location": "B1F",
      "team": "김용안팀(소방)",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "소방 설치 및 가대설치 작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_097",
      "sn": "G08015",
      "spec": "10m급",
      "location": "전기실",
      "team": "이광태팀(소화)",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "가대 설치 작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_098",
      "sn": "G08019",
      "spec": "10m급",
      "location": "전기실",
      "team": "이광태팀(소화)",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "가대 설치 작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_099",
      "sn": "G2454",
      "spec": "10m급",
      "location": "전기실",
      "team": "이광태팀(소화)",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "가대 설치 작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_100",
      "sn": "G2507",
      "spec": "10m급",
      "location": "전기실",
      "team": "이광태팀(소화)",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "가대 설치 작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_101",
      "sn": "G2442",
      "spec": "10m급",
      "location": "전기실",
      "team": "이광태팀(소화)",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "가대 설치 작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_102",
      "sn": "G2490",
      "spec": "10m급",
      "location": "전기실",
      "team": "이광태팀(소화)",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "가대 설치 작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_103",
      "sn": "G2414",
      "spec": "10m급",
      "location": "전기실",
      "team": "이광태팀(소화)",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "가대 설치 작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_104",
      "sn": "G2493",
      "spec": "10m급",
      "location": "전기실",
      "team": "이광태팀(소화)",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "가대 설치 작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_105",
      "sn": "G8009",
      "spec": "10m급",
      "location": "B1F",
      "team": "유인하",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "지그",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_106",
      "sn": "G8010",
      "spec": "10m급",
      "location": "B1F",
      "team": "유인하",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "지그",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_107",
      "sn": "G8224",
      "spec": "7.8m급",
      "location": "B1F",
      "team": "유인하",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "셋트앙카&배관설치 작업&내진작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_108",
      "sn": "G8193",
      "spec": "7.8m급",
      "location": "B1F",
      "team": "유인하",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "셋트앙카&배관설치 작업&내진작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_109",
      "sn": "G8416",
      "spec": "7.8m급",
      "location": "B2F",
      "team": "유인하",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "셋트앙카&배관설치 작업&내진작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_110",
      "sn": "G6016",
      "spec": "7.8m급",
      "location": "B1F",
      "team": "유인하",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "셋트앙카&배관설치 작업&내진작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_111",
      "sn": "G06009",
      "spec": "7.8m급",
      "location": "B2F",
      "team": "유인하",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "셋트앙카&배관설치 작업&내진작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_112",
      "sn": "G06012",
      "spec": "7.8m급",
      "location": "B1F",
      "team": "유인하",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "셋트앙카&배관설치 작업&내진작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_113",
      "sn": "G06037",
      "spec": "7.8m급",
      "location": "B1F",
      "team": "유인하",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "셋트앙카&배관설치 작업&내진작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_114",
      "sn": "G06087",
      "spec": "7.8m급",
      "location": "B1F",
      "team": "유인하",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "셋트앙카&배관설치 작업&내진작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_115",
      "sn": "G06088",
      "spec": "7.8m급",
      "location": "B1F",
      "team": "유인하",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "셋트앙카&배관설치 작업&내진작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_116",
      "sn": "G06090",
      "spec": "7.8m급",
      "location": "B1F",
      "team": "유인하",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "셋트앙카&배관설치 작업&내진작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_117",
      "sn": "G06091",
      "spec": "7.8m급",
      "location": "B1F",
      "team": "유인하",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "셋트앙카&배관설치 작업&내진작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_118",
      "sn": "G06092",
      "spec": "7.8m급",
      "location": "B1F",
      "team": "유인하",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "셋트앙카&배관설치 작업&내진작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_119",
      "sn": "G06093",
      "spec": "7.8m급",
      "location": "B1F",
      "team": "유인하",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "셋트앙카&배관설치 작업&내진작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_120",
      "sn": "G06094",
      "spec": "7.8m급",
      "location": "B1F",
      "team": "유인하",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "셋트앙카&배관설치 작업&내진작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_121",
      "sn": "G06095",
      "spec": "7.8m급",
      "location": "B1F",
      "team": "유인하",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "셋트앙카&배관설치 작업&내진작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_122",
      "sn": "G06096",
      "spec": "7.8m급",
      "location": "B1F",
      "team": "유인하",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "셋트앙카&배관설치 작업&내진작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_123",
      "sn": "G06097",
      "spec": "7.8m급",
      "location": "B1F",
      "team": "유인하",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "셋트앙카&배관설치 작업&내진작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_124",
      "sn": "G06098",
      "spec": "7.8m급",
      "location": "B1F",
      "team": "유인하",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "셋트앙카&배관설치 작업&내진작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    },
    {
      "id": "tl_125",
      "sn": "G06099",
      "spec": "7.8m급",
      "location": "B1F",
      "team": "유인하",
      "bl": "2BL",
      "status": "정상",
      "todayUse": true,
      "todayPurpose": "셋트앙카&배관설치 작업&내진작업",
      "createdAt": "2026-05-19T00:00:00.000Z"
    }
  ];
  const IMPORTED_ACCOUNTS = [
    {
      "id": "소장",
      "pw": "1234",
      "role": "sojangnm",
      "label": "소장",
      "bl": null
    },
    {
      "id": "1BL",
      "pw": "1234",
      "role": "admin",
      "label": "1BL",
      "bl": "1BL"
    },
    {
      "id": "2BL",
      "pw": "1234",
      "role": "admin",
      "label": "2BL",
      "bl": "2BL"
    },
    {
      "id": "서정현팀(보온)",
      "pw": "1234",
      "role": "team",
      "label": "서정현팀(보온)",
      "bl": "1BL",
      "teamName": "서정현팀(보온)"
    },
    {
      "id": "김치우팀(소방)",
      "pw": "1234",
      "role": "team",
      "label": "김치우팀(소방)",
      "bl": "1BL",
      "teamName": "김치우팀(소방)"
    },
    {
      "id": "이봉도팀(소화)",
      "pw": "1234",
      "role": "team",
      "label": "이봉도팀(소화)",
      "bl": "1BL",
      "teamName": "이봉도팀(소화)"
    },
    {
      "id": "박상두팀(위생)",
      "pw": "1234",
      "role": "team",
      "label": "박상두팀(위생)",
      "bl": "1BL",
      "teamName": "박상두팀(위생)"
    },
    {
      "id": "직영 권동근",
      "pw": "1234",
      "role": "team",
      "label": "직영 권동근",
      "bl": "1BL",
      "teamName": "직영 권동근"
    },
    {
      "id": "이정조팀",
      "pw": "1234",
      "role": "team",
      "label": "이정조팀",
      "bl": "2BL",
      "teamName": "이정조팀"
    },
    {
      "id": "양종윤팀(렉)",
      "pw": "1234",
      "role": "team",
      "label": "양종윤팀(렉)",
      "bl": "2BL",
      "teamName": "양종윤팀(렉)"
    },
    {
      "id": "덕트(구본훈)",
      "pw": "1234",
      "role": "team",
      "label": "덕트(구본훈)",
      "bl": "2BL",
      "teamName": "덕트(구본훈)"
    },
    {
      "id": "덕트(이덕성)",
      "pw": "1234",
      "role": "team",
      "label": "덕트(이덕성)",
      "bl": "2BL",
      "teamName": "덕트(이덕성)"
    },
    {
      "id": "덕트(백장훈)",
      "pw": "1234",
      "role": "team",
      "label": "덕트(백장훈)",
      "bl": "2BL",
      "teamName": "덕트(백장훈)"
    },
    {
      "id": "김정욱팀",
      "pw": "1234",
      "role": "team",
      "label": "김정욱팀",
      "bl": "2BL",
      "teamName": "김정욱팀"
    },
    {
      "id": "김용안팀(소방)",
      "pw": "1234",
      "role": "team",
      "label": "김용안팀(소방)",
      "bl": "2BL",
      "teamName": "김용안팀(소방)"
    },
    {
      "id": "이광태팀(소화)",
      "pw": "1234",
      "role": "team",
      "label": "이광태팀(소화)",
      "bl": "2BL",
      "teamName": "이광태팀(소화)"
    },
    {
      "id": "유인하",
      "pw": "1234",
      "role": "team",
      "label": "유인하",
      "bl": "2BL",
      "teamName": "유인하"
    },
    {
      "id": "홍길동",
      "pw": "1234",
      "role": "driver",
      "label": "홍길동",
      "bl": "1BL",
      "teamName": "서정현팀(보온)"
    }
  ];
  const NAVS = {
    sojangnm: [
      ["overview", "📊", "현황"],
      ["tl", "🏗", "장비목록"],
      ["approval", "✅", "결재"],
      ["history", "📈", "가동률"],
      ["teams", "👥", "팀관리"]
    ],
    admin: [
      ["overview", "📊", "현황"],
      ["tl", "🏗", "장비목록"],
      ["today", "📅", "금일사용"],
      ["approval", "✅", "결재"],
      ["history", "📈", "가동률"]
    ],
    team: [
      ["tl", "🏗", "내 장비"],
      ["today", "📅", "금일사용"],
      ["request", "📨", "승인요청"]
    ],
    driver: [["driver", "⏱", "작업기록"]]
  };

  const state = {
    user: readSession(),
    tab: "",
    modal: null,
    filter: { tl: "전체", tlSearch: "", tlSearchActive: "", historyFrom: "", historyTo: "" },
    request: { type: "이동", tlId: "", to: "", reason: "", newSn: "", newSpec: "10m급", newLocation: "", newInDate: "" },
    driverSeconds: 0,
    timer: null,
    data: loadData()
  };
  const remote = {
    db: null,
    ready: false,
    applying: false
  };

  function seedData() {
    return {
      importSource: IMPORT_SOURCE,
      accounts: clone(IMPORTED_ACCOUNTS),
      teams: clone(IMPORTED_TEAMS),
      tls: clone(IMPORTED_TLS),
      approvals: [],
      workLogs: [],
      history: []
    };
  }

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function loadData() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) return normalizeData(JSON.parse(raw));
    } catch (error) {}
    const data = normalizeData(seedData());
    localStorage.setItem(STORE_KEY, JSON.stringify(data));
    return data;
  }

  function normalizeData(data) {
    if (data.importSource !== IMPORT_SOURCE) {
      data.teams = clone(IMPORTED_TEAMS);
      data.tls = clone(IMPORTED_TLS);
      data.accounts = clone(IMPORTED_ACCOUNTS);
      data.importSource = IMPORT_SOURCE;
    }
    data.accounts = (data.accounts || []).map((account) => ({ ...account, pw: "1234" }));
    localStorage.setItem(STORE_KEY, JSON.stringify(data));
    return data;
  }

  function saveData() {
    localStorage.setItem(STORE_KEY, JSON.stringify(state.data));
    saveRemoteData();
  }

  function hasFirebaseConfig() {
    const config = window.TL_FIREBASE_CONFIG;
    return Boolean(config && config.apiKey && config.projectId && window.firebase && window.firebase.firestore);
  }

  function initRemoteStore() {
    if (!hasFirebaseConfig()) return;
    try {
      if (!window.firebase.apps.length) window.firebase.initializeApp(window.TL_FIREBASE_CONFIG);
      remote.db = window.firebase.firestore();
      remote.ready = true;
      remote.db.collection("tlManagement").doc("state").onSnapshot((snapshot) => {
        if (!snapshot.exists) {
          saveRemoteData();
          return;
        }
        const data = snapshot.data();
        if (!data || !data.payload) return;
        remote.applying = true;
        state.data = normalizeData(data.payload);
        remote.applying = false;
        render();
      });
    } catch (error) {
      remote.ready = false;
      console.warn("Firebase 연결을 사용할 수 없습니다.", error);
    }
  }

  function saveRemoteData() {
    if (!remote.ready || remote.applying || !remote.db) return;
    remote.db.collection("tlManagement").doc("state").set({
      payload: state.data,
      updatedAt: new Date().toISOString()
    }).catch((error) => console.warn("Firebase 저장 실패", error));
  }

  function readSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (error) {
      return null;
    }
  }

  function setUser(user) {
    state.user = user;
    if (user) localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    else localStorage.removeItem(SESSION_KEY);
  }

  function uid(prefix) {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
  }

  function today() {
    return new Date().toISOString().slice(0, 10);
  }

  function nowIso() {
    return new Date().toISOString();
  }

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char]));
  }

  function visibleTeams() {
    if (!state.user) return [];
    if (state.user.role === "sojangnm") return state.data.teams;
    return state.data.teams.filter((team) => team.bl === state.user.bl);
  }

  function visibleTls() {
    if (!state.user) return [];
    if (state.user.role === "sojangnm") return state.data.tls;
    if (state.user.role === "admin") return state.data.tls.filter((tl) => tl.bl === state.user.bl);
    return state.data.tls.filter((tl) => tl.team === state.user.teamName);
  }

  function statusClass(status) {
    if (status === "정상") return "ok";
    if (status === "고장") return "broken";
    if (status === "사용않함") return "unused";
    return "check";
  }

  function approvalClass(type) {
    if (type === "반입") return "type-in";
    if (type === "반출") return "type-out";
    return "type-move";
  }

  function minutesText(min) {
    return `${Math.floor((min || 0) / 60)}시간 ${(min || 0) % 60}분`;
  }

  function render() {
    clearInterval(state.timer);
    state.timer = null;
    if (!state.user) {
      renderLogin();
      return;
    }
    if (!state.tab) state.tab = NAVS[state.user.role][0][0];
    renderApp();
    bindAppEvents();
    if (state.tab === "driver") startDriverTicker();
  }

  function renderLogin() {
    root.innerHTML = `
      <div class="login-wrap">
        <div class="login-logo">
          <div class="login-icon">🏗</div>
          <h2>TL 장비 관리</h2>
          <p>현장 타워리프트 통합 관리 시스템</p>
        </div>
        <div id="login-step"></div>
      </div>
    `;
    renderLoginStep("group");
  }

  function renderLoginStep(step, group) {
    const area = document.getElementById("login-step");
    if (step === "group") {
      area.innerHTML = `
        <div class="section-title" style="margin-top:0">소속 선택</div>
        <button class="group-btn" data-login-group="sojangnm">🏢 소장</button>
        <button class="group-btn" data-login-group="1BL">🔵 1BL</button>
        <button class="group-btn" data-login-group="2BL">🟢 2BL</button>
      `;
      area.querySelectorAll("[data-login-group]").forEach((button) => {
        button.addEventListener("click", () => renderLoginStep("account", button.dataset.loginGroup));
      });
      return;
    }

    const accounts = state.data.accounts.filter((account) => {
      if (group === "sojangnm") return account.role === "sojangnm";
      return account.bl === group && ["admin", "team", "driver"].includes(account.role);
    });
    area.innerHTML = `
      <div class="section-title" style="margin-top:0">${group === "sojangnm" ? "소장 계정" : `${group} 계정`}</div>
      <form id="login-form">
        <label>계정</label>
        <select name="id">${accounts.map((account) => `<option value="${escapeHtml(account.id)}">${escapeHtml(account.label || account.id)} · ${roleLabel(account.role)}</option>`).join("")}</select>
        <label>비밀번호</label>
        <input name="pw" type="password" placeholder="비밀번호 입력" autocomplete="current-password">
        <div id="login-error"></div>
        <button class="btn btn-primary full" type="submit">로그인</button>
      </form>
      <button class="btn full mt8" data-back-login>← 뒤로</button>
    `;
    area.querySelector("[data-back-login]").addEventListener("click", () => renderLoginStep("group"));
    area.querySelector("#login-form").addEventListener("submit", (event) => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      const account = state.data.accounts.find((item) => item.id === form.get("id"));
      const error = area.querySelector("#login-error");
      if (!account || account.pw !== form.get("pw")) {
        error.innerHTML = `<div class="alert alert-warn">비밀번호가 올바르지 않습니다.</div>`;
        return;
      }
      setUser({ id: account.id, role: account.role, label: account.label || account.id, bl: account.bl || null, teamName: account.teamName || null });
      state.tab = NAVS[account.role][0][0];
      render();
    });
  }

  function roleLabel(role) {
    return { sojangnm: "소장", admin: "관리자", team: "팀", driver: "운전원" }[role] || role;
  }

  function renderApp() {
    const nav = NAVS[state.user.role] || [];
    root.innerHTML = `
      <div class="app">
        <header class="header">
          <span class="header-icon">🏗</span>
          <h1>TL 장비 관리</h1>
          <div class="btn-row" style="gap:6px">
            ${state.user.bl ? `<span class="badge badge-bl">${escapeHtml(state.user.bl)}</span>` : ""}
            <span class="badge badge-${state.user.role}">${escapeHtml(state.user.label)}</span>
            <button class="btn-icon" data-action="logout" title="로그아웃">⎋</button>
          </div>
        </header>
        <nav class="nav">
          ${nav.map(([id, icon, label]) => `<button class="${state.tab === id ? "active" : ""}" data-tab="${id}"><span class="nav-icon">${icon}</span><span>${label}</span></button>`).join("")}
        </nav>
        <main class="content">${renderTab()}</main>
        ${renderModal()}
      </div>
    `;
  }

  function renderTab() {
    if (state.tab === "overview") return renderOverview();
    if (state.tab === "tl") return renderTl();
    if (state.tab === "today") return renderToday();
    if (state.tab === "approval") return renderApproval();
    if (state.tab === "history") return renderHistory();
    if (state.tab === "teams") return renderTeams();
    if (state.tab === "request") return renderRequest();
    if (state.tab === "driver") return renderDriver();
    return `<div class="empty">준비 중입니다.</div>`;
  }

  function renderOverview() {
    const tls = visibleTls();
    const teams = visibleTeams();
    const pending = state.data.approvals.filter((item) => item.status === "대기" && canSeeApproval(item));
    const used = tls.filter((tl) => tl.todayUse).length;
    const teamCount1 = teams.filter((team) => team.bl === "1BL").length;
    const teamCount2 = teams.filter((team) => team.bl === "2BL").length;
    return `
      <div class="metric-grid">
        <div class="metric"><div class="metric-val">${tls.length}</div><div class="metric-label">전체 TL</div></div>
        <div class="metric"><div class="metric-val green">${used}</div><div class="metric-label">금일 사용</div></div>
        <button class="metric metric-button" data-modal="block-teams" data-id="1BL"><div class="metric-val amber">${teamCount1}</div><div class="metric-label">1공구 팀</div></button>
        <button class="metric metric-button" data-modal="block-teams" data-id="2BL"><div class="metric-val amber">${teamCount2}</div><div class="metric-label">2공구 팀</div></button>
        <div class="metric"><div class="metric-val red">${pending.length}</div><div class="metric-label">결재 대기</div></div>
      </div>
      <div class="section-title">상태별 장비</div>
      <div class="card">
        ${["정상", "점검", "고장", "미사용"].map((status) => {
          const count = status === "미사용" ? tls.filter((tl) => !tl.todayUse).length : tls.filter((tl) => tl.todayUse && tl.status === status).length;
          const dotClass = status === "미사용" ? "unused" : statusClass(status);
          return `<button class="tl-row status-row" data-modal="status-tls" data-id="${status}"><span class="dot dot-${dotClass}"></span><span class="tl-sn">${status}</span><span class="pill">${count}대</span></button>`;
        }).join("")}
      </div>
    `;
  }

  function renderTeamSummary(team) {
    const tls = state.data.tls.filter((tl) => tl.team === team.name);
    const used = tls.filter((tl) => tl.todayUse).length;
    return `
      <div class="card clickable" data-modal="team-tls" data-id="${team.id}">
        <div class="card-header">
          <div><div class="card-title">${escapeHtml(team.name)}</div><div class="card-sub">${escapeHtml(team.bl)} · 팀장 ${escapeHtml(team.leader || "-")}</div></div>
          <span class="pill pill-purple">TL ${tls.length}대</span>
        </div>
        <div class="card-meta">금일 사용 ${used}대 · 미사용 ${Math.max(tls.length - used, 0)}대</div>
      </div>
    `;
  }

  function renderTl() {
    const search = state.filter.tlSearchActive.trim().toLowerCase();
    const tls = visibleTls()
      .filter((tl) => state.filter.tl === "전체" || tl.status === state.filter.tl)
      .filter((tl) => !search || tl.sn.toLowerCase().includes(search));
    const canEdit = ["sojangnm", "admin"].includes(state.user.role);
    return `
      ${canEdit ? `<button class="btn btn-primary full mb12" data-modal="tl-add">+ TL 추가</button>` : ""}
      <div class="card mb12">
        <label>TL번호 찾기</label>
        <div class="btn-row" style="align-items:flex-start">
          <input class="flex1" data-tl-search-input value="${escapeHtml(state.filter.tlSearch)}" placeholder="예: G8222" style="margin-bottom:0">
          <button class="btn btn-primary" data-tl-search>찾기</button>
          ${state.filter.tlSearchActive ? `<button class="btn" data-tl-search-clear>초기화</button>` : ""}
        </div>
        ${state.filter.tlSearchActive ? `<div class="card-meta mt8">검색어: ${escapeHtml(state.filter.tlSearchActive)} · ${tls.length}대</div>` : ""}
      </div>
      <div class="sort-bar">
        <span class="sort-label">상태</span>
        ${TL_STATUSES.map((status) => `<button class="sort-btn ${state.filter.tl === status ? "active" : ""}" data-tl-filter="${status}">${status}</button>`).join("")}
      </div>
      ${tls.length ? tls.map((tl) => renderTlCard(tl, canEdit)).join("") : `<div class="empty">${state.filter.tlSearchActive ? "해당 TL번호의 장비가 없습니다." : "등록된 TL이 없습니다."}</div>`}
    `;
  }

  function renderTlCard(tl, canEdit) {
    const visualStatusClass = tl.todayUse ? statusClass(tl.status) : "unused";
    const visualStatusLabel = tl.todayUse ? tl.status : "미사용";
    return `
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">${escapeHtml(tl.sn)}</div>
            <div class="card-sub">${escapeHtml(tl.location || "-")} · ${escapeHtml(tl.team || "미배정")} · ${escapeHtml(tl.bl || "-")}</div>
          </div>
          <span class="status-tag"><span class="dot dot-${visualStatusClass}"></span>${escapeHtml(visualStatusLabel)}</span>
        </div>
        <div class="btn-row">
          <span class="pill pill-gray">${escapeHtml(tl.spec || "-")}</span>
          ${tl.todayUse ? `<span class="pill pill-green">금일사용</span>` : `<span class="pill">미사용</span>`}
          ${tl.todayPurpose ? `<span class="pill pill-amber">${escapeHtml(tl.todayPurpose)}</span>` : ""}
        </div>
        ${canEdit ? `<div class="btn-row mt8"><button class="btn btn-sm" data-modal="tl-edit" data-id="${tl.id}">수정</button><button class="btn btn-danger btn-sm" data-delete-tl="${tl.id}">삭제</button></div>` : ""}
      </div>
    `;
  }

  function renderToday() {
    const tls = visibleTls();
    return `
      <div class="alert alert-info">금일 사용 여부와 용도를 기록합니다.</div>
      ${tls.length ? tls.map((tl) => `
        <div class="card">
          <div class="today-row">
            <button class="toggle ${tl.todayUse ? "on" : ""}" data-toggle-use="${tl.id}" aria-label="사용 여부"></button>
            <div class="flex1">
              <div class="tl-sn">${escapeHtml(tl.sn)}</div>
              <div class="tl-meta">${escapeHtml(tl.team || "미배정")} · ${escapeHtml(tl.location || "-")}</div>
              ${tl.todayUse ? `<input class="purpose-input" data-purpose="${tl.id}" value="${escapeHtml(tl.todayPurpose || "")}" placeholder="사용 용도 입력">` : ""}
            </div>
          </div>
        </div>
      `).join("") : `<div class="empty">표시할 TL이 없습니다.</div>`}
    `;
  }

  function renderApproval() {
    const approvals = state.data.approvals.filter(canSeeApproval);
    return `
      ${approvals.length ? approvals.map((item) => `
        <div class="approval-card">
          <span class="approval-type ${approvalClass(item.type)}">${escapeHtml(item.type)}</span>
          <div class="approval-title">${approvalTitle(item)}</div>
          <div class="approval-reason">${escapeHtml(item.reason || "-")}</div>
          <div class="approval-meta">${escapeHtml(item.from || "-")} · ${escapeHtml(item.requester || "-")} · ${new Date(item.createdAt).toLocaleString("ko-KR")}</div>
          <div class="btn-row">
            <span class="pill ${item.status === "승인" ? "pill-green" : item.status === "반려" ? "pill-red" : "pill-amber"}">${escapeHtml(item.status)}</span>
            ${item.status === "대기" ? `<button class="btn btn-success btn-sm" data-approval="승인" data-id="${item.id}">승인</button><button class="btn btn-danger btn-sm" data-approval="반려" data-id="${item.id}">반려</button>` : ""}
          </div>
        </div>
      `).join("") : `<div class="empty">결재 내역이 없습니다.</div>`}
    `;
  }

  function approvalTitle(item) {
    if (item.type === "반입") return `신규 반입 · ${escapeHtml(item.newSn || "-")}`;
    const tl = state.data.tls.find((value) => value.id === item.tlId);
    return `${escapeHtml((tl && tl.sn) || item.tlSn || "-")}${item.to ? ` → ${escapeHtml(item.to)}` : ""}`;
  }

  function canSeeApproval(item) {
    if (state.user.role === "sojangnm") return true;
    if (state.user.role === "admin") return item.bl === state.user.bl || item.fromBl === state.user.bl;
    if (state.user.role === "team") return item.requester === state.user.id || item.from === state.user.teamName;
    return false;
  }

  function renderHistory() {
    const rows = state.data.history
      .filter((item) => !state.filter.historyFrom || item.date >= state.filter.historyFrom)
      .filter((item) => !state.filter.historyTo || item.date <= state.filter.historyTo)
      .sort((a, b) => b.date.localeCompare(a.date));
    return `
      <button class="btn btn-primary full mb12" data-save-history>📋 오늘 현황 기록 저장</button>
      <div class="card mb12">
        <div class="card-title mb8" style="font-size:13px">날짜 필터</div>
        <div style="display:flex;gap:8px;align-items:center">
          <input type="date" value="${escapeHtml(state.filter.historyFrom)}" data-history-from style="margin:0;flex:1">
          <span style="font-size:13px;color:#999">~</span>
          <input type="date" value="${escapeHtml(state.filter.historyTo)}" data-history-to style="margin:0;flex:1">
        </div>
      </div>
      <div class="section-title">일별 TL 가동률 (${rows.length}건)</div>
      ${rows.length ? rows.map(renderHistoryCard).join("") : `<div class="empty">해당 기간의 기록이 없습니다.</div>`}
    `;
  }

  function renderHistoryCard(item) {
    const total = item.data.reduce((sum, row) => sum + row.total, 0);
    const used = item.data.reduce((sum, row) => sum + row.used, 0);
    const totalMin = item.data.reduce((sum, row) => sum + row.totalMin, 0);
    const countRate = total ? Math.round((used / total) * 100) : 0;
    const timeRate = item.data.length ? Math.round(item.data.reduce((sum, row) => sum + row.rateTime, 0) / item.data.length) : 0;
    const color = timeRate >= 50 ? "#1D9E75" : timeRate >= 25 ? "#BA7517" : "#E24B4A";
    return `
      <div class="card">
        <div class="card-header">
          <div class="card-title">${escapeHtml(item.date)}</div>
          <div style="text-align:right"><div style="font-size:13px;font-weight:600;color:${color}">시간기준 ${timeRate}%</div><div style="font-size:11px;color:#999">대수기준 ${countRate}%</div></div>
        </div>
        <div class="card-meta mb12">전체 ${total}대 · 총 ${minutesText(totalMin)} 사용</div>
        ${item.data.map((row) => {
          const rowColor = row.rateTime >= 50 ? "#1D9E75" : row.rateTime >= 25 ? "#EF9F27" : "#E24B4A";
          return `<div style="margin-bottom:10px"><div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px"><span style="font-weight:600">${escapeHtml(row.team)} <span style="color:#aaa;font-size:11px">(${escapeHtml(row.bl)})</span></span><span style="color:#666">${minutesText(row.totalMin)} · ${row.rateTime}%</span></div><div class="rate-bar-bg"><div class="rate-bar-fill" style="width:${Math.min(row.rateTime, 100)}%;background:${rowColor}"></div></div></div>`;
        }).join("")}
      </div>
    `;
  }

  function renderTeams() {
    const managers = state.data.accounts.filter((item) => item.role === "admin");
    const drivers = state.data.accounts.filter((item) => item.role === "driver");
    return `
      <div class="section-title" style="margin-top:0">시스템 계정</div>
      <div class="card mb12">
        ${state.data.accounts.filter((item) => item.role === "sojangnm").map(renderAccountRow).join("")}
        <div class="section-title">관리자 계정</div>
        ${managers.map(renderAccountRow).join("")}
      </div>
      <div class="btn-row mb12">
        <button class="btn btn-primary flex1" data-modal="team-add">+ 팀 추가</button>
        <button class="btn flex1" data-modal="driver-add">+ 운전원 추가</button>
      </div>
      ${BLOCKS.map((bl) => `
        <div class="section-title">${bl} 팀 목록</div>
        <div class="card mb12">
          ${state.data.teams.filter((team) => team.bl === bl).map(renderTeamRow).join("") || `<div class="empty-sm">등록된 팀 없음</div>`}
        </div>
      `).join("")}
      <div class="section-title">TL 운전원</div>
      <div class="card mb12">${drivers.map(renderAccountRow).join("") || `<div class="empty-sm">등록된 운전원 없음</div>`}</div>
      <div class="alert alert-warn">팀 삭제 시 해당 팀의 TL은 미배정 처리됩니다.</div>
    `;
  }

  function renderAccountRow(account) {
    return `
      <div class="team-row">
        <div class="team-avatar ${account.role === "sojangnm" ? "sys" : ""}">${account.role === "driver" ? "🚧" : escapeHtml((account.label || account.id).slice(0, 1))}</div>
        <div class="flex1"><div class="tl-sn">${escapeHtml(account.label || account.id)}</div><div class="tl-meta">${roleLabel(account.role)}${account.bl ? ` · ${escapeHtml(account.bl)}` : ""}${account.teamName ? ` · ${escapeHtml(account.teamName)}` : ""}</div></div>
        <div class="btn-row">
          <button class="btn btn-sm" data-modal="pw-edit" data-id="${account.id}">비번변경</button>
          ${account.role !== "sojangnm" ? `<button class="btn btn-danger btn-sm" data-delete-account="${account.id}">삭제</button>` : ""}
        </div>
      </div>
    `;
  }

  function renderTeamRow(team) {
    const count = state.data.tls.filter((tl) => tl.team === team.name).length;
    return `
      <div class="team-row">
        <div class="team-avatar">${escapeHtml(team.name.slice(0, 2))}</div>
        <div class="flex1"><div class="tl-sn">${escapeHtml(team.name)}</div><div class="tl-meta">팀장: ${escapeHtml(team.leader || "-")} · TL ${count}대</div></div>
        <div class="btn-row"><button class="btn btn-sm" data-modal="team-edit" data-id="${team.id}">수정</button><button class="btn btn-danger btn-sm" data-delete-team="${team.id}">삭제</button></div>
      </div>
    `;
  }

  function renderRequest() {
    const tls = visibleTls();
    const request = state.request;
    const myRequests = state.data.approvals.filter((item) => item.requester === state.user.id || item.from === state.user.teamName);
    return `
      <div class="card">
        <label>요청 유형</label>
        <select data-request-field="type">${["이동", "반출", "반입"].map((type) => `<option ${request.type === type ? "selected" : ""}>${type}</option>`).join("")}</select>
        ${request.type !== "반입" ? `<label>대상 TL</label><select data-request-field="tlId"><option value="">선택해주세요</option>${tls.map((tl) => `<option value="${tl.id}" ${request.tlId === tl.id ? "selected" : ""}>${escapeHtml(tl.sn)} · ${escapeHtml(tl.location || "-")}</option>`).join("")}</select>` : ""}
        ${request.type === "이동" ? `<label>목적지 팀</label><select data-request-field="to"><option value="">선택해주세요</option>${state.data.teams.filter((team) => team.name !== state.user.teamName).map((team) => `<option value="${escapeHtml(team.name)}" ${request.to === team.name ? "selected" : ""}>${escapeHtml(team.bl)} · ${escapeHtml(team.name)}</option>`).join("")}</select>` : ""}
        ${request.type === "반입" ? `
          <label>일련번호</label><input data-request-field="newSn" value="${escapeHtml(request.newSn)}" placeholder="예: TL-301">
          <label>규격</label><select data-request-field="newSpec">${SPECS.map((spec) => `<option ${request.newSpec === spec ? "selected" : ""}>${spec}</option>`).join("")}</select>
          <label>설치 위치</label><input data-request-field="newLocation" value="${escapeHtml(request.newLocation)}" placeholder="예: 301동">
        ` : ""}
        <label>요청 사유</label>
        <textarea data-request-field="reason" placeholder="요청 사유 입력">${escapeHtml(request.reason)}</textarea>
        <button class="btn btn-primary full" data-submit-request>소장 결재 요청 →</button>
      </div>
      <div class="section-title">내 요청 현황</div>
      ${myRequests.length ? myRequests.map((item) => `<div class="approval-card"><span class="approval-type ${approvalClass(item.type)}">${escapeHtml(item.type)}</span><div class="approval-title">${approvalTitle(item)}</div><div class="approval-reason">${escapeHtml(item.reason || "-")}</div><span class="pill ${item.status === "승인" ? "pill-green" : item.status === "반려" ? "pill-red" : "pill-amber"}">${escapeHtml(item.status)}</span></div>`).join("") : `<div class="empty">요청 내역이 없습니다.</div>`}
    `;
  }

  function renderDriver() {
    const tls = state.data.tls.filter((tl) => tl.team === state.user.teamName);
    const todayLogs = state.data.workLogs.filter((log) => log.driverId === state.user.id && log.date === today());
    const active = todayLogs.find((log) => !log.endedAt);
    const doneMin = todayLogs.filter((log) => log.durationMin != null).reduce((sum, log) => sum + log.durationMin, 0);
    const rate = Math.round((doneMin / 480) * 100);
    return `
      <div class="card" style="text-align:center;padding:24px 16px;margin-bottom:16px">
        <div style="font-size:13px;color:#999;margin-bottom:4px">${escapeHtml(state.user.label)}</div>
        <div style="font-size:14px;font-weight:600;margin-bottom:16px">${escapeHtml(state.user.bl || "-")} · ${escapeHtml(state.user.teamName || "팀 미배정")} ${tls.length ? `<span style="font-size:12px;color:#aaa;margin-left:6px">TL ${tls.length}대</span>` : ""}</div>
        ${active ? `
          <div style="font-size:12px;color:#888;margin-bottom:4px">작업 진행 중 — ${escapeHtml(active.tlSn)}</div>
          <div id="driver-clock" style="font-size:48px;font-weight:700;color:#534AB7;letter-spacing:2px;margin-bottom:20px">${formatSeconds(elapsedSeconds(active.startedAt))}</div>
          <button class="btn btn-danger full" style="padding:14px;font-size:16px" data-end-work="${active.id}">⏹ 작업 종료</button>
        ` : `
          <div style="font-size:13px;color:#aaa;margin-bottom:12px">작업할 TL을 선택하세요</div>
          ${tls.length ? tls.map((tl) => `<button class="group-btn" data-start-work="${tl.id}" style="margin-bottom:8px;padding:12px 14px">🏗 ${escapeHtml(tl.sn)} <span style="font-size:12px;color:#aaa;margin-left:6px">${escapeHtml(tl.location || "")}</span></button>`).join("") : `<div style="font-size:13px;color:#E24B4A;margin-bottom:16px">배정된 TL이 없습니다.</div>`}
        `}
      </div>
      <div class="card" style="margin-bottom:16px">
        <div class="card-title mb8">오늘 작업 현황</div>
        <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:8px"><span>총 ${minutesText(doneMin)} / 기준 8시간</span><span style="font-weight:600;color:${rate >= 50 ? "#1D9E75" : "#BA7517"}">${rate}%</span></div>
        <div class="rate-bar-bg" style="height:10px"><div class="rate-bar-fill" style="width:${Math.min(rate, 100)}%;background:${rate >= 50 ? "#1D9E75" : "#EF9F27"}"></div></div>
      </div>
      <div class="section-title">오늘 작업 이력</div>
      ${todayLogs.length ? todayLogs.map((log, index) => `<div class="card"><div style="display:flex;justify-content:space-between;font-size:13px"><span style="font-weight:600">#${index + 1} ${escapeHtml(log.tlSn)}</span>${log.durationMin != null ? `<span class="pill pill-green">${minutesText(log.durationMin)}</span>` : `<span class="pill pill-amber">진행중</span>`}</div><div style="font-size:12px;color:#999;margin-top:4px">시작: ${new Date(log.startedAt).toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit" })}${log.endedAt ? ` · 종료: ${new Date(log.endedAt).toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit" })}` : ""}</div></div>`).join("") : `<div class="empty">오늘 작업 기록이 없습니다.</div>`}
    `;
  }

  function elapsedSeconds(startedAt) {
    return Math.max(0, Math.floor((Date.now() - new Date(startedAt).getTime()) / 1000));
  }

  function formatSeconds(seconds) {
    const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
    const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");
    return `${h}:${m}:${s}`;
  }

  function startDriverTicker() {
    const active = state.data.workLogs.find((log) => log.driverId === state.user.id && log.date === today() && !log.endedAt);
    if (!active) return;
    state.timer = setInterval(() => {
      const clock = document.getElementById("driver-clock");
      if (clock) clock.textContent = formatSeconds(elapsedSeconds(active.startedAt));
    }, 1000);
  }

  function renderModal() {
    if (!state.modal) return "";
    const [type, id] = state.modal.split(":");
    if (type === "tl-add" || type === "tl-edit") return renderTlModal(type, id);
    if (type === "team-tls") return renderTeamTlsModal(id);
    if (type === "status-tls") return renderStatusTlsModal(id);
    if (type === "block-teams") return renderBlockTeamsModal(id);
    if (type === "team-add" || type === "team-edit") return renderTeamModal(type, id);
    if (type === "driver-add") return renderDriverModal();
    if (type === "pw-edit") return renderPasswordModal(id);
    return "";
  }

  function renderStatusTlsModal(status) {
    const tls = visibleTls().filter((tl) => status === "미사용" ? !tl.todayUse : tl.todayUse && tl.status === status);
    return modalShell(`${escapeHtml(status)} TL 목록`, `
      <div class="alert alert-info">총 ${tls.length}대</div>
      ${tls.length ? tls.map((tl) => renderTlCard(tl, false)).join("") : `<div class="empty">해당 상태의 TL이 없습니다.</div>`}
      <button class="btn full" type="button" data-close-modal>닫기</button>
    `);
  }

  function renderBlockTeamsModal(bl) {
    const teams = visibleTeams().filter((team) => team.bl === bl);
    const label = bl === "1BL" ? "1공구" : "2공구";
    return modalShell(`${label} 팀 현황`, `
      <div class="alert alert-info">등록 팀 ${teams.length}개</div>
      <div class="card">
        ${teams.length ? teams.map((team) => {
          const count = state.data.tls.filter((tl) => tl.team === team.name).length;
          return `<button class="team-row status-row" data-modal="team-tls" data-id="${team.id}"><span class="team-avatar">${escapeHtml(team.name.slice(0, 2))}</span><span class="tl-sn">${escapeHtml(team.name)}</span><span class="pill pill-purple">TL ${count}대</span></button>`;
        }).join("") : `<div class="empty-sm">등록된 팀이 없습니다.</div>`}
      </div>
      <button class="btn full" type="button" data-close-modal>닫기</button>
    `);
  }

  function renderTeamTlsModal(id) {
    const team = state.data.teams.find((item) => item.id === id);
    if (!team) return "";
    const tls = state.data.tls.filter((tl) => tl.team === team.name);
    const used = tls.filter((tl) => tl.todayUse).length;
    return modalShell(`${escapeHtml(team.name)} TL 목록`, `
      <div class="alert alert-info">${escapeHtml(team.bl)} · 총 ${tls.length}대 · 금일 사용 ${used}대</div>
      ${tls.length ? tls.map((tl) => renderTlCard(tl, false)).join("") : `<div class="empty">이 팀에 배정된 TL이 없습니다.</div>`}
      <button class="btn full" type="button" data-close-modal>닫기</button>
    `);
  }

  function renderTlModal(type, id) {
    const tl = state.data.tls.find((item) => item.id === id) || { sn: "", spec: "10m급", location: "", team: "", bl: state.user.bl || "1BL", status: "정상" };
    return modalShell(type === "tl-add" ? "새 TL 추가" : "TL 정보 수정", `
      <form data-form="tl">
        <label>소속 공구</label><select name="bl">${BLOCKS.map((bl) => `<option ${tl.bl === bl ? "selected" : ""}>${bl}</option>`).join("")}</select>
        <label>일련번호</label><input name="sn" value="${escapeHtml(tl.sn)}" placeholder="예: TL-101" required>
        <label>규격</label><select name="spec">${SPECS.map((spec) => `<option ${tl.spec === spec ? "selected" : ""}>${spec}</option>`).join("")}</select>
        <label>설치 위치</label><input name="location" value="${escapeHtml(tl.location || "")}" placeholder="예: 101동">
        <label>소속 팀</label><select name="team"><option value="">미배정</option>${state.data.teams.map((team) => `<option value="${escapeHtml(team.name)}" ${tl.team === team.name ? "selected" : ""}>${escapeHtml(team.bl)} · ${escapeHtml(team.name)}</option>`).join("")}</select>
        <label>상태</label><select name="status">${TL_STATUSES.filter((status) => status !== "전체").map((status) => `<option ${tl.status === status ? "selected" : ""}>${status}</option>`).join("")}</select>
        <div class="btn-row mt8"><button class="btn btn-primary flex1" type="submit" data-save-tl="${id || ""}">${type === "tl-add" ? "추가" : "저장"}</button><button class="btn flex1" type="button" data-close-modal>취소</button></div>
      </form>
    `);
  }

  function renderTeamModal(type, id) {
    const team = state.data.teams.find((item) => item.id === id) || { name: "", leader: "", bl: state.user.bl || "1BL" };
    return modalShell(type === "team-add" ? "새 팀 추가" : "팀 정보 수정", `
      <form data-form="team">
        <label>소속 공구</label><select name="bl">${BLOCKS.map((bl) => `<option ${team.bl === bl ? "selected" : ""}>${bl}</option>`).join("")}</select>
        <label>팀 이름</label><input name="name" value="${escapeHtml(team.name)}" placeholder="예: A팀" required>
        <label>팀장 이름</label><input name="leader" value="${escapeHtml(team.leader || "")}" placeholder="예: 김철수">
        <label>${type === "team-add" ? "비밀번호" : "비밀번호 변경 (비워두면 유지)"}</label><input name="pw" type="password" placeholder="비밀번호 입력">
        <div class="btn-row mt8"><button class="btn btn-primary flex1" type="submit" data-save-team="${id || ""}">${type === "team-add" ? "추가" : "저장"}</button><button class="btn flex1" type="button" data-close-modal>취소</button></div>
      </form>
    `);
  }

  function renderDriverModal() {
    return modalShell("🚧 TL 운전원 추가", `
      <form data-form="driver">
        <label>소속 공구</label><select name="bl">${BLOCKS.map((bl) => `<option>${bl}</option>`).join("")}</select>
        <label>운전원 이름 (계정 ID)</label><input name="name" placeholder="예: 홍길동" required>
        <label>비밀번호</label><input name="pw" type="password" placeholder="비밀번호 입력" required>
        <label>소속 팀</label><select name="teamName"><option value="">선택해주세요</option>${state.data.teams.map((team) => `<option value="${escapeHtml(team.name)}">${escapeHtml(team.bl)} · ${escapeHtml(team.name)}</option>`).join("")}</select>
        <div class="btn-row mt8"><button class="btn btn-primary flex1" type="submit" data-save-driver>추가</button><button class="btn flex1" type="button" data-close-modal>취소</button></div>
      </form>
    `);
  }

  function renderPasswordModal(id) {
    const account = state.data.accounts.find((item) => item.id === id);
    return modalShell(`${escapeHtml(account?.label || id)} 비밀번호 변경`, `
      <form data-form="password">
        <label>새 비밀번호</label><input name="pw" type="password" placeholder="새 비밀번호 입력" required autofocus>
        <div class="btn-row mt8"><button class="btn btn-primary flex1" type="submit" data-save-password="${escapeHtml(id)}">변경</button><button class="btn flex1" type="button" data-close-modal>취소</button></div>
      </form>
    `);
  }

  function modalShell(title, body) {
    return `<div class="modal-bg" data-close-modal><div class="modal" onclick="event.stopPropagation()"><div class="modal-title">${title}</div>${body}</div></div>`;
  }

  function bindAppEvents() {
    document.querySelectorAll("[data-tab]").forEach((button) => {
      button.addEventListener("click", () => {
        state.tab = button.dataset.tab;
        render();
      });
    });
    document.querySelector("[data-action='logout']")?.addEventListener("click", () => {
      setUser(null);
      state.tab = "";
      render();
    });
    document.querySelectorAll("[data-modal]").forEach((button) => {
      button.addEventListener("click", () => {
        state.modal = button.dataset.id ? `${button.dataset.modal}:${button.dataset.id}` : button.dataset.modal;
        render();
      });
    });
    document.querySelectorAll("[data-close-modal]").forEach((item) => item.addEventListener("click", closeModal));
    document.querySelectorAll("[data-tl-filter]").forEach((button) => button.addEventListener("click", () => {
      state.filter.tl = button.dataset.tlFilter;
      render();
    }));
    document.querySelector("[data-tl-search-input]")?.addEventListener("input", (event) => {
      state.filter.tlSearch = event.target.value;
    });
    document.querySelector("[data-tl-search-input]")?.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        state.filter.tlSearchActive = state.filter.tlSearch;
        render();
      }
    });
    document.querySelector("[data-tl-search]")?.addEventListener("click", () => {
      state.filter.tlSearchActive = state.filter.tlSearch;
      render();
    });
    document.querySelector("[data-tl-search-clear]")?.addEventListener("click", () => {
      state.filter.tlSearch = "";
      state.filter.tlSearchActive = "";
      render();
    });
    bindForms();
    bindButtons();
  }

  function closeModal() {
    state.modal = null;
    render();
  }

  function bindForms() {
    document.querySelector("[data-form='tl']")?.addEventListener("submit", saveTl);
    document.querySelector("[data-form='team']")?.addEventListener("submit", saveTeam);
    document.querySelector("[data-form='driver']")?.addEventListener("submit", saveDriver);
    document.querySelector("[data-form='password']")?.addEventListener("submit", savePassword);
  }

  function bindButtons() {
    document.querySelectorAll("[data-delete-tl]").forEach((button) => button.addEventListener("click", () => deleteTl(button.dataset.deleteTl)));
    document.querySelectorAll("[data-toggle-use]").forEach((button) => button.addEventListener("click", () => toggleTodayUse(button.dataset.toggleUse)));
    document.querySelectorAll("[data-purpose]").forEach((input) => input.addEventListener("change", () => updatePurpose(input.dataset.purpose, input.value)));
    document.querySelectorAll("[data-approval]").forEach((button) => button.addEventListener("click", () => decideApproval(button.dataset.id, button.dataset.approval)));
    document.querySelector("[data-save-history]")?.addEventListener("click", saveHistory);
    document.querySelector("[data-history-from]")?.addEventListener("change", (event) => { state.filter.historyFrom = event.target.value; render(); });
    document.querySelector("[data-history-to]")?.addEventListener("change", (event) => { state.filter.historyTo = event.target.value; render(); });
    document.querySelectorAll("[data-delete-team]").forEach((button) => button.addEventListener("click", () => deleteTeam(button.dataset.deleteTeam)));
    document.querySelectorAll("[data-delete-account]").forEach((button) => button.addEventListener("click", () => deleteAccount(button.dataset.deleteAccount)));
    document.querySelectorAll("[data-request-field]").forEach((field) => field.addEventListener("input", () => { state.request[field.dataset.requestField] = field.value; render(); }));
    document.querySelector("[data-submit-request]")?.addEventListener("click", submitRequest);
    document.querySelectorAll("[data-start-work]").forEach((button) => button.addEventListener("click", () => startWork(button.dataset.startWork)));
    document.querySelectorAll("[data-end-work]").forEach((button) => button.addEventListener("click", () => endWork(button.dataset.endWork)));
  }

  function saveTl(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const id = event.submitter.dataset.saveTl;
    const team = state.data.teams.find((item) => item.name === form.get("team"));
    const value = {
      sn: form.get("sn").trim(),
      spec: form.get("spec"),
      location: form.get("location").trim(),
      team: form.get("team"),
      bl: team ? team.bl : form.get("bl"),
      status: form.get("status"),
      todayUse: false,
      todayPurpose: ""
    };
    if (id) {
      const old = state.data.tls.find((item) => item.id === id);
      Object.assign(old, value);
    } else {
      state.data.tls.push({ id: uid("tl"), ...value, createdAt: nowIso() });
    }
    saveData();
    closeModal();
  }

  function saveTeam(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const id = event.submitter.dataset.saveTeam;
    const name = form.get("name").trim();
    if (!name) return;
    if (id) {
      const team = state.data.teams.find((item) => item.id === id);
      const oldName = team.name;
      Object.assign(team, { name, leader: form.get("leader").trim(), bl: form.get("bl") });
      state.data.tls.filter((tl) => tl.team === oldName).forEach((tl) => { tl.team = name; tl.bl = team.bl; });
      const account = state.data.accounts.find((item) => item.role === "team" && item.teamName === oldName);
      if (account) {
        account.id = name;
        account.label = name;
        account.teamName = name;
        account.bl = team.bl;
        if (form.get("pw")) account.pw = form.get("pw");
      }
    } else {
      if (state.data.teams.some((item) => item.name === name) || state.data.accounts.some((item) => item.id === name)) {
        alert("이미 존재하는 팀 또는 계정입니다.");
        return;
      }
      state.data.teams.push({ id: uid("team"), name, leader: form.get("leader").trim(), bl: form.get("bl") });
      state.data.accounts.push({ id: name, pw: form.get("pw") || "1234", role: "team", label: name, bl: form.get("bl"), teamName: name });
    }
    saveData();
    closeModal();
  }

  function saveDriver(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = form.get("name").trim();
    if (state.data.accounts.some((item) => item.id === name)) {
      alert("이미 존재하는 계정입니다.");
      return;
    }
    state.data.accounts.push({ id: name, pw: form.get("pw"), role: "driver", label: name, bl: form.get("bl"), teamName: form.get("teamName") });
    saveData();
    closeModal();
  }

  function savePassword(event) {
    event.preventDefault();
    const id = event.submitter.dataset.savePassword;
    const account = state.data.accounts.find((item) => item.id === id);
    if (account) account.pw = new FormData(event.currentTarget).get("pw");
    saveData();
    closeModal();
    alert("비밀번호가 변경되었습니다.");
  }

  function deleteTl(id) {
    if (!confirm("TL을 삭제하시겠습니까?")) return;
    state.data.tls = state.data.tls.filter((item) => item.id !== id);
    saveData();
    render();
  }

  function toggleTodayUse(id) {
    const tl = state.data.tls.find((item) => item.id === id);
    tl.todayUse = !tl.todayUse;
    if (!tl.todayUse) tl.todayPurpose = "";
    saveData();
    render();
  }

  function updatePurpose(id, value) {
    const tl = state.data.tls.find((item) => item.id === id);
    if (tl) tl.todayPurpose = value;
    saveData();
  }

  function decideApproval(id, status) {
    const item = state.data.approvals.find((approval) => approval.id === id);
    if (!item || !confirm(`${status} 처리하시겠습니까?`)) return;
    item.status = status;
    item.decidedAt = nowIso();
    if (status === "승인") applyApproval(item);
    saveData();
    render();
  }

  function applyApproval(item) {
    if (item.type === "이동") {
      const tl = state.data.tls.find((value) => value.id === item.tlId);
      const team = state.data.teams.find((value) => value.name === item.to);
      if (tl && team) {
        tl.team = team.name;
        tl.bl = team.bl;
      }
    }
    if (item.type === "반출") {
      const tl = state.data.tls.find((value) => value.id === item.tlId);
      if (tl) {
        tl.team = "";
        tl.todayUse = false;
        tl.todayPurpose = "";
      }
    }
    if (item.type === "반입") {
      const team = state.data.teams.find((value) => value.name === item.from);
      state.data.tls.push({ id: uid("tl"), sn: item.newSn, spec: item.newSpec, location: item.newLocation, team: item.from, bl: team?.bl || item.bl, status: "정상", todayUse: false, todayPurpose: "", createdAt: nowIso() });
    }
  }

  function saveHistory() {
    if (!confirm("오늘 현황을 기록하시겠습니까?")) return;
    const date = today();
    const teams = visibleTeams();
    const data = teams.map((team) => {
      const tls = state.data.tls.filter((tl) => tl.team === team.name);
      const logs = state.data.workLogs.filter((log) => log.date === date && log.durationMin != null && tls.some((tl) => tl.id === log.tlId));
      const totalMin = logs.reduce((sum, log) => sum + log.durationMin, 0);
      return { team: team.name, bl: team.bl, total: tls.length, used: tls.filter((tl) => tl.todayUse).length, totalMin, rateTime: Math.round(totalMin / (480 * tls.length || 1) * 100) };
    });
    const existing = state.data.history.find((item) => item.date === date);
    if (existing) existing.data = data;
    else state.data.history.push({ id: uid("history"), date, data, savedAt: nowIso() });
    saveData();
    render();
    alert("오늘 현황이 저장되었습니다.");
  }

  function deleteTeam(id) {
    const team = state.data.teams.find((item) => item.id === id);
    if (!team || !confirm(`${team.name}을 삭제하시겠습니까?\n해당 팀의 TL은 미배정 처리됩니다.`)) return;
    state.data.teams = state.data.teams.filter((item) => item.id !== id);
    state.data.accounts = state.data.accounts.filter((item) => item.teamName !== team.name);
    state.data.tls.filter((tl) => tl.team === team.name).forEach((tl) => { tl.team = ""; });
    saveData();
    render();
  }

  function deleteAccount(id) {
    if (!confirm(`${id} 계정을 삭제하시겠습니까?`)) return;
    state.data.accounts = state.data.accounts.filter((item) => item.id !== id);
    saveData();
    render();
  }

  function submitRequest() {
    const req = state.request;
    if (!req.reason.trim()) return alert("요청 사유를 입력해주세요.");
    if (req.type !== "반입" && !req.tlId) return alert("대상 TL을 선택해주세요.");
    if (req.type === "이동" && !req.to) return alert("목적지 팀을 선택해주세요.");
    if (req.type === "반입" && !req.newSn.trim()) return alert("일련번호를 입력해주세요.");
    const team = state.data.teams.find((item) => item.name === state.user.teamName);
    state.data.approvals.unshift({
      id: uid("approval"),
      type: req.type,
      tlId: req.tlId,
      tlSn: state.data.tls.find((tl) => tl.id === req.tlId)?.sn || "",
      to: req.to,
      reason: req.reason.trim(),
      newSn: req.newSn.trim(),
      newSpec: req.newSpec,
      newLocation: req.newLocation.trim(),
      from: state.user.teamName,
      requester: state.user.id,
      bl: state.user.bl || team?.bl || "",
      fromBl: state.user.bl || team?.bl || "",
      status: "대기",
      createdAt: nowIso()
    });
    state.request = { type: "이동", tlId: "", to: "", reason: "", newSn: "", newSpec: "10m급", newLocation: "", newInDate: "" };
    saveData();
    render();
    alert("소장님께 결재 요청이 전달되었습니다.");
  }

  function startWork(id) {
    const tl = state.data.tls.find((item) => item.id === id);
    if (!tl || !confirm(`${tl.sn} 작업을 시작하시겠습니까?`)) return;
    state.data.workLogs.push({ id: uid("work"), tlId: tl.id, tlSn: tl.sn, driverId: state.user.id, driverName: state.user.label, date: today(), startedAt: nowIso(), endedAt: null, durationMin: null });
    saveData();
    render();
  }

  function endWork(id) {
    const log = state.data.workLogs.find((item) => item.id === id);
    if (!log || !confirm("작업을 종료하시겠습니까?")) return;
    log.endedAt = nowIso();
    log.durationMin = Math.max(1, Math.round((new Date(log.endedAt).getTime() - new Date(log.startedAt).getTime()) / 60000));
    saveData();
    render();
  }

  render();
  initRemoteStore();
})();
