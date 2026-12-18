// ==========================================
// 🎁 Twitch Drops 데이터 (최신순은 renderDrops 에서 자동 정렬)
// ------------------------------------------
// start / end : 상태(진행 중·예정·종료) 자동 판정용 UTC 시각 (ISO 8601)
//   - 공지에 시간대가 없는 캠페인은 날짜 기준의 대략적인 값이며, 이미 종료된 건은 상태에 영향이 없습니다.
// periodText  : 화면에 보여줄 기간 (공지에 적힌 시간대 그대로)
// kst         : 한국 시간 환산 (시간대가 공지에 명시된 경우에만 작성)
// type        : 'outfit'(의상) | 'idcard'(ID 카드·배지) | 'charm'(장식품)
// note        : 참고 사항 (선택)
// url         : 공식 공지 링크
// 새 드롭이 공지되면 이 배열에 객체 하나만 추가하면 됩니다.
// ==========================================

const DROPS_DATA = [
    {
        id: "winters-jest-2026",
        campaign: "Winter's Jest 2026 · 겨울 이벤트 첫 주",
        reward: "Winter's Jest 스웨터",
        type: "outfit",
        icon: "🧥",
        start: "2026-12-08T00:00:00Z",
        end: "2026-12-15T23:59:00Z",
        periodText: "2026. 12. 8. ~ 12. 15. 23:59 (UTC)",
        kst: "12. 16. 오전 8:59 종료",
        requirement: "참여 중인 파스모포비아 방송 누적 2시간(120분) 시청",
        note: "여러 방송을 동시에 틀어도 시청 시간은 늘지 않아요. 이벤트는 2027. 1. 5.까지 이어지지만 드롭은 첫 주에만 진행됐어요.",
        url: "https://kineticgames.co.uk/news/edgefield-rework-player-character-visual-update-winters-jest-launch"
    },
    {
        id: "crimson-eye-2026",
        campaign: "진홍의 눈(Crimson Eye) 2026 · 이벤트 첫 주",
        reward: "Crimson Eye 티셔츠",
        type: "outfit",
        icon: "👕",
        start: "2026-10-08T00:00:00Z",
        end: "2026-10-15T22:59:00Z",
        periodText: "2026. 10. 8. ~ 10. 15. 23:59 (영국 BST)",
        kst: "10. 16. 오전 7:59 종료",
        requirement: "파스모포비아 방송 누적 2시간 시청",
        note: "Twitch에서는 'Crimson Eye 2026 T-shirt', 게임 안에서는 'Worship T-Shirt'로 표시돼요.",
        url: "https://kineticgames.co.uk/news/the-crimson-eye-approaches-once-more"
    },
    {
        id: "anniversary-6th",
        campaign: "파스모포비아 6주년 기념",
        reward: "6주년 기념 참 (6th Anniversary Charm)",
        type: "charm",
        icon: "✨",
        start: "2026-09-18T11:00:00Z",
        end: "2026-09-21T22:59:00Z",
        periodText: "2026. 9. 18. ~ 9. 21.",
        requirement: "참여 방송 누적 2시간 시청",
        note: "같은 기간에 더블 XP & 보상 이벤트도 함께 열렸어요.",
        url: "https://store.steampowered.com/news/app/739630/view/686391258373948125"
    },
    {
        id: "kinetic-publishing-2026",
        campaign: "Kinetic Publishing 쇼케이스 기념",
        reward: "Kinetic Publishing 모자",
        type: "outfit",
        icon: "🧢",
        start: "2026-08-14T00:00:00Z",
        end: "2026-08-17T23:59:00Z",
        periodText: "2026. 8. 14. ~ 8. 17.",
        requirement: "파스모포비아 방송 아무거나 누적 2시간 시청",
        note: "Kinetic Games 공식 사이트 공지로만 안내됐고 스팀 공지에는 없었어요.",
        url: "https://kineticgames.co.uk/news"
    },
    {
        id: "cool-cat-2026",
        campaign: "13 Willow Street 리워크 기념",
        reward: "Cool Cat ID 카드 & 배지",
        type: "idcard",
        icon: "🐱",
        start: "2026-07-21T00:00:00Z",
        end: "2026-07-28T23:59:00Z",
        periodText: "2026. 7. 21. ~ 7. 28.",
        requirement: "참여 방송 누적 2시간 시청",
        note: "애니메이션 버전은 Kinetic 파트너 채널을 시청할 때만 받을 수 있어요.",
        url: "https://kineticgames.co.uk/news"
    },
    {
        id: "the-seer-2026",
        campaign: "Phasmophobia by Alan Wake 이벤트",
        reward: "The Seer ID 카드 & 배지",
        type: "idcard",
        icon: "🔮",
        start: "2026-05-19T11:00:00Z",
        end: "2026-05-26T11:00:00Z",
        periodText: "2026. 5. 19. 12:00 ~ 5. 26. 12:00 (영국 BST)",
        kst: "5. 19. 오후 8:00 ~ 5. 26. 오후 8:00",
        requirement: "누적 2시간 시청 (스탠다드 버전은 파스모포비아 방송 어디서나)",
        note: "애니메이션 버전은 Kinetic 파트너 방송에서만 받을 수 있어요. 파트너 방송을 보고 있는지 꼭 확인하세요.",
        url: "https://kineticgames.co.uk/news/phasmophobia-by-alan-wake-twitch-drop"
    },
    {
        id: "high-priestess-2026",
        campaign: "플레이어 캐릭터 업데이트 기념",
        reward: "High Priestess 티셔츠",
        type: "outfit",
        icon: "🃏",
        start: "2026-05-05T00:00:00Z",
        end: "2026-05-11T23:59:00Z",
        periodText: "2026. 5. 5. ~ 5. 11.",
        requirement: "드롭이 켜진 파스모포비아 방송 시청 (필요 시간은 확인된 공지에 나오지 않음)",
        url: "https://kineticgames.co.uk/news"
    },
    {
        id: "galaxies-showcase-2026",
        campaign: "Galaxies 봄 쇼케이스 × Phasmophobia",
        reward: "Astronomer ID 카드 & 배지",
        type: "idcard",
        icon: "🔭",
        start: "2026-04-16T20:00:00Z",
        end: "2026-04-16T23:59:00Z",
        periodText: "2026. 4. 16. 20:00 (GMT) · 쇼케이스 방영 중",
        kst: "4. 17. 오전 5:00",
        requirement: "Galaxies 쇼케이스 방송 누적 30분 시청",
        note: "드롭이 켜진 공동 방송(co-stream) 크리에이터 채널에서도 받을 수 있었어요.",
        url: "https://www.kineticgames.co.uk/news/phasmophobia-x-galaxies-showcase"
    }
];
