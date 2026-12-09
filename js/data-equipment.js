// ==========================================
// 🛠️ 2. 파스모포비아 전체 22종 장비 데이터베이스
// 기준: Ty Bayn / Zero-Network + Phasmophobia Fandom Wiki
// 수치 및 메커니즘은 2026년 12월 확인 기준
// ==========================================

const EQUIPMENT_DATA = [
    {
        name: "EMF 리더",
        category: "증거 확인 / 정보 수집",
        t1: "Tier 1: 탐지 1.7m / 아날로그 바늘 / 전자기기",
        t2: "Tier 2: 탐지 2m / 5단계 LED + 소리 / 전자기기",
        t3: "Tier 3: 탐지 3.5m / 최대 3개 EMF 지점 추적 / 거리·방향 표시 / 전자기기",
        isDetailed: true,
        detailedHtml: `<div class="dict-section-title">1. 장비 기본 정보 및 해금</div>
<div style="overflow-x:auto;margin-bottom:12px;"><table style="width:100%;border-collapse:collapse;font-size:.88rem;text-align:left;"><thead><tr style="border-bottom:1.5px solid var(--accent-vibrant);color:var(--accent-light);"><th style="padding:7px;">항목</th><th style="padding:7px;">Tier I</th><th style="padding:7px;">Tier II</th><th style="padding:7px;">Tier III</th></tr></thead><tbody>
<tr><td style="padding:7px;font-weight:700;">기능/성능</td><td style="padding:7px;">Tier 1: 탐지 1.7m / 아날로그 바늘 / 비전자기기 아님</td><td style="padding:7px;">Tier 2: 탐지 2m / 5단계 LED + 소리 / 전자기기</td><td style="padding:7px;">Tier 3: 탐지 3.5m / 최대 3개 EMF 지점 추적 / 거리·방향 표시 / 전자기기</td></tr>
<tr><td style="padding:7px;font-weight:700;">해금</td><td style="padding:7px;">기본 장비</td><td style="padding:7px;">18레벨 / $3,000</td><td style="padding:7px;">46레벨 / $4,500</td></tr></tbody></table></div>
<p class="dict-text"><strong>구매 정보:</strong> 가격 $45 · 계약당 최대 2개. 업그레이드 비용과 해금 조건은 게임 상점 기준이며 패치에 따라 바뀔 수 있습니다.</p>
<div class="dict-section-title">2. 기본 사용법</div><p class="dict-text">유령의 상호작용·능력 사용·던지기·발현으로 생긴 전자기 신호를 읽는다. T1은 아날로그 바늘로 1.7m, T2는 5개 LED와 음높이 신호로 2m, T3는 3.5m 범위에서 최대 3개 신호의 거리와 방향을 추적한다.</p>
<div class="dict-section-title">3. 작동 원리 및 세부 메커니즘</div><p class="dict-text">EMF 2는 상호작용/능력 사용, EMF 3은 물체 던지기, EMF 4는 유령 발현에서 주로 발생한다. EMF 5 증거 유령은 EMF 2·3 신호가 발생할 때마다 33% 확률로 EMF 5를 낸다. T1 바늘은 해당 눈금을 지나서 머무는지 확인하고, T2는 여러 신호 중 가장 높은 값을 표시한다. T3는 여러 지점을 기록해 상호작용 위치를 역추적할 수 있다.</p>
<div class="dict-section-title">4. 유령별 상호작용 및 특수 판별</div><p class="dict-text">사냥 중 활성화한 EMF 리더를 유령과 같은 층에서 가까이 들면 전자기기 감지로 유령을 유인할 수 있다. 일반 감지 범위는 7.5m, 요카이는 2.5m다. 발현·사냥 중에는 주변 장비에 무작위 간섭이 생길 수 있으며 라주는 전자기기 간섭 범위가 더 넓다.</p>
<div class="dict-section-title">5. 실전 운용 및 효율적인 사용법</div><p class="dict-text">문·스위치·던져진 물체·십자가 발동 위치를 즉시 스캔한다. T3는 표시된 방향과 거리를 따라가며 방 안에 남은 EMF 지점을 찾기 좋다.</p>
<div class="dict-section-title">6. 자주 하는 오해와 주의사항</div><p class="dict-text">EMF 5는 활동량이 높다는 뜻이 아니다. EMF 4 발현 신호와 EMF 2·3 상호작용 신호를 구분한다. 한 번 EMF 4가 떴다고 EMF 5를 배제하지 않는다.</p>
<div class="dict-section-title">7. 자료 출처 및 검증 범위</div><p class="dict-text">장비별 기본 작동·티어 기능·해금 정보는 아래 문서들을 기준으로 정리했습니다. 출처에서 명시하지 않은 수치나 실험값은 임의로 보충하지 않았으며, 게임 업데이트에 따라 달라질 수 있습니다.</p>
<ul style="padding-left:20px;margin-bottom:10px;"><li><a href="https://phasmophobia.fandom.com/wiki/EMF_Reader" target="_blank" rel="noopener noreferrer">Phasmophobia Wiki · 장비 상세 문서</a></li><li><a href="https://tybayn.github.io/phasmo-cheat-sheet/" target="_blank" rel="noopener noreferrer">Zero-Network Cheat Sheet</a></li><li><a href="https://kineticgames.co.uk/" target="_blank" rel="noopener noreferrer">Kinetic Games · 공식 개발사 자료</a></li></ul>
<p class="dict-text" style="font-size:.82rem;color:var(--text-secondary);">※ 커뮤니티 위키·실험자료를 포함하며, 공식 개발팀이 공개하지 않은 상세 수치는 공식 확정값으로 취급하지 않습니다.</p>`
    },
    {
        name: "도트 프로젝터",
        category: "증거 확인",
        t1: "Tier 1: 7.5m 길이·30° 원뿔 / 휴대 및 설치 가능",
        t2: "Tier 2: 반경 2.4m 구형 필드 / 벽·천장·바닥 설치",
        t3: "Tier 3: 7m 길이·54° 원뿔 / 자동 회전 스캔 / 상호작용으로 회전 정지",
        isDetailed: true,
        detailedHtml: `<div class="dict-section-title">1. 장비 기본 정보 및 해금</div>
<div style="overflow-x:auto;margin-bottom:12px;"><table style="width:100%;border-collapse:collapse;font-size:.88rem;text-align:left;"><thead><tr style="border-bottom:1.5px solid var(--accent-vibrant);color:var(--accent-light);"><th style="padding:7px;">항목</th><th style="padding:7px;">Tier I</th><th style="padding:7px;">Tier II</th><th style="padding:7px;">Tier III</th></tr></thead><tbody>
<tr><td style="padding:7px;font-weight:700;">기능/성능</td><td style="padding:7px;">Tier 1: 5m / 좁은 빔 / 휴대 가능 / 켜서 들고 있으면 사냥 중 유령을 유인</td><td style="padding:7px;">Tier 2: 2.5m / 구형 주변광 / 설치형</td><td style="padding:7px;">Tier 3: 7m / 넓은 빔 / 회전 스캔 / 회전 중 상호작용으로 현재 각도에서 정지</td></tr>
<tr><td style="padding:7px;font-weight:700;">해금</td><td style="padding:7px;">기본 장비</td><td style="padding:7px;">27레벨 / $3,000</td><td style="padding:7px;">49레벨 / $3,000</td></tr></tbody></table></div>
<p class="dict-text"><strong>구매 정보:</strong> 가격 $65 · 계약당 최대 2개. 업그레이드 비용과 해금 조건은 게임 상점 기준이며 패치에 따라 바뀔 수 있습니다.</p>
<div class="dict-section-title">2. 기본 사용법</div><p class="dict-text">T1은 7.5m 길이·30도 원뿔형 빔을 손에 들거나 설치할 수 있다. T2는 반경 2.4m 구형 필드를 벽·천장·바닥에 설치한다. T3는 7m·54도 원뿔형 빔을 회전 스캔한다.</p>
<div class="dict-section-title">3. 작동 원리 및 세부 메커니즘</div><p class="dict-text">유령이 도트 상태로 필드를 통과할 때 실루엣이 보인다. T3는 상호작용으로 회전을 멈추고, 다시 조작하면 끄거나 회전을 재시작할 수 있다. 전자 장비지만 사냥 중 유령을 유인하는 특성은 켜진 T1을 들고 있을 때만 적용된다.</p>
<div class="dict-section-title">4. 유령별 상호작용 및 특수 판별</div><p class="dict-text">고료는 플레이어가 고스트룸에 없을 때 비디오 카메라로 도트를 관찰하는 판별법이 핵심이다. 다른 도트 증거 유령은 플레이어가 방 안에 있을 때도 확인할 수 있다.</p>
<div class="dict-section-title">5. 실전 운용 및 효율적인 사용법</div><p class="dict-text">방 중앙만 비추지 말고 문·통로와 유령 이동 경로를 가로지르게 설치한다. 작은 방은 인접 방에서 필드를 교차시키고, T3는 회전을 멈춰 특정 출입구에 고정한다. 야간 투시 카메라와 함께 쓰면 실루엣을 보기 쉽다.</p>
<div class="dict-section-title">6. 자주 하는 오해와 주의사항</div><p class="dict-text">도트가 보이지 않는다고 바로 증거를 제외하지 않는다. 유령의 도트 상태와 이동 경로가 맞아야 한다. 프로젝터의 녹색 빛은 UV 흔적을 가릴 수 있으며, 프로젝터 빛 자체는 정신력 감소를 막지 않는다.</p>
<div class="dict-section-title">7. 자료 출처 및 검증 범위</div><p class="dict-text">장비별 기본 작동·티어 기능·해금 정보는 아래 문서들을 기준으로 정리했습니다. 출처에서 명시하지 않은 수치나 실험값은 임의로 보충하지 않았으며, 게임 업데이트에 따라 달라질 수 있습니다.</p>
<ul style="padding-left:20px;margin-bottom:10px;"><li><a href="https://phasmophobia.fandom.com/wiki/D.O.T.S._Projector" target="_blank" rel="noopener noreferrer">Phasmophobia Wiki · 장비 상세 문서</a></li><li><a href="https://phasmophobia.fandom.com/wiki/D.O.T.S._Projector_(Evidence)" target="_blank" rel="noopener noreferrer">D.O.T.S. Evidence</a></li><li><a href="https://kineticgames.co.uk/" target="_blank" rel="noopener noreferrer">Kinetic Games · 공식 개발사 자료</a></li></ul>
<p class="dict-text" style="font-size:.82rem;color:var(--text-secondary);">※ 커뮤니티 위키·실험자료를 포함하며, 공식 개발팀이 공개하지 않은 상세 수치는 공식 확정값으로 취급하지 않습니다.</p>`
    },
    {
        name: "자외선 라이트",
        category: "증거 확인",
        t1: "Tier 1: 좁은 UV 빔 / 전자기기",
        t2: "Tier 2: 형광봉 / 60초 후 10초 동안 절반 밝기로 감소 / 흔들어 밝기 회복 / 비전자기기",
        t3: "Tier 3: 넓은 UV 빔 / 짧은 충전 시간 / 전자기기",
        isDetailed: true,
        detailedHtml: `<div class="dict-section-title">1. 장비 기본 정보 및 해금</div>
<div style="overflow-x:auto;margin-bottom:12px;"><table style="width:100%;border-collapse:collapse;font-size:.88rem;text-align:left;"><thead><tr style="border-bottom:1.5px solid var(--accent-vibrant);color:var(--accent-light);"><th style="padding:7px;">항목</th><th style="padding:7px;">Tier I</th><th style="padding:7px;">Tier II</th><th style="padding:7px;">Tier III</th></tr></thead><tbody>
<tr><td style="padding:7px;font-weight:700;">기능/성능</td><td style="padding:7px;">Tier 1: 좁은 빔 / UV 충전 5초 / 전자기기</td><td style="padding:7px;">Tier 2: 형광봉 / 지속 60초 후 밝기 감소 / UV 충전 10초 / 비전자기기</td><td style="padding:7px;">Tier 3: 넓은 빔 / UV 충전 1.5초 / 전자기기</td></tr>
<tr><td style="padding:7px;font-weight:700;">해금</td><td style="padding:7px;">기본 장비</td><td style="padding:7px;">18레벨 / $3,000</td><td style="padding:7px;">46레벨 / $2,000</td></tr></tbody></table></div>
<p class="dict-text"><strong>구매 정보:</strong> 가격 $35 · 계약당 최대 2개. 업그레이드 비용과 해금 조건은 게임 상점 기준이며 패치에 따라 바뀔 수 있습니다.</p>
<div class="dict-section-title">2. 기본 사용법</div><p class="dict-text">T1은 좁은 UV 손전등, T2는 형광봉, T3는 넓은 UV 손전등이다. T2 형광봉은 켜진 뒤 60초 후 10초 동안 밝기가 절반으로 낮아지며 흔들어 빛을 되살릴 수 있다.</p>
<div class="dict-section-title">3. 작동 원리 및 세부 메커니즘</div><p class="dict-text">유령이 상호작용한 문·창문·전등 스위치·일부 표면과 소금을 밟은 뒤 생기는 발자국에 UV를 비춘다. T1·T3는 전자기기이며 T2는 비전자기기다. UV 흔적은 제한 시간이 지나면 사라지므로 빠르게 확인한다.</p>
<div class="dict-section-title">4. 유령별 상호작용 및 특수 판별</div><p class="dict-text">오바케는 UV 흔적을 남기지 않을 확률이 있으며, 남긴 흔적 일부는 여섯 손가락 손바닥·이중 지문·다섯 손가락 패턴 등 비정상 형태가 될 수 있다. 레이스는 소금 발자국을 남기지 않는다.</p>
<div class="dict-section-title">5. 실전 운용 및 효율적인 사용법</div><p class="dict-text">소금 더미만 보지 말고 유령이 밟은 뒤 이동한 바닥을 따라간다. T2는 사냥 중 유령을 유인하지 않는 바닥 조명으로 활용할 수 있다. T1·T3는 전자기기 유인에 주의하고 일반 손전등과 동시에 켜면 UV 흔적 대비가 낮아질 수 있다.</p>
<div class="dict-section-title">6. 자주 하는 오해와 주의사항</div><p class="dict-text">UV 증거는 손자국만이 아니라 소금 발자국도 포함한다. 발자국은 유령이 소금을 밟은 직후 이동하면서 생긴다. UV 흔적 사진은 UV 조명으로 비춘 상태에서 촬영해야 한다.</p>
<div class="dict-section-title">7. 자료 출처 및 검증 범위</div><p class="dict-text">장비별 기본 작동·티어 기능·해금 정보는 아래 문서들을 기준으로 정리했습니다. 출처에서 명시하지 않은 수치나 실험값은 임의로 보충하지 않았으며, 게임 업데이트에 따라 달라질 수 있습니다.</p>
<ul style="padding-left:20px;margin-bottom:10px;"><li><a href="https://phasmophobia.fandom.com/wiki/UV_Light" target="_blank" rel="noopener noreferrer">Phasmophobia Wiki · 장비 상세 문서</a></li><li><a href="https://phasmophobia.fandom.com/wiki/Ultraviolet" target="_blank" rel="noopener noreferrer">Ultraviolet Evidence</a></li><li><a href="https://kineticgames.co.uk/" target="_blank" rel="noopener noreferrer">Kinetic Games · 공식 개발사 자료</a></li></ul>
<p class="dict-text" style="font-size:.82rem;color:var(--text-secondary);">※ 커뮤니티 위키·실험자료를 포함하며, 공식 개발팀이 공개하지 않은 상세 수치는 공식 확정값으로 취급하지 않습니다.</p>`
    },
    {
        name: "주파수 측정기",
        category: "증거 확인 / 음성 대화",
        t1: "Tier 1: 3m / 응답률 50% / 낮은 음질",
        t2: "Tier 2: 4m / 응답률 60% / 화면 표시",
        t3: "Tier 3: 5m / 응답률 70% / 두 주파수 동시 스캔 + 노이즈 감소",
        isDetailed: true,
        detailedHtml: `<div class="dict-section-title">1. 장비 기본 정보 및 해금</div>
<div style="overflow-x:auto;margin-bottom:12px;"><table style="width:100%;border-collapse:collapse;font-size:.88rem;text-align:left;"><thead><tr style="border-bottom:1.5px solid var(--accent-vibrant);color:var(--accent-light);"><th style="padding:7px;">항목</th><th style="padding:7px;">Tier I</th><th style="padding:7px;">Tier II</th><th style="padding:7px;">Tier III</th></tr></thead><tbody>
<tr><td style="padding:7px;font-weight:700;">기능/성능</td><td style="padding:7px;">Tier 1: 3m / 응답률 50% / 낮은 음질</td><td style="padding:7px;">Tier 2: 4m / 응답률 60% / 화면 표시</td><td style="padding:7px;">Tier 3: 5m / 응답률 70% / 두 주파수 동시 스캔 + 노이즈 감소</td></tr>
<tr><td style="padding:7px;font-weight:700;">해금</td><td style="padding:7px;">기본 장비</td><td style="padding:7px;">23레벨 / $3,000</td><td style="padding:7px;">46레벨 / $3,000</td></tr></tbody></table></div>
<p class="dict-text"><strong>구매 정보:</strong> 가격 $50 · 계약당 최대 2개. 업그레이드 비용과 해금 조건은 게임 상점 기준이며 패치에 따라 바뀔 수 있습니다.</p>
<div class="dict-section-title">2. 기본 사용법</div><p class="dict-text">T1·T2·T3는 각각 3m·4m·5m의 유효 응답 거리를 갖는다. 티어가 올라갈수록 응답 표시와 음질·노이즈 처리 기능이 개선된다.</p>
<div class="dict-section-title">3. 작동 원리 및 세부 메커니즘</div><p class="dict-text">전원을 켜고 유령이 있는 방에서 질문한다. 응답을 받으려면 유령과 같은 방, 티어별 유효 거리, 조명 조건을 맞춰야 한다. '혼자' 조건 유령은 질문하는 플레이어 외에 같은 방에 다른 플레이어가 없어야 한다. 텍스트 UI 또는 음성 인식 방식으로 질문할 수 있다.</p>
<div class="dict-section-title">4. 유령별 상호작용 및 특수 판별</div><p class="dict-text">요카이는 플레이어가 말할 때 사냥 시작 정신력 기준이 높아지고 사냥 중 음성 감지 범위가 짧다. 데오겐은 가까운 플레이어에게 특별한 숨소리 응답을 낼 수 있다. 모로이는 Spirit Box 응답을 들은 플레이어에게 저주를 걸어 정신력 감소를 빠르게 만든다.</p>
<div class="dict-section-title">5. 실전 운용 및 효율적인 사용법</div><p class="dict-text">고스트룸을 찾은 직후 조명을 끄고 혼자 조건을 맞춘 뒤 여러 질문을 반복한다. 테스트가 끝나면 전원을 꺼 정적 잡음과 사냥 중 전자기기 유인을 피한다.</p>
<div class="dict-section-title">6. 자주 하는 오해와 주의사항</div><p class="dict-text">무응답 한 번으로 증거를 제외하지 않는다. 게임이 질문을 인식하지 못했거나 마이크 설정이 맞지 않을 수 있다. 장비가 듣는 중인지 표시하는 LED와 실제 유령 응답을 구별한다.</p>
<div class="dict-section-title">7. 자료 출처 및 검증 범위</div><p class="dict-text">장비별 기본 작동·티어 기능·해금 정보는 아래 문서들을 기준으로 정리했습니다. 출처에서 명시하지 않은 수치나 실험값은 임의로 보충하지 않았으며, 게임 업데이트에 따라 달라질 수 있습니다.</p>
<ul style="padding-left:20px;margin-bottom:10px;"><li><a href="https://phasmophobia.fandom.com/wiki/Spirit_Box" target="_blank" rel="noopener noreferrer">Phasmophobia Wiki · 장비 상세 문서</a></li><li><a href="https://phasmophobia.fandom.com/wiki/Spirit_Box_(Evidence)" target="_blank" rel="noopener noreferrer">Spirit Box Evidence</a></li><li><a href="https://kineticgames.co.uk/" target="_blank" rel="noopener noreferrer">Kinetic Games · 공식 개발사 자료</a></li></ul>
<p class="dict-text" style="font-size:.82rem;color:var(--text-secondary);">※ 커뮤니티 위키·실험자료를 포함하며, 공식 개발팀이 공개하지 않은 상세 수치는 공식 확정값으로 취급하지 않습니다.</p>`
    },
    {
        name: "고스트 라이팅",
        category: "증거 확인",
        t1: "Tier 1: 3m / 상호작용률 낮음 / 성공률 51%",
        t2: "Tier 2: 4m / 상호작용률 중간 / 성공률 67%",
        t3: "Tier 3: 5m / 상호작용률 높음 / 성공률 76%",
        isDetailed: true,
        detailedHtml: `<div class="dict-section-title">1. 장비 기본 정보 및 해금</div>
<div style="overflow-x:auto;margin-bottom:12px;"><table style="width:100%;border-collapse:collapse;font-size:.88rem;text-align:left;"><thead><tr style="border-bottom:1.5px solid var(--accent-vibrant);color:var(--accent-light);"><th style="padding:7px;">항목</th><th style="padding:7px;">Tier I</th><th style="padding:7px;">Tier II</th><th style="padding:7px;">Tier III</th></tr></thead><tbody>
<tr><td style="padding:7px;font-weight:700;">기능/성능</td><td style="padding:7px;">Tier 1: 3m / 상호작용률 낮음 / 성공률 51%</td><td style="padding:7px;">Tier 2: 4m / 상호작용률 중간 / 성공률 67%</td><td style="padding:7px;">Tier 3: 5m / 상호작용률 높음 / 성공률 76%</td></tr>
<tr><td style="padding:7px;font-weight:700;">해금</td><td style="padding:7px;">기본 장비</td><td style="padding:7px;">23레벨 / $3,000</td><td style="padding:7px;">55레벨 / $3,000</td></tr></tbody></table></div>
<p class="dict-text"><strong>구매 정보:</strong> 가격 $40 · 계약당 최대 2개. 업그레이드 비용과 해금 조건은 게임 상점 기준이며 패치에 따라 바뀔 수 있습니다.</p>
<div class="dict-section-title">2. 기본 사용법</div><p class="dict-text">T1·T2·T3 책의 쓰기 성공률은 각각 51%·67%·76%이며, 티어별 필기 패턴 수는 3종·6종·3종이다.</p>
<div class="dict-section-title">3. 작동 원리 및 세부 메커니즘</div><p class="dict-text">고스트 라이팅이 증거라면 장비가 로드된 뒤 각 책마다 별도의 타이머가 시작되고 약 45~90초 간격으로 쓰기를 시도한다. 책이 펼쳐져 있고 유령의 범위 안에 있어야 한다. 성공하면 책이 들리고 펜이 움직이며 EMF 2가 발생하고, EMF 5 증거 유령이면 해당 신호가 33% 확률로 EMF 5가 될 수 있다.</p>
<div class="dict-section-title">4. 유령별 상호작용 및 특수 판별</div><p class="dict-text">유령은 책을 던질 수 있다. 증거가 없는 유령이거나 증거가 숨겨진 난이도에서 책을 던지는 상황이 발생할 수 있다.</p>
<div class="dict-section-title">5. 실전 운용 및 효율적인 사용법</div><p class="dict-text">책을 고스트룸과 유령 이동 경로에 펼쳐 둔다. 비디오 카메라 시야에 두고 트럭에서 관찰하거나 사운드 센서로 필기 소리를 감시할 수 있다. 여러 권을 서로 다른 위치에 두면 위치 문제를 줄일 수 있다.</p>
<div class="dict-section-title">6. 자주 하는 오해와 주의사항</div><p class="dict-text">책을 던졌다는 사실만으로 항상 증거 배제가 확정되는 것은 아니다. 반대로 책에 글이 없다는 이유만으로 바로 제외하지 않는다. 책이 닫혀 있거나 유령이 범위 밖이면 쓰지 못한다.</p>
<div class="dict-section-title">7. 자료 출처 및 검증 범위</div><p class="dict-text">장비별 기본 작동·티어 기능·해금 정보는 아래 문서들을 기준으로 정리했습니다. 출처에서 명시하지 않은 수치나 실험값은 임의로 보충하지 않았으며, 게임 업데이트에 따라 달라질 수 있습니다.</p>
<ul style="padding-left:20px;margin-bottom:10px;"><li><a href="https://phasmophobia.fandom.com/wiki/Ghost_Writing_Book" target="_blank" rel="noopener noreferrer">Phasmophobia Wiki · 장비 상세 문서</a></li><li><a href="https://phasmophobia.fandom.com/wiki/Ghost_Writing" target="_blank" rel="noopener noreferrer">Ghost Writing Evidence</a></li><li><a href="https://kineticgames.co.uk/" target="_blank" rel="noopener noreferrer">Kinetic Games · 공식 개발사 자료</a></li></ul>
<p class="dict-text" style="font-size:.82rem;color:var(--text-secondary);">※ 커뮤니티 위키·실험자료를 포함하며, 공식 개발팀이 공개하지 않은 상세 수치는 공식 확정값으로 취급하지 않습니다.</p>`
    },
    {
        name: "온도계",
        category: "증거 확인 / 고스트룸 특정",
        t1: "Tier 1: 정확도 낮음 / 0.33°C·초당 갱신 / 비전자기기",
        t2: "Tier 2: 정확도 중간 / 2.5초마다 측정 / 전자기기",
        t3: "Tier 3: 정확도 높음 / 1.5초마다 측정 / 전자기기",
        isDetailed: true,
        detailedHtml: `<div class="dict-section-title">1. 장비 기본 정보 및 해금</div>
<div style="overflow-x:auto;margin-bottom:12px;"><table style="width:100%;border-collapse:collapse;font-size:.88rem;text-align:left;"><thead><tr style="border-bottom:1.5px solid var(--accent-vibrant);color:var(--accent-light);"><th style="padding:7px;">항목</th><th style="padding:7px;">Tier I</th><th style="padding:7px;">Tier II</th><th style="padding:7px;">Tier III</th></tr></thead><tbody>
<tr><td style="padding:7px;font-weight:700;">기능/성능</td><td style="padding:7px;">Tier 1: 정확도 낮음 / 0.33°C·초당 갱신 / 비전자기기</td><td style="padding:7px;">Tier 2: 정확도 중간 / 2.5초마다 측정 / 전자기기</td><td style="padding:7px;">Tier 3: 정확도 높음 / 1.5초마다 측정 / 전자기기</td></tr>
<tr><td style="padding:7px;font-weight:700;">해금</td><td style="padding:7px;">기본 장비</td><td style="padding:7px;">27레벨 / $3,000</td><td style="padding:7px;">65레벨 / $3,000</td></tr></tbody></table></div>
<p class="dict-text"><strong>구매 정보:</strong> 가격 $30 · 계약당 최대 2개. 업그레이드 비용과 해금 조건은 게임 상점 기준이며 패치에 따라 바뀔 수 있습니다.</p>
<div class="dict-section-title">2. 기본 사용법</div><p class="dict-text">T1은 알코올식으로 초당 0.33°C씩 천천히 갱신한다. T2는 2.5초마다, T3는 1.5초마다 측정한다. T1·T2는 실제 온도보다 최대 +3°C, T3는 최대 +2°C 높게 표시될 수 있다.</p>
<div class="dict-section-title">3. 작동 원리 및 세부 메커니즘</div><p class="dict-text">T1은 마지막으로 들고 있던 방의 온도를 수동으로 갱신하며 비전자기기다. T2·T3는 사용 버튼을 눌러 현재 방을 측정하는 전자기기다. 온도는 °C/°F 설정에 따라 표시된다.</p>
<div class="dict-section-title">4. 유령별 상호작용 및 특수 판별</div><p class="dict-text">빙결 증거 유령은 시간이 지나며 고스트룸 온도를 0°C 이하로 낮춘다. 날씨에 따른 외기 온도와 퓨즈박스 상태가 방 온도에 영향을 주므로 여러 방을 비교해야 한다.</p>
<div class="dict-section-title">5. 실전 운용 및 효율적인 사용법</div><p class="dict-text">방을 이동하며 온도를 비교하고, 주변 방보다 뚜렷하게 낮은 방을 우선 조사한다. T1은 느리지만 사냥 중 전자기기 어그로가 없어 안전하게 들 수 있다. T2·T3는 사용 버튼을 누른 채 기다려 여러 번 측정한다.</p>
<div class="dict-section-title">6. 자주 하는 오해와 주의사항</div><p class="dict-text">입김은 빙결 증거의 확정 판정이 아니다. 눈·추운 날씨에서는 여러 방에서 입김이 보일 수 있다. 영하 증거는 0°C 이하를 확인해야 하며 0°C 근처의 한 번 측정값만으로 판단하지 않는다.</p>
<div class="dict-section-title">7. 자료 출처 및 검증 범위</div><p class="dict-text">장비별 기본 작동·티어 기능·해금 정보는 아래 문서들을 기준으로 정리했습니다. 출처에서 명시하지 않은 수치나 실험값은 임의로 보충하지 않았으며, 게임 업데이트에 따라 달라질 수 있습니다.</p>
<ul style="padding-left:20px;margin-bottom:10px;"><li><a href="https://phasmophobia.fandom.com/wiki/Thermometer" target="_blank" rel="noopener noreferrer">Phasmophobia Wiki · 장비 상세 문서</a></li><li><a href="https://phasmophobia.fandom.com/wiki/Freezing_Temperatures" target="_blank" rel="noopener noreferrer">Freezing Temperatures</a></li><li><a href="https://kineticgames.co.uk/" target="_blank" rel="noopener noreferrer">Kinetic Games · 공식 개발사 자료</a></li></ul>
<p class="dict-text" style="font-size:.82rem;color:var(--text-secondary);">※ 커뮤니티 위키·실험자료를 포함하며, 공식 개발팀이 공개하지 않은 상세 수치는 공식 확정값으로 취급하지 않습니다.</p>`
    },
    {
        name: "비디오 카메라",
        category: "증거 확인 / 고스트 오브 & 도트",
        t1: "Tier 1: 화질 낮음 / 야간투시 / 전자기기",
        t2: "Tier 2: 화질 중간 / 야간투시 / 간섭 저항 중간 / 전자기기",
        t3: "Tier 3: 화질 높음 / 야간투시 / 간섭 저항 높음 / 전자기기",
        isDetailed: true,
        detailedHtml: `<div class="dict-section-title">1. 장비 기본 정보 및 해금</div>
<div style="overflow-x:auto;margin-bottom:12px;"><table style="width:100%;border-collapse:collapse;font-size:.88rem;text-align:left;"><thead><tr style="border-bottom:1.5px solid var(--accent-vibrant);color:var(--accent-light);"><th style="padding:7px;">항목</th><th style="padding:7px;">Tier I</th><th style="padding:7px;">Tier II</th><th style="padding:7px;">Tier III</th></tr></thead><tbody>
<tr><td style="padding:7px;font-weight:700;">기능/성능</td><td style="padding:7px;">Tier 1: 화질 낮음 / 야간투시 / 전자기기</td><td style="padding:7px;">Tier 2: 화질 중간 / 야간투시 / 간섭 저항 중간 / 전자기기</td><td style="padding:7px;">Tier 3: 화질 높음 / 야간투시 / 간섭 저항 높음 / 전자기기</td></tr>
<tr><td style="padding:7px;font-weight:700;">해금</td><td style="padding:7px;">기본 장비</td><td style="padding:7px;">27레벨 / $3,000</td><td style="padding:7px;">49레벨 / $3,000</td></tr></tbody></table></div>
<p class="dict-text"><strong>구매 정보:</strong> 가격 $50 · 계약당 최대 4개. 업그레이드 비용과 해금 조건은 게임 상점 기준이며 패치에 따라 바뀔 수 있습니다.</p>
<div class="dict-section-title">2. 기본 사용법</div><p class="dict-text">T1은 저화질, T2는 중간 화질, T3는 고화질 카메라다. 상위 티어일수록 유령 발현·사냥 중 화면 간섭에 더 잘 버틴다.</p>
<div class="dict-section-title">3. 작동 원리 및 세부 메커니즘</div><p class="dict-text">손에 들거나 평평한 표면·삼각대에 설치해 트럭 컴퓨터로 영상을 보낸다. 야간 투시를 켜면 고스트 오브를 확인할 수 있다. 설치 미리보기에서 방향을 조절할 수 있고, 사용 버튼 또는 트럭 Rec로 영상 녹화를 시작한다.</p>
<div class="dict-section-title">4. 유령별 상호작용 및 특수 판별</div><p class="dict-text">유령이 발현하거나 사냥하면 근처 카메라 영상에 간섭이 생긴다. 유령은 놓인 카메라를 넘어뜨릴 수 있으며 삼각대에 장착하면 넘어질 확률이 줄어든다. 저널에는 팀 전체 5개 영상이 기록되며 중복 대상은 보상이 감소한다.</p>
<div class="dict-section-title">5. 실전 운용 및 효율적인 사용법</div><p class="dict-text">고스트 오브는 야간 투시 영상에서 확인한다. 도트 증거 확인에도 야간 투시가 유용하다. 팬텀의 경우 발현·사진·영상 특성을 함께 관찰할 수 있다.</p>
<div class="dict-section-title">6. 자주 하는 오해와 주의사항</div><p class="dict-text">눈송이·먼지·환경 효과를 고스트 오브로 오인하지 않는다. 유령이 발현하면 영상 간섭으로 오브가 사라진 것처럼 보일 수 있다. 설치가 유효해 보여도 주변 물체 때문에 카메라가 넘어질 수 있다.</p>
<div class="dict-section-title">7. 자료 출처 및 검증 범위</div><p class="dict-text">장비별 기본 작동·티어 기능·해금 정보는 아래 문서들을 기준으로 정리했습니다. 출처에서 명시하지 않은 수치나 실험값은 임의로 보충하지 않았으며, 게임 업데이트에 따라 달라질 수 있습니다.</p>
<ul style="padding-left:20px;margin-bottom:10px;"><li><a href="https://phasmophobia.fandom.com/wiki/Video_Camera" target="_blank" rel="noopener noreferrer">Phasmophobia Wiki · 장비 상세 문서</a></li><li><a href="https://phasmophobia.fandom.com/wiki/Ghost_Orb" target="_blank" rel="noopener noreferrer">Ghost Orb Evidence</a></li><li><a href="https://kineticgames.co.uk/" target="_blank" rel="noopener noreferrer">Kinetic Games · 공식 개발사 자료</a></li></ul>
<p class="dict-text" style="font-size:.82rem;color:var(--text-secondary);">※ 커뮤니티 위키·실험자료를 포함하며, 공식 개발팀이 공개하지 않은 상세 수치는 공식 확정값으로 취급하지 않습니다.</p>`
    },
    {
        name: "손전등",
        category: "생존 / 시야 확보",
        t1: "Tier 1: 낮은 광량 / 좁은 빔 / 전자기기",
        t2: "Tier 2: 중간 광량 / 좁은 빔 / 전자기기",
        t3: "Tier 3: 높은 광량 / 넓은 빔 / 전자기기",
        isDetailed: true,
        detailedHtml: `<div class="dict-section-title">1. 장비 기본 정보 및 해금</div>
<div style="overflow-x:auto;margin-bottom:12px;"><table style="width:100%;border-collapse:collapse;font-size:.88rem;text-align:left;"><thead><tr style="border-bottom:1.5px solid var(--accent-vibrant);color:var(--accent-light);"><th style="padding:7px;">항목</th><th style="padding:7px;">Tier I</th><th style="padding:7px;">Tier II</th><th style="padding:7px;">Tier III</th></tr></thead><tbody>
<tr><td style="padding:7px;font-weight:700;">기능/성능</td><td style="padding:7px;">Tier 1: 낮은 광량 / 좁은 빔 / 전자기기</td><td style="padding:7px;">Tier 2: 중간 광량 / 좁은 빔 / 전자기기</td><td style="padding:7px;">Tier 3: 높은 광량 / 넓은 빔 / 전자기기</td></tr>
<tr><td style="padding:7px;font-weight:700;">해금</td><td style="padding:7px;">기본 장비</td><td style="padding:7px;">18레벨 / $3,000</td><td style="padding:7px;">34레벨 / $3,000</td></tr></tbody></table></div>
<p class="dict-text"><strong>구매 정보:</strong> 가격 $30 · 계약당 최대 4개. 업그레이드 비용과 해금 조건은 게임 상점 기준이며 패치에 따라 바뀔 수 있습니다.</p>
<div class="dict-section-title">2. 기본 사용법</div><p class="dict-text">T1은 낮은 광량·좁은 빔, T2는 중간 광량, T3는 높은 광량·넓은 빔을 제공한다.</p>
<div class="dict-section-title">3. 작동 원리 및 세부 메커니즘</div><p class="dict-text">손전등은 시야 확보용 전자기기다. 왼손에 들며 오른손이 비어 있으면 내려놓을 수 있다. 오른손에 장비를 들고 있을 때는 특수 키로 켜고 끈다.</p>
<div class="dict-section-title">4. 유령별 상호작용 및 특수 판별</div><p class="dict-text">사냥 중 같은 층에서 유령이 10m 안에 있으면 손전등이 빠르게 깜빡일 수 있고, 라주는 더 먼 거리에서 전자기기를 간섭한다. 켜진 손전등을 유령 가까이 들면 전자기기 감지로 유령을 유인할 수 있다.</p>
<div class="dict-section-title">5. 실전 운용 및 효율적인 사용법</div><p class="dict-text">여분 손전등을 어두운 구역에 내려놓으면 퓨즈박스 상태와 관계없이 보조 조명을 만들 수 있다. 사냥 전에는 불필요한 전자기기를 끄고, 안전한 위치에서 빛을 활용한다.</p>
<div class="dict-section-title">6. 자주 하는 오해와 주의사항</div><p class="dict-text">깜빡임은 유령 종류를 단독 판별하는 증거가 아니다. 사냥 중 켜진 손전등을 유령에게 가까이 들고 있으면 위치를 노출할 수 있다.</p>
<div class="dict-section-title">7. 자료 출처 및 검증 범위</div><p class="dict-text">장비별 기본 작동·티어 기능·해금 정보는 아래 문서들을 기준으로 정리했습니다. 출처에서 명시하지 않은 수치나 실험값은 임의로 보충하지 않았으며, 게임 업데이트에 따라 달라질 수 있습니다.</p>
<ul style="padding-left:20px;margin-bottom:10px;"><li><a href="https://phasmophobia.fandom.com/wiki/Flashlight" target="_blank" rel="noopener noreferrer">Phasmophobia Wiki · 장비 상세 문서</a></li><li><a href="https://tybayn.github.io/phasmo-cheat-sheet/" target="_blank" rel="noopener noreferrer">Zero-Network Cheat Sheet</a></li><li><a href="https://kineticgames.co.uk/" target="_blank" rel="noopener noreferrer">Kinetic Games · 공식 개발사 자료</a></li></ul>
<p class="dict-text" style="font-size:.82rem;color:var(--text-secondary);">※ 커뮤니티 위키·실험자료를 포함하며, 공식 개발팀이 공개하지 않은 상세 수치는 공식 확정값으로 취급하지 않습니다.</p>`
    },
    {
        name: "십자가",
        category: "방어 / 안전",
        t1: "Tier 1: 3m / 1회 방어",
        t2: "Tier 2: 4m / 2회 방어",
        t3: "Tier 3: 5m / 2회 방어 + 미사용 상태에서 저주받은 사냥 1회 방어 가능",
        isDetailed: true,
        detailedHtml: `<div class="dict-section-title">1. 장비 기본 정보 및 해금</div>
<div style="overflow-x:auto;margin-bottom:12px;"><table style="width:100%;border-collapse:collapse;font-size:.88rem;text-align:left;"><thead><tr style="border-bottom:1.5px solid var(--accent-vibrant);color:var(--accent-light);"><th style="padding:7px;">항목</th><th style="padding:7px;">Tier I</th><th style="padding:7px;">Tier II</th><th style="padding:7px;">Tier III</th></tr></thead><tbody>
<tr><td style="padding:7px;font-weight:700;">기능/성능</td><td style="padding:7px;">Tier 1: 3m / 1회 방어</td><td style="padding:7px;">Tier 2: 4m / 2회 방어</td><td style="padding:7px;">Tier 3: 5m / 2회 방어 + 미사용 상태에서 저주받은 사냥 1회 방어 가능</td></tr>
<tr><td style="padding:7px;font-weight:700;">해금</td><td style="padding:7px;">7레벨</td><td style="padding:7px;">34레벨 / $4,000</td><td style="padding:7px;">80레벨 / $20,000</td></tr></tbody></table></div>
<p class="dict-text"><strong>구매 정보:</strong> 가격 $30 · 계약당 최대 2개. 업그레이드 비용과 해금 조건은 게임 상점 기준이며 패치에 따라 바뀔 수 있습니다.</p>
<div class="dict-section-title">2. 기본 사용법</div><p class="dict-text">T1은 반경 3m·1회, T2는 4m·2회, T3는 5m·2회 차단한다.</p>
<div class="dict-section-title">3. 작동 원리 및 세부 메커니즘</div><p class="dict-text">유령이 사냥을 시작하려는 순간 십자가 범위 안에 있으면 사냥 시도가 차단되고 충전이 소모된다. 유령의 발과 머리 위치가 모두 범위 안에 들어와야 한다. 차단 성공 시 EMF 2가 발생하고 유령은 선호 방으로 돌아간다.</p>
<div class="dict-section-title">4. 유령별 상호작용 및 특수 판별</div><p class="dict-text">데몬은 범위가 50% 증가해 T1 4.5m·T2 6m·T3 7.5m다. 갈루는 상태에 따라 범위가 달라진다. 일반 사냥 차단 후 다음 사냥 시도까지 최소 25초, 데몬은 20초 대기한다. 미사용 T3는 저주받은 사냥을 막을 수 있지만 두 충전을 모두 소모한다.</p>
<div class="dict-section-title">5. 실전 운용 및 효율적인 사용법</div><p class="dict-text">유령이 자주 머무는 방과 문턱·복도에 범위가 겹치도록 놓는다. 차단된 위치를 통해 유령의 사냥 시도 지점을 좁힐 수 있다.</p>
<div class="dict-section-title">6. 자주 하는 오해와 주의사항</div><p class="dict-text">이미 시작된 사냥을 중단시키지 못한다. 일반 십자가는 저주받은 사냥을 막지 못한다. 벽은 범위를 막지 않지만 층이 다르면 차단하지 못한다.</p>
<div class="dict-section-title">7. 자료 출처 및 검증 범위</div><p class="dict-text">장비별 기본 작동·티어 기능·해금 정보는 아래 문서들을 기준으로 정리했습니다. 출처에서 명시하지 않은 수치나 실험값은 임의로 보충하지 않았으며, 게임 업데이트에 따라 달라질 수 있습니다.</p>
<ul style="padding-left:20px;margin-bottom:10px;"><li><a href="https://phasmophobia.fandom.com/wiki/Crucifix" target="_blank" rel="noopener noreferrer">Phasmophobia Wiki · 장비 상세 문서</a></li><li><a href="https://phasmophobia.fandom.com/wiki/Hunt" target="_blank" rel="noopener noreferrer">Hunt Mechanics</a></li><li><a href="https://kineticgames.co.uk/" target="_blank" rel="noopener noreferrer">Kinetic Games · 공식 개발사 자료</a></li></ul>
<p class="dict-text" style="font-size:.82rem;color:var(--text-secondary);">※ 커뮤니티 위키·실험자료를 포함하며, 공식 개발팀이 공개하지 않은 상세 수치는 공식 확정값으로 취급하지 않습니다.</p>`
    },
    {
        name: "정화향초",
        category: "방어 / 안전 / 은신",
        t1: "Tier 1: 3m / 연소 5초 / 사냥 중 실명 5초",
        t2: "Tier 2: 4m / 연소 6초 / 실명 5초 + 5초 동안 속도 50%",
        t3: "Tier 3: 5m / 연소 7초 / 실명 5초 + 5초 동안 이동 정지",
        isDetailed: true,
        detailedHtml: `<div class="dict-section-title">1. 장비 기본 정보 및 해금</div>
<div style="overflow-x:auto;margin-bottom:12px;"><table style="width:100%;border-collapse:collapse;font-size:.88rem;text-align:left;"><thead><tr style="border-bottom:1.5px solid var(--accent-vibrant);color:var(--accent-light);"><th style="padding:7px;">항목</th><th style="padding:7px;">Tier I</th><th style="padding:7px;">Tier II</th><th style="padding:7px;">Tier III</th></tr></thead><tbody>
<tr><td style="padding:7px;font-weight:700;">기능/성능</td><td style="padding:7px;">Tier 1: 3m / 연소 5초 / 사냥 중 실명 5초</td><td style="padding:7px;">Tier 2: 4m / 연소 6초 / 실명 5초 + 5초 동안 속도 50%</td><td style="padding:7px;">Tier 3: 5m / 연소 7초 / 실명 5초 + 5초 동안 이동 정지</td></tr>
<tr><td style="padding:7px;font-weight:700;">해금</td><td style="padding:7px;">14레벨</td><td style="padding:7px;">37레벨 / $3,500</td><td style="padding:7px;">80레벨 / $15,000</td></tr></tbody></table></div>
<p class="dict-text"><strong>구매 정보:</strong> 가격 $15 · 계약당 최대 4개. 업그레이드 비용과 해금 조건은 게임 상점 기준이며 패치에 따라 바뀔 수 있습니다.</p>
<div class="dict-section-title">2. 기본 사용법</div><p class="dict-text">T1·T2·T3의 효과 반경은 3m·4m·5m, 연소 시간은 5초·6초·7초다.</p>
<div class="dict-section-title">3. 작동 원리 및 세부 메커니즘</div><p class="dict-text">점화 장비로 불을 붙인다. 유령이 범위 안에 있을 때 일반 정화 효과가 적용되면 데몬 60초, 스피릿 180초, 그 외 유령 90초 동안 자발적 사냥을 시작할 수 없다.</p>
<div class="dict-section-title">4. 유령별 상호작용 및 특수 판별</div><p class="dict-text">사냥 중 효과가 적용되면 유령은 5초 동안 무작위 방향으로 이동하며 플레이어를 감지·공격하지 못한다. T2는 해당 시간 동안 속도가 50%로 감소하고 T3는 이동이 정지한다. 유레이는 정화 후 선호 방으로 돌아가 90초간 방 밖으로 로밍하지 못할 수 있다.</p>
<div class="dict-section-title">5. 실전 운용 및 효율적인 사용법</div><p class="dict-text">사냥 중에는 유령이 가까이 왔을 때 사용해 효과 적용을 노리고, 5초 동안 도주 경로를 확보한다. 일반 정화는 유령이 실제 반경 안에 있을 때 적용하는 것이 중요하다.</p>
<div class="dict-section-title">6. 자주 하는 오해와 주의사항</div><p class="dict-text">향초는 이미 시작된 사냥을 끝내지 않으며 저주받은 사냥 시작도 막지 못한다. 계단 위 유령은 일반 정화가 적용되지 않을 수 있지만 사냥 중 실명 효과는 적용된다.</p>
<div class="dict-section-title">7. 자료 출처 및 검증 범위</div><p class="dict-text">장비별 기본 작동·티어 기능·해금 정보는 아래 문서들을 기준으로 정리했습니다. 출처에서 명시하지 않은 수치나 실험값은 임의로 보충하지 않았으며, 게임 업데이트에 따라 달라질 수 있습니다.</p>
<ul style="padding-left:20px;margin-bottom:10px;"><li><a href="https://phasmophobia.fandom.com/wiki/Incense" target="_blank" rel="noopener noreferrer">Phasmophobia Wiki · 장비 상세 문서</a></li><li><a href="https://tybayn.github.io/phasmo-cheat-sheet/" target="_blank" rel="noopener noreferrer">Zero-Network Cheat Sheet</a></li><li><a href="https://kineticgames.co.uk/" target="_blank" rel="noopener noreferrer">Kinetic Games · 공식 개발사 자료</a></li></ul>
<p class="dict-text" style="font-size:.82rem;color:var(--text-secondary);">※ 커뮤니티 위키·실험자료를 포함하며, 공식 개발팀이 공개하지 않은 상세 수치는 공식 확정값으로 취급하지 않습니다.</p>`
    },
    {
        name: "양초",
        category: "정신력 보존 / 조명",
        t1: "Tier 1: 2m 효과 범위 / 5분 / 정신력 감소 33% 완화",
        t2: "Tier 2: 2m / 10분 / 50% 완화 / 놓아둔 상태에서도 효과",
        t3: "Tier 3: 2m / 계약 내내 유지 / 66% 완화 / 방수",
        isDetailed: true,
        detailedHtml: `<div class="dict-section-title">1. 장비 기본 정보 및 해금</div>
<div style="overflow-x:auto;margin-bottom:12px;"><table style="width:100%;border-collapse:collapse;font-size:.88rem;text-align:left;"><thead><tr style="border-bottom:1.5px solid var(--accent-vibrant);color:var(--accent-light);"><th style="padding:7px;">항목</th><th style="padding:7px;">Tier I</th><th style="padding:7px;">Tier II</th><th style="padding:7px;">Tier III</th></tr></thead><tbody>
<tr><td style="padding:7px;font-weight:700;">기능/성능</td><td style="padding:7px;">Tier 1: 2m 효과 범위 / 5분 / 정신력 감소 33% 완화</td><td style="padding:7px;">Tier 2: 2m / 10분 / 50% 완화 / 놓아둔 상태에서도 효과</td><td style="padding:7px;">Tier 3: 2m / 계약 내내 유지 / 66% 완화 / 방수</td></tr>
<tr><td style="padding:7px;font-weight:700;">해금</td><td style="padding:7px;">12레벨</td><td style="padding:7px;">37레벨 / $3,000</td><td style="padding:7px;">75레벨 / $10,000</td></tr></tbody></table></div>
<p class="dict-text"><strong>구매 정보:</strong> 가격 $15 · 계약당 최대 4개. 업그레이드 비용과 해금 조건은 게임 상점 기준이며 패치에 따라 바뀔 수 있습니다.</p>
<div class="dict-section-title">2. 기본 사용법</div><p class="dict-text">불이 켜진 양초 2m 이내에서 어둠으로 인한 수동 정신력 감소를 완화한다. 기존 장비 데이터의 티어 지속 시간·완화율은 T1 5분/33%, T2 10분/50%, T3 계약 종료까지/66%다.</p>
<div class="dict-section-title">3. 작동 원리 및 세부 메커니즘</div><p class="dict-text">점화 장비로 불을 붙여 손에 들거나 표면에 놓는다. 양초 효과는 어둠으로 인한 수동 정신력 감소에만 적용되며 유령 이벤트나 플레이어 사망 등 다른 정신력 손실은 막지 않는다.</p>
<div class="dict-section-title">4. 유령별 상호작용 및 특수 판별</div><p class="dict-text">유령은 5m 이내에서 일정 확률로 불을 끌 수 있으며 꺼질 때 EMF 2가 발생할 수 있다. 첫 점화 뒤 30초, 이후 20~80초의 대기 시간이 보고되어 있다. 온료는 불꽃을 이용한 사냥 방지 메커니즘으로 이 대기 시간을 우회할 수 있다.</p>
<div class="dict-section-title">5. 실전 운용 및 효율적인 사용법</div><p class="dict-text">고스트룸 주변과 안전한 대기 지점에 놓아 정신력 소모를 줄인다. 대형 맵에서는 출입구·퓨즈박스·고스트룸을 잇는 길 안내 표식으로 쓸 수 있다. 양초는 비전자기기 조명이다.</p>
<div class="dict-section-title">6. 자주 하는 오해와 주의사항</div><p class="dict-text">양초는 정신력 감소 전체를 막지 않는다. T2의 여러 심지는 온료 판정에서 여러 개의 불꽃으로 계산되지 않는다. 유령이 양초를 끄는 행동만으로 온료를 확정하지 않는다.</p>
<div class="dict-section-title">7. 자료 출처 및 검증 범위</div><p class="dict-text">장비별 기본 작동·티어 기능·해금 정보는 아래 문서들을 기준으로 정리했습니다. 출처에서 명시하지 않은 수치나 실험값은 임의로 보충하지 않았으며, 게임 업데이트에 따라 달라질 수 있습니다.</p>
<ul style="padding-left:20px;margin-bottom:10px;"><li><a href="https://phasmophobia.fandom.com/wiki/Firelight" target="_blank" rel="noopener noreferrer">Phasmophobia Wiki · 장비 상세 문서</a></li><li><a href="https://phasmophobia.fandom.com/wiki/Onryo" target="_blank" rel="noopener noreferrer">Onryo</a></li><li><a href="https://kineticgames.co.uk/" target="_blank" rel="noopener noreferrer">Kinetic Games · 공식 개발사 자료</a></li></ul>
<p class="dict-text" style="font-size:.82rem;color:var(--text-secondary);">※ 커뮤니티 위키·실험자료를 포함하며, 공식 개발팀이 공개하지 않은 상세 수치는 공식 확정값으로 취급하지 않습니다.</p>`
    },
    {
        name: "라이터",
        category: "도구 / 라이터",
        t1: "Tier 1: 성냥 10개 / 한 개당 10초 / 총 100초",
        t2: "Tier 2: 총 5분 / 가스 라이터",
        t3: "Tier 3: 총 10분 / 방수 / 더 큰 불빛",
        isDetailed: true,
        detailedHtml: `<div class="dict-section-title">1. 장비 기본 정보 및 해금</div>
<div style="overflow-x:auto;margin-bottom:12px;"><table style="width:100%;border-collapse:collapse;font-size:.88rem;text-align:left;"><thead><tr style="border-bottom:1.5px solid var(--accent-vibrant);color:var(--accent-light);"><th style="padding:7px;">항목</th><th style="padding:7px;">Tier I</th><th style="padding:7px;">Tier II</th><th style="padding:7px;">Tier III</th></tr></thead><tbody>
<tr><td style="padding:7px;font-weight:700;">기능/성능</td><td style="padding:7px;">Tier 1: 성냥 10개 / 한 개당 10초 / 총 100초</td><td style="padding:7px;">Tier 2: 총 5분 / 가스 라이터</td><td style="padding:7px;">Tier 3: 총 10분 / 방수 / 더 큰 불빛</td></tr>
<tr><td style="padding:7px;font-weight:700;">해금</td><td style="padding:7px;">12레벨</td><td style="padding:7px;">37레벨 / $500</td><td style="padding:7px;">52레벨 / $750</td></tr></tbody></table></div>
<p class="dict-text"><strong>구매 정보:</strong> 가격 $10 · 계약당 최대 4개. 업그레이드 비용과 해금 조건은 게임 상점 기준이며 패치에 따라 바뀔 수 있습니다.</p>
<div class="dict-section-title">2. 기본 사용법</div><p class="dict-text">T1은 10초 성냥 10개로 총 100초, T2는 총 5분, T3는 총 10분 사용할 수 있다.</p>
<div class="dict-section-title">3. 작동 원리 및 세부 메커니즘</div><p class="dict-text">향초·양초 등 불을 붙이는 점화 도구다. 전용 인벤토리 슬롯을 사용하므로 다른 장비 3개를 함께 휴대할 수 있다. 손에 든 점화 대상은 라이터를 보조 슬롯에 둔 상태에서도 점화할 수 있다.</p>
<div class="dict-section-title">4. 유령별 상호작용 및 특수 판별</div><p class="dict-text">보조 슬롯 라이터로 향초·양초를 점화하면 T1은 성냥 1개, T2·T3는 연료 15초가 소모된다. T1·T2는 폭우에 노출되면 꺼질 수 있으며 T3는 방수다. 유령은 켜진 라이터를 5m 이내에서 끌 수 있다.</p>
<div class="dict-section-title">5. 실전 운용 및 효율적인 사용법</div><p class="dict-text">T1은 성냥을 아껴 쓰고, 폭우 맵에서는 지붕 아래나 실내에서 점화한다. T3는 야외에서도 안정적으로 사용한다.</p>
<div class="dict-section-title">6. 자주 하는 오해와 주의사항</div><p class="dict-text">T1·T2는 소모품으로 사용 후 재구매가 필요하다. 라이터가 켜져 있어도 유령에 의해 꺼질 수 있고, 온료의 불꽃 관련 메커니즘과 일반 유령의 소등을 구분해야 한다.</p>
<div class="dict-section-title">7. 자료 출처 및 검증 범위</div><p class="dict-text">장비별 기본 작동·티어 기능·해금 정보는 아래 문서들을 기준으로 정리했습니다. 출처에서 명시하지 않은 수치나 실험값은 임의로 보충하지 않았으며, 게임 업데이트에 따라 달라질 수 있습니다.</p>
<ul style="padding-left:20px;margin-bottom:10px;"><li><a href="https://phasmophobia.fandom.com/wiki/Igniter" target="_blank" rel="noopener noreferrer">Phasmophobia Wiki · 장비 상세 문서</a></li><li><a href="https://tybayn.github.io/phasmo-cheat-sheet/" target="_blank" rel="noopener noreferrer">Zero-Network Cheat Sheet</a></li><li><a href="https://kineticgames.co.uk/" target="_blank" rel="noopener noreferrer">Kinetic Games · 공식 개발사 자료</a></li></ul>
<p class="dict-text" style="font-size:.82rem;color:var(--text-secondary);">※ 커뮤니티 위키·실험자료를 포함하며, 공식 개발팀이 공개하지 않은 상세 수치는 공식 확정값으로 취급하지 않습니다.</p>`
    },
    {
        name: "소금",
        category: "증거 보조 / 동선 추적",
        t1: "Tier 1: 2회 / 작은 소금 더미",
        t2: "Tier 2: 3회 / 긴 소금 줄",
        t3: "Tier 3: 3회 / 긴 검은 소금 / 사냥 중 2초 감속",
        isDetailed: true,
        detailedHtml: `<div class="dict-section-title">1. 장비 기본 정보 및 해금</div>
<div style="overflow-x:auto;margin-bottom:12px;"><table style="width:100%;border-collapse:collapse;font-size:.88rem;text-align:left;"><thead><tr style="border-bottom:1.5px solid var(--accent-vibrant);color:var(--accent-light);"><th style="padding:7px;">항목</th><th style="padding:7px;">Tier I</th><th style="padding:7px;">Tier II</th><th style="padding:7px;">Tier III</th></tr></thead><tbody>
<tr><td style="padding:7px;font-weight:700;">기능/성능</td><td style="padding:7px;">Tier 1: 2회 / 작은 소금 더미</td><td style="padding:7px;">Tier 2: 3회 / 긴 소금 줄</td><td style="padding:7px;">Tier 3: 3회 / 긴 검은 소금 / 사냥 중 2초 감속</td></tr>
<tr><td style="padding:7px;font-weight:700;">해금</td><td style="padding:7px;">8레벨</td><td style="padding:7px;">39레벨 / $2,500</td><td style="padding:7px;">65레벨 / $5,000</td></tr></tbody></table></div>
<p class="dict-text"><strong>구매 정보:</strong> 가격 $15 · 계약당 최대 3개. 업그레이드 비용과 해금 조건은 게임 상점 기준이며 패치에 따라 바뀔 수 있습니다.</p>
<div class="dict-section-title">2. 기본 사용법</div><p class="dict-text">T1은 2회, T2·T3는 3회 사용할 수 있다. T1은 작은 원형, T2는 긴 분홍색, T3는 긴 검은색 소금 더미를 만든다.</p>
<div class="dict-section-title">3. 작동 원리 및 세부 메커니즘</div><p class="dict-text">유령이 지나갈 문턱·복도·방 사이에 뿌려 이동 경로를 추적한다. 유령이 밟으면 더미가 패이고, UV 증거 유령은 잠시 발자국을 남길 수 있다. 최대 3통으로 총 6~9개 더미를 만들 수 있다.</p>
<div class="dict-section-title">4. 유령별 상호작용 및 특수 판별</div><p class="dict-text">T3 검은 소금은 사냥 중 밟은 유령의 속도를 2초 동안 50% 낮춘다. 약화 상태 갈루는 3초다. 사냥 외 상황에서는 유령이 잠시 되돌아가게 하는 효과가 있다. 레이스와 분노 상태 갈루는 소금을 무시한다.</p>
<div class="dict-section-title">5. 실전 운용 및 효율적인 사용법</div><p class="dict-text">넓은 복도 모서리와 방 출입구에 배치하면 밟을 가능성이 커진다. 사냥 중 T3 감속을 활용하려면 유령이 지나갈 경로에 미리 깔아 둔다.</p>
<div class="dict-section-title">6. 자주 하는 오해와 주의사항</div><p class="dict-text">소금 더미를 밟았다는 것만으로 UV 증거를 확정할 수 없다. 발자국은 UV 증거 유령에게서만 확인된다. 레이스가 밟지 않는 현상은 판별 단서지만 동선과 설치 위치를 먼저 확인한다.</p>
<div class="dict-section-title">7. 자료 출처 및 검증 범위</div><p class="dict-text">장비별 기본 작동·티어 기능·해금 정보는 아래 문서들을 기준으로 정리했습니다. 출처에서 명시하지 않은 수치나 실험값은 임의로 보충하지 않았으며, 게임 업데이트에 따라 달라질 수 있습니다.</p>
<ul style="padding-left:20px;margin-bottom:10px;"><li><a href="https://phasmophobia.fandom.com/wiki/Salt" target="_blank" rel="noopener noreferrer">Phasmophobia Wiki · 장비 상세 문서</a></li><li><a href="https://phasmophobia.fandom.com/wiki/Ultraviolet#Footprints" target="_blank" rel="noopener noreferrer">UV Footprints</a></li><li><a href="https://kineticgames.co.uk/" target="_blank" rel="noopener noreferrer">Kinetic Games · 공식 개발사 자료</a></li></ul>
<p class="dict-text" style="font-size:.82rem;color:var(--text-secondary);">※ 커뮤니티 위키·실험자료를 포함하며, 공식 개발팀이 공개하지 않은 상세 수치는 공식 확정값으로 취급하지 않습니다.</p>`
    },
    {
        name: "정신력 약",
        category: "생존 / 정신력 회복",
        t1: "Tier 1: 정신력 회복량은 난이도에 따라 동일 / 회복 시간 20초",
        t2: "Tier 2: 동일 회복량 / 회복 시간 10초",
        t3: "Tier 3: 동일 회복량 / 회복 10초 + 10초 동안 무한 달리기",
        isDetailed: true,
        detailedHtml: `<div class="dict-section-title">1. 장비 기본 정보 및 해금</div>
<div style="overflow-x:auto;margin-bottom:12px;"><table style="width:100%;border-collapse:collapse;font-size:.88rem;text-align:left;"><thead><tr style="border-bottom:1.5px solid var(--accent-vibrant);color:var(--accent-light);"><th style="padding:7px;">항목</th><th style="padding:7px;">Tier I</th><th style="padding:7px;">Tier II</th><th style="padding:7px;">Tier III</th></tr></thead><tbody>
<tr><td style="padding:7px;font-weight:700;">기능/성능</td><td style="padding:7px;">Tier 1: 정신력 회복량은 난이도에 따라 동일 / 회복 시간 20초</td><td style="padding:7px;">Tier 2: 동일 회복량 / 회복 시간 10초</td><td style="padding:7px;">Tier 3: 동일 회복량 / 회복 10초 + 10초 동안 무한 달리기</td></tr>
<tr><td style="padding:7px;font-weight:700;">해금</td><td style="padding:7px;">14레벨</td><td style="padding:7px;">39레벨 / $2,000</td><td style="padding:7px;">75레벨 / $5,000</td></tr></tbody></table></div>
<p class="dict-text"><strong>구매 정보:</strong> 가격 $20 · 계약당 최대 4개. 업그레이드 비용과 해금 조건은 게임 상점 기준이며 패치에 따라 바뀔 수 있습니다.</p>
<div class="dict-section-title">2. 기본 사용법</div><p class="dict-text">T1은 20초, T2·T3는 10초에 걸쳐 회복한다. 회복 총량은 난이도에 따라 아마추어 40%, 중급 35%, 프로 30%, 악몽 25%, 인세인 20%다.</p>
<div class="dict-section-title">3. 작동 원리 및 세부 메커니즘</div><p class="dict-text">정신력을 회복해 팀 평균 정신력을 높이고 사냥 위험을 늦춘다. 정신력이 95%를 초과하면 복용할 수 없으며 복용하면 손에서 떨어져 소비된다. 사용자 지정 난이도는 설정된 회복량을 따른다.</p>
<div class="dict-section-title">4. 유령별 상호작용 및 특수 판별</div><p class="dict-text">T3는 복용 후 10초간 스태미나 소모 없이 달릴 수 있다. 회복량은 티어가 아니라 난이도에 의해 결정되며, T1은 천천히 T2·T3는 빠르게 회복한다.</p>
<div class="dict-section-title">5. 실전 운용 및 효율적인 사용법</div><p class="dict-text">팀 평균 정신력을 기준으로 사냥 임계치보다 높게 유지하도록 분배한다. 마지막 생존자가 복용하면 팀 평균을 더 크게 올릴 수 있다. T3는 사냥 중 도주·거리 벌리기에도 활용할 수 있다.</p>
<div class="dict-section-title">6. 자주 하는 오해와 주의사항</div><p class="dict-text">T3의 무한 달리기는 10초이며 영구 효과가 아니다. 복용 시 회복이 즉시 전부 적용되는 것이 아니라 일정 시간에 걸쳐 진행된다.</p>
<div class="dict-section-title">7. 자료 출처 및 검증 범위</div><p class="dict-text">장비별 기본 작동·티어 기능·해금 정보는 아래 문서들을 기준으로 정리했습니다. 출처에서 명시하지 않은 수치나 실험값은 임의로 보충하지 않았으며, 게임 업데이트에 따라 달라질 수 있습니다.</p>
<ul style="padding-left:20px;margin-bottom:10px;"><li><a href="https://phasmophobia.fandom.com/wiki/Sanity_Medication" target="_blank" rel="noopener noreferrer">Phasmophobia Wiki · 장비 상세 문서</a></li><li><a href="https://tybayn.github.io/phasmo-cheat-sheet/" target="_blank" rel="noopener noreferrer">Zero-Network Cheat Sheet</a></li><li><a href="https://kineticgames.co.uk/" target="_blank" rel="noopener noreferrer">Kinetic Games · 공식 개발사 자료</a></li></ul>
<p class="dict-text" style="font-size:.82rem;color:var(--text-secondary);">※ 커뮤니티 위키·실험자료를 포함하며, 공식 개발팀이 공개하지 않은 상세 수치는 공식 확정값으로 취급하지 않습니다.</p>`
    },
    {
        name: "카메라",
        category: "정보 수집 / 보상 획득",
        t1: "Tier 1: 사진 간 대기 3초",
        t2: "Tier 2: 2초 / 화면 표시 / 중간 간섭 저항",
        t3: "Tier 3: 1초 / 화면 표시 / 높은 간섭 저항",
        isDetailed: true,
        detailedHtml: `<div class="dict-section-title">1. 장비 기본 정보 및 해금</div>
<div style="overflow-x:auto;margin-bottom:12px;"><table style="width:100%;border-collapse:collapse;font-size:.88rem;text-align:left;"><thead><tr style="border-bottom:1.5px solid var(--accent-vibrant);color:var(--accent-light);"><th style="padding:7px;">항목</th><th style="padding:7px;">Tier I</th><th style="padding:7px;">Tier II</th><th style="padding:7px;">Tier III</th></tr></thead><tbody>
<tr><td style="padding:7px;font-weight:700;">기능/성능</td><td style="padding:7px;">Tier 1: 사진 간 대기 3초</td><td style="padding:7px;">Tier 2: 2초 / 화면 표시 / 중간 간섭 저항</td><td style="padding:7px;">Tier 3: 1초 / 화면 표시 / 높은 간섭 저항</td></tr>
<tr><td style="padding:7px;font-weight:700;">해금</td><td style="padding:7px;">2레벨</td><td style="padding:7px;">23레벨 / $3,000</td><td style="padding:7px;">55레벨 / $5,000</td></tr></tbody></table></div>
<p class="dict-text"><strong>구매 정보:</strong> 가격 $40 · 계약당 최대 3개. 업그레이드 비용과 해금 조건은 게임 상점 기준이며 패치에 따라 바뀔 수 있습니다.</p>
<div class="dict-section-title">2. 기본 사용법</div><p class="dict-text">T1은 사진 간 3초, T2는 2초, T3는 1초의 촬영 대기 시간이 있다. T2·T3는 화면에 유효 대상 프레임을 표시한다.</p>
<div class="dict-section-title">3. 작동 원리 및 세부 메커니즘</div><p class="dict-text">트럭 밖에서 들면 자동으로 켜진다. 유효 대상이 프레임 안의 일정 거리 내에 들어오면 T1은 표시등, T2·T3는 화면 프레임으로 촬영 가능 여부를 알려준다. 카메라 자체 촬영 횟수는 제한이 없지만 팀 저널 사진 슬롯은 5개다.</p>
<div class="dict-section-title">4. 유령별 상호작용 및 특수 판별</div><p class="dict-text">유령 발현·사냥 중에는 화면과 촬영 이미지에 간섭이 생길 수 있다. T2·T3는 사냥 중 유령과 같은 층에서 가까우면 전자기기처럼 유령을 유인할 수 있고, T1은 사진을 찍는 순간에 유인 판정이 발생한다.</p>
<div class="dict-section-title">5. 실전 운용 및 효율적인 사용법</div><p class="dict-text">유효 대상 표시를 확인한 뒤 촬영하고, 뼈·상호작용·저주 물품·유령 등 다양한 고유 대상을 기록한다. 같은 대상을 반복 촬영하면 보상이 줄어들므로 저널의 Unique/Duplicate 표시를 확인한다.</p>
<div class="dict-section-title">6. 자주 하는 오해와 주의사항</div><p class="dict-text">사진을 찍었다고 모두 유효 사진으로 분류되는 것은 아니다. 팀 사진 슬롯 5개가 가득 차면 이후 촬영은 보상·목표에 반영되지 않을 수 있다.</p>
<div class="dict-section-title">7. 자료 출처 및 검증 범위</div><p class="dict-text">장비별 기본 작동·티어 기능·해금 정보는 아래 문서들을 기준으로 정리했습니다. 출처에서 명시하지 않은 수치나 실험값은 임의로 보충하지 않았으며, 게임 업데이트에 따라 달라질 수 있습니다.</p>
<ul style="padding-left:20px;margin-bottom:10px;"><li><a href="https://phasmophobia.fandom.com/wiki/Photo_Camera" target="_blank" rel="noopener noreferrer">Phasmophobia Wiki · 장비 상세 문서</a></li><li><a href="https://tybayn.github.io/phasmo-cheat-sheet/" target="_blank" rel="noopener noreferrer">Zero-Network Cheat Sheet</a></li><li><a href="https://kineticgames.co.uk/" target="_blank" rel="noopener noreferrer">Kinetic Games · 공식 개발사 자료</a></li></ul>
<p class="dict-text" style="font-size:.82rem;color:var(--text-secondary);">※ 커뮤니티 위키·실험자료를 포함하며, 공식 개발팀이 공개하지 않은 상세 수치는 공식 확정값으로 취급하지 않습니다.</p>`
    },
    {
        name: "마이크로폰",
        category: "정보 수집 / 대형 맵 탐색",
        t1: "Tier 1: 20m / 넓은 방향성 / 같은 층",
        t2: "Tier 2: 30m / 넓은 방향성 / 소리 크기 표시",
        t3: "Tier 3: 30m / 거리·방향 표시 / 위·아래층 소리 감지",
        isDetailed: true,
        detailedHtml: `<div class="dict-section-title">1. 장비 기본 정보 및 해금</div>
<div style="overflow-x:auto;margin-bottom:12px;"><table style="width:100%;border-collapse:collapse;font-size:.88rem;text-align:left;"><thead><tr style="border-bottom:1.5px solid var(--accent-vibrant);color:var(--accent-light);"><th style="padding:7px;">항목</th><th style="padding:7px;">Tier I</th><th style="padding:7px;">Tier II</th><th style="padding:7px;">Tier III</th></tr></thead><tbody>
<tr><td style="padding:7px;font-weight:700;">기능/성능</td><td style="padding:7px;">Tier 1: 20m / 넓은 방향성 / 같은 층</td><td style="padding:7px;">Tier 2: 30m / 넓은 방향성 / 소리 크기 표시</td><td style="padding:7px;">Tier 3: 30m / 거리·방향 표시 / 위·아래층 소리 감지</td></tr>
<tr><td style="padding:7px;font-weight:700;">해금</td><td style="padding:7px;">5레벨</td><td style="padding:7px;">32레벨 / $3,000</td><td style="padding:7px;">70레벨 / $5,000</td></tr></tbody></table></div>
<p class="dict-text"><strong>구매 정보:</strong> 가격 $50 · 계약당 최대 2개. 업그레이드 비용과 해금 조건은 게임 상점 기준이며 패치에 따라 바뀔 수 있습니다.</p>
<div class="dict-section-title">2. 기본 사용법</div><p class="dict-text">T1은 전방 20m, T2·T3는 30m를 감지한다. 수평 110도 범위의 소리를 강조하며 T3는 한 층 위·아래 소리도 감지한다.</p>
<div class="dict-section-title">3. 작동 원리 및 세부 메커니즘</div><p class="dict-text">건물 안에서 전원을 켜고 정면을 향해 스캔한다. 유령의 초자연적 소리뿐 아니라 플레이어·장비·환경 소리도 증폭하므로 출처를 구분한다. T2 화면의 합계는 모든 감지 소리의 총합이며 Min/Peak는 가장 작은·큰 개별 소리다. T3는 소리별 위치와 음량을 소나로 표시한다.</p>
<div class="dict-section-title">4. 유령별 상호작용 및 특수 판별</div><p class="dict-text">마일링은 초자연적 소리를 더 자주 내는 경향이 있다. 밴시는 고유한 비명 소리를 낼 수 있고, 모로이는 초자연적 소리를 들은 플레이어에게 저주를 걸 수 있다.</p>
<div class="dict-section-title">5. 실전 운용 및 효율적인 사용법</div><p class="dict-text">대형 맵에서 구역별로 방향을 바꾸며 스캔한다. 여러 명이 다른 위치에서 사용하면 소리의 교차 방향으로 범위를 좁힐 수 있다. T3는 층간 소리 추적에 유리하다.</p>
<div class="dict-section-title">6. 자주 하는 오해와 주의사항</div><p class="dict-text">마이크로폰은 유령 소리 전용이 아니다. 팀원 발소리·문·장비·환경음도 잡힌다. T1·T2는 층간 소리를 탐지하지 못한다.</p>
<div class="dict-section-title">7. 자료 출처 및 검증 범위</div><p class="dict-text">장비별 기본 작동·티어 기능·해금 정보는 아래 문서들을 기준으로 정리했습니다. 출처에서 명시하지 않은 수치나 실험값은 임의로 보충하지 않았으며, 게임 업데이트에 따라 달라질 수 있습니다.</p>
<ul style="padding-left:20px;margin-bottom:10px;"><li><a href="https://phasmophobia.fandom.com/wiki/Parabolic_Microphone" target="_blank" rel="noopener noreferrer">Phasmophobia Wiki · 장비 상세 문서</a></li><li><a href="https://tybayn.github.io/phasmo-cheat-sheet/" target="_blank" rel="noopener noreferrer">Zero-Network Cheat Sheet</a></li><li><a href="https://kineticgames.co.uk/" target="_blank" rel="noopener noreferrer">Kinetic Games · 공식 개발사 자료</a></li></ul>
<p class="dict-text" style="font-size:.82rem;color:var(--text-secondary);">※ 커뮤니티 위키·실험자료를 포함하며, 공식 개발팀이 공개하지 않은 상세 수치는 공식 확정값으로 취급하지 않습니다.</p>`
    },
    {
        name: "모션 센서",
        category: "정보 수집 / 동선 감지",
        t1: "Tier 1: 직선형 감지 / 벽 또는 바닥 설치 / 빛 표시",
        t2: "Tier 2: 직선 + 좁은 원뿔형 / 소리 표시 추가",
        t3: "Tier 3: 1.5m 구형 감지 / 유령 전용 / 감지 방향 회전",
        isDetailed: true,
        detailedHtml: `<div class="dict-section-title">1. 장비 기본 정보 및 해금</div>
<div style="overflow-x:auto;margin-bottom:12px;"><table style="width:100%;border-collapse:collapse;font-size:.88rem;text-align:left;"><thead><tr style="border-bottom:1.5px solid var(--accent-vibrant);color:var(--accent-light);"><th style="padding:7px;">항목</th><th style="padding:7px;">Tier I</th><th style="padding:7px;">Tier II</th><th style="padding:7px;">Tier III</th></tr></thead><tbody>
<tr><td style="padding:7px;font-weight:700;">기능/성능</td><td style="padding:7px;">Tier 1: 직선형 감지 / 벽 또는 바닥 설치 / 빛 표시</td><td style="padding:7px;">Tier 2: 직선 + 좁은 원뿔형 / 소리 표시 추가</td><td style="padding:7px;">Tier 3: 1.5m 구형 감지 / 유령 전용 / 감지 방향 회전</td></tr>
<tr><td style="padding:7px;font-weight:700;">해금</td><td style="padding:7px;">3레벨</td><td style="padding:7px;">42레벨 / $2,500</td><td style="padding:7px;">70레벨 / $8,000</td></tr></tbody></table></div>
<p class="dict-text"><strong>구매 정보:</strong> 가격 $100 · 계약당 최대 4개. 업그레이드 비용과 해금 조건은 게임 상점 기준이며 패치에 따라 바뀔 수 있습니다.</p>
<div class="dict-section-title">2. 기본 사용법</div><p class="dict-text">T1은 벽·바닥 설치형 직선 레이저, T2는 직선/원뿔 모드, T3는 바닥 설치형 반경 1.5m 구형 센서다.</p>
<div class="dict-section-title">3. 작동 원리 및 세부 메커니즘</div><p class="dict-text">T1은 플레이어·유령·유령 안개 형태·물체가 레이저를 통과하면 반응한다. 감지 시 센서가 2초간 빛나고 트럭 지도는 6초간 녹색이 되며 경고음이 난다. T2는 원뿔 모드에서 이동 방향에 따라 빛이 좌우로 흐른다. T3는 유령만 감지하고 감지 위치로 회전한다.</p>
<div class="dict-section-title">4. 유령별 상호작용 및 특수 판별</div><p class="dict-text">T1·T2는 플레이어도 감지하므로 팀원 이동과 유령 이동을 구분해야 한다. T3는 유령 전용 감지이므로 유령의 위치·이동 방향 확인에 특화되어 있다.</p>
<div class="dict-section-title">5. 실전 운용 및 효율적인 사용법</div><p class="dict-text">방 출입구나 갈림길에 배치해 구역 이동을 확인한다. 트럭 지도에서 센서 색 변화와 경고음을 함께 확인한다.</p>
<div class="dict-section-title">6. 자주 하는 오해와 주의사항</div><p class="dict-text">T1·T2가 반응했다고 유령이 지나갔다고 단정하지 않는다. 플레이어와 물체도 감지한다. T3는 유령이 범위에 들어올 때와 나갈 때의 경고 동작이 다를 수 있다.</p>
<div class="dict-section-title">7. 자료 출처 및 검증 범위</div><p class="dict-text">장비별 기본 작동·티어 기능·해금 정보는 아래 문서들을 기준으로 정리했습니다. 출처에서 명시하지 않은 수치나 실험값은 임의로 보충하지 않았으며, 게임 업데이트에 따라 달라질 수 있습니다.</p>
<ul style="padding-left:20px;margin-bottom:10px;"><li><a href="https://phasmophobia.fandom.com/wiki/Motion_Sensor" target="_blank" rel="noopener noreferrer">Phasmophobia Wiki · 장비 상세 문서</a></li><li><a href="https://tybayn.github.io/phasmo-cheat-sheet/" target="_blank" rel="noopener noreferrer">Zero-Network Cheat Sheet</a></li><li><a href="https://kineticgames.co.uk/" target="_blank" rel="noopener noreferrer">Kinetic Games · 공식 개발사 자료</a></li></ul>
<p class="dict-text" style="font-size:.82rem;color:var(--text-secondary);">※ 커뮤니티 위키·실험자료를 포함하며, 공식 개발팀이 공개하지 않은 상세 수치는 공식 확정값으로 취급하지 않습니다.</p>`
    },
    {
        name: "사운드 센서",
        category: "정보 수집 / 소리 감지",
        t1: "Tier 1: 5m 또는 10m / 구형 범위",
        t2: "Tier 2: 5m·10m·15m / 범위 선택",
        t3: "Tier 3: 5m·10m·15m / 방향에 따른 원뿔·측면·구형 형태",
        isDetailed: true,
        detailedHtml: `<div class="dict-section-title">1. 장비 기본 정보 및 해금</div>
<div style="overflow-x:auto;margin-bottom:12px;"><table style="width:100%;border-collapse:collapse;font-size:.88rem;text-align:left;"><thead><tr style="border-bottom:1.5px solid var(--accent-vibrant);color:var(--accent-light);"><th style="padding:7px;">항목</th><th style="padding:7px;">Tier I</th><th style="padding:7px;">Tier II</th><th style="padding:7px;">Tier III</th></tr></thead><tbody>
<tr><td style="padding:7px;font-weight:700;">기능/성능</td><td style="padding:7px;">Tier 1: 5m 또는 10m / 구형 범위</td><td style="padding:7px;">Tier 2: 5m·10m·15m / 범위 선택</td><td style="padding:7px;">Tier 3: 5m·10m·15m / 방향에 따른 원뿔·측면·구형 형태</td></tr>
<tr><td style="padding:7px;font-weight:700;">해금</td><td style="padding:7px;">10레벨</td><td style="padding:7px;">32레벨 / $3,000</td><td style="padding:7px;">52레벨 / $1,500</td></tr></tbody></table></div>
<p class="dict-text"><strong>구매 정보:</strong> 가격 $80 · 계약당 최대 4개. 업그레이드 비용과 해금 조건은 게임 상점 기준이며 패치에 따라 바뀔 수 있습니다.</p>
<div class="dict-section-title">2. 기본 사용법</div><p class="dict-text">기본 감지 범위는 같은 층의 5m 반경이며 벽을 무시한다. T3는 원뿔·측면·구형 방향 모드를 전환할 수 있다.</p>
<div class="dict-section-title">3. 작동 원리 및 세부 메커니즘</div><p class="dict-text">평평한 바닥이나 표면에 설치하고 트럭의 Sound Monitor에서 감지 소리를 확인한다. 막대는 센서별 소리 크기이며 총합은 약 1초마다 갱신된다. 트럭에서 감지 범위를 확대하거나 센서를 음소거할 수 있다. T3 모드는 센서 본체에서 변경한다.</p>
<div class="dict-section-title">4. 유령별 상호작용 및 특수 판별</div><p class="dict-text">고스트 라이팅·EMF 관련 상호작용 등 방 안의 소리 활동을 트럭에서 모니터링할 수 있다. 팀원 음성 채팅은 감지하지 않으며 Spirit Box 등 일부 장비음도 잡히지 않는다.</p>
<div class="dict-section-title">5. 실전 운용 및 효율적인 사용법</div><p class="dict-text">센서마다 구역을 나눠 배치하고, 여러 방이 만나는 중앙 지점에 놓으면 초기 고스트룸 탐색에 유리하다. 고스트룸 후보가 좁혀지면 T3 방향 모드로 이동 경로를 세분화한다.</p>
<div class="dict-section-title">6. 자주 하는 오해와 주의사항</div><p class="dict-text">표시 수치가 크다고 반드시 유령이 있다는 뜻은 아니다. 여러 소리의 합계일 수 있으며, 게임 내 모든 소리가 감지되는 것도 아니다.</p>
<div class="dict-section-title">7. 자료 출처 및 검증 범위</div><p class="dict-text">장비별 기본 작동·티어 기능·해금 정보는 아래 문서들을 기준으로 정리했습니다. 출처에서 명시하지 않은 수치나 실험값은 임의로 보충하지 않았으며, 게임 업데이트에 따라 달라질 수 있습니다.</p>
<ul style="padding-left:20px;margin-bottom:10px;"><li><a href="https://phasmophobia.fandom.com/wiki/Sound_Sensor" target="_blank" rel="noopener noreferrer">Phasmophobia Wiki · 장비 상세 문서</a></li><li><a href="https://tybayn.github.io/phasmo-cheat-sheet/" target="_blank" rel="noopener noreferrer">Zero-Network Cheat Sheet</a></li><li><a href="https://kineticgames.co.uk/" target="_blank" rel="noopener noreferrer">Kinetic Games · 공식 개발사 자료</a></li></ul>
<p class="dict-text" style="font-size:.82rem;color:var(--text-secondary);">※ 커뮤니티 위키·실험자료를 포함하며, 공식 개발팀이 공개하지 않은 상세 수치는 공식 확정값으로 취급하지 않습니다.</p>`
    },
    {
        name: "사운드 레코더",
        category: "정보 수집 / 음성 녹음",
        t1: "Tier 1: 감지 5m / 실제 녹음 1m",
        t2: "Tier 2: 감지 6.5m / 실제 녹음 1.5m / 화면 표시",
        t3: "Tier 3: 감지 7.5m / 실제 녹음 2m / 거리·방향 표시",
        isDetailed: true,
        detailedHtml: `<div class="dict-section-title">1. 장비 기본 정보 및 해금</div>
<div style="overflow-x:auto;margin-bottom:12px;"><table style="width:100%;border-collapse:collapse;font-size:.88rem;text-align:left;"><thead><tr style="border-bottom:1.5px solid var(--accent-vibrant);color:var(--accent-light);"><th style="padding:7px;">항목</th><th style="padding:7px;">Tier I</th><th style="padding:7px;">Tier II</th><th style="padding:7px;">Tier III</th></tr></thead><tbody>
<tr><td style="padding:7px;font-weight:700;">기능/성능</td><td style="padding:7px;">Tier 1: 3m / 기본 녹음</td><td style="padding:7px;">Tier 2: 5m / 화면 표시 / 정확도 향상</td><td style="padding:7px;">Tier 3: 5m / 거리·방향 표시</td></tr>
<tr><td style="padding:7px;font-weight:700;">해금</td><td style="padding:7px;">4레벨</td><td style="padding:7px;">39레벨 / $3,000</td><td style="padding:7px;">60레벨 / $5,000</td></tr></tbody></table></div>
<p class="dict-text"><strong>구매 정보:</strong> 가격 $30 · 계약당 최대 2개. 업그레이드 비용과 해금 조건은 게임 상점 기준이며 패치에 따라 바뀔 수 있습니다.</p>
<div class="dict-section-title">2. 기본 사용법</div><p class="dict-text">소리 감지 범위는 T1 5m, T2 6.5m, T3 7.5m이며 실제 녹음 범위는 각각 1m, 1.5m, 2m다.</p>
<div class="dict-section-title">3. 작동 원리 및 세부 메커니즘</div><p class="dict-text">전원을 켜고 소리원을 찾는다. 가까워질수록 미터가 올라가며, 티어별 녹음 가능 범위 안에서 사용 버튼을 눌러 기록한다. 팀 저널에는 계약당 소리 3개가 저장된다.</p>
<div class="dict-section-title">4. 유령별 상호작용 및 특수 판별</div><p class="dict-text">초자연적 소리는 일반 감지 범위보다 1m 더 가까워져야 미터가 반응할 수 있으며 마일링은 예외다. 사냥 중 유령·유령 이벤트·뮤직박스 소리는 더 먼 거리에서도 녹음될 수 있다. Spirit Box 응답·고스트 라이팅·EMF 5 등도 기록 대상이다.</p>
<div class="dict-section-title">5. 실전 운용 및 효율적인 사용법</div><p class="dict-text">미터가 충분히 올라오고 녹음 완료 표시가 나올 때까지 소리원을 향한다. 팀원이 낸 소리인지 유령 소리인지 구분하고, 유령 이벤트·사냥 음성은 상대적으로 멀리서도 기록할 수 있다.</p>
<div class="dict-section-title">6. 자주 하는 오해와 주의사항</div><p class="dict-text">소리가 들린다고 바로 녹음 가능한 것은 아니다. 감지 거리와 실제 녹음 거리는 다르다. 팀 저널 3개 슬롯이 가득 차도 일부 목표 진행은 별도로 인정될 수 있다.</p>
<div class="dict-section-title">7. 자료 출처 및 검증 범위</div><p class="dict-text">장비별 기본 작동·티어 기능·해금 정보는 아래 문서들을 기준으로 정리했습니다. 출처에서 명시하지 않은 수치나 실험값은 임의로 보충하지 않았으며, 게임 업데이트에 따라 달라질 수 있습니다.</p>
<ul style="padding-left:20px;margin-bottom:10px;"><li><a href="https://phasmophobia.fandom.com/wiki/Sound_Recorder" target="_blank" rel="noopener noreferrer">Phasmophobia Wiki · 장비 상세 문서</a></li><li><a href="https://tybayn.github.io/phasmo-cheat-sheet/" target="_blank" rel="noopener noreferrer">Zero-Network Cheat Sheet</a></li><li><a href="https://kineticgames.co.uk/" target="_blank" rel="noopener noreferrer">Kinetic Games · 공식 개발사 자료</a></li></ul>
<p class="dict-text" style="font-size:.82rem;color:var(--text-secondary);">※ 커뮤니티 위키·실험자료를 포함하며, 공식 개발팀이 공개하지 않은 상세 수치는 공식 확정값으로 취급하지 않습니다.</p>`
    },
    {
        name: "헤드기어",
        category: "생존 / 편의성 장비",
        t1: "Tier 1: 머리 장착 카메라 / 트럭에서 시야 공유 / 전자기기",
        t2: "Tier 2: 헤드 램프 / 중간 광량 / 전자기기",
        t3: "Tier 3: 야간 투시경 / 강한 초자연 간섭 / 전자기기",
        isDetailed: true,
        detailedHtml: `<div class="dict-section-title">1. 장비 기본 정보 및 해금</div>
<div style="overflow-x:auto;margin-bottom:12px;"><table style="width:100%;border-collapse:collapse;font-size:.88rem;text-align:left;"><thead><tr style="border-bottom:1.5px solid var(--accent-vibrant);color:var(--accent-light);"><th style="padding:7px;">항목</th><th style="padding:7px;">Tier I</th><th style="padding:7px;">Tier II</th><th style="padding:7px;">Tier III</th></tr></thead><tbody>
<tr><td style="padding:7px;font-weight:700;">기능/성능</td><td style="padding:7px;">Tier 1: 머리 장착 카메라 / 트럭에서 시야 공유 / 전자기기</td><td style="padding:7px;">Tier 2: 헤드 램프 / 중간 광량 / 전자기기</td><td style="padding:7px;">Tier 3: 야간 투시경 / 강한 초자연 간섭 / 전자기기</td></tr>
<tr><td style="padding:7px;font-weight:700;">해금</td><td style="padding:7px;">13레벨</td><td style="padding:7px;">42레벨 / $10,000</td><td style="padding:7px;">80레벨 / $10,000</td></tr></tbody></table></div>
<p class="dict-text"><strong>구매 정보:</strong> 가격 $60 · 계약당 최대 4개. 업그레이드 비용과 해금 조건은 게임 상점 기준이며 패치에 따라 바뀔 수 있습니다.</p>
<div class="dict-section-title">2. 기본 사용법</div><p class="dict-text">T1은 머리 장착 카메라, T2는 헤드 램프, T3는 야간 투시경이다. 세 티어 모두 전자기기다.</p>
<div class="dict-section-title">3. 작동 원리 및 세부 메커니즘</div><p class="dict-text">T1은 착용자 시야를 트럭 컴퓨터로 보내며 야간 투시를 켜면 고스트 오브를 확인할 수 있다. T2는 손을 사용하지 않는 머리 조명으로 T1 손전등 수준의 조명을 제공한다. T3는 시야를 밝게 하지만 필름 그레인·낮은 렌더 스케일·어안 왜곡이 생긴다.</p>
<div class="dict-section-title">4. 유령별 상호작용 및 특수 판별</div><p class="dict-text">T3 야간 투시경은 비디오 카메라의 야간 투시와 다르며 고스트 오브를 직접 볼 수 없다. 적색광 필터 때문에 EMF T2의 빨간 LED나 Spirit Box의 적색 표시를 구분하기 어려울 수 있다.</p>
<div class="dict-section-title">5. 실전 운용 및 효율적인 사용법</div><p class="dict-text">T1은 트럭 관찰자가 있는 팀플레이, 혼자 Spirit Box를 테스트하는 팀원 보조, 대형 맵 길 안내에 유용하다. T2는 인벤토리 슬롯을 차지하지 않는 조명으로 활용한다.</p>
<div class="dict-section-title">6. 자주 하는 오해와 주의사항</div><p class="dict-text">T3를 비디오 카메라 야간 투시와 혼동하지 않는다. 어두운 곳을 잘 보이게 하지만 선명도와 원거리 시야가 오히려 떨어질 수 있다.</p>
<div class="dict-section-title">7. 자료 출처 및 검증 범위</div><p class="dict-text">장비별 기본 작동·티어 기능·해금 정보는 아래 문서들을 기준으로 정리했습니다. 출처에서 명시하지 않은 수치나 실험값은 임의로 보충하지 않았으며, 게임 업데이트에 따라 달라질 수 있습니다.</p>
<ul style="padding-left:20px;margin-bottom:10px;"><li><a href="https://phasmophobia.fandom.com/wiki/Head_Gear" target="_blank" rel="noopener noreferrer">Phasmophobia Wiki · 장비 상세 문서</a></li><li><a href="https://tybayn.github.io/phasmo-cheat-sheet/" target="_blank" rel="noopener noreferrer">Zero-Network Cheat Sheet</a></li><li><a href="https://kineticgames.co.uk/" target="_blank" rel="noopener noreferrer">Kinetic Games · 공식 개발사 자료</a></li></ul>
<p class="dict-text" style="font-size:.82rem;color:var(--text-secondary);">※ 커뮤니티 위키·실험자료를 포함하며, 공식 개발팀이 공개하지 않은 상세 수치는 공식 확정값으로 취급하지 않습니다.</p>`
    },
    {
        name: "삼각대",
        category: "보조 / 카메라 거치",
        t1: "Tier 1: 낮은 안정성 / 비디오 카메라 거치",
        t2: "Tier 2: 중간 안정성 / 트럭에서 회전 조작",
        t3: "Tier 3: 높은 안정성 / 회전 조작",
        isDetailed: true,
        detailedHtml: `<div class="dict-section-title">1. 장비 기본 정보 및 해금</div>
<div style="overflow-x:auto;margin-bottom:12px;"><table style="width:100%;border-collapse:collapse;font-size:.88rem;text-align:left;"><thead><tr style="border-bottom:1.5px solid var(--accent-vibrant);color:var(--accent-light);"><th style="padding:7px;">항목</th><th style="padding:7px;">Tier I</th><th style="padding:7px;">Tier II</th><th style="padding:7px;">Tier III</th></tr></thead><tbody>
<tr><td style="padding:7px;font-weight:700;">기능/성능</td><td style="padding:7px;">Tier 1: 낮은 안정성 / 비디오 카메라 거치</td><td style="padding:7px;">Tier 2: 중간 안정성 / 트럭에서 회전 조작</td><td style="padding:7px;">Tier 3: 높은 안정성 / 회전 조작</td></tr>
<tr><td style="padding:7px;font-weight:700;">해금</td><td style="padding:7px;">9레벨</td><td style="padding:7px;">34레벨 / $5,000</td><td style="padding:7px;">60레벨 / $3,000</td></tr></tbody></table></div>
<p class="dict-text"><strong>구매 정보:</strong> 가격 $25 · 계약당 최대 4개. 업그레이드 비용과 해금 조건은 게임 상점 기준이며 패치에 따라 바뀔 수 있습니다.</p>
<div class="dict-section-title">2. 기본 사용법</div><p class="dict-text">T1은 기본 거치형, T2·T3는 트럭에서 회전 조작이 가능한 모터 거치대다. 티어가 높을수록 유령의 넘어뜨리기에 대한 안정성이 좋다.</p>
<div class="dict-section-title">3. 작동 원리 및 세부 메커니즘</div><p class="dict-text">비디오 카메라를 삼각대 위에 올려 설치한다. 삼각대를 들면 장착된 카메라도 함께 이동한다. 삼각대는 손 슬롯을 차지하고 인벤토리에 넣을 수 없다. 보조 사용 키를 길게 눌러 설치 위치와 방향을 미리 볼 수 있다.</p>
<div class="dict-section-title">4. 유령별 상호작용 및 특수 판별</div><p class="dict-text">T2·T3는 트럭 컴퓨터의 좌우 화살표로 카메라 방향을 회전할 수 있다. 삼각대에 장착하면 바닥에 직접 놓은 카메라보다 유령이 넘어뜨릴 가능성이 낮아진다.</p>
<div class="dict-section-title">5. 실전 운용 및 효율적인 사용법</div><p class="dict-text">T2·T3 회전 기능으로 카메라 한 대로 방 전체를 관찰할 수 있어 오브·도트 탐색과 사냥 중 감시에 유리하다.</p>
<div class="dict-section-title">6. 자주 하는 오해와 주의사항</div><p class="dict-text">들고 있는 동안 다른 장비로 바꾸면 자동으로 떨어진다. 좁은 문·복도에 두면 플레이어 이동을 방해하므로 동선을 확보한다.</p>
<div class="dict-section-title">7. 자료 출처 및 검증 범위</div><p class="dict-text">장비별 기본 작동·티어 기능·해금 정보는 아래 문서들을 기준으로 정리했습니다. 출처에서 명시하지 않은 수치나 실험값은 임의로 보충하지 않았으며, 게임 업데이트에 따라 달라질 수 있습니다.</p>
<ul style="padding-left:20px;margin-bottom:10px;"><li><a href="https://phasmophobia.fandom.com/wiki/Tripod" target="_blank" rel="noopener noreferrer">Phasmophobia Wiki · 장비 상세 문서</a></li><li><a href="https://tybayn.github.io/phasmo-cheat-sheet/" target="_blank" rel="noopener noreferrer">Zero-Network Cheat Sheet</a></li><li><a href="https://kineticgames.co.uk/" target="_blank" rel="noopener noreferrer">Kinetic Games · 공식 개발사 자료</a></li></ul>
<p class="dict-text" style="font-size:.82rem;color:var(--text-secondary);">※ 커뮤니티 위키·실험자료를 포함하며, 공식 개발팀이 공개하지 않은 상세 수치는 공식 확정값으로 취급하지 않습니다.</p>`
    },
    {
        name: "다우징 로드",
        category: "정보 수집 / 대형 맵 탐색",
        t1: "Tier 1: 레벨 45 해금 / $60 / 탐지 정확도 낮음 / 실제 뼈 감지 약 12m / 정지 상태에서 사용",
        t2: "Tier 2: 레벨 60 해금 / $60 / 탐지 정확도 보통 / 실제 뼈 감지 약 19m / 층 구분 / 정지 상태에서 사용",
        t3: "Tier 3: 레벨 75 해금 / $60 / 탐지 정확도 높음 / 실제 뼈 감지 약 25m / 층 구분 / 이동 중 사용 가능",
        isDetailed: true,
        detailedHtml: `
            <div class="dict-section-title">1. 핵심 수치 및 기본 정보</div>
            <div style="overflow-x:auto; margin-bottom:12px;">
                <table style="width:100%; border-collapse:collapse; font-size:0.88rem; color:#d4d4d8; text-align:left;">
                    <thead><tr style="border-bottom:1.5px solid var(--accent-vibrant); color:var(--accent-light);">
                        <th style="padding:6px 8px;">구분</th><th style="padding:6px 8px;">Tier I</th><th style="padding:6px 8px;">Tier II</th><th style="padding:6px 8px;">Tier III</th>
                    </tr></thead>
                    <tbody>
                        <tr><td style="padding:6px 8px;font-weight:700;color:#fff;">해금 레벨</td><td style="padding:6px 8px;">45</td><td style="padding:6px 8px;">60</td><td style="padding:6px 8px;">75</td></tr>
                        <tr><td style="padding:6px 8px;font-weight:700;color:#fff;">구매 가격</td><td style="padding:6px 8px;">$60</td><td style="padding:6px 8px;">$60</td><td style="padding:6px 8px;">$60</td></tr>
                        <tr><td style="padding:6px 8px;font-weight:700;color:#fff;">정확도</td><td style="padding:6px 8px;">낮음</td><td style="padding:6px 8px;">보통</td><td style="padding:6px 8px;">높음</td></tr>
                        <tr><td style="padding:6px 8px;font-weight:700;color:#fff;">저널/상점 표시 탐지 거리</td><td style="padding:6px 8px;">17.5m</td><td style="padding:6px 8px;">33m</td><td style="padding:6px 8px;">60m</td></tr>
                        <tr><td style="padding:6px 8px;font-weight:700;color:#fff;">실험상 뼈 감지 거리</td><td style="padding:6px 8px;">약 12m</td><td style="padding:6px 8px;">약 19m</td><td style="padding:6px 8px;">약 25m</td></tr>
                        <tr><td style="padding:6px 8px;font-weight:700;color:#fff;">뼈 방향을 향했을 때 교차</td><td style="padding:6px 8px;">약 10m 이내</td><td style="padding:6px 8px;">약 15m 이내</td><td style="padding:6px 8px;">약 20m 이내</td></tr>
                        <tr><td style="padding:6px 8px;font-weight:700;color:#fff;">방향 판정 오차 범위</td><td style="padding:6px 8px;">약 110°</td><td style="padding:6px 8px;">약 30°</td><td style="padding:6px 8px;">약 30°</td></tr>
                        <tr><td style="padding:6px 8px;font-weight:700;color:#fff;">방향과 관계없이 교차</td><td style="padding:6px 8px;">약 7m 이내 또는 같은 방</td><td style="padding:6px 8px;">약 4m 이내 또는 같은 방</td><td style="padding:6px 8px;">약 2m 이내</td></tr>
                        <tr><td style="padding:6px 8px;font-weight:700;color:#fff;">층 구분</td><td style="padding:6px 8px;">불가능</td><td style="padding:6px 8px;">가능</td><td style="padding:6px 8px;">가능</td></tr>
                        <tr><td style="padding:6px 8px;font-weight:700;color:#fff;">이동 중 감지</td><td style="padding:6px 8px;">불가능</td><td style="padding:6px 8px;">불가능</td><td style="padding:6px 8px;">가능</td></tr>
                        <tr><td style="padding:6px 8px;font-weight:700;color:#fff;">사냥 중 유령 감지 거리</td><td style="padding:6px 8px;">약 22m</td><td style="padding:6px 8px;">약 34m</td><td style="padding:6px 8px;">약 45m</td></tr>
                    </tbody>
                </table>
            </div>
            <p class="dict-text"><strong>기본 정보:</strong> 다우징 로드는 뼈의 위치를 찾는 선택 장비입니다. 증거를 제공하지 않으며, 계약당 최대 2개까지 가져갈 수 있습니다. 세 티어 모두 장비 구매 가격은 $60입니다. 주로 브라운스톤 고등학교처럼 뼈 생성 위치가 넓게 분포하는 대형 맵에서 탐색 시간을 줄이는 용도로 사용합니다.</p>
            <p class="dict-text" style="margin-top:8px;"><strong>거리 수치 주의:</strong> 게임 내 저널/상점에 표시되는 거리는 17.5m / 33m / 60m이지만, Phasmophobia Wiki 및 Phasmopedia의 실험 자료에서 보고된 실제 뼈 감지 범위는 약 12m / 19m / 25m입니다. 일본어 Gamerch에서는 약 11m / 16.5m / 22m로 기록되어 측정 결과에 차이가 있습니다. 표시 거리와 실험상 감지 범위를 동일한 수치로 취급하지 마세요.</p>

            <div class="dict-section-title">2. 외형 및 티어별 차이</div>
            <ul style="padding-left:20px; margin-bottom:10px;">
                <li><strong>Tier 1 - 나무와 구리:</strong> 나무와 구리로 만든 기본형입니다. 탐지 범위와 방향 판정 정밀도가 가장 낮으며, 대략적인 방향을 좁히는 데 적합합니다.</li>
                <li style="margin-top:6px;"><strong>Tier 2 - 고품질 구리:</strong> 고품질 구리로 제작되어 탐지 범위와 정확도가 향상됩니다. 뼈가 현재 플레이어와 다른 층에 있으면 위쪽 또는 아래쪽으로 기울어 층을 구분할 수 있습니다.</li>
                <li style="margin-top:6px;"><strong>Tier 3 - 수제 다우징 로드:</strong> 구리선이 추가로 감겨 있고 수정 장식이 더해진 형태입니다. 가장 높은 정확도를 제공하며, 이동 중에도 뼈를 탐지할 수 있습니다.</li>
            </ul>

            <div class="dict-section-title">3. 사용법 및 작동 메커니즘</div>
            <p class="dict-text">다우징 로드를 손에 들면 별도의 버튼을 누르지 않아도 자동으로 작동합니다. 뼈가 감지 범위 밖에 있을 때는 두 개의 막대가 대체로 평행한 상태로 천천히 좌우로 흔들립니다. 뼈가 감지 범위 안에 들어오면 막대가 떨리기 시작하고 평행 상태에서 벗어납니다.</p>
            <ul style="padding-left:20px; margin-bottom:10px;">
                <li><strong>평행하게 흔들림:</strong> 뼈가 감지 범위 밖에 있거나 현재 방향에서 유효한 반응이 없는 상태입니다.</li>
                <li><strong>떨림 및 막대가 벌어짐:</strong> 뼈가 감지 범위 안에 들어왔다는 신호입니다. 이 단계만으로 정확한 방향을 확정할 수는 없습니다.</li>
                <li><strong>막대가 교차:</strong> 뼈가 있는 방향을 향하고 있다는 의미입니다. 가까워질수록 방향을 바꾸어도 교차 상태가 유지될 수 있습니다.</li>
                <li><strong>위·아래로 기울어짐:</strong> 2·3티어에서 뼈가 현재 층보다 위층 또는 아래층에 있다는 표시입니다. 뼈가 같은 층에 있으면 기울기가 사라집니다.</li>
            </ul>
            <p class="dict-text">뼈 감지는 바닥이나 천장을 사이에 두고도 작동할 수 있습니다. 따라서 현재 층에서 반응이 있다고 해서 반드시 같은 층에 뼈가 있는 것은 아닙니다. 1티어는 층을 구분할 수 없으므로 다른 층까지 직접 확인해야 합니다.</p>

            <div class="dict-section-title">4. 티어별 교차 조건과 정지 조건</div>
            <p class="dict-text">뼈를 바라볼 때 막대가 교차하는 거리는 1티어 약 10m, 2티어 약 15m, 3티어 약 20m입니다. 방향 판정의 오차 범위는 1티어가 약 110°로 넓고, 2·3티어는 약 30°로 더 좁습니다. 따라서 1티어는 대략적인 방향을 찾는 용도로 사용하고, 2·3티어는 보다 정확한 방향을 잡는 데 유리합니다.</p>
            <p class="dict-text">아주 가까워지면 바라보는 방향과 관계없이 막대가 계속 교차합니다. 1티어는 약 7m 이내, 2티어는 약 4m 이내, 3티어는 약 2m 이내에서 이런 반응이 나타납니다. 또한 1·2티어는 뼈와 같은 방에 있고 감지 범위 안에 있을 때도 방향과 관계없이 교차 상태가 유지될 수 있습니다.</p>
            <p class="dict-text"><strong>정지 조건:</strong> 1·2티어는 플레이어가 완전히 멈춰 있어야 뼈를 감지합니다. 걸으면서 사용하면 탐지 반응을 얻을 수 없으므로, 몇 걸음 이동한 뒤 멈춰 방향을 다시 확인하는 방식으로 사용하세요. 3티어만 이동 중에도 감지가 가능합니다.</p>

            <div class="dict-section-title">5. 사냥 중 유령 감지 기능</div>
            <p class="dict-text">유령이 사냥을 시작하면 다우징 로드는 뼈 감지를 중단하고 유령을 감지하는 기능으로 전환됩니다. 유령의 방향을 가리키는 경고 장비처럼 사용할 수 있으며, 감지 거리는 뼈 탐지 거리와 다릅니다.</p>
            <ul style="padding-left:20px; margin-bottom:10px;">
                <li><strong>Tier 1:</strong> 약 22m 이내의 유령 감지</li>
                <li><strong>Tier 2:</strong> 약 34m 이내의 유령 감지</li>
                <li><strong>Tier 3:</strong> 약 45m 이내의 유령 감지</li>
            </ul>
            <p class="dict-text">사냥 중에는 유령에 반응하므로 이 기능을 이용해 뼈의 위치를 계속 찾을 수는 없습니다. 또한 유령의 종류를 판별하는 증거가 아니며, 사냥 중 유령의 접근 방향을 파악하는 보조 수단으로만 활용해야 합니다.</p>

            <div class="dict-section-title">6. 실전 탐색 방법 및 활용 팁</div>
            <ol style="padding-left:20px; margin-bottom:10px;">
                <li>대형 맵에서는 맵 중앙이나 여러 구역으로 이동하기 쉬운 지점에서 탐색을 시작합니다.</li>
                <li>1·2티어는 멈춰 선 상태에서 천천히 360도 회전하며 막대가 교차하는 방향을 확인합니다.</li>
                <li>교차 방향으로 몇 미터 이동한 다음 다시 멈춰 방향을 확인합니다. 한 번의 반응만 믿고 계속 이동하지 말고, 여러 차례 방향을 재확인하세요.</li>
                <li>2·3티어 막대가 위나 아래로 기울면 해당 방향의 층으로 이동합니다. 층이 바뀐 뒤 기울기가 사라지는지 확인합니다.</li>
                <li>1·2티어가 방향과 관계없이 계속 교차한다면 같은 방 또는 매우 가까운 거리까지 접근했을 가능성이 높습니다. 방 안의 바닥과 가구 주변을 직접 살펴보세요.</li>
                <li>뼈를 발견하면 먼저 사진을 촬영한 뒤 회수하세요. 사진 보상과 뼈 회수 보상을 함께 얻을 수 있습니다.</li>
            </ol>
            <p class="dict-text"><strong>추천 활용 맵:</strong> 뼈 생성 위치가 넓게 분포하는 브라운스톤 고등학교 등 대형 맵에서 특히 유용합니다. 작은 맵에서도 사용할 수 있지만, 맵 구조와 뼈 생성 후보 위치를 이미 알고 있다면 탐색 시간 절약 효과는 상대적으로 작을 수 있습니다.</p>

            <div class="dict-section-title">7. 자주 하는 오해 및 실전 판별 포인트</div>
            <ul style="padding-left:20px; margin-bottom:10px;">
                <li><strong>저널의 17.5m / 33m / 60m가 실제 뼈 감지 거리인가?</strong><br>저널/상점 표기 거리와 커뮤니티 실험에서 확인한 감지 범위는 일치하지 않습니다. 실험 자료에서는 약 12m / 19m / 25m가 보고되어 있으므로 두 수치를 분리해서 이해해야 합니다.</li>
                <li style="margin-top:6px;"><strong>막대가 교차하면 바로 발밑에 뼈가 있는가?</strong><br>아닙니다. 교차는 방향을 향하고 있다는 신호일 수 있으며, 1·2티어는 같은 방에 들어온 것만으로도 교차가 유지될 수 있습니다. 방 안에서 뼈를 직접 찾아야 합니다.</li>
                <li style="margin-top:6px;"><strong>1티어로 다른 층의 뼈를 찾을 수 있는가?</strong><br>뼈 감지 자체는 층을 가로질러 작동할 수 있지만, 1티어는 위·아래층을 표시하지 않습니다. 2·3티어는 막대의 기울기로 층을 구분할 수 있습니다.</li>
                <li style="margin-top:6px;"><strong>1·2티어를 들고 걸어도 탐지되는가?</strong><br>아닙니다. 뼈 탐지 반응을 얻으려면 정지해야 합니다. 이동하면서 탐지할 수 있는 티어는 3티어뿐입니다.</li>
                <li style="margin-top:6px;"><strong>사냥 중에도 뼈를 찾을 수 있는가?</strong><br>아닙니다. 사냥 중에는 뼈 대신 유령을 감지합니다.</li>
                <li style="margin-top:6px;"><strong>다우징 로드로 유령 종류를 판별할 수 있는가?</strong><br>불가능합니다. 증거 장비가 아니며, 사냥 중 유령의 방향을 알려주는 보조 기능만 제공합니다.</li>
            </ul>

            <div class="dict-section-title">8. 자료 출처 및 수치 검증</div>
            <p class="dict-text">공식 개발팀은 다우징 로드의 목적과 티어별 정확도 차이, 대형 맵에서의 활용 및 3티어의 층 안내 기능을 소개했습니다. 세부 거리와 교차 조건은 위키 및 커뮤니티 실험 자료를 참고했습니다.</p>
            <ul style="padding-left:20px; margin-bottom:10px;">
                <li><a href="https://kineticgames.co.uk/news/phasmophobia-development-preview-22" target="_blank" rel="noopener noreferrer">Kinetic Games - Development Preview #22</a></li>
                <li><a href="https://phasmophobia.fandom.com/wiki/Dowsing_Rods" target="_blank" rel="noopener noreferrer">Phasmophobia Wiki - Dowsing Rods</a></li>
                <li><a href="https://phasmopedia.com/en/equipment/dowsing-rods/" target="_blank" rel="noopener noreferrer">Phasmopedia - Dowsing Rods</a></li>
                <li><a href="https://gamerch.com/phasmophobiajp/1036127" target="_blank" rel="noopener noreferrer">Phasmophobia 日本語Wiki - ダウジングロッド</a></li>
                <li><a href="https://www.destructoid.com/how-to-use-dowsing-rods-in-phasmophobia/" target="_blank" rel="noopener noreferrer">Destructoid - How to use Dowsing Rods</a></li>
            </ul>
            <p class="dict-text" style="font-size:0.82rem; color:var(--text-secondary);">※ 실험 거리는 커뮤니티 측정값이며 공식 개발팀이 보증한 고정 수치가 아닙니다. 측정 방식과 게임 업데이트에 따라 차이가 발생할 수 있습니다. 위키의 실험 자료를 참고해 작성했습니다.</p>
        `
    },
];
