// ==========================================
// 📢 Kinetic Games 공식 최신 뉴스 및 패치 데이터
// (공식 원문 링크: https://kineticgames.co.uk/news)
// ==========================================

const NEWS_DATA = [
    {
        category: "Phasmophobia",
        icon: "👻",
        date: "2026. 12. 8.",
        title: "파스모포비아 v0.21.0.0 - 12월 업데이트 패치 노트",
        desc: "42 엣지필드 로드 리워크, 플레이어 캐릭터 비주얼 업데이트, Winter's Jest 2026 및 유령·장비·맵·VR 관련 버그 수정",
        img: "https://kineticgames.co.uk/payload-api/media/file/phas_edgefield_keyart_16x9.webp",
        url: "https://kineticgames.co.uk/news/phasmophobia-v02100-december-update-patch-notes",
        detailedHtml: `
            <div class="news-section-box">
                <div class="news-sub-title">1. 업데이트 개요 (OVERVIEW)</div>
                <p>2026년 12월 8일 적용된 <strong>파스모포비아 v0.21.0.0 12월 업데이트</strong>는 2026년 마지막 업데이트로, <strong>42 엣지필드 로드 리워크</strong>와 <strong>플레이어 캐릭터 비주얼 업데이트</strong>, 겨울 시즌 이벤트 <strong>Winter's Jest 2026</strong>가 포함되었습니다.</p>
                <p style="margin-top: 8px;">엣지필드 로드는 기존 전체적인 맵 구조를 유지하면서 그래픽과 오브젝트를 전면 개선했으며, 지하실과 주방 등 일부 공간이 재설계되었습니다. 플레이어 캐릭터에는 새로운 셰이더와 재질이 적용되고 커스터마이징 상점 UI가 개편되었습니다.</p>
                <p style="margin-top: 8px;">이와 함께 일반, 캐릭터, 장비, 유령, 맵, VR 및 콘솔 관련 버그가 수정되었습니다. 이번 패치의 유령 관련 수정은 유레이 사냥 중 문 소리 문제와 고스트 이벤트 종료 문제, 크람푸스의 이름 및 모델 표시 관련 사항입니다.</p>
            </div>

            <div class="news-section-box">
                <div class="news-sub-title">2. 신규 콘텐츠 및 기능 (NEW CONTENT)</div>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li><strong>42 엣지필드 로드 리워크:</strong> 맵 전체의 비주얼이 새로운 에셋으로 교체되었으며, 상호작용할 수 있는 오브젝트와 발견할 수 있는 비밀 요소가 추가되었습니다. 전체적인 맵 구조는 기존과 유사하지만 지하실과 주방을 포함한 일부 구역이 재설계되어 장소마다 고유한 분위기와 경험을 제공하도록 개선되었습니다.</li>
                    <li style="margin-top: 8px;"><strong>플레이어 캐릭터 비주얼 업데이트:</strong> 캐릭터의 신체, 의상, 눈, 머리카락에 새로운 셰이더와 재질이 적용되어 모델의 시각적 품질이 향상되었습니다. 각 캐릭터의 얼굴도 개선되어 기본 캐릭터 모델 간의 개성이 더욱 뚜렷해졌습니다.</li>
                    <li style="margin-top: 8px;"><strong>커스터마이징 상점 UI 개편:</strong> 신규 코스튬과 색상 및 질감 옵션을 쉽게 탐색할 수 있도록 상점 UI가 개편되었습니다. 총 50종의 신규 코스튬이 추가되었으며, 코스튬 카테고리가 더욱 명확하게 구분됩니다. 상의는 이너웨어와 아우터로 분리되고 신발은 별도 카테고리로 분리되었습니다. 반지 등 액세서리의 착용 위치 선택지도 개선되었으며, 보유하지 않은 아이템을 장착하려 할 때 필요한 아이템을 안내하는 경고 메시지가 표시됩니다.</li>
                    <li style="margin-top: 8px;"><strong>Winter's Jest 2026:</strong> 크람푸스가 돌아오는 겨울 시즌 이벤트입니다. 이벤트 기간 동안 포인트를 획득하고 커뮤니티 목표를 달성하면 새로운 꾸미기 보상을 받을 수 있습니다. 이벤트 기간에 포인트를 기여했고 커뮤니티 목표가 달성되었다면, 이벤트 종료 후에도 다음 접속 시 보상을 수령할 수 있습니다.</li>
                </ul>
                <p><strong>&lt;Winter's Jest 2026 참고 일정&gt;</strong></p>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li>이벤트 기간: 2026년 12월 8일 ~ 2027년 1월 5일</li>
                    <li>트위치 드롭스: 2026년 12월 15일까지 진행되며, 파스모포비아 방송을 총 2시간 시청하면 게임 내 아이템을 획득할 수 있습니다.</li>
                    <li>더블 XP 주말: 2026년 12월 11일~14일, 12월 18일~21일, 12월 25일~28일, 2027년 1월 1일~4일</li>
                    <li>신규 이벤트 보상에는 크람푸스 워치 ID 카드 및 배지 세트가 포함됩니다.</li>
                </ul>
            </div>

            <div class="news-section-box">
                <div class="news-sub-title">3. 일반 버그 수정 (GENERAL FIXES)</div>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li>색맹 모드가 올바르게 작동하지 않던 문제를 수정했습니다.</li>
                    <li>이벤트가 종료된 후에도 신규 플레이어에게 'Phasmophobia by Alan Wake' 이벤트 ID 카드와 배지가 지급되던 문제를 수정했습니다.</li>
                    <li>빠른 장비 구성(Quick Loadouts)에 삼각대 항목이 표시되지 않던 문제를 수정했습니다.</li>
                    <li>메뉴 게시판에 포커스를 두지 않은 상태에서 계약을 시작하면 심각한 화면 끊김이 발생하던 문제를 수정했습니다.</li>
                    <li>일부 삼각대를 떨어뜨렸을 때 트럭 내 원래 위치로 되돌아가던 문제를 수정했습니다.</li>
                    <li>다우징 로드 잠금 해제 시 플레이어에게 알림이 표시되지 않던 문제를 수정했습니다.</li>
                    <li>멀티플레이에서 새로 참가한 플레이어의 캐릭터 모델이 커스터마이징 메뉴에 표시되는 방장의 ID 사진을 덮어쓰던 문제를 수정했습니다.</li>
                    <li>사망한 플레이어의 저널이 계속 표시되던 문제를 수정했습니다.</li>
                    <li>멀티플레이에서 플레이어 연결이 끊겼을 때 저널의 버튼이 작동하지 않던 문제를 수정했습니다.</li>
                    <li>장비를 사용하는 도중 소품으로 전환하면 플레이어의 손이 원래 위치로 돌아오지 않던 애니메이션 문제를 수정했습니다.</li>
                    <li>아이템 배치 입력을 누르면 워치 확인 애니메이션이 중단되던 문제를 수정했습니다.</li>
                    <li>워치를 확인하면서 인벤토리를 전환할 때 왼팔이 떨리던 애니메이션 문제를 수정했습니다.</li>
                    <li>멀티플레이 창고의 게시판에 연결된 실이 강퇴 알림(Kicked)을 가리던 문제를 수정했습니다.</li>
                </ul>
            </div>

            <div class="news-section-box">
                <div class="news-sub-title">4. 플레이어 캐릭터 수정 (PLAYER CHARACTER FIXES)</div>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li>여성 캐릭터 모델에서 Alan Wake 바지가 스웨터를 뚫고 나오던 문제를 수정했습니다.</li>
                    <li>일부 스웨터가 Alan Wake 벨트를 뚫고 나오던 문제를 수정했습니다.</li>
                    <li>메이플 롯지 모자의 이름과 설명이 잘못 표시되던 문제를 수정했습니다.</li>
                    <li>2티어 UV 라이트 사용 시 플레이어의 손이 부자연스럽게 되돌아가던 애니메이션 문제를 수정했습니다.</li>
                    <li>커스텀 이동 속도와 플레이어의 걷기 및 달리기 애니메이션이 일치하지 않던 문제를 수정했습니다.</li>
                    <li>웅크린 상태에서 달릴 때 사가 앤더슨의 FBI 재킷이 플레이어 시야를 크게 가리던 문제를 수정했습니다.</li>
                    <li>뮤직 박스를 들고 아래를 바라볼 때 플레이어의 팔꿈치가 모델을 뚫고 나오던 문제를 수정했습니다.</li>
                    <li>여성 캐릭터 모델에서 사가 앤더슨의 FBI 재킷이 일부 티셔츠를 뚫고 나오던 문제를 수정했습니다.</li>
                    <li>모자를 착용했을 때 키라 칼사다 캐릭터 모델의 머리카락 일부가 모자를 뚫고 나오던 문제를 수정했습니다.</li>
                </ul>
            </div>

            <div class="news-section-box">
                <div class="news-sub-title">5. 장비 버그 수정 (EQUIPMENT FIXES)</div>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li>상점 및 장비 관리자에서 3티어 다우징 로드 아이콘이 누락되던 문제를 수정했습니다.</li>
                    <li>3티어 정신력 회복제를 사용해도 소리가 재생되지 않던 문제를 수정했습니다.</li>
                    <li>1·2티어 비디오카메라의 열기/닫기 애니메이션 도중 카메라를 떨어뜨려도 애니메이션이 취소되지 않던 문제를 수정했습니다.</li>
                    <li>상점에서 다우징 로드의 거리 값이 잘못 표시되던 문제를 수정했습니다.</li>
                    <li>위를 바라보면서 뒤로 걸을 때 장비가 위아래로 흔들리던 문제를 수정했습니다.</li>
                    <li>향초를 사용한 뒤 3티어 점화기의 뚜껑이 열린 상태로 남아 있던 문제를 수정했습니다.</li>
                    <li>3티어 사운드 레코더로 녹음할 때 잘못된 애니메이션이 재생되던 문제를 수정했습니다.</li>
                    <li>장비를 전환할 때 1티어 EMF 리더의 손에 들고 있는 애니메이션이 잘못 표시되던 문제를 수정했습니다.</li>
                </ul>
            </div>

            <div class="news-section-box">
                <div class="news-sub-title">6. 유령 버그 수정 (GHOST FIXES)</div>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li><strong>유레이:</strong> 멀티플레이에서 유레이가 사냥을 시작하면 방장이 아닌 플레이어에게 문 삐걱거리는 소리가 계속 재생되던 문제를 수정했습니다.</li>
                    <li><strong>고스트 이벤트:</strong> 유령이 플레이어에게 다가왔을 때 고스트 이벤트가 항상 정상적으로 종료되지 않던 문제를 수정했습니다.</li>
                    <li><strong>크람푸스:</strong> 크람푸스가 남성 및 여성 유령의 이름과 모델로 모두 나타나도록 수정했습니다.</li>
                </ul>
                <p style="margin-top: 8px;"><strong>참고:</strong> 이번 유령 관련 항목은 버그 수정이며, 유레이의 고유 능력이나 사냥 조건, 이동 속도 등 유령 메커니즘의 밸런스 변경은 포함되어 있지 않습니다.</p>
            </div>

            <div class="news-section-box">
                <div class="news-sub-title">7. 맵 및 장소 버그 수정 (LOCATION FIXES)</div>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li><strong>10 Ridgeview Court:</strong> 트럭에서 현관으로 접근할 때 현관 조명이 그림자를 드리우지 않던 문제를 수정했습니다.</li>
                    <li><strong>10 Ridgeview Court:</strong> 마스터 침실의 빛이 주방으로 새어 나오던 문제를 수정했습니다.</li>
                    <li><strong>Prison Restricted:</strong> 저주받은 사냥 중 문에 잠금 아이콘이 표시되지 않던 문제를 수정했습니다.</li>
                    <li><strong>Prison:</strong> 입구의 소품 아래에 타로 카드가 생성되어 보이지 않던 문제를 수정했습니다.</li>
                    <li><strong>Sunny Meadows:</strong> 여러 방 사이로 빛이 새어 나오거나 일부 광원이 계속 켜져 있는 문제, 날씨 조명이 다른 방으로 새어 들어오던 문제 등 조명 관련 오류를 수정했습니다.</li>
                    <li><strong>Point Hope:</strong> 일부 전등 스위치의 UV 지문을 사진으로 촬영할 수 없던 문제를 수정했습니다.</li>
                    <li><strong>13 Willow Street:</strong> 조명이 켜져 있을 때 스튜디오 창문에 잘못된 반사가 표시되던 문제를 수정했습니다.</li>
                    <li><strong>Brownstone High School:</strong> 플레이어가 은신처 선반 위로 올라갈 수 있던 문제를 수정했습니다.</li>
                    <li><strong>Grafton Farmhouse:</strong> 은신처가 막혔을 때 냉장고 문이 제대로 작동하지 않던 문제를 수정했습니다.</li>
                    <li><strong>Point Hope:</strong> 계단 옆 랜턴실 벽에 플레이어가 끼일 수 있던 문제를 수정했습니다.</li>
                    <li><strong>Point Hope:</strong> 일부 소품이 매우 가까운 거리에서 사라지던 문제를 수정했습니다.</li>
                    <li><strong>Bleasdale Farmhouse:</strong> 다락 공간의 냉동고 문을 완전히 열었을 때 벽과 겹치던 문제를 수정했습니다.</li>
                    <li><strong>6 Tanglewood Drive:</strong> 가로등이 컬링되어 성능 문제가 발생하던 문제를 수정했습니다.</li>
                    <li><strong>Nell's Diner:</strong> 금고 비밀번호를 입력하면 플레이어의 카메라 시점이 고정될 수 있던 문제를 수정했습니다.</li>
                    <li><strong>Nell's Diner:</strong> 소변기가 소리 없이 계속 물을 흘려보내던 문제를 수정했습니다.</li>
                    <li><strong>Bleasdale Farmhouse:</strong> 다락 침실의 양초 불꽃 텍스처가 양면으로 표시되지 않던 문제를 수정했습니다.</li>
                    <li><strong>Point Hope:</strong> 당구공이 일관되지 않게 나타나거나 사라지던 문제를 수정했습니다.</li>
                    <li><strong>Point Hope:</strong> 거실의 작은 보트 소품이 일관되지 않게 나타나거나 사라지던 문제를 수정했습니다.</li>
                    <li><strong>10 Ridgeview Court:</strong> 찬장과 수납장 문에서 소리가 재생되지 않던 문제를 수정했습니다.</li>
                </ul>
            </div>

            <div class="news-section-box">
                <div class="news-sub-title">8. VR 버그 수정 (VR FIXES)</div>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li>장비를 들고 있던 플레이어가 연결을 종료하면 장비가 공중에 떠 있던 문제를 수정했습니다.</li>
                    <li>연결이 끊긴 플레이어가 떨어뜨린 장비를 다른 플레이어가 집을 수 없던 문제를 수정했습니다.</li>
                    <li>실제 몸을 돌리거나 컨트롤러를 이용해 회전할 때 정상적으로 작동하지 않던 문제를 수정했습니다.</li>
                    <li>포물선 마이크 2개를 켠 뒤 하나를 끄면 먹먹한 오디오 효과가 사라지던 문제를 수정했습니다.</li>
                    <li>원숭이 손의 '떠나고 싶어(I Wish to Leave)' 소원을 사용해도 플레이어의 이동 속도가 느려지지 않던 문제를 수정했습니다.</li>
                    <li>텐트 근처에서 카메라를 집으면 카메라가 작동하지 않던 문제를 수정했습니다.</li>
                    <li>PS VR2에서 멀티플레이 계약을 종료할 때 플레이어 메뉴가 열려 있으면 메뉴를 숨길 수 없던 문제를 수정했습니다.</li>
                    <li>일부 모자가 2티어 헤드기어의 조명을 가리던 문제를 수정했습니다.</li>
                </ul>
            </div>

            <div class="news-section-box">
                <div class="news-sub-title">9. 콘솔 전용 버그 수정 (CONSOLE SPECIFIC FIXES)</div>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li>콘솔 플레이어의 로비에서 붐박스가 표시되지 않던 문제를 수정했습니다.</li>
                    <li><strong>Xbox:</strong> 브라운스톤 고등학교 1번 교실의 특정 위치에서 플레이어가 끼일 수 있던 문제를 수정했습니다.</li>
                    <li><strong>PS5:</strong> 6 Tanglewood Drive의 다용도실 문 옆에 있는 두 개의 전등 스위치가 빨간색으로 빛나던 문제를 수정했습니다.</li>
                    <li><strong>PS5:</strong> 13 Willow Street에서 유령 거울을 처음 사용한 뒤 플레이어의 손 애니메이션이 멈출 수 있던 문제를 수정했습니다.</li>
                </ul>
            </div>

            <div class="news-section-box" style="margin-top: 14px;">
                <div class="news-sub-title">10. 알려진 문제 (KNOWN ISSUES)</div>
                <ul style="padding-left: 20px; margin-top: 4px;">
                    <li>메이플 롯지는 현재 Winter's Jest 맵 로테이션에 포함되어 있지 않습니다.</li>
                    <li>42 엣지필드 로드에서 차고 문을 통과할 때 소리가 먹먹하게 들리는 문제가 있습니다.</li>
                    <li>42 엣지필드 로드 차고 왼쪽 구석의 앰프가 항상 켜져 있으며 끌 수 없습니다.</li>
                    <li>현재 선택된 오디오 출력 설정을 모노, 쿼드, 서라운드, 5.1 또는 7.1 등 다른 옵션으로 변경하면 오디오가 출력되지 않거나 매우 작아질 수 있습니다.</li>
                    <li>42 엣지필드 로드에서 차고 문을 닫을 때 실내 및 실외 오브젝트 렌더링 문제가 발생할 수 있습니다.</li>
                    <li>플레이어가 메뉴를 빠르게 전환하는 도중 계약을 시작하면 한 플레이어는 트럭에, 다른 플레이어는 로비에 갇힐 수 있습니다.</li>
                    <li>게임 그래픽 품질을 중간(Medium)으로 설정하면 42 엣지필드 로드, 특히 지하실에서 빛이 새거나 그림자가 튀는 문제가 발생할 수 있습니다.</li>
                    <li>계약을 종료한 뒤 싱글 플레이어 또는 훈련 버튼을 누르면 로비로 입장할 수 있습니다.</li>
                    <li>사망한 뒤에도 완벽한 조사 보너스(Perfect Investigation Bonus)를 획득할 수 있는 문제가 있습니다.</li>
                    <li>Xbox에서 성능 저하로 프레임이 떨어지면 멀티플레이 로비의 음성 입력 및 출력에도 문제가 발생할 수 있습니다.</li>
                    <li>멀티플레이 방장이 도전 모드 장비 구성을 사용해 로비를 열고 계약을 완료한 뒤, 장비 구성은 변경하지 않은 채 난이도만 도전 모드에서 다른 난이도로 변경하고 새 계약을 시작하면 장비가 동기화되지 않을 수 있습니다. 각 플레이어에게 지급되는 장비 티어와 장비를 집거나 배치하는 동작 모두에 영향을 줍니다.</li>
                    <li>워치 단축키를 방향 패드(D-Pad)의 왼쪽 또는 오른쪽에 지정하면 워치를 열 수 없습니다.</li>
                </ul>
            </div>
            <div style="margin-top: 20px; padding-top: 12px; border-top: 1px dashed var(--card-border); text-align: right; font-size: 0.88rem; color: var(--accent-light);">
                ✨ <strong>Korean Translated by. 흠먐먀</strong>
            </div>
        `
    },

    {
        category: "Phasmophobia",
        icon: "👻",
        date: "2026. 11. 24.",
        title: "파스모포비아 v0.20.0.0 - Resonance 패치 노트",
        desc: "Unity 6 전환, 그래픽·성능 개선, 다우징 로드 추가 및 유령·장비·맵 관련 대규모 수정",
        img: "https://kineticgames.co.uk/payload-api/media/file/Resonance_ka_16x9.webp",
        url: "https://kineticgames.co.uk/news/phasmophobia-v02000-resonance-patch-notes",
        detailedHtml: `
            <div class="news-section-box">
                <div class="news-sub-title">1. 업데이트 개요 (OVERVIEW)</div>
                <p>2026년 11월 24일 적용된 <strong>v0.20.0.0 Resonance 업데이트</strong>는 파스모포비아의 Unity 6 엔진 전환을 비롯해 성능, 안정성, 조명 시스템을 전반적으로 개선하는 대규모 업데이트입니다.</p>
                <p style="margin-top: 8px;">신규 장비 <strong>다우징 로드(Dowsing Rods)</strong>, 사운드 센서 지도 표시 기능, 음성 인식 시스템 개선, 맵 투표 시스템 개편 등 다양한 신규 기능이 추가되었습니다.</p>
                <p style="margin-top: 8px;">또한 유령 행동 변경과 함께 일반, 유령, 장비, 맵, 플레이어, 콘솔 및 VR 관련 버그가 대거 수정되었습니다.</p>
            </div>

            <div class="news-section-box">
                <div class="news-sub-title">2. 신규 콘텐츠 및 기능 (NEW)</div>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li><strong>Unity 6 전환:</strong> Unity 6로 엔진을 전환하면서 성능, 안정성, 조명 등 게임 전반이 개선되었습니다. Steam Deck과 같은 다양한 플랫폼 및 게임 시스템에 맞춘 여러 품질 프리셋도 지원합니다. 이번 업데이트에는 아래에 안내된 다수의 버그 수정도 포함되어 있습니다.</li>
                    <li style="margin-top: 8px;"><strong>성능 개선 및 신규 옵션:</strong> Unity 6와 관련 기능을 통해 게임의 성능과 안정성이 개선되었습니다. 자주 발생하던 충돌 문제를 해결하고 CPU, GPU, VRAM 및 RAM 사용량을 개선했으며, 전반적인 그래픽 품질 프리셋을 추가했습니다. 지원되는 하드웨어를 위한 <strong>그림자 품질 - 매우 높음(Extreme)</strong> 설정과 사진기 및 비디오 카메라의 <strong>실시간 카메라 화면(Live Camera Feed) 켜기/끄기</strong> 옵션도 추가되었습니다. <strong>참고:</strong> 실시간 카메라 화면을 꺼도 카메라의 미디어 강조 표시는 계속 나타납니다.</li>
                    <li style="margin-top: 8px;"><strong>조명 개선:</strong> 파스모포비아 전체의 조명 시스템이 개편되었습니다. 모든 날씨에서 창문과 출입구를 통해 어두운 장소 내부가 더 밝게 비치며, 야외 공간도 이전보다 밝아집니다. 소품과 문 같은 동적 오브젝트의 조명도 개선되어 상호작용 가능한 오브젝트가 주변 환경과 자연스럽게 어우러지도록 변경되었습니다.</li>
                    <li style="margin-top: 8px;"><strong>음성 인식 개선 및 변경:</strong> 더욱 몰입감 있는 플레이를 위해 음성 인식 기능이 확장되었습니다. 유령에게 상호작용을 요청하거나 유령의 존재를 확인할 수 있는 새로운 대화 선택지가 추가되었으며, 저널에도 사용할 수 있는 여러 대화 문구를 정리한 별도 페이지가 추가되었습니다. 새 문구가 추가되면서 유령 활동을 높이기 위해 특정 단어나 유령의 이름을 말하던 기존 기능은 대체됩니다.</li>
                    <li style="margin-top: 8px;"><strong>사운드 센서 지도 표시:</strong> 맵 내부에 사운드 센서를 설치하면 트럭 지도에 소리의 종류를 나타내는 아이콘이 표시됩니다. 단발성 소리인지 반복되는 소리인지에 따라 서로 다른 방식으로 표시됩니다. 센서의 감지 범위 안에서 발생한 소리만 포착할 수 있으며, 사운드 센서가 감지할 수 있는 소리 종류도 추가되었습니다.</li>
                    <li style="margin-top: 8px;"><strong>다우징 로드(Dowsing Rods):</strong> 모든 계약에서 뼈를 찾는 데 사용할 수 있는 신규 장비입니다. 주로 대형 맵에서 사용하도록 설계되었으며, 다우징 로드가 뼈가 있는 방향을 가리킵니다. 상위 티어 장비일수록 더 정확한 위치를 알려주며, 뼈가 있는 층까지 확인할 수 있습니다.</li>
                    <li style="margin-top: 8px;"><strong>맵 투표 시스템:</strong> 플레이어가 원하는 방식으로 맵을 선택할 수 있도록 맵 투표 시스템이 개편되었습니다. 이제 원하는 만큼 맵을 선택해 개인화된 무작위 맵 목록을 만들 수 있습니다. 계약 게시판의 버튼을 이용해 소형, 중형, 대형 맵을 각각 한 번에 선택할 수 있으며, 기존 무작위 사진 선택과 동일한 방식으로 작동하는 무작위 선택 기능도 추가되었습니다.</li>
                    <li style="margin-top: 8px;"><strong>색맹 옵션:</strong> 다양한 색각 이상을 위한 색상 설정이 추가되었습니다. 설정의 <strong>비디오(Video)</strong> 메뉴에서 다음 유형을 지원합니다: 제1색맹(Protanopia), 제1색약(Protanomaly), 제2색맹(Deuteranopia), 제2색약(Deuteranomaly), 제3색맹(Tritanopia), 제3색약(Tritanomaly), 전색맹(Achromatopsia), 전색약(Achromatomaly).</li>
                    <li style="margin-top: 8px;"><strong>게임 내 경고 시스템:</strong> 플레이 경험을 개선하기 위해 새로운 경고 시스템이 도입되었습니다. 초기에는 운영 수칙(Code of Conduct) 위반에 대한 경고를 제공하며, 향후 시스템을 계속 발전시킬 예정입니다. 위반 행위가 심각한 경우에는 경고 없이 즉시 이용 정지 조치가 내려질 수 있습니다. 신고에 대한 조치가 이루어지면 신고자에게 해당 신고가 처리되었다는 알림이 전달됩니다.</li>
                    <li style="margin-top: 8px;"><strong>Xbox Play Anywhere:</strong> 파스모포비아가 Xbox Play Anywhere 프로그램에 추가되었습니다. 이를 통해 PC, 노트북, ROG Ally 및 Xbox Series X/S 등 Xbox를 지원하는 기기에서 게임을 플레이할 수 있습니다. 저장 데이터가 기기 간 공유되므로 Xbox 기기를 변경해도 진행 상황을 유지할 수 있습니다.</li>
                    <li style="margin-top: 8px;"><strong>콘솔 언어 지원:</strong> PlayStation 5 및 Xbox Series X/S에 추가 언어 지원이 적용되었습니다. 이제 모든 플랫폼에서 다음 언어를 지원합니다: 영어, 독일어, 프랑스어, 이탈리아어, 불가리아어, 체코어, 덴마크어, 네덜란드어, 핀란드어, 그리스어, 헝가리어, 일본어, 한국어, 노르웨이어, 폴란드어, 루마니아어, 러시아어, 중국어 간체, 스웨덴어, 중국어 번체, 터키어, 우크라이나어, 카탈루냐어, 아랍어, 스페인어(라틴 아메리카), 포르투갈어(포르투갈), 스페인어(스페인), 포르투갈어(브라질).</li>
                    <li style="margin-top: 8px;"><strong>눈 적응(Eye Adaptation):</strong> VR을 포함한 모든 플레이어에게 새로운 눈 적응 설정인 <strong>성능(Performance)</strong>이 추가되었습니다. 기존의 '켜기(On)' 옵션은 이제 '품질(Quality)'로 이름이 변경되었습니다. 이전에 On으로 설정했다면 Quality로 변경되며, Off로 설정했다면 그대로 유지됩니다. <strong>참고:</strong> VR 및 저사양 하드웨어에서는 Performance 설정만 지원됩니다.</li>
                </ul>
            </div>

            <div class="news-section-box">
                <div class="news-sub-title">3. 변경 사항 (CHANGES)</div>
                <p><strong>&lt;유령 변경 사항&gt;</strong></p>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li><strong>유레이:</strong> 이제 사냥 중에도 문을 열고 닫습니다.</li>
                    <li><strong>유레이:</strong> 일반적인 문 상호작용 속도가 다른 유령보다 약간 빨라졌습니다.</li>
                    <li><strong>유레이:</strong> 사냥 중 문을 움직이는 속도가 다른 유령보다 빨라졌습니다.</li>
                    <li><strong>폴터가이스트:</strong> 이제 물체를 던지는 행동만 하는 것이 아니라, 물체를 던지거나 상호작용하는 행동 중 하나를 확률적으로 선택합니다. 다만 다른 유령보다 물체를 던질 확률은 여전히 높습니다.</li>
                    <li><strong>고료:</strong> 원숭이 손으로 '정신력을 원해(I Wish For Sanity)' 소원을 사용해도 더 이상 방을 변경하지 않습니다.</li>
                </ul>
                <p><strong>&lt;기타 변경 사항&gt;</strong></p>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li>설정의 '커서 색상(Cursor Color)' 명칭이 '조준점 색상(Reticle Color)'으로 변경되었습니다.</li>
                    <li>컨트롤러를 사용하는 플레이어는 트럭에서 방향 패드(D-Pad) 방향 버튼으로 CCTV 탭을 전환할 수 있습니다.</li>
                    <li>맵 투표 옵션 개선에 따라 계약 게시판의 문구가 '계약 투표(Vote on Contracts)'로 변경되었습니다.</li>
                    <li>이용 정지된 플레이어의 크로스 플레이 설정이 '비활성화(Disabled)'로 고정됩니다.</li>
                    <li>PC 플레이어는 눈 적응 설정에서 성능(Performance)과 품질(Quality) 모드를 선택할 수 있습니다. 하드웨어가 Quality를 지원하지 못하면 자동으로 Performance가 적용됩니다. <strong>참고:</strong> 콘솔에서는 자동으로 Performance가 적용됩니다.</li>
                    <li>제한 구역(Restricted) 맵에서 트럭 지도에 해당 제한 구역의 맵이 표시됩니다.</li>
                    <li>콘솔 플레이어도 조준점 색상을 변경할 수 있습니다.</li>
                    <li>초대를 받은 플레이어에게 '게임이 가득 참(Game Full)' 메시지를 표시하는 대신, 현재 계약이 진행 중이며 계약이 끝난 뒤 다시 참가를 시도하라는 안내를 표시합니다.</li>
                    <li>PSVR2에서 높이를 보정할 때 'Trigger' 표기가 'L2 및 R2'로 변경되었습니다.</li>
                </ul>
            </div>

            <div class="news-section-box">
                <div class="news-sub-title">4. 일반 버그 수정 (GENERAL FIXES)</div>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li>게임 전반에서 화면이 끊기거나 버벅이는 현상을 수정했습니다.</li>
                    <li>달리기 중 저널을 열면 스태미나가 회복되지 않던 문제를 수정했습니다.</li>
                    <li>해상도 변경 후 '아니요(No)'를 선택하거나 제한 시간이 끝났음에도 해상도 변경 사항이 유지되던 문제를 수정했습니다.</li>
                    <li>새로운 저장 데이터로 게임을 시작한 뒤 메인 메뉴를 사용할 수 없던 문제를 수정했습니다.</li>
                    <li>일부 플레이어에게 진행도 2.0(Progression 2.0) 관련 화면이 잘못 표시되던 문제를 수정했습니다.</li>
                    <li>이벤트 배율이 보험 보상까지 두 배로 지급하던 문제를 수정했습니다.</li>
                    <li>저널을 통해 이전 계약을 나갔을 때 캐릭터 커스터마이징 화면 로딩이 의도보다 느려지던 문제를 수정했습니다.</li>
                    <li>문틀 틈을 통해 닫힌 문 너머로 사진을 촬영할 수 있던 문제를 수정했습니다.</li>
                    <li>커스텀 설정을 변경해도 보상 배율 문구가 빨간색으로 표시되지 않던 문제를 수정했습니다.</li>
                    <li>계약 로딩 중 플레이어가 방에 참가하면 기존 플레이어는 트럭에 갇히고 새로 참가한 플레이어는 창고에 갇히던 문제를 수정했습니다.</li>
                    <li>트랙패드로 스크롤할 때 커스텀 난이도 메뉴의 화면 표시가 깨지던 문제를 수정했습니다.</li>
                    <li>언어를 변경했을 때 텍스트가 올바르게 표시되지 않던 문제를 수정했습니다.</li>
                    <li>트럭 CCTV 화면에 증거 종류 대신 'EVIDENCE'라고 표시되던 문제를 수정했습니다.</li>
                    <li>일출(Sunrise) 날씨에서 부활하면 플레이어마다 조명이 다르게 보이던 문제를 수정했습니다.</li>
                    <li>인형의 웃음소리를 기록한 뒤 저널에 'Missing Localisation Key: Evidence_Doll' 문구가 표시되던 문제를 수정했습니다.</li>
                    <li>계약에서 돌아온 뒤 방장이 아닌 플레이어가 창고의 붐박스를 사용할 수 없던 문제를 수정했습니다.</li>
                    <li>메뉴에서 나가도 메뉴 게시판의 보상 정보가 사라지지 않던 문제를 수정했습니다.</li>
                    <li>장비 한 개를 두 번 판매할 수 있던 문제를 수정했습니다.</li>
                    <li>안티앨리어싱 설정을 TAA로 지정했을 때 잔상 현상이 발생하던 문제를 수정했습니다.</li>
                    <li>문이 원래 위치에서 천천히 밀려나던 문제를 수정했습니다.</li>
                    <li>사망한 플레이어가 기록된 증거 영상에 자신의 시체가 보이던 문제를 수정했습니다.</li>
                    <li>FidelityFX Super Resolution이 활성화된 경우 저널의 가독성이 떨어지던 문제를 수정했습니다.</li>
                    <li>달리기와 앉기를 함께 사용할 때 간헐적으로 시각적 문제가 발생하던 문제를 수정했습니다.</li>
                    <li>사망한 플레이어가 문간에 서 있을 때 시각적 문제가 발생할 수 있던 문제를 수정했습니다.</li>
                    <li>누락된 현지화 텍스트 여러 건을 수정했습니다.</li>
                </ul>
            </div>

            <div class="news-section-box">
                <div class="news-sub-title">5. 유령 관련 버그 수정 (GHOST FIXES)</div>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li>여러 맵에서 유령이 잘못된 방향으로 문을 열던 문제를 수정했습니다.</li>
                    <li>유령이 은신처 안에서 사냥을 시작할 수 있던 문제를 수정했습니다.</li>
                    <li>일부 유령 이벤트에서 유령이 단 한 프레임 동안만 나타나던 문제를 수정했습니다.</li>
                    <li>일부 유령 이벤트가 플레이어에게 항상 보이지는 않던 문제를 수정했습니다.</li>
                    <li>오바케의 변신이 종말 III(Apocalypse III) 도전 과제 완료 조건에 반영되지 않던 문제를 수정했습니다.</li>
                    <li>가루를 갈루에게 사용한 뒤 갈루가 소금을 건드리면, 방장에게만 영향을 받은 소금이 보이던 문제를 수정했습니다.</li>
                </ul>
            </div>

            <div class="news-section-box">
                <div class="news-sub-title">6. 장비 및 아이템 버그 수정 (EQUIPMENT / ITEM FIXES)</div>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li>장비를 들고 있을 때 플레이어 캐릭터의 손이 떨리던 문제를 수정했습니다.</li>
                    <li>앉은 상태에서 장비가 떨리던 문제를 수정했습니다.</li>
                    <li>소금을 설치하려 할 때 소금의 강조 표시가 플레이어 손의 움직임을 따라가던 문제를 수정했습니다.</li>
                    <li>특수 버튼(T 키 또는 컨트롤러 아래쪽 버튼)으로 양초를 전환한 뒤 타로 카드를 사용하면 플레이어가 조작 불가 상태가 되던 문제를 수정했습니다.</li>
                    <li>양초로 소환진에 불을 붙이면 저주받은 사냥이나 유령 이벤트가 발생하지 않던 문제를 수정했습니다.</li>
                    <li>유령 거울을 사용하던 중 사망 후 부활한 플레이어가 아무것도 상호작용할 수 없던 문제를 수정했습니다.</li>
                    <li>유령이 삼각대에서 떨어뜨린 비디오 카메라를 다시 삼각대에 설치할 수 없던 문제를 수정했습니다.</li>
                    <li>사진 탭에서 증거 사진을 삭제한 직후 카메라가 시체를 인식하지 못하던 문제를 수정했습니다.</li>
                    <li>사용 버튼을 다시 눌러도 양초 사용 애니메이션이 취소되지 않던 문제를 수정했습니다.</li>
                    <li>유령이 던지는 도중 비디오 카메라를 집으면 카메라가 자신의 상호작용을 녹화하던 문제를 수정했습니다.</li>
                    <li>1티어 사진기를 사용할 때 잘못된 장비 오디오가 재생되던 문제를 수정했습니다.</li>
                    <li>라이타를 인벤토리에 보유한 상태에서 1티어 정신력 회복 약을 사용하면 1티어 라이타 소리가 재생되던 문제를 수정했습니다.</li>
                    <li>2티어 헤드기어의 전구가 켜진 것처럼 보이지만 실제 빛은 나오지 않던 문제를 수정했습니다.</li>
                    <li>헤드기어를 켜거나 끈 뒤 장비가 저널을 뚫고 보이던 문제를 수정했습니다.</li>
                    <li>집을 수 없는 소품이 장비 위에 놓여 있으면 장비를 집을 수 없던 문제를 수정했습니다.</li>
                    <li>헤드기어 전환 애니메이션 중 손에 들고 있는 장비가 표시되던 문제를 수정했습니다.</li>
                    <li>시야각(FOV)이 90일 때 3티어 헤드기어를 사용하면 2티어 녹음기가 보이던 문제를 수정했습니다.</li>
                    <li>2티어 녹음기로 여러 소리를 감지했을 때 음파 표시가 일관되지 않던 문제를 수정했습니다.</li>
                    <li>녹음기로 녹음한 하나의 오디오에 파형이 두 개 표시되던 문제를 수정했습니다.</li>
                    <li>모든 티어의 헤드기어를 켜거나 끌 때 3티어 라이타 애니메이션이 재생되던 문제를 수정했습니다.</li>
                    <li>훈련을 시작할 때 모든 조명(손전등, 도트 프로젝터, UV)이 켜져 있던 문제를 수정했습니다.</li>
                    <li>불이 켜진 라이타를 들고 이미 사용한 가루와 상호작용할 수 있던 문제를 수정했습니다.</li>
                    <li>플레이어가 사망하면 삼각대에 장착된 카메라가 바닥을 뚫고 들어가던 문제를 수정했습니다.</li>
                    <li>3티어 라이타의 불꽃이 뚜껑을 통과해 보이던 문제를 수정했습니다.</li>
                    <li>십자가를 들고 있을 때 모든 티어의 십자가 효과음이 재생되지 않던 문제를 수정했습니다.</li>
                    <li>1티어 및 3티어 UV 라이트로 전환하면 소리는 재생되지만 빛이 켜지지 않던 문제를 수정했습니다. 해당 UV 라이트를 떨어뜨렸다가 다시 집으면 떨어뜨렸을 때의 상태에 따라 켜지거나 꺼지던 문제도 함께 수정했습니다.</li>
                    <li>위자 보드가 부서지는 소리가 너무 일찍 끊기던 문제를 수정했습니다.</li>
                    <li>유령 글쓰기 책에 맞은 문이 경첩에서 분리되던 문제를 수정했습니다.</li>
                    <li>비를 맞아 꺼진 2티어 양초가 엄폐물 안에서 다시 켜지지 않을 수 있던 문제를 수정했습니다.</li>
                    <li>저널을 열고 닫은 뒤 장비를 집으면 녹음기 등 누르고 사용하는 장비의 애니메이션이 깨지던 문제를 수정했습니다.</li>
                    <li>사운드 센서를 통해 EMF 판독음을 들으면 의도보다 높은 음으로 재생되던 문제를 수정했습니다.</li>
                    <li>타로 카드 애니메이션 도중 플레이어가 사망하면 카드가 시체에 붙어 살아 있는 플레이어에게 계속 보이던 문제를 수정했습니다.</li>
                    <li>타로 카드를 사용한 뒤 손전등을 든 상태로 사망하면 시체에서 빛이 나오던 문제를 수정했습니다.</li>
                    <li>3티어 EMF 리더가 수치를 감지하는 동안 저널을 열고 닫으면 오디오가 재생되지 않던 문제를 수정했습니다.</li>
                    <li>사용한 2티어 정신력 회복 약병이 깜빡이던 문제를 수정했습니다.</li>
                    <li>정신력 회복 약을 사용한 뒤 다시 장비를 선택해 사용하면 장비 애니메이션에 문제가 발생하던 문제를 수정했습니다.</li>
                    <li>손전등을 든 플레이어가 장비를 교체할 때 팔이 눈에 띄게 떨리던 문제를 수정했습니다.</li>
                    <li>FOV 설정을 변경하면 장비 위치가 달라지던 문제를 수정했습니다.</li>
                    <li>유령 거울을 야외에 떨어뜨렸다가 다시 집어 사용하면 오디오가 나오지 않던 문제를 수정했습니다.</li>
                    <li>손전등을 사용하던 중 유령 거울이나 위자 보드를 집으면 손전등이 손에 남아 있던 문제를 수정했습니다.</li>
                </ul>
            </div>

            <div class="news-section-box">
                <div class="news-sub-title">7. 맵 관련 버그 수정 (LOCATION FIXES)</div>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li>PC 및 VR 플레이어가 포인트 호프 외부의 종을 울릴 수 없어 '물에 빠진 뱃사공(Ferryman of the Drowned)' 이스터 에그를 완료할 수 없던 문제를 수정했습니다.</li>
                    <li>그라프톤 농가에서 필수 증거가 아닌 경우에도 UV 증거가 보이던 문제를 수정했습니다.</li>
                    <li>6 탱글우드 드라이브 차고의 드릴을 들고 있을 때만 켜거나 끌 수 있던 문제를 수정했습니다.</li>
                    <li>13 윌로우 스트리트 지하의 문과 천장이 깜빡이며 검게 변하던 문제를 수정했습니다.</li>
                    <li>감옥의 간수 사무실 문이 완전히 닫혔을 때 소리가 나지 않던 문제를 수정했습니다.</li>
                    <li>42 엣지필드 로드 주황색 침실의 보이지 않는 벽 위에 장비를 놓을 수 있던 문제를 수정했습니다.</li>
                    <li>6 탱글우드 드라이브 차고의 수납장 문이 잘못된 방향으로 열리던 문제를 수정했습니다.</li>
                    <li>써니 메도우의 설비실에서 사망한 뒤에도 플레이어가 갇힐 수 있던 문제를 수정했습니다.</li>
                    <li>6 탱글우드 드라이브 안방의 램프 빛이 복도까지 번지던 문제를 수정했습니다.</li>
                    <li>브라운스톤 고등학교 탈의실에서 플레이어가 갇힐 수 있던 문제를 수정했습니다.</li>
                    <li>감옥 제한 구역에서 막힌 구역 안으로 장비를 던지면 장비를 잃어버릴 수 있던 문제를 수정했습니다.</li>
                    <li>6 탱글우드 드라이브의 안방 욕실에서 플레이어가 갇힐 수 있던 문제를 수정했습니다.</li>
                    <li>브라운스톤 고등학교 중앙 복도의 사물함 위로 올라갈 수 있던 문제를 수정했습니다.</li>
                    <li>넬의 식당에 있는 모든 문의 소리가 의도보다 크게 들리던 문제를 수정했습니다.</li>
                    <li>블리즈데일 농가의 수납장 문과 10 리지뷰 코트의 옷장 문 소리가 의도보다 크게 들리던 문제를 수정했습니다.</li>
                    <li>6 탱글우드 드라이브 냉장고 문을 열면 지문이 공중에 떠 있던 문제를 수정했습니다.</li>
                    <li>포인트 호프에서 세척용 양동이가 플레이어의 이동 경로를 막으면 진행이 차단될 수 있던 문제를 수정했습니다.</li>
                    <li>포인트 호프에서 카메라를 난간 너머로 향하게 하면 카메라 화면이 검게 변하던 문제를 수정했습니다.</li>
                    <li>포인트 호프의 은신처 안에 뼈가 생성되어 해당 은신처가 막혀 있을 경우 뼈를 획득할 수 없던 문제를 수정했습니다.</li>
                    <li>원숭이 손으로 '활동을 원해(I Wish For Activity)' 소원을 빌었을 때 유레이가 감옥의 열린 문을 모두 닫지 않던 문제를 수정했습니다.</li>
                    <li>6 탱글우드 드라이브에서 1티어 온도계를 자동차 보닛 안에 떨어뜨리면 회수할 수 없던 문제를 수정했습니다.</li>
                    <li>메이플 롯지 캠프장에서 사운드 센서가 트럭 지도에 잘못된 층으로 표시되던 문제를 수정했습니다.</li>
                    <li>포인트 호프 해변의 모닥불 'UV' 표지판이 보이지 않던 문제를 수정했습니다.</li>
                    <li>블리즈데일 농가 다락방에 사운드 센서를 설치하면 오디오가 재생되지 않던 문제를 수정했습니다.</li>
                    <li>써니 메도우 관리실의 가구 위로 올라갈 수 있던 문제를 수정했습니다.</li>
                    <li>블리즈데일 농가 서재의 메인 문에서는 유레이의 능력이 발동하지 않던 문제를 수정했습니다.</li>
                    <li>그라프톤 농가의 여러 벽과 표면에서 조명이 왜곡되던 문제를 수정했습니다.</li>
                    <li>블리즈데일 농가에서 트럭으로 CCTV를 확인할 때 화면이 깜빡이던 문제를 수정했습니다.</li>
                    <li>넬의 식당 직원 복도에 있는 쓰레기통에 플레이어가 걸려 움직이지 못하던 문제를 수정했습니다.</li>
                    <li>6 탱글우드 드라이브에서 유령이 변기 뚜껑을 열 수 없던 문제를 수정했습니다.</li>
                    <li>6 탱글우드 드라이브 차고에서 유령이 상호작용할 때 바비큐 뚜껑이 의도치 않게 움직이던 문제를 수정했습니다.</li>
                    <li>포인트 호프에서 발견할 수 있는 1티어 라이타가 제대로 작동하지 않던 문제를 수정했습니다.</li>
                    <li>라이타로 써니 메도우의 보일러에 불을 붙일 수 없던 문제를 수정했습니다.</li>
                    <li>미디어 페이지가 가득 찬 상태에서도 유령 영상 녹화만으로 '영상 촬영(Capture Video)' 목표를 완료할 수 있던 문제를 수정했습니다.</li>
                    <li>감옥 중앙 복도에서 감옥 문과 경첩 사이에 틈이 생기던 문제를 수정했습니다.</li>
                    <li>감옥에서 유령이 테이블을 통과하던 문제를 수정했습니다.</li>
                    <li>브라운스톤 고등학교 제한 구역의 바리케이드 근처에서 부활하면 플레이어가 갇힐 수 있던 문제를 수정했습니다.</li>
                </ul>
            </div>

            <div class="news-section-box">
                <div class="news-sub-title">8. 플레이어 및 콘솔 관련 버그 수정 (PLAYER / CONSOLE FIXES)</div>
                <p><strong>&lt;플레이어 수정&gt;</strong></p>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li>벽 가까이에 있을 때 플레이어 캐릭터가 벽 안쪽으로 끌려가던 문제를 수정했습니다.</li>
                    <li>텍스트 입력을 사용할 때 이동 입력이 감지되어 발소리가 나거나 정신력이 감소하던 문제를 수정했습니다.</li>
                    <li>멀티플레이에서 다른 플레이어의 저널이 해당 플레이어 캐릭터 앞에 공중에 떠 있던 문제를 수정했습니다.</li>
                    <li>FOV를 90으로 설정했을 때 플레이어 캐릭터의 엄지손가락이 저널을 뚫고 보이던 문제를 수정했습니다.</li>
                </ul>
                <p><strong>&lt;콘솔 전용 수정&gt;</strong></p>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li>창고에서 Xbox 플레이어의 목소리가 PC 또는 PlayStation 5/PSVR2 플레이어에게 들리지 않던 문제를 수정했습니다.</li>
                    <li>컨트롤러 사용 시 버리기 동작을 다른 입력 버튼으로 지정할 수 없던 문제를 수정했습니다.</li>
                    <li>캠프 우드윈드 및 메이플 롯지 캠프장에서 컨트롤러 자동 조준이 전등 스위치에 제대로 작동하지 않던 문제를 수정했습니다.</li>
                    <li>컨트롤러로 저널이 아닌 메뉴를 탐색할 때 커서가 기본 위치로 초기화되던 문제를 수정했습니다.</li>
                    <li>음성 인식 설정이 '음성(Voice)'으로 되어 있어도 음성 인식 메뉴에 텍스트 입력 옵션이 표시되던 문제를 수정했습니다.</li>
                    <li>Xbox 훈련 모드에서 1티어 비디오 카메라 화면에 정상 이미지 대신 노이즈 화면이 표시되던 문제를 수정했습니다.</li>
                    <li>써니 메도우 조사 구역 밖에 있어도 정신력이 감소하던 문제를 수정했습니다.</li>
                    <li>저널에 표시되는 사건 번호와 트럭에 표시되는 사건 번호가 일치하지 않던 문제를 수정했습니다.</li>
                    <li>Xbox에서 멀티플레이 메뉴를 나가거나 처음으로 EULA에 동의한 뒤 메인 메뉴가 응답하지 않던 문제를 수정했습니다.</li>
                    <li>Xbox 싱글플레이 메뉴에서 방향 패드 버튼이 응답하지 않던 문제를 수정했습니다.</li>
                    <li>Xbox 컨트롤러 연결이 해제되어도 플레이어에게 알림이 표시되지 않던 문제를 수정했습니다.</li>
                    <li>Xbox에서 계약 시작 시 플레이어 캐릭터가 조작 불가 상태가 될 수 있던 문제를 수정했습니다.</li>
                    <li>Xbox에서 1티어 또는 2티어 비디오 카메라를 사용한 뒤 A 버튼이 응답하지 않을 수 있던 문제를 수정했습니다.</li>
                    <li>Xbox 플레이어가 1티어 양초를 사용한 뒤 상호작용할 수 없던 문제를 수정했습니다.</li>
                    <li>콘솔 플레이어가 저널을 탐색하는 동안 다른 콘솔 플레이어에게 발소리가 들리던 문제를 수정했습니다.</li>
                    <li>메뉴 및 훈련 모드 등에서 올바른 컨트롤러 아이콘이 표시되지 않던 문제를 수정했습니다.</li>
                    <li>PS5 플레이어가 서버 연결을 끊은 뒤에도 로컬 게임 세션에서 퇴장 처리되지 않던 문제를 수정했습니다.</li>
                </ul>
            </div>

            <div class="news-section-box">
                <div class="news-sub-title">9. VR 관련 버그 수정 (VR FIXES)</div>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li>오른손에 다른 아이템을 들고 있으면 VR 플레이어가 사진기와 비디오 카메라를 사용할 수 없던 문제를 수정했습니다.</li>
                    <li>포인트 호프의 일부 구역에 순간이동 이동 방식으로 접근할 수 없던 문제를 수정했습니다.</li>
                    <li>VR 벨트에 아이템을 떨어뜨려 수납할 수 있던 기능으로 인해 여러 버그가 발생하던 문제를 수정했습니다.</li>
                    <li>훈련 모드의 특정 구역으로 순간이동할 수 없던 문제를 수정했습니다.</li>
                    <li>타로 카드를 모두 소진할 수 없던 문제를 수정했습니다.</li>
                    <li>사망한 VR 플레이어가 던진 물체가 다른 플레이어에게 보이지 않던 문제를 수정했습니다.</li>
                    <li>넬의 식당 아케이드 기계에 동전을 넣을 수 없어 '기계 속 유령(Ghost in the Machine)' 이스터 에그를 완료할 수 없던 문제를 수정했습니다.</li>
                    <li>넬의 식당 이스터 에그 소품을 VR 플레이어의 손이 올바르게 잡지 못하던 문제를 수정했습니다.</li>
                    <li>'물에 빠진 뱃사공'을 완료하는 데 필요한 랜턴 방 캐비닛의 조준점이 문의 잘못된 위치에 표시되던 문제를 수정했습니다.</li>
                    <li>수납된 3티어 양초가 다른 플레이어에게 VR 플레이어의 몸 위쪽에 높게 표시되던 문제를 수정했습니다.</li>
                    <li>불이 켜진 1티어 양초의 불꽃이 양초 본체에서 분리되던 문제를 수정했습니다.</li>
                    <li>넬의 식당과 포인트 호프에서 이스터 에그 관련 소품을 배치할 수 없던 문제를 수정했습니다.</li>
                    <li>앉기 버튼을 눌렀을 때 벨트가 플레이어보다 느리게 내려가던 문제를 수정했습니다.</li>
                    <li>포인트 호프 게임룸의 당구대에 플레이어가 걸려 움직이지 못하던 문제를 수정했습니다.</li>
                    <li>게임 속 플레이어의 몸이 현실에서 움직이는 머리 움직임을 따라가지 않던 문제를 수정했습니다.</li>
                    <li>삼각대를 똑바로 세워 떨어뜨리지 않으면 다리가 제대로 펼쳐지지 않던 문제를 수정했습니다.</li>
                    <li>포인트 호프 안방의 거울 뒤로 순간이동할 수 있던 문제를 수정했습니다.</li>
                    <li>포인트 호프의 계단 위나 계단으로 순간이동할 수 없던 문제를 수정했습니다.</li>
                    <li>웅크린 상태에서 현실의 머리를 움직이면 6 탱글우드 드라이브 욕실 밖으로 빠져나갈 수 있던 문제를 수정했습니다.</li>
                    <li>사운드 센서를 다른 손으로 옮기려 하면 바닥에 떨어지던 문제를 수정했습니다.</li>
                    <li>건물 안으로 순간이동한 뒤에도 외부 오디오가 계속 재생되어 내부 오디오와 겹치던 문제를 수정했습니다.</li>
                    <li>삼각대를 거꾸로 들고 있으면 트럭 지붕 위에 설치되던 문제를 수정했습니다.</li>
                    <li>PSVR2에서 옵션 버튼을 누르고 있어도 플레이어 위치가 초기화되지 않던 문제를 수정했습니다.</li>
                </ul>
            </div>

            <div class="news-section-box" style="margin-top: 14px;">
                <div class="news-sub-title">10. 업데이트 핵심 요약</div>
                <ul style="padding-left: 20px; margin-top: 4px;">
                    <li><strong>업데이트 버전:</strong> v0.20.0.0</li>
                    <li><strong>업데이트 날짜:</strong> 2026년 11월 24일</li>
                    <li><strong>엔진:</strong> Unity 6 전환</li>
                    <li><strong>신규 장비:</strong> 다우징 로드</li>
                    <li><strong>주요 시스템:</strong> 음성 인식 개선, 사운드 센서 지도 표시, 맵 투표 개편, 색맹 옵션, 눈 적응 설정</li>
                    <li><strong>유령 변경:</strong> 유레이, 폴터가이스트, 고료</li>
                    <li><strong>주요 개선:</strong> 성능, 안정성, 조명 및 다수의 일반·장비·맵·콘솔·VR 버그 수정</li>
                </ul>
            </div>

            <div style="margin-top: 20px; padding-top: 12px; border-top: 1px dashed var(--card-border); text-align: right; font-size: 0.88rem; color: var(--accent-light);">
                ✨ <strong>Korean Translated by. 흠먐먀</strong>
            </div>
        `
    },

    {
        category: "Phasmophobia",
        icon: "👻",
        date: "2026. 10. 6.",
        title: "파스모포비아 v0.19.1.0 - 패치 노트",
        desc: "진홍의 눈 이벤트 시작 준비 및 시즌 이벤트 토글 기능 추가",
        img: "https://kineticgames.co.uk/assets/images/CrimsonEyeKA.webp",
        url: "https://kineticgames.co.uk/news/phasmophobia-v01910-patch-notes",
        detailedHtml: `
            <div class="news-section-box">
                <div class="news-sub-title">1. 업데이트 개요 (OVERVIEW)</div>
                <p>2026년 10월 6일 적용된 v0.19.1.0 업데이트는 <strong>진홍의 눈(The Crimson Eye)</strong> 이벤트 시작을 준비하기 위한 소규모 업데이트입니다.</p>
                <p style="margin-top: 8px;">이번 업데이트에서는 진홍의 눈 이벤트 콘텐츠가 추가되었으며, 앞으로 진행될 시즌 이벤트에도 사용할 수 있는 <strong>시즌 이벤트 토글 기능</strong>이 새롭게 추가되었습니다.</p>
                <p style="margin-top: 8px;">다음 대형 업데이트는 <strong>Unity 6 전환</strong>으로, 11월 출시 예정이며 다양한 버그 수정과 개선 사항이 포함될 예정입니다.</p>
            </div>

            <div class="news-section-box">
                <div class="news-sub-title">2. 신규 콘텐츠 (NEW) 10월 8일에 시작 </div>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li>
                        <strong>진홍의 눈 (The Crimson Eye):</strong>
                        진홍의 눈 이벤트가 시작됩니다. 다양한 파스모포비아 맵이 <strong>Blood Moon</strong>의 붉은 빛으로 물들며, 조사를 완료하고 선택 목표 등을 수행하여 이벤트 보상을 획득할 수 있습니다.
                    </li>
                    <li style="margin-top: 8px;">
                        <strong>시즌 이벤트 토글:</strong>
                        진홍의 눈을 비롯한 앞으로의 시즌 이벤트를 위해 새로운 토글 기능이 추가되었습니다. 이를 통해 세션에서 <strong>이벤트 맵을 활성화하거나 비활성화</strong>할 수 있습니다.
                    </li>
                </ul>
            </div>

            <div class="news-section-box">
                <div class="news-sub-title">3. 주요 버그 수정 (FIXES)</div>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li>
                        <strong>부활 시 흰색 조명 효과 수정:</strong>
                        플레이어가 부활했을 때 흰색 조명이 천천히 나타났다 사라지는 대신 순간적으로 깜빡이던 문제를 수정했습니다.
                    </li>
                    <li>
                        <strong>이스터 에그 보상 해금 문제 수정:</strong>
                        배율이 0배인 상태에서 보상 팝업이 표시되었음에도 이스터 에그 보상이 해금되지 않을 수 있던 문제를 수정했습니다.
                    </li>
                </ul>
            </div>

            <div class="news-section-box" style="margin-top: 14px;">
                <div class="news-sub-title">4. 알려진 문제 (KNOWN ISSUES)</div>
                <ul style="padding-left: 20px; margin-top: 4px;">
                    <li>
                        <strong>6 탱글우드 드라이브 가로등:</strong>
                        플레이어가 바라볼 경우 외부 가로등이 빛나는 것처럼 보일 수 있습니다. <strong>(Xbox 및 Steam 전용)</strong>
                    </li>
                    <li>
                        <strong>트럭 퓨즈박스 위치 표시:</strong>
                        커스텀 난이도에서 플레이할 경우 트럭 지도에서 퓨즈박스 위치가 숨겨지지 않습니다.
                    </li>
                </ul>
            </div>

            <div class="news-section-box" style="margin-top: 14px;">
                <div class="news-sub-title">5. 앞으로의 일정</div>
                <p><strong>🔴 진홍의 눈 (The Crimson Eye)</strong></p>
                <ul style="padding-left: 20px; margin-top: 6px;">
                    <li><strong>이벤트 시작: 2026년 10월 8일</strong></li>
                    <li>Blood Moon이 적용된 이벤트 맵에서 조사 및 선택 목표를 수행할 수 있습니다.</li>
                    <li>시즌 이벤트 토글을 이용해 이벤트 맵 활성화 여부를 선택할 수 있습니다.</li>
                </ul>

                <p style="margin-top: 12px;"><strong>⚙️ 다음 대형 업데이트 = Unity 6</strong></p>
                <ul style="padding-left: 20px; margin-top: 6px;">
                    <li><strong>출시 예정: 2026년 11월</strong></li>
                    <li>다양한 버그 수정 및 게임 개선 사항이 포함될 예정입니다.</li>
                    <li>세부 내용은 추후 개발 미리보기를 통해 공개될 예정입니다.</li>
                </ul>
            </div>

            <div style="margin-top: 20px; padding-top: 12px; border-top: 1px dashed var(--card-border); text-align: right; font-size: 0.88rem; color: var(--accent-light);">
                ✨ <strong>Korean Translated by. 흠먐먀</strong>
            </div>
        `
    },
    {
        category: "Phasmophobia",
        icon: "👻",
        date: "2026. 10. 1.",
        title: "파스모포비아 - 진홍의 눈이 다시 찾아옵니다",
        desc: "2026 진홍의 눈 이벤트 일정, 대상 맵, 보상 및 Twitch Drop 안내",
        img: "https://kineticgames.co.uk/assets/images/CrimsonDates.webp",
        url: "https://kineticgames.co.uk/news/the-crimson-eye-approaches-once-more",
        detailedHtml: `
            <div class="news-section-box">
                <div class="news-sub-title">1. 이벤트 개요 (OVERVIEW)</div>
                <p>파스모포비아의 대표적인 시즌 이벤트 <strong>진홍의 눈(The Crimson Eye)</strong>이 2026년에도 다시 찾아옵니다.</p>
                <p style="margin-top: 8px;">2026년 진홍의 눈 이벤트는 <strong>10월 8일부터 11월 1일까지</strong> 진행되며, 이벤트 콘텐츠가 포함된 업데이트는 <strong>10월 7일</strong> 배포될 예정입니다.</p>
                <p style="margin-top: 8px;">이벤트 기간 동안 특정 맵에서 조사를 진행하고 <strong>Blood Moon 토템</strong>을 찾아 조사 및 선택 목표를 완료하면 이벤트 포인트를 획득할 수 있습니다.</p>
            </div>

            <div class="news-section-box">
                <div class="news-sub-title">2. 이벤트 대상 맵</div>
                <p>진홍의 눈 이벤트는 다음 맵에서 진행됩니다.</p>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li>6 탱글우드 드라이브</li>
                    <li>42 엣지필드 로드</li>
                    <li>그라프톤 농가</li>
                    <li>13 윌로우 스트리트</li>
                    <li>블리즈데일 농가</li>
                    <li><strong>포인트 호프</strong> - 일반 맵만 포함되며 제한 구역은 제외됩니다.</li>
                    <li>캠프 우드윈드</li>
                    <li>넬의 식당</li>
                </ul>
                <p style="margin-top: 8px;">특히 올해는 <strong>넬의 식당</strong>과 새롭게 리워크된 <strong>6 탱글우드 드라이브 및 13 윌로우 스트리트</strong>가 붉은색으로 꾸며진 모습을 만나볼 수 있습니다.</p>
            </div>

            <div class="news-section-box">
                <div class="news-sub-title">3. 이벤트 진행 방식</div>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li><strong>Blood Moon 토템 찾기:</strong> 이벤트 맵 곳곳에 등장하는 Blood Moon 토템을 찾아야 합니다.</li>
                    <li><strong>조사 완료:</strong> 일반적인 유령 조사를 진행하여 이벤트 포인트를 획득할 수 있습니다.</li>
                    <li><strong>선택 목표:</strong> 추가 목표를 완료하여 더 많은 이벤트 포인트를 획득할 수 있습니다.</li>
                    <li><strong>Blood Moon 날씨:</strong> 이벤트 기간 동안 Blood Moon 날씨가 등장하며 유령으로 인한 위협이 더욱 커집니다.</li>
                </ul>
            </div>

            <div class="news-section-box">
                <div class="news-sub-title">4. 이벤트 보상</div>
                <p>이벤트 기간 동안 다양한 보상을 해금할 수 있습니다.</p>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li><strong>시즌 이벤트 티셔츠</strong></li>
                    <li><strong>Beholder ID 카드 & 배지 세트</strong></li>
                    <li><strong>Blood Moon 장식품</strong></li>
                </ul>
                <p style="margin-top: 8px;">또한 이벤트 포인트를 모아 업그레이드할 수 있는 <strong>트로피</strong>도 제공됩니다.</p>
                <p style="margin-top: 8px;">이전에 진홍의 눈 이벤트에서 트로피를 이미 획득한 플레이어는 새로운 트로피를 받는 대신 기존 트로피에 포인트가 누적되어 계속 업그레이드됩니다.</p>
            </div>

            <div class="news-section-box">
                <div class="news-sub-title">5. Twitch Drop</div>
                <p>진홍의 눈 이벤트 첫 주에는 모든 파스모포비아 스트리머를 대상으로 <strong>Twitch Drop</strong> 이벤트가 진행됩니다.</p>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li><strong>보상:</strong> Crimson Eye 티셔츠</li>
                    <li><strong>시청 시간:</strong> 파스모포비아 방송 총 2시간</li>
                    <li><strong>기간:</strong> 이벤트 시작 시점부터 2026년 10월 15일 23:59 BST까지</li>
                </ul>
                <p style="margin-top: 8px;">파스모포비아 스트리머의 방송을 누적 2시간 시청하면 보상을 획득할 수 있습니다.</p>
            </div>

            <div class="news-section-box">
                <div class="news-sub-title">6. Double XP & Rewards</div>
                <p>진홍의 눈 이벤트 기간 중 <strong>더블 XP & 보상 이벤트</strong>도 진행됩니다.</p>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li><strong>기간:</strong> 2026년 10월 15일 ~ 10월 22일</li>
                    <li><strong>내용:</strong> 조사를 완료했을 때 획득하는 모든 보상이 2배로 증가합니다.</li>
                </ul>
            </div>

            <div class="news-section-box">
                <div class="news-sub-title">7. Ghost Hunts 4 Hearts</div>
                <p>진홍의 눈 마지막 주에는 <strong>American Heart Association(AHA)</strong>와 함께하는 <strong>Ghost Hunts 4 Hearts</strong>가 다시 진행됩니다.</p>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li><strong>기간:</strong> 2026년 10월 26일 ~ 11월 1일</li>
                    <li><strong>주최:</strong> Kinetic Games × American Heart Association</li>
                    <li><strong>대상:</strong> 모든 파스모포비아 크리에이터 및 플레이어</li>
                </ul>
                <p style="margin-top: 8px;">지난해 Ghost Hunts 4 Hearts를 통해 파스모포비아 커뮤니티는 <strong>10만 달러 이상</strong>을 모금했습니다.</p>
                <p style="margin-top: 8px;">올해는 더욱 큰 규모로 진행될 예정이며, 이벤트와 보상은 모든 파스모포비아 크리에이터와 플레이어가 참여할 수 있도록 제공됩니다.</p>
                <p style="margin-top: 8px;">세부적인 내용은 이벤트 시작에 가까워지면 추가로 공개될 예정입니다.</p>
            </div>

            <div class="news-section-box" style="margin-top: 14px;">
                <div class="news-sub-title">8. 2026 진홍의 눈 일정 요약</div>
                <ul style="padding-left: 20px; margin-top: 4px;">
                    <li><strong>10월 7일:</strong> 진홍의 눈 업데이트 배포</li>
                    <li><strong>10월 8일:</strong> 진홍의 눈 이벤트 시작</li>
                    <li><strong>10월 8일 ~ 10월 15일:</strong> Twitch Drop</li>
                    <li><strong>10월 15일 ~ 10월 22일:</strong> Double XP & Rewards</li>
                    <li><strong>10월 26일 ~ 11월 1일:</strong> Ghost Hunts 4 Hearts</li>
                    <li><strong>11월 1일:</strong> 진홍의 눈 이벤트 종료</li>
                </ul>
            </div>

            <div style="margin-top: 20px; padding-top: 12px; border-top: 1px dashed var(--card-border); text-align: right; font-size: 0.88rem; color: var(--accent-light);">
                ✨ <strong>Korean Translated by. 흠먐먀</strong>
            </div>
        `
    },
    {
        category: "Phasmophobia",
        icon: "👻",
        date: "2026. 9. 16.",
        title: "파스모포비아 v0.19.0.2 - 패치 노트",
        desc: "PS5·Xbox 방 입장 문제 및 파라볼릭 마이크 관련 멀티플레이 음성 문제 수정",
        img: "https://kineticgames.co.uk/assets/images/16thSeptUpdate.webp",
        url: "https://kineticgames.co.uk/news/phasmophobia-v01902-patch-notes",
        detailedHtml: `
            <div class="news-section-box">
                <div class="news-sub-title">1. 업데이트 개요 (OVERVIEW)</div>
                <p>2026년 9월 16일 적용된 v0.19.0.2 업데이트는 지난 업데이트 이후 커뮤니티에서 제보된 문제를 해결하기 위한 소규모 핫픽스입니다.</p>
                <p style="margin-top: 8px;">이번 패치에서는 <strong>PS5 및 Xbox Series X|S의 방 입장 문제</strong>와 <strong>멀티플레이에서 발생하던 파라볼릭 마이크 관련 음성 문제</strong>가 수정되었습니다.</p>
            </div>

            <div class="news-section-box">
                <div class="news-sub-title">2. 주요 버그 수정 (FIXES)</div>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li><strong>PS5 / Xbox Series X|S 방 입장 문제 수정:</strong> 일부 PlayStation 5 및 Xbox Series X|S 플레이어가 싱글플레이 또는 멀티플레이 방에 입장할 수 없던 문제를 수정했습니다.</li>
                    <li><strong>파라볼릭 마이크 음성 문제 수정:</strong> 멀티플레이에서 다른 플레이어가 파라볼릭 마이크를 켠 직후 떨어뜨렸을 경우, 해당 플레이어의 음성이 먹먹하게 들리던 문제를 수정했습니다.</li>
                </ul>
            </div>

            <div class="news-section-box" style="margin-top: 14px;">
                <div class="news-sub-title">3. 업데이트 요약</div>
                <ul style="padding-left: 20px; margin-top: 4px;">
                    <li><strong>업데이트 버전:</strong> v0.19.0.2</li>
                    <li><strong>업데이트 날짜:</strong> 2026년 9월 16일</li>
                    <li><strong>주요 내용:</strong> 콘솔 방 입장 문제 및 멀티플레이 음성 문제 수정</li>
                    <li><strong>신규 콘텐츠:</strong> 없음</li>
                </ul>
            </div>

            <div style="margin-top: 20px; padding-top: 12px; border-top: 1px dashed var(--card-border); text-align: right; font-size: 0.88rem; color: var(--accent-light);">
                ✨ <strong>Korean Translated by. 흠먐먀</strong>
            </div>
        `
    },
    {
        category: "Phasmophobia",
        icon: "👻",
        date: "2026. 9. 10.",
        title: "파스모포비아 v0.19.0.1 - 패치 노트",
        desc: "최근 삶의 질(QoL) 업데이트 이후 발생한 주요 버그 수정 및 VR·감옥 제한 구역 개선",
        img: "https://kineticgames.co.uk/assets/images/news-banner-qol-part2.webp",
        url: "https://www.kineticgames.co.uk/news/phasmophobia-v01901-patch-notes",
        detailedHtml: `
            <div class="news-section-box">
                <div class="news-sub-title">1. 업데이트 개요 (OVERVIEW)</div>
                <p>2026년 9월 10일 적용된 v0.19.0.1 업데이트는 최근 삶의 질(QoL) 업데이트 이후 발생한 여러 문제를 해결하는 데 초점을 맞췄습니다.</p>
                <p style="margin-top: 8px;">이번 패치에서는 VR 조작 개선, 감옥 제한 구역의 신규 상호작용, 카메라 및 장비 관련 문제, 캐릭터·맵·콘솔·VR 버그 등이 수정되었습니다.</p>
            </div>

            <div class="news-section-box">
                <div class="news-sub-title">2. 가장 중요한 변경 사항</div>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li><strong>VR 벨트 오프셋 옵션 추가:</strong> VR 벨트의 높이를 원하는 위치로 조절할 수 있습니다.</li>
                    <li><strong>감옥 제한 구역 신규 상호작용 추가:</strong> 입구에 소품과 지문 상호작용이 추가되어 유령 식별에 도움을 줄 수 있도록 개선되었습니다.</li>
                    <li><strong>VR 손 위치 개선:</strong> 1티어 도트 프로젝터, 모든 티어 손전등, 모든 티어 사진기, 모든 티어 비디오 카메라의 손 위치가 개선되었습니다. 추후 다른 장비에도 추가 개선이 예정되어 있습니다.</li>
                </ul>
            </div>

            <div class="news-section-box">
                <div class="news-sub-title">3. 주요 버그 수정 (GAMEPLAY)</div>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li>0배 커스텀 난이도에서 업적이 지급되지 않던 문제를 수정했습니다.</li>
                    <li><strong>넬의 식당 금고에 올바른 코드를 입력해도 열리지 않던 문제를 수정했습니다.</strong></li>
                    <li><strong>컨트롤러 사용 시 커스텀 난이도에서 유령을 선택하려면 더블 클릭해야 했던 문제를 수정했습니다.</strong></li>
                    <li><strong>T1 사진기 사용 애니메이션 중 장비를 교체하거나 떨어뜨리면 캐릭터 애니메이션이 깨지던 문제를 수정했습니다.</strong></li>
                    <li>원숭이 손의 「정보가 필요해」 소원 사용 시 올바른 증거가 삭제되던 문제를 수정했습니다.</li>
                    <li>위자 보드 답변 중 저널을 열면 애니메이션 및 상호작용이 끊기던 문제를 수정했습니다.</li>
                    <li>감옥에서 <strong>은신처 없음</strong> 설정이 제대로 적용되지 않던 문제를 수정했습니다.</li>
                    <li>감옥에서 퓨즈가 접근 불가능한 위치에 생성되던 문제를 수정했습니다.</li>
                    <li>감옥에서 원숭이 손이 잘못된 위치에 생성되던 문제를 수정했습니다.</li>
                    <li>신규 제한 구역의 특정 장애물에 장비를 놓으면 사라지던 문제를 수정했습니다.</li>
                    <li><strong>해커가 증거 및 금전 보상 수치를 변경할 수 있던 문제를 수정했습니다.</strong></li>
                </ul>
            </div>

            <div class="news-section-box">
                <div class="news-sub-title">4. 카메라 / 사진 수정</div>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li>다른 플레이어가 설치한 삼각대 비디오 카메라를 가져갈 수 없던 문제를 수정했습니다.</li>
                    <li>트럭에서 문이 열리기 전에 카메라를 집으면 화면이 계속 검게 나오던 문제를 수정했습니다.</li>
                    <li>헤드기어 토글 이후 비디오 카메라가 검게 나오던 문제를 수정했습니다.</li>
                    <li>카메라가 벽 안에 있을 때 저널을 열면 화면이 검게 유지되던 문제를 수정했습니다.</li>
                    <li><strong>윌로우 스트리트 13번지 / 넬의 식당에서 UV 지문 사진을 찍을 수 없던 문제를 수정했습니다.</strong></li>
                </ul>
            </div>

            <div class="news-section-box">
                <div class="news-sub-title">5. 유령 / 상호작용 수정</div>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li>유령이 문을 닫을 때 문 소리가 제대로 재생되지 않던 문제를 수정했습니다.</li>
                    <li>양초를 집으면 라이타가 꺼지던 문제를 수정했습니다.</li>
                    <li>감옥 제한 구역에서 잘못된 뼈가 생성되던 문제를 수정했습니다.</li>
                    <li>포인트 호프 폴라로이드에서 잘못된 방이 차단된 것처럼 표시되던 문제를 수정했습니다.</li>
                    <li>저널을 닫아도 증거 강조 표시가 남아있던 문제를 수정했습니다.</li>
                </ul>
            </div>

            <div class="news-section-box">
                <div class="news-sub-title">6. 캐릭터 / 의상 수정</div>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li>선택한 캐릭터/의상과 관계없이 <strong>아미르 켈리 기본 외형으로 생성되는 문제</strong>를 수정했습니다.</li>
                    <li>일부 의상이 시계를 가리던 문제를 수정했습니다. 단, <strong>여성용 후드 데님 외투는 아직 시계를 살짝 가립니다.</strong></li>
                    <li>여성 캐릭터 재킷에 의상 장착 시 틈이 생기는 문제를 수정했습니다.</li>
                    <li>VR 플레이어 프로필 사진이 로비에서 비어 보이던 문제를 수정했습니다.</li>
                    <li><strong>사망할 때 저널을 여는 효과음이 재생되던 문제를 수정했습니다.</strong></li>
                    <li><strong>로비에서 플레이어 ID 카드가 중복 표시되던 문제를 수정했습니다.</strong></li>
                </ul>
            </div>

            <div class="news-section-box">
                <div class="news-sub-title">7. 맵 / 성능 수정</div>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li>브라운스톤 고등학교 6번 교실 의자에 끼이는 문제를 수정했습니다.</li>
                    <li>고등학교 제한 구역의 성능 저하 문제를 수정했습니다.</li>
                    <li>포인트 호프 일부 바닥이 하얗게 보이는 문제를 수정했습니다.</li>
                </ul>
            </div>

            <div class="news-section-box">
                <div class="news-sub-title">8. 콘솔 / VR 수정</div>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li>PS5/Xbox에서 <strong>음성 → 텍스트 → 음성 전환 후 음성 인식이 작동하지 않던 문제</strong>를 수정했습니다.</li>
                    <li>PSVR2 UI 포인터 방향 문제를 수정했습니다.</li>
                    <li>PSVR2에서 플레이어가 플레이 공간 중앙에서 움직이지 않던 문제를 수정했습니다.</li>
                    <li>VR 몰입형 애니메이션 사용 시 사망한 캐릭터가 뒤틀리는 문제를 수정했습니다.</li>
                    <li>멀티플레이에서 마이크로폰을 켜자마자 떨어뜨리면 다른 플레이어의 음성이 먹먹해지던 문제를 수정했습니다.</li>
                    <li>가까운 곳에서 다른 플레이어가 문을 닫을 경우 VR 헤드기어가 떨어질 수 있던 문제를 수정했습니다.</li>
                    <li>PC/VR 플레이어가 같은 문과 상호작용할 때 헤드기어 소유권이 바뀌던 문제를 수정했습니다.</li>
                </ul>
            </div>

            <div class="news-section-box" style="margin-top: 14px;">
                <div class="news-sub-title">9. 알려진 문제 (KNOWN ISSUES)</div>
                <ul style="padding-left: 20px; margin-top: 4px;">
                    <li>비디오 카메라 증거의 <strong>번역문이 비영어권에서 제대로 표시되지 않을 수 있습니다.</strong></li>
                    <li><strong>FSR 1.0 사용 시 저널 가독성 문제가 발생합니다.</strong></li>
                    <li>불이 붙은 양초를 들고 있을 때 배치된 1티어 양초를 켤 수 없습니다.</li>
                    <li>양초를 인벤토리에 넣었다가 던져도 불이 꺼지지 않습니다.</li>
                    <li>로비 붐박스가 항상 켜지지 않을 수 있습니다.</li>
                    <li>제한 구역의 신규 장애물 뒤에 숨을 수 있어 의도하지 않은 새로운 은신처가 생성될 수 있습니다.</li>
                    <li>VR 1티어 도트 프로젝터 사용 시 캐릭터 손 애니메이션이 부자연스럽게 회전할 수 있습니다.</li>
                    <li><strong>PS5 / Xbox Series X|S 충돌 문제가 남아있습니다.</strong></li>
                </ul>
            </div>

            <div class="news-section-box" style="margin-top: 14px;">
                <div class="news-sub-title">10. 앞으로의 일정</div>
                <p><strong>🔴 다음 대형 업데이트 = Unity 6</strong></p>
                <ul style="padding-left: 20px; margin-top: 6px;">
                    <li>기존 예정: 10월</li>
                    <li><strong>변경: 11월 출시 예정</strong></li>
                    <li>Unity 6 전환과 함께 의상 업데이트에 대해서도 개발 미리보기에서 추가 공개될 예정입니다.</li>
                </ul>
                <p style="margin-top: 12px;"><strong>👁️ 진홍의 눈 이벤트</strong></p>
                <ul style="padding-left: 20px; margin-top: 6px;">
                    <li><strong>10월 예정 그대로 유지</strong></li>
                    <li>Unity 6 업데이트가 11월로 밀렸지만 진홍의 눈 이벤트 일정에는 영향이 없습니다.</li>
                </ul>
            </div>

            <div style="margin-top: 20px; padding-top: 12px; border-top: 1px dashed var(--card-border); text-align: right; font-size: 0.88rem; color: var(--accent-light);">
                ✨ <strong>Korean Translated by. 흠먐먀</strong>
            </div>
        `
    },
    {
        category: "Phasmophobia",
        icon: "👻",
        date: "2026. 8. 25.",
        title: "파스모포비아 v0.19.0.0 - 플레이 개선 업데이트 파트2",
        desc: "감옥, 고등학교 등 신규 제한구역 맵 3종 추가 및 비디오·사진 카메라 중복 증거 표시 기능 도입",
        img: "https://kineticgames.co.uk/assets/images/news-banner-qol-part2.webp",
        url: "https://kineticgames.co.uk/news/phasmophobia-v01900-quality-of-life-part-2",
        detailedHtml: `
            <div class="news-section-box">
                <div class="news-sub-title">1. 주요 변경 요약 (OVERVIEW)</div>
                <p>파스모포비아 v0.19.0.0 '삶의 질 2부' 업데이트로, 신규 제한구역 맵 추가, 장비 중복 증거 표시 도입, 저널 및 커스텀 난이도 편의성이 대폭 개선되었습니다.</p>
            </div>
            <div class="news-section-box">
                <div class="news-sub-title">2. 상세 업데이트 내역 (CHANGELOG)</div>
                <p><strong>&lt;신규&gt;</strong></p>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li>감옥, 브라운스톤 고등학교, 포인트 호프에 새롭게 제한구역을 추가했습니다.</li>
                    <li>비디오 카메라, 사진기 그리고 녹음기가 이제 중복 증거를 표시합니다.
                        <ul style="padding-left: 20px; margin-top: 4px;">
                            <li>1티어 사진기에는 노란색 LED 불이 들어옵니다.</li>
                            <li>2티어 및 3티어 사진기와 모든 티어의 비디오 카메라에는, 일반적인 굵은 흰색 문자 대신 희미한 문자가 표시됩니다.</li>
                            <li>1티어 녹음기는 음량 표시기의 밝기가 낮아집니다.</li>
                            <li>2티어 및 3티어 녹음기는 희미한 음파가 표시됩니다.</li>
                        </ul>
                    </li>
                    <li>저널에 이제 다른 유저가 고른 증거와 유령 종류 선택이 표시됩니다.</li>
                    <li>저널의 열쇠 섹션이 우리가 발견한 아이템으로 대체되며, 이 새로운 섹션에서는 열쇠, 뼈 그리고 시즌 이벤트 수집품이 표시됩니다.</li>
                    <li>커스텀 난이도에서 유령 유형을 선택할 수 있는 기능이 추가되며 배수는 0으로 설정됩니다.</li>
                    <li>커스터마이즈 상점에서 레거시 배지 섹션을 추가하여 언제든지 배지를 편집할 수 있습니다 (레거시 배지가 없는 플레이어는 이 옵션을 볼 수 없음).</li>
                    <li>튜토리얼 화이트보드에 '꾹 눌러서 사용' 포스트잇을 추가했습니다.</li>
                    <li>죽은 플레이어들과 죽은 플레이어들의 시신이 이제 죽은 것처럼 보입니다.</li>
                    <li>샤워기와 퓨즈 박스 상호작용에 신규 고유 비디오 증거 텍스트를 추가했습니다.</li>
                    <li>유령의 이름이 남성인지 여성인지 보여주는 아이콘을 추가했습니다.</li>
                    <li>증거 페이지에서 플레이어가 유령 종류를 고르면 해당 유령이 보여주는 증거를 강조하여 표시합니다.</li>
                </ul>
                <p><strong>&lt;변경&gt;</strong></p>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li>사진기와 비디오 카메라의 화면이 이제 벽을 뚫고 보여주지 않습니다.</li>
                    <li>말할 때, ID 카드의 스피커 아이콘이 이제 로컬 플레이어를 포함하여 모든 플레이어에게 작동합니다.</li>
                    <li>VR 캐릭터 리깅에 개선이 이루어져, 더 정확하고 반응하기 좋은 움직임이 가능해집니다.</li>
                    <li>이제 플레이어는 텍스트 음성 인식 모드를 사용할 때 들고 있지 않은 주파수 측정기와 상호작용할 수 있습니다.</li>
                    <li>0배율 커스텀 난이도는 업적이나 전단지 이벤트 진행에 인정되지 않습니다.</li>
                    <li>1티어 양초를 들고 있는 상태에서 사용 버튼을 눌렀을 때, 애니메이션이 끝날 때까지 기다리지 않고 다른 양초를 사용할 수 있습니다.</li>
                    <li>플레이어가 죽었을 때 애니메이션 종료 시점이 아닌 죽는 즉시 음성 채팅이 끊어집니다.</li>
                    <li>브라운스톤 고등학교와 감옥에서 트럭이 정문에 더 가까워졌습니다.</li>
                </ul>
                <p><strong>&lt;일반 수정&gt;</strong></p>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li>연결이 끊기는 현상을 줄이기 위해 네트워크 안정성에 개선을 더했습니다.</li>
                    <li>유령이 올바르게 추측되었음에도 불구하고, 통계 화면이 열릴 때마다 '유령 식별 실패' 항목 횟수가 증가하는 문제를 수정했습니다.</li>
                    <li>방장이 로비를 떠나면 플레이어가 게임을 시작하지 못하던 문제를 수정했습니다 (방장의 ID 카드는 여전히 보임).</li>
                    <li>조사를 마친 후 플레이어 사진이 ID 카드에서 사라지는 문제를 수정했습니다.</li>
                    <li>플레이어에게 도전 과제가 있는 맵의 "테스트 레벨"을 주던 문제를 수정했습니다.</li>
                </ul>
                <p><strong>&lt;환경 수정&gt;</strong></p>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li>은신처 없음 설정이 되어있음에도 은신처가 열려있는 문제를 수정했습니다.</li>
                    <li>문 닫는 애니메이션이 끝난 후에도 문 닫는 소리가 오래 재생되던 문제를 수정했습니다 (플레이어들이 이 문제를 유레이의 증거로 오인하곤 했음).</li>
                    <li>블리즈데일 농가의 벽지가 앨런 웨이크의 파스모포비아 이벤트 문양으로 바뀌는 문제를 수정했습니다.</li>
                    <li>써니 메도우의 여성 주간 휴게실의 은신처를 수정했습니다.</li>
                    <li>포인트 호프의 종을 고정하는 프레임이 사라지는 문제를 수정했습니다 (PS5 전용).</li>
                    <li>붉은 유령 방 이벤트 중 퓨즈 박스가 꺼질 때 조명이 계속해서 붉은색으로 유지되는 문제를 수정했습니다.</li>
                    <li>윌로우 스트리트 13번지의 고정 TV VFX 관련 시각적 문제를 수정했습니다.</li>
                    <li>윌로우 스트리트 13번지의 지하 거실에 있는 커피 테이블에 물건이 끼이는 문제를 수정했습니다.</li>
                    <li>윌로우 스트리트 13번지에서 플레이어가 원숭이 손으로 '안전해지고 싶어' 소원을 빌었을 때 은신처가 동작하지 않던 문제를 수정했습니다.</li>
                    <li>십자가와 도트 프로젝터가 윌로우 스트리트 13번지의 러그와 체육관 매트 위에서 미끄러지는 문제를 수정했습니다.</li>
                    <li>윌로우 스트리트 13번지 외부 산책로와 잔디에서 잘못된 발걸음 소리가 발생하던 문제를 수정했습니다.</li>
                    <li>거울 반사가 제대로 나타나지 않던 문제를 수정했습니다.</li>
                    <li>감옥의 감시실에서 플레이어가 가구 위로 올라갈 수 있던 문제를 수정했습니다.</li>
                    <li>엣지필드 도로 42번지의 주황색 침실에서 장비가 침대 위에 놓일 수 있던 문제를 수정했습니다.</li>
                </ul>
                <p><strong>&lt;장비 수정&gt;</strong></p>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li>열린 저널 앞에 헤드기어가 나타나는 문제를 수정했습니다.</li>
                    <li>카드 덱에서 뽑았을 때 광대(The Fool) 타로 카드가 보이지 않는 문제를 수정했습니다.</li>
                    <li>3티어 정신력 회복 약을 여러 번 사용했을 때 스태미나 부스트가 제대로 초기화되지 않는 문제를 수정했습니다.</li>
                    <li>사진에 유령이 존재함에도 불구하고 유령이 감지되지 않던 문제를 수정했습니다.</li>
                    <li>우드윈드 캠프장과 메이플 롯지 캠프장 텐트에서 모션 센서가 비디오 카메라로 녹화되지 않던 문제를 수정했습니다.</li>
                    <li>외부에 있을 때나 음악 재생 중이거나 음악이 끝난 후에 뮤직 박스가 닫히지 않던 문제를 수정했습니다.</li>
                    <li>저널에서 한번 삭제했을 때 플레이어가 EMF 5단계 증거 사진을 찍지 못하던 문제를 수정했습니다.</li>
                    <li>3티어 녹음기가 녹음할 때 잘못된 애니메이션이 나오는 문제를 수정했습니다.</li>
                    <li>유령이 삼각대에 있는 비디오 카메라와 상호작용한 후 카메라가 사라지는 문제를 수정했습니다.</li>
                    <li>윌로우 스트리트 13번지에 있는 아케이드 캐비닛 위에 작은 장비를 올려놓으면 사용할 수 없게 되는 문제를 수정했습니다.</li>
                    <li>선명도 설정이 1로 되어 있을 때 도트 녹화 시 시각적 문제를 일으키던 이슈를 수정했습니다.</li>
                    <li>장비가 오브젝트 아래에서 끼이는 문제를 해결했습니다.</li>
                    <li>1티어 또는 2티어 라이타의 불꽃이 꺼지면 떠오르는 문제를 수정했습니다.</li>
                    <li>방장이 아닌 플레이어가 삼각대에 연결된 비디오 카메라로 문을 조절할 수 있어서 문이 밀려나 다른 플레이어가 갇히는 문제를 수정했습니다.</li>
                    <li>매달린 남자(Hanged Man) 타로 카드를 뽑았을 때 카드가 죽은 플레이어와 함께 사망 공간으로 이동되어서 다른 플레이어가 죽은 플레이어의 위치를 볼 수 있던 문제를 수정했습니다 (이로 인해 다른 플레이어들은 더 이상 타로 카드를 사용할 수 없었음).</li>
                    <li>방장이 아닌 플레이어가 사냥하는 유령 소리를 녹음하지 못하던 문제를 수정했습니다.</li>
                    <li>폭우 시 1티어와 2티어 라이타가 꺼지지 않는 문제를 수정했습니다.</li>
                    <li>다른 라이타로 켜졌을 때 이미 불이 붙었음에도 불구하고 1티어 혹은 2티어 양초가 켜지지 않은 것으로 보이던 문제를 수정했습니다.</li>
                    <li>1티어 사진기 사용 애니메이션 도중 손전등이 플레이어 손에 계속 들려 있던 문제를 수정했습니다.</li>
                </ul>
                <p><strong>&lt;플레이어 수정&gt;</strong></p>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li>플레이어 캐릭터의 손이 카메라보다 느리게 움직여 시각적 렉과 떨림 현상이 발생하던 문제를 수정했습니다.</li>
                    <li>플레이어의 목소리가 방장 캐릭터의 성별로 재생되던 문제를 수정했습니다.</li>
                    <li>플레이어가 3티어 손전등을 들고 앉았을 때 팔꿈치가 튀어나오는 문제를 수정했습니다 (이 수정은 모든 티어의 손전등 위치도 개선함).</li>
                    <li>플레이어가 사용 애니메이션 중에 1티어 사진 카메라를 변경할 수 없던 문제를 수정했습니다.</li>
                    <li>예언자(Seer) ID 카드와 배지에 징조(Manifestation) 문자가 표시되던 문제를 수정했습니다.</li>
                    <li>위자 보드를 사용 중 음성 인식 모드를 변경하면 플레이어가 소프트 락 상태가 되어 움직일 수 없던 문제를 수정했습니다.</li>
                    <li>커스터마이즈 상점에서 다른 영역으로 이동해도 UI가 화면에 남는 문제를 수정했습니다.</li>
                    <li>커스터마이즈 상점에서 스웨터 색상 아이콘이 잘못 표시되던 문제를 수정했습니다.</li>
                    <li>다른 플레이어가 같은 설정으로 위자 보드를 사용할 경우, 텍스트 음성 인식으로 주파수 측정기를 사용하면서 플레이어가 움직일 수 있던 문제를 수정했습니다.</li>
                    <li>플레이어가 캐릭터와 모자를 바꿀 때 머리카락이 의상을 뚫고 나오는 문제를 수정했습니다.</li>
                    <li>플레이어가 죽은 상태에서 서 있지 못하게 만드는 물체 아래에 앉아 있었다면, 부활할 때 플레이어의 시야가 다른 플레이어와 분리되는 문제를 수정했습니다.</li>
                    <li>방장이 게임을 나가면서 플레이어의 팔을 옆에 두면 애니메이션이 초기화되는 문제를 수정했습니다.</li>
                    <li>커스터마이즈 상점에 존재하지 않는 일반 천문학자 카드가 표시되던 문제를 수정했습니다.</li>
                    <li>원숭이 손으로 다른 플레이어를 부활시켰을 때, 죽은 플레이어의 저널이 다른 플레이어에게 여전히 보이던 문제를 수정했습니다.</li>
                    <li>사망한 선수의 모자로 인해 머리카락이 잘리던 문제를 수정했습니다.</li>
                    <li>죽은 플레이어가 장비를 획득할 수 있어 남은 플레이어들이 장비를 쓰지 못하게 되던 문제를 수정했습니다.</li>
                </ul>
                <p><strong>&lt;VR 수정&gt;</strong></p>
                <ul style="padding-left: 20px; margin-bottom: 10px;">
                    <li>VR에서 문을 여는 것이 의도보다 어려웠던 문제를 수정했습니다.</li>
                    <li>플레이어가 문과 상호작용하려 할 때 VR 조준선이 잘못 표시되던 문제를 수정했습니다.</li>
                    <li>텐트 문을 잡을 때 손 애니메이션이 깨지던 문제를 수정했습니다.</li>
                    <li>삼각대를 든 플레이어가 다른 플레이어에게 렉을 발생시키던 문제를 수정했습니다.</li>
                    <li>카메라가 장착된 삼각대를 사용해 문을 열 때 멀티플레이어에서 컬링이 발생하던 문제를 수정했습니다.</li>
                    <li>마이크로폰의 헤드폰이 플레이어의 시야를 가리던 문제를 수정했습니다.</li>
                    <li>플레이어가 걷거나 아이템을 들고 있을 때 손이 움직이던 문제를 수정했습니다.</li>
                    <li>멀티플레이에서 플레이어 몸이 앉았을 때 떨리던 문제를 수정했습니다.</li>
                    <li>유령이 문을 열었을 때 플레이어가 문에 밀려나던 문제를 수정했습니다.</li>
                    <li>무전기를 들고 있을 때 텔레포트 이동이 불가능했던 문제를 수정했습니다.</li>
                </ul>
            </div>
            <div class="news-section-box" style="margin-top: 14px;">
                <div class="news-sub-title">3. 알려진 문제 (KNOWN ISSUES)</div>
                <ul style="padding-left: 20px; margin-top: 4px;">
                    <li>감옥 제한구역에서 입구는 유령 상호작용이 적습니다.</li>
                    <li>플레이어들은 브라운스톤 고등학교 6번 교실에서 의자에 걸릴 수도 있습니다.</li>
                    <li>1티어 사진 카메라가 사용 애니메이션 중에 전환되거나 떨어지면 캐릭터 애니메이션이 깨질 수 있습니다.</li>
                    <li>신규 제한구역 맵에서 특정 봉쇄 구조물에 놓였을 때 설치 가능한 장비가 분실되거나 회수할 수 없게 될 수 있습니다.</li>
                    <li>비디오 카메라로 촬영한 증거에 대한 번역문이 영어를 사용하지 않는 플레이어에게는 제대로 표시되지 않을 수 있습니다.</li>
                    <li>마우스를 올려두었을 때 유령 유형의 증거가 강조 표시된 상태가 저널이 닫혀 있어도 계속 유지됩니다 (다른 고스트 유형 위에 마우스를 올려 켜고 끄면 해결 가능).</li>
                    <li>FidelityFX Super Resolution 1.0을 활성화했을 때 저널의 가독성에 문제가 발생합니다.</li>
                    <li>브라운스톤 고등학교 제한구역의 은신처에서 뼈가 생성될 수 있습니다 (은신처가 잠겨 있다면 플레이어가 뼈에 접근할 수 없음).</li>
                    <li>플레이어가 윗층만 접근할 수 있는 감옥 제한구역의 방문자 보안실(Visitation Security Room)에서 퓨즈박스가 생성될 수 있습니다.</li>
                    <li>탱글우드, 넬의 식당, 써니 메도우 제한구역 혹은 써니 메도우에서 플레이할 때, 플레이어는 선택한 캐릭터 대신 아미르 켈리(Amir Kelly)로 생성될 수 있습니다.</li>
                    <li>멀티플레이에서 플레이어가 마이크로폰을 켜자마자 떨어뜨리면, 마이크를 다시 집어들 때까지 다른 플레이어의 소리가 뭉개져 들립니다.</li>
                    <li>VR - 문과 겹쳐 있을 때 다른 플레이어가 문을 닫으면 헤드기어가 떨어질 수 있습니다.</li>
                    <li>VR - 캐릭터 프로필 사진이 로비에 참여할 때 빈 상태로 표시됩니다.</li>
                    <li>VR - 플레이어가 몰입 애니메이션을 켠 상태에서 죽었을 때, 캐릭터의 래그돌이 왜곡되고 뒤틀려 보입니다.</li>
                </ul>
            </div>
            <div style="margin-top: 20px; padding-top: 12px; border-top: 1px dashed var(--card-border); text-align: right; font-size: 0.88rem; color: var(--accent-light);">
                ✨ <strong>Korean Translated by. 흠먐먀</strong>
            </div>
        `
    },
    {
        category: "Kinetic Publishing",
        icon: "🎮",
        date: "2026. 8. 13.",
        title: "Kinetic Publishing Showcase - In Case You Missed It",
        desc: "키네틱 퍼블리싱 첫 공식 쇼케이스 하이라이트 요약 및 신작 라인업 공개",
        img: "https://kineticgames.co.uk/assets/images/publishing-showcase-recap.webp",
        url: "https://www.kineticgames.co.uk/news/phasmophobia-v01901-patch-notes"
    },
    {
        category: "Kinetic Publishing",
        icon: "🎮",
        date: "2026. 8. 12.",
        title: "Kinetic Publishing Showcase - 1 Day To Go!",
        desc: "키네틱 게임즈 산하 퍼블리싱 쇼케이스 일정 및 라이브 스트림 안내",
        img: "https://kineticgames.co.uk/assets/images/publishing-showcase-countdown.webp",
        url: "https://www.kineticgames.co.uk/news/phasmophobia-v01901-patch-notes"
    },
    {
        category: "Phasmophobia",
        icon: "👻",
        date: "2026. 8. 11.",
        title: "Phasmophobia Quality of Life Part 2 Preview",
        desc: "2차 편의성(QoL) 업데이트 미리보기: 커뮤니티 피드백 기반 버그 픽스 및 편의 기능 개선",
        img: "https://kineticgames.co.uk/assets/images/news-banner-qol-part2.webp",
        url: "https://www.kineticgames.co.uk/news/phasmophobia-v01901-patch-notes"
    },
    {
        category: "Phasmophobia",
        icon: "👻",
        date: "2026. 7. 28.",
        title: "Phasmophobia v0.18.0.1 - Patch Notes",
        desc: "v0.18.0.0 윌로우 리워크 업데이트 이후 안정화 및 주요 버그 핫픽스 패치 노트",
        img: "https://kineticgames.co.uk/assets/images/update-banner-v01801.webp",
        url: "https://www.kineticgames.co.uk/news/phasmophobia-v01901-patch-notes"
    },
    {
        category: "Phasmophobia",
        icon: "👻",
        date: "2026. 7. 21.",
        title: "Phasmophobia v0.18.0.0 - Patch Notes",
        desc: "13 윌로우 스트리트 전면 리워크 & 1차 QoL 편의성(인벤토리 단축키 등) 대형 패치",
        img: "https://kineticgames.co.uk/assets/images/willow-rework-banner.webp",
        url: "https://www.kineticgames.co.uk/news/phasmophobia-v01901-patch-notes"
    },
    {
        category: "Phasmophobia",
        icon: "👻",
        date: "2026. 7. 14.",
        title: "Phasmophobia Quality of Life Preview #2",
        desc: "장비 모션 속도 개선 및 인벤토리 슬롯 단축키 시스템 도입 세부 가이드",
        img: "https://kineticgames.co.uk/assets/images/news-banner-qol-preview2.webp",
        url: "https://www.kineticgames.co.uk/news/phasmophobia-v01901-patch-notes"
    },
    {
        category: "Phasmophobia",
        icon: "👻",
        date: "2026. 7. 2.",
        title: "Phasmophobia Quality of Life Update Preview",
        desc: "여름 시즌 편의성 대개편 업데이트 세부 방향성 및 개선점 사전 공개",
        img: "https://kineticgames.co.uk/assets/images/news-banner-qol-overview.webp",
        url: "https://www.kineticgames.co.uk/news/phasmophobia-v01901-patch-notes"
    },
    {
        category: "Phasmophobia",
        icon: "👻",
        date: "2026. 6. 24.",
        title: "Phasmophobia 2026 and Beyond",
        desc: "Unity 6 엔진 전환, 캐릭터 커스터마이징, 엣지필드 리워크 및 1.0 정식 출시 로드맵",
        img: "https://kineticgames.co.uk/assets/images/roadmap-2026-update.webp",
        url: "https://www.kineticgames.co.uk/news/phasmophobia-v01901-patch-notes"
    },
    {
        category: "Phasmophobia",
        icon: "👻",
        date: "2026. 3. 3.",
        title: "6 Tanglewood Drive Rework - Phasmophobia v0.16.0.0",
        desc: "6 탱글우드 드라이브 맵 그래픽/루핑 루트 전면 리뉴얼 및 밸런스 조정",
        img: "https://kineticgames.co.uk/assets/images/tanglewood-rework-banner.webp",
        url: "https://www.kineticgames.co.uk/news/phasmophobia-v01901-patch-notes"
    }
];
