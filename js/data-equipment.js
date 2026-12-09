// ==========================================
// 🛠️ 2. 파스모포비아 전체 22종 장비 데이터베이스
// 기준: Ty Bayn / Zero-Network + Phasmophobia Fandom Wiki
// 수치 및 메커니즘은 2026년 12월 확인 기준
// ==========================================

const EQUIPMENT_DATA = [
    {
        name: "EMF 리더",
        category: "증거 확인 / 정보 수집",
        t1: "Tier 1: 탐지 1.7m / 아날로그 바늘 / 비전자기기 아님",
        t2: "Tier 2: 탐지 2m / 5단계 LED + 소리 / 전자기기",
        t3: "Tier 3: 탐지 3.5m / 최대 3개 EMF 지점 추적 / 거리·방향 표시 / 전자기기",
        isDetailed: true,
        detailedHtml: `
            <div class="dict-section-title">1. 핵심 수치</div>
            <div style="overflow-x:auto; margin-bottom:12px;">
                <table style="width:100%; border-collapse:collapse; font-size:0.88rem; color:#d4d4d8; text-align:left;">
                    <thead><tr style="border-bottom:1.5px solid var(--accent-vibrant); color:var(--accent-light);">
                        <th style="padding:6px 8px;">구분</th><th style="padding:6px 8px;">Tier I</th><th style="padding:6px 8px;">Tier II</th><th style="padding:6px 8px;">Tier III</th>
                    </tr></thead>
                    <tbody><tr>
                        <td style="padding:6px 8px;font-weight:700;color:#fff;">스펙</td>
                        <td style="padding:6px 8px;">탐지 1.7m / 아날로그 바늘 / 비전자기기 아님</td>
                        <td style="padding:6px 8px;">탐지 2m / 5단계 LED + 소리 / 전자기기</td>
                        <td style="padding:6px 8px;">탐지 3.5m / 최대 3개 EMF 지점 추적 / 거리·방향 표시 / 전자기기</td>
                    </tr></tbody>
                </table>
            </div>
            <div class="dict-section-title">2. 사용법 & 실전 메커니즘</div>
            <p class="dict-text">EMF 5는 EMF 2·3 발생 시 가능한 증거 판정이며, 단순히 높은 활동량을 뜻하지 않습니다. EMF 신호는 발생 후 일정 시간 유지되므로 상호작용 직후 확인하세요. 사냥 중 전자장비로 유령을 끌어당길 수 있습니다.</p>
            <div class="dict-section-title">3. 실전 판별 포인트</div>
            <p class="dict-text">• <strong>티어 차이는 단순한 상위호환이 아닙니다.</strong> 같은 장비라도 전자기기 여부, 감지 방식, 설치 방식이 달라 실제 조사법이 달라질 수 있습니다.<br>• 수치가 적용되는 범위는 장비의 <strong>티어·유령 상태·난이도</strong>에 따라 달라질 수 있으므로, 특정 유령의 특수 능력과 함께 확인하세요.</p>
        `
    },
    {
        name: "도트 프로젝터",
        category: "증거 확인",
        t1: "Tier 1: 5m / 좁은 빔 / 휴대 가능 / 켜서 들고 있으면 사냥 중 유령을 유인",
        t2: "Tier 2: 2.5m / 구형 주변광 / 설치형",
        t3: "Tier 3: 7m / 넓은 빔 / 회전 스캔 / 회전 중 상호작용으로 현재 각도에서 정지",
        isDetailed: true,
        detailedHtml: `
            <div class="dict-section-title">1. 핵심 수치</div>
            <div style="overflow-x:auto; margin-bottom:12px;">
                <table style="width:100%; border-collapse:collapse; font-size:0.88rem; color:#d4d4d8; text-align:left;">
                    <thead><tr style="border-bottom:1.5px solid var(--accent-vibrant); color:var(--accent-light);">
                        <th style="padding:6px 8px;">구분</th><th style="padding:6px 8px;">Tier I</th><th style="padding:6px 8px;">Tier II</th><th style="padding:6px 8px;">Tier III</th>
                    </tr></thead>
                    <tbody><tr>
                        <td style="padding:6px 8px;font-weight:700;color:#fff;">스펙</td>
                        <td style="padding:6px 8px;">5m / 좁은 빔 / 휴대 가능 / 켜서 들고 있으면 사냥 중 유령을 유인</td>
                        <td style="padding:6px 8px;">2.5m / 구형 주변광 / 설치형</td>
                        <td style="padding:6px 8px;">7m / 넓은 빔 / 회전 스캔 / 회전 중 상호작용으로 현재 각도에서 정지</td>
                    </tr></tbody>
                </table>
            </div>
            <div class="dict-section-title">2. 사용법 & 실전 메커니즘</div>
            <p class="dict-text">도트 증거 유령은 짧은 도트 상태에서 적외선 격자를 통과하는 모습이 보입니다. T2·T3는 설치형이며 T3는 스캔을 멈추면 소음 없이 고정할 수 있습니다. 고료는 플레이어가 현재 방에 없을 때 비디오 카메라를 통해 도트를 확인하는 것이 핵심입니다.</p>
            <div class="dict-section-title">3. 실전 판별 포인트</div>
            <p class="dict-text">• <strong>티어 차이는 단순한 상위호환이 아닙니다.</strong> 같은 장비라도 전자기기 여부, 감지 방식, 설치 방식이 달라 실제 조사법이 달라질 수 있습니다.<br>• 수치가 적용되는 범위는 장비의 <strong>티어·유령 상태·난이도</strong>에 따라 달라질 수 있으므로, 특정 유령의 특수 능력과 함께 확인하세요.</p>
        `
    },
    {
        name: "자외선 라이트",
        category: "증거 확인",
        t1: "Tier 1: 좁은 빔 / UV 충전 5초 / 전자기기",
        t2: "Tier 2: 형광봉 / 지속 60초 후 밝기 감소 / UV 충전 10초 / 비전자기기",
        t3: "Tier 3: 넓은 빔 / UV 충전 1.5초 / 전자기기",
        isDetailed: true,
        detailedHtml: `
            <div class="dict-section-title">1. 핵심 수치</div>
            <div style="overflow-x:auto; margin-bottom:12px;">
                <table style="width:100%; border-collapse:collapse; font-size:0.88rem; color:#d4d4d8; text-align:left;">
                    <thead><tr style="border-bottom:1.5px solid var(--accent-vibrant); color:var(--accent-light);">
                        <th style="padding:6px 8px;">구분</th><th style="padding:6px 8px;">Tier I</th><th style="padding:6px 8px;">Tier II</th><th style="padding:6px 8px;">Tier III</th>
                    </tr></thead>
                    <tbody><tr>
                        <td style="padding:6px 8px;font-weight:700;color:#fff;">스펙</td>
                        <td style="padding:6px 8px;">좁은 빔 / UV 충전 5초 / 전자기기</td>
                        <td style="padding:6px 8px;">형광봉 / 지속 60초 후 밝기 감소 / UV 충전 10초 / 비전자기기</td>
                        <td style="padding:6px 8px;">넓은 빔 / UV 충전 1.5초 / 전자기기</td>
                    </tr></tbody>
                </table>
            </div>
            <div class="dict-section-title">2. 사용법 & 실전 메커니즘</div>
            <p class="dict-text">UV 증거는 지문뿐 아니라 소금을 밟은 뒤의 발자국에도 사용할 수 있습니다. T2 형광봉은 비전자기기라 사냥 중 광원으로 특히 편리합니다. T1·T3는 전자기기이므로 사냥 중 유령을 끌어당길 수 있습니다. 오바케의 특수 지문은 6개의 손가락처럼 보일 수 있습니다.</p>
            <div class="dict-section-title">3. 실전 판별 포인트</div>
            <p class="dict-text">• <strong>티어 차이는 단순한 상위호환이 아닙니다.</strong> 같은 장비라도 전자기기 여부, 감지 방식, 설치 방식이 달라 실제 조사법이 달라질 수 있습니다.<br>• 수치가 적용되는 범위는 장비의 <strong>티어·유령 상태·난이도</strong>에 따라 달라질 수 있으므로, 특정 유령의 특수 능력과 함께 확인하세요.</p>
        `
    },
    {
        name: "주파수 측정기",
        category: "증거 확인 / 음성 대화",
        t1: "Tier 1: 3m / 응답률 50% / 낮은 음질",
        t2: "Tier 2: 4m / 응답률 60% / 화면 표시",
        t3: "Tier 3: 5m / 응답률 70% / 두 주파수 동시 스캔 + 노이즈 감소",
        isDetailed: true,
        detailedHtml: `
            <div class="dict-section-title">1. 핵심 수치</div>
            <div style="overflow-x:auto; margin-bottom:12px;">
                <table style="width:100%; border-collapse:collapse; font-size:0.88rem; color:#d4d4d8; text-align:left;">
                    <thead><tr style="border-bottom:1.5px solid var(--accent-vibrant); color:var(--accent-light);">
                        <th style="padding:6px 8px;">구분</th><th style="padding:6px 8px;">Tier I</th><th style="padding:6px 8px;">Tier II</th><th style="padding:6px 8px;">Tier III</th>
                    </tr></thead>
                    <tbody><tr>
                        <td style="padding:6px 8px;font-weight:700;color:#fff;">스펙</td>
                        <td style="padding:6px 8px;">3m / 응답률 50% / 낮은 음질</td>
                        <td style="padding:6px 8px;">4m / 응답률 60% / 화면 표시</td>
                        <td style="padding:6px 8px;">5m / 응답률 70% / 두 주파수 동시 스캔 + 노이즈 감소</td>
                    </tr></tbody>
                </table>
            </div>
            <div class="dict-section-title">2. 사용법 & 실전 메커니즘</div>
            <p class="dict-text">응답 조건은 유령과 같은 방, 티어별 거리 이내, 해당 방의 조명을 끈 상태입니다. &#x27;혼자&#x27; 응답 유령은 질문할 때 같은 방에 한 명만 있어야 합니다. 각 질문마다 티어별 응답 확률이 적용되므로 X/실패가 나왔다고 증거가 아닌 것은 아닙니다.</p>
            <div class="dict-section-title">3. 실전 판별 포인트</div>
            <p class="dict-text">• <strong>티어 차이는 단순한 상위호환이 아닙니다.</strong> 같은 장비라도 전자기기 여부, 감지 방식, 설치 방식이 달라 실제 조사법이 달라질 수 있습니다.<br>• 수치가 적용되는 범위는 장비의 <strong>티어·유령 상태·난이도</strong>에 따라 달라질 수 있으므로, 특정 유령의 특수 능력과 함께 확인하세요.</p>
        `
    },
    {
        name: "고스트 라이팅",
        category: "증거 확인",
        t1: "Tier 1: 3m / 상호작용률 낮음 / 성공률 51%",
        t2: "Tier 2: 4m / 상호작용률 중간 / 성공률 67%",
        t3: "Tier 3: 5m / 상호작용률 높음 / 성공률 76%",
        isDetailed: true,
        detailedHtml: `
            <div class="dict-section-title">1. 핵심 수치</div>
            <div style="overflow-x:auto; margin-bottom:12px;">
                <table style="width:100%; border-collapse:collapse; font-size:0.88rem; color:#d4d4d8; text-align:left;">
                    <thead><tr style="border-bottom:1.5px solid var(--accent-vibrant); color:var(--accent-light);">
                        <th style="padding:6px 8px;">구분</th><th style="padding:6px 8px;">Tier I</th><th style="padding:6px 8px;">Tier II</th><th style="padding:6px 8px;">Tier III</th>
                    </tr></thead>
                    <tbody><tr>
                        <td style="padding:6px 8px;font-weight:700;color:#fff;">스펙</td>
                        <td style="padding:6px 8px;">3m / 상호작용률 낮음 / 성공률 51%</td>
                        <td style="padding:6px 8px;">4m / 상호작용률 중간 / 성공률 67%</td>
                        <td style="padding:6px 8px;">5m / 상호작용률 높음 / 성공률 76%</td>
                    </tr></tbody>
                </table>
            </div>
            <div class="dict-section-title">2. 사용법 & 실전 메커니즘</div>
            <p class="dict-text">증거가 고스트 라이팅인 경우 유령은 약 45~90초 간격으로 책에 쓰기를 시도합니다. 책의 티어별 성공률은 51%·67%·76%입니다. 증거 유령은 책을 닫거나 범위 밖에 있으면 쓰지 않습니다. 반대로 라이팅이 없는 유령도 책을 던질 수 있으므로 &#x27;책을 던졌다 = 라이팅&#x27;은 아닙니다.</p>
            <div class="dict-section-title">3. 실전 판별 포인트</div>
            <p class="dict-text">• <strong>티어 차이는 단순한 상위호환이 아닙니다.</strong> 같은 장비라도 전자기기 여부, 감지 방식, 설치 방식이 달라 실제 조사법이 달라질 수 있습니다.<br>• 수치가 적용되는 범위는 장비의 <strong>티어·유령 상태·난이도</strong>에 따라 달라질 수 있으므로, 특정 유령의 특수 능력과 함께 확인하세요.</p>
        `
    },
    {
        name: "온도계",
        category: "증거 확인 / 고스트룸 특정",
        t1: "Tier 1: 정확도 낮음 / 0.33°C·초당 갱신 / 비전자기기",
        t2: "Tier 2: 정확도 중간 / 2.5초마다 측정 / 전자기기",
        t3: "Tier 3: 정확도 높음 / 1.5초마다 측정 / 전자기기",
        isDetailed: true,
        detailedHtml: `
            <div class="dict-section-title">1. 핵심 수치</div>
            <div style="overflow-x:auto; margin-bottom:12px;">
                <table style="width:100%; border-collapse:collapse; font-size:0.88rem; color:#d4d4d8; text-align:left;">
                    <thead><tr style="border-bottom:1.5px solid var(--accent-vibrant); color:var(--accent-light);">
                        <th style="padding:6px 8px;">구분</th><th style="padding:6px 8px;">Tier I</th><th style="padding:6px 8px;">Tier II</th><th style="padding:6px 8px;">Tier III</th>
                    </tr></thead>
                    <tbody><tr>
                        <td style="padding:6px 8px;font-weight:700;color:#fff;">스펙</td>
                        <td style="padding:6px 8px;">정확도 낮음 / 0.33°C·초당 갱신 / 비전자기기</td>
                        <td style="padding:6px 8px;">정확도 중간 / 2.5초마다 측정 / 전자기기</td>
                        <td style="padding:6px 8px;">정확도 높음 / 1.5초마다 측정 / 전자기기</td>
                    </tr></tbody>
                </table>
            </div>
            <div class="dict-section-title">2. 사용법 & 실전 메커니즘</div>
            <p class="dict-text">영하 증거는 0.9°C 이하가 아니라 실제 증거 판정 기준으로 0°C 이하를 확인하는 것이 안전합니다. T1은 매우 느리지만 사냥 중 전자장비 어그로가 없다는 장점이 있습니다. T2·T3는 사용 버튼을 눌러 현재 방 온도를 측정하며 실제 온도보다 높게 표시될 수 있습니다.</p>
            <div class="dict-section-title">3. 실전 판별 포인트</div>
            <p class="dict-text">• <strong>티어 차이는 단순한 상위호환이 아닙니다.</strong> 같은 장비라도 전자기기 여부, 감지 방식, 설치 방식이 달라 실제 조사법이 달라질 수 있습니다.<br>• 수치가 적용되는 범위는 장비의 <strong>티어·유령 상태·난이도</strong>에 따라 달라질 수 있으므로, 특정 유령의 특수 능력과 함께 확인하세요.</p>
        `
    },
    {
        name: "비디오 카메라",
        category: "증거 확인 / 고스트 오브 & 도트",
        t1: "Tier 1: 화질 낮음 / 야간투시 / 전자기기",
        t2: "Tier 2: 화질 중간 / 야간투시 / 간섭 저항 중간 / 전자기기",
        t3: "Tier 3: 화질 높음 / 야간투시 / 간섭 저항 높음 / 전자기기",
        isDetailed: true,
        detailedHtml: `
            <div class="dict-section-title">1. 핵심 수치</div>
            <div style="overflow-x:auto; margin-bottom:12px;">
                <table style="width:100%; border-collapse:collapse; font-size:0.88rem; color:#d4d4d8; text-align:left;">
                    <thead><tr style="border-bottom:1.5px solid var(--accent-vibrant); color:var(--accent-light);">
                        <th style="padding:6px 8px;">구분</th><th style="padding:6px 8px;">Tier I</th><th style="padding:6px 8px;">Tier II</th><th style="padding:6px 8px;">Tier III</th>
                    </tr></thead>
                    <tbody><tr>
                        <td style="padding:6px 8px;font-weight:700;color:#fff;">스펙</td>
                        <td style="padding:6px 8px;">화질 낮음 / 야간투시 / 전자기기</td>
                        <td style="padding:6px 8px;">화질 중간 / 야간투시 / 간섭 저항 중간 / 전자기기</td>
                        <td style="padding:6px 8px;">화질 높음 / 야간투시 / 간섭 저항 높음 / 전자기기</td>
                    </tr></tbody>
                </table>
            </div>
            <div class="dict-section-title">2. 사용법 & 실전 메커니즘</div>
            <p class="dict-text">주로 고스트 오브와 도트 확인에 사용합니다. T2·T3는 화면에서 촬영 영역을 확인하기 쉽습니다. 삼각대에 장착하면 트럭에서 카메라 화면을 볼 수 있으며, 사냥 중 전자기기이므로 유령의 전자기기 감지 범위에 주의하세요.</p>
            <div class="dict-section-title">3. 실전 판별 포인트</div>
            <p class="dict-text">• <strong>티어 차이는 단순한 상위호환이 아닙니다.</strong> 같은 장비라도 전자기기 여부, 감지 방식, 설치 방식이 달라 실제 조사법이 달라질 수 있습니다.<br>• 수치가 적용되는 범위는 장비의 <strong>티어·유령 상태·난이도</strong>에 따라 달라질 수 있으므로, 특정 유령의 특수 능력과 함께 확인하세요.</p>
        `
    },
    {
        name: "손전등",
        category: "생존 / 시야 확보",
        t1: "Tier 1: 낮은 광량 / 좁은 빔 / 전자기기",
        t2: "Tier 2: 중간 광량 / 좁은 빔 / 전자기기",
        t3: "Tier 3: 높은 광량 / 넓은 빔 / 전자기기",
        isDetailed: true,
        detailedHtml: `
            <div class="dict-section-title">1. 핵심 수치</div>
            <div style="overflow-x:auto; margin-bottom:12px;">
                <table style="width:100%; border-collapse:collapse; font-size:0.88rem; color:#d4d4d8; text-align:left;">
                    <thead><tr style="border-bottom:1.5px solid var(--accent-vibrant); color:var(--accent-light);">
                        <th style="padding:6px 8px;">구분</th><th style="padding:6px 8px;">Tier I</th><th style="padding:6px 8px;">Tier II</th><th style="padding:6px 8px;">Tier III</th>
                    </tr></thead>
                    <tbody><tr>
                        <td style="padding:6px 8px;font-weight:700;color:#fff;">스펙</td>
                        <td style="padding:6px 8px;">낮은 광량 / 좁은 빔 / 전자기기</td>
                        <td style="padding:6px 8px;">중간 광량 / 좁은 빔 / 전자기기</td>
                        <td style="padding:6px 8px;">높은 광량 / 넓은 빔 / 전자기기</td>
                    </tr></tbody>
                </table>
            </div>
            <div class="dict-section-title">2. 사용법 & 실전 메커니즘</div>
            <p class="dict-text">손전등은 증거 장비가 아니라 시야 확보용입니다. 사냥 중 같은 층에서 유령이 가까워지면 깜빡이며, 일반적으로 10m 이내에서 간섭이 발생합니다. 라이주는 전자기기 감지 범위가 더 넓습니다.</p>
            <div class="dict-section-title">3. 실전 판별 포인트</div>
            <p class="dict-text">• <strong>티어 차이는 단순한 상위호환이 아닙니다.</strong> 같은 장비라도 전자기기 여부, 감지 방식, 설치 방식이 달라 실제 조사법이 달라질 수 있습니다.<br>• 수치가 적용되는 범위는 장비의 <strong>티어·유령 상태·난이도</strong>에 따라 달라질 수 있으므로, 특정 유령의 특수 능력과 함께 확인하세요.</p>
        `
    },
    {
        name: "십자가",
        category: "방어 / 안전",
        t1: "Tier 1: 3m / 1회 방어",
        t2: "Tier 2: 4m / 2회 방어",
        t3: "Tier 3: 5m / 2회 방어 + 미사용 상태에서 저주받은 사냥 1회 방어 가능",
        isDetailed: true,
        detailedHtml: `
            <div class="dict-section-title">1. 핵심 수치</div>
            <div style="overflow-x:auto; margin-bottom:12px;">
                <table style="width:100%; border-collapse:collapse; font-size:0.88rem; color:#d4d4d8; text-align:left;">
                    <thead><tr style="border-bottom:1.5px solid var(--accent-vibrant); color:var(--accent-light);">
                        <th style="padding:6px 8px;">구분</th><th style="padding:6px 8px;">Tier I</th><th style="padding:6px 8px;">Tier II</th><th style="padding:6px 8px;">Tier III</th>
                    </tr></thead>
                    <tbody><tr>
                        <td style="padding:6px 8px;font-weight:700;color:#fff;">스펙</td>
                        <td style="padding:6px 8px;">3m / 1회 방어</td>
                        <td style="padding:6px 8px;">4m / 2회 방어</td>
                        <td style="padding:6px 8px;">5m / 2회 방어 + 미사용 상태에서 저주받은 사냥 1회 방어 가능</td>
                    </tr></tbody>
                </table>
            </div>
            <div class="dict-section-title">2. 사용법 & 실전 메커니즘</div>
            <p class="dict-text">십자가는 유령이 범위 안에서 사냥을 시작하려 할 때 사용됩니다. 방어 성공 후 다음 일반 사냥 시도까지 기본 25초, 데몬은 20초 대기합니다. 데몬은 범위가 50% 증가하여 T1 4.5m / T2 6m / T3 7.5m입니다. 갈루는 분노 상태에서 범위 -2m, 약화 상태에서 +1m입니다. 방어 성공 시 EMF 2가 발생하며 EMF 5 유령이라면 EMF 5가 될 수 있습니다.</p>
            <div class="dict-section-title">3. 실전 판별 포인트</div>
            <p class="dict-text">• <strong>티어 차이는 단순한 상위호환이 아닙니다.</strong> 같은 장비라도 전자기기 여부, 감지 방식, 설치 방식이 달라 실제 조사법이 달라질 수 있습니다.<br>• 수치가 적용되는 범위는 장비의 <strong>티어·유령 상태·난이도</strong>에 따라 달라질 수 있으므로, 특정 유령의 특수 능력과 함께 확인하세요.</p>
        `
    },
    {
        name: "정화향초",
        category: "방어 / 안전 / 은신",
        t1: "Tier 1: 3m / 연소 5초 / 사냥 중 실명 5초",
        t2: "Tier 2: 4m / 연소 6초 / 실명 5초 + 5초 동안 속도 50%",
        t3: "Tier 3: 5m / 연소 7초 / 실명 5초 + 5초 동안 이동 정지",
        isDetailed: true,
        detailedHtml: `
            <div class="dict-section-title">1. 핵심 수치</div>
            <div style="overflow-x:auto; margin-bottom:12px;">
                <table style="width:100%; border-collapse:collapse; font-size:0.88rem; color:#d4d4d8; text-align:left;">
                    <thead><tr style="border-bottom:1.5px solid var(--accent-vibrant); color:var(--accent-light);">
                        <th style="padding:6px 8px;">구분</th><th style="padding:6px 8px;">Tier I</th><th style="padding:6px 8px;">Tier II</th><th style="padding:6px 8px;">Tier III</th>
                    </tr></thead>
                    <tbody><tr>
                        <td style="padding:6px 8px;font-weight:700;color:#fff;">스펙</td>
                        <td style="padding:6px 8px;">3m / 연소 5초 / 사냥 중 실명 5초</td>
                        <td style="padding:6px 8px;">4m / 연소 6초 / 실명 5초 + 5초 동안 속도 50%</td>
                        <td style="padding:6px 8px;">5m / 연소 7초 / 실명 5초 + 5초 동안 이동 정지</td>
                    </tr></tbody>
                </table>
            </div>
            <div class="dict-section-title">2. 사용법 & 실전 메커니즘</div>
            <p class="dict-text">일반 정화 효과는 데몬 60초, 스피릿 180초, 그 외 유령 90초 동안 일반 사냥 시작을 막습니다. 사냥 중에는 유령을 강제로 방황 상태로 만들고 잠시 플레이어를 감지·처치하지 못하게 합니다. 갈루는 분노 4초 / 약화 6초, 모로이는 7초 동안 실명됩니다.</p>
            <div class="dict-section-title">3. 실전 판별 포인트</div>
            <p class="dict-text">• <strong>티어 차이는 단순한 상위호환이 아닙니다.</strong> 같은 장비라도 전자기기 여부, 감지 방식, 설치 방식이 달라 실제 조사법이 달라질 수 있습니다.<br>• 수치가 적용되는 범위는 장비의 <strong>티어·유령 상태·난이도</strong>에 따라 달라질 수 있으므로, 특정 유령의 특수 능력과 함께 확인하세요.</p>
        `
    },
    {
        name: "양초",
        category: "정신력 보존 / 조명",
        t1: "Tier 1: 2m 효과 범위 / 5분 / 정신력 감소 33% 완화",
        t2: "Tier 2: 2m / 10분 / 50% 완화 / 놓아둔 상태에서도 효과",
        t3: "Tier 3: 2m / 계약 내내 유지 / 66% 완화 / 방수",
        isDetailed: true,
        detailedHtml: `
            <div class="dict-section-title">1. 핵심 수치</div>
            <div style="overflow-x:auto; margin-bottom:12px;">
                <table style="width:100%; border-collapse:collapse; font-size:0.88rem; color:#d4d4d8; text-align:left;">
                    <thead><tr style="border-bottom:1.5px solid var(--accent-vibrant); color:var(--accent-light);">
                        <th style="padding:6px 8px;">구분</th><th style="padding:6px 8px;">Tier I</th><th style="padding:6px 8px;">Tier II</th><th style="padding:6px 8px;">Tier III</th>
                    </tr></thead>
                    <tbody><tr>
                        <td style="padding:6px 8px;font-weight:700;color:#fff;">스펙</td>
                        <td style="padding:6px 8px;">2m 효과 범위 / 5분 / 정신력 감소 33% 완화</td>
                        <td style="padding:6px 8px;">2m / 10분 / 50% 완화 / 놓아둔 상태에서도 효과</td>
                        <td style="padding:6px 8px;">2m / 계약 내내 유지 / 66% 완화 / 방수</td>
                    </tr></tbody>
                </table>
            </div>
            <div class="dict-section-title">2. 사용법 & 실전 메커니즘</div>
            <p class="dict-text">불이 켜진 양초는 어둠으로 인한 수동 정신력 감소만 완화하며 유령 이벤트나 사망 등 다른 정신력 감소에는 영향을 주지 않습니다. 유령은 가까이에서 양초를 끌 수 있고, 온료는 불꽃을 이용한 사냥 메커니즘을 가집니다. 모든 티어는 비전자기기입니다.</p>
            <div class="dict-section-title">3. 실전 판별 포인트</div>
            <p class="dict-text">• <strong>티어 차이는 단순한 상위호환이 아닙니다.</strong> 같은 장비라도 전자기기 여부, 감지 방식, 설치 방식이 달라 실제 조사법이 달라질 수 있습니다.<br>• 수치가 적용되는 범위는 장비의 <strong>티어·유령 상태·난이도</strong>에 따라 달라질 수 있으므로, 특정 유령의 특수 능력과 함께 확인하세요.</p>
        `
    },
    {
        name: "라이터",
        category: "도구 / 라이터",
        t1: "Tier 1: 성냥 10개 / 한 개당 10초 / 총 100초",
        t2: "Tier 2: 총 5분 / 가스 라이터",
        t3: "Tier 3: 총 10분 / 방수 / 더 큰 불빛",
        isDetailed: true,
        detailedHtml: `
            <div class="dict-section-title">1. 핵심 수치</div>
            <div style="overflow-x:auto; margin-bottom:12px;">
                <table style="width:100%; border-collapse:collapse; font-size:0.88rem; color:#d4d4d8; text-align:left;">
                    <thead><tr style="border-bottom:1.5px solid var(--accent-vibrant); color:var(--accent-light);">
                        <th style="padding:6px 8px;">구분</th><th style="padding:6px 8px;">Tier I</th><th style="padding:6px 8px;">Tier II</th><th style="padding:6px 8px;">Tier III</th>
                    </tr></thead>
                    <tbody><tr>
                        <td style="padding:6px 8px;font-weight:700;color:#fff;">스펙</td>
                        <td style="padding:6px 8px;">성냥 10개 / 한 개당 10초 / 총 100초</td>
                        <td style="padding:6px 8px;">총 5분 / 가스 라이터</td>
                        <td style="padding:6px 8px;">총 10분 / 방수 / 더 큰 불빛</td>
                    </tr></tbody>
                </table>
            </div>
            <div class="dict-section-title">2. 사용법 & 실전 메커니즘</div>
            <p class="dict-text">향초·양초·소환진 등 불을 붙이는 용도입니다. T1은 성냥 10개가 각각 10초씩 지속됩니다. T1·T2는 폭우에 노출되면 꺼질 수 있지만 T3는 방수입니다. 인벤토리의 특수 슬롯을 사용합니다.</p>
            <div class="dict-section-title">3. 실전 판별 포인트</div>
            <p class="dict-text">• <strong>티어 차이는 단순한 상위호환이 아닙니다.</strong> 같은 장비라도 전자기기 여부, 감지 방식, 설치 방식이 달라 실제 조사법이 달라질 수 있습니다.<br>• 수치가 적용되는 범위는 장비의 <strong>티어·유령 상태·난이도</strong>에 따라 달라질 수 있으므로, 특정 유령의 특수 능력과 함께 확인하세요.</p>
        `
    },
    {
        name: "소금",
        category: "증거 보조 / 동선 추적",
        t1: "Tier 1: 2회 / 작은 소금 더미",
        t2: "Tier 2: 3회 / 긴 소금 줄",
        t3: "Tier 3: 3회 / 긴 검은 소금 / 사냥 중 2초 감속",
        isDetailed: true,
        detailedHtml: `
            <div class="dict-section-title">1. 핵심 수치</div>
            <div style="overflow-x:auto; margin-bottom:12px;">
                <table style="width:100%; border-collapse:collapse; font-size:0.88rem; color:#d4d4d8; text-align:left;">
                    <thead><tr style="border-bottom:1.5px solid var(--accent-vibrant); color:var(--accent-light);">
                        <th style="padding:6px 8px;">구분</th><th style="padding:6px 8px;">Tier I</th><th style="padding:6px 8px;">Tier II</th><th style="padding:6px 8px;">Tier III</th>
                    </tr></thead>
                    <tbody><tr>
                        <td style="padding:6px 8px;font-weight:700;color:#fff;">스펙</td>
                        <td style="padding:6px 8px;">2회 / 작은 소금 더미</td>
                        <td style="padding:6px 8px;">3회 / 긴 소금 줄</td>
                        <td style="padding:6px 8px;">3회 / 긴 검은 소금 / 사냥 중 2초 감속</td>
                    </tr></tbody>
                </table>
            </div>
            <div class="dict-section-title">2. 사용법 & 실전 메커니즘</div>
            <p class="dict-text">유령이 소금을 밟으면 이동 흔적이 남고, UV 증거 유령은 일시적인 발자국을 남길 수 있습니다. 레이스는 소금을 전혀 밟지 않으며, 분노 상태의 갈루도 소금을 무시합니다. T3는 평상시 유령이 소금 줄을 만나면 잠시 되돌아가고, 사냥 중에는 속도가 50% 감소합니다.</p>
            <div class="dict-section-title">3. 실전 판별 포인트</div>
            <p class="dict-text">• <strong>티어 차이는 단순한 상위호환이 아닙니다.</strong> 같은 장비라도 전자기기 여부, 감지 방식, 설치 방식이 달라 실제 조사법이 달라질 수 있습니다.<br>• 수치가 적용되는 범위는 장비의 <strong>티어·유령 상태·난이도</strong>에 따라 달라질 수 있으므로, 특정 유령의 특수 능력과 함께 확인하세요.</p>
        `
    },
    {
        name: "정신력 약",
        category: "생존 / 정신력 회복",
        t1: "Tier 1: 정신력 회복량은 난이도에 따라 동일 / 회복 시간 20초",
        t2: "Tier 2: 동일 회복량 / 회복 시간 10초",
        t3: "Tier 3: 동일 회복량 / 회복 10초 + 10초 동안 무한 달리기",
        isDetailed: true,
        detailedHtml: `
            <div class="dict-section-title">1. 핵심 수치</div>
            <div style="overflow-x:auto; margin-bottom:12px;">
                <table style="width:100%; border-collapse:collapse; font-size:0.88rem; color:#d4d4d8; text-align:left;">
                    <thead><tr style="border-bottom:1.5px solid var(--accent-vibrant); color:var(--accent-light);">
                        <th style="padding:6px 8px;">구분</th><th style="padding:6px 8px;">Tier I</th><th style="padding:6px 8px;">Tier II</th><th style="padding:6px 8px;">Tier III</th>
                    </tr></thead>
                    <tbody><tr>
                        <td style="padding:6px 8px;font-weight:700;color:#fff;">스펙</td>
                        <td style="padding:6px 8px;">정신력 회복량은 난이도에 따라 동일 / 회복 시간 20초</td>
                        <td style="padding:6px 8px;">동일 회복량 / 회복 시간 10초</td>
                        <td style="padding:6px 8px;">동일 회복량 / 회복 10초 + 10초 동안 무한 달리기</td>
                    </tr></tbody>
                </table>
            </div>
            <div class="dict-section-title">2. 사용법 & 실전 메커니즘</div>
            <p class="dict-text">약의 티어가 정신력 회복량 자체를 바꾸지는 않습니다. 회복량은 난이도 설정에 따라 달라집니다. T3는 복용 후 10초 동안 달리기 스태미나가 소모되지 않습니다. 정신력이 95%보다 높으면 복용할 수 없습니다.</p>
            <div class="dict-section-title">3. 실전 판별 포인트</div>
            <p class="dict-text">• <strong>티어 차이는 단순한 상위호환이 아닙니다.</strong> 같은 장비라도 전자기기 여부, 감지 방식, 설치 방식이 달라 실제 조사법이 달라질 수 있습니다.<br>• 수치가 적용되는 범위는 장비의 <strong>티어·유령 상태·난이도</strong>에 따라 달라질 수 있으므로, 특정 유령의 특수 능력과 함께 확인하세요.</p>
        `
    },
    {
        name: "카메라",
        category: "정보 수집 / 보상 획득",
        t1: "Tier 1: 사진 간 대기 3초",
        t2: "Tier 2: 2초 / 화면 표시 / 중간 간섭 저항",
        t3: "Tier 3: 1초 / 화면 표시 / 높은 간섭 저항",
        isDetailed: true,
        detailedHtml: `
            <div class="dict-section-title">1. 핵심 수치</div>
            <div style="overflow-x:auto; margin-bottom:12px;">
                <table style="width:100%; border-collapse:collapse; font-size:0.88rem; color:#d4d4d8; text-align:left;">
                    <thead><tr style="border-bottom:1.5px solid var(--accent-vibrant); color:var(--accent-light);">
                        <th style="padding:6px 8px;">구분</th><th style="padding:6px 8px;">Tier I</th><th style="padding:6px 8px;">Tier II</th><th style="padding:6px 8px;">Tier III</th>
                    </tr></thead>
                    <tbody><tr>
                        <td style="padding:6px 8px;font-weight:700;color:#fff;">스펙</td>
                        <td style="padding:6px 8px;">사진 간 대기 3초</td>
                        <td style="padding:6px 8px;">2초 / 화면 표시 / 중간 간섭 저항</td>
                        <td style="padding:6px 8px;">1초 / 화면 표시 / 높은 간섭 저항</td>
                    </tr></tbody>
                </table>
            </div>
            <div class="dict-section-title">2. 사용법 & 실전 메커니즘</div>
            <p class="dict-text">카메라는 사진 증거 수집용이며 처음 5장의 유효 사진만 보상·목표에 반영됩니다. T2·T3는 화면 미리보기가 있습니다. 사냥 중 T2·T3는 전자기기로 유령을 유인할 수 있으며, T1은 사진을 찍을 때만 유인됩니다.</p>
            <div class="dict-section-title">3. 실전 판별 포인트</div>
            <p class="dict-text">• <strong>티어 차이는 단순한 상위호환이 아닙니다.</strong> 같은 장비라도 전자기기 여부, 감지 방식, 설치 방식이 달라 실제 조사법이 달라질 수 있습니다.<br>• 수치가 적용되는 범위는 장비의 <strong>티어·유령 상태·난이도</strong>에 따라 달라질 수 있으므로, 특정 유령의 특수 능력과 함께 확인하세요.</p>
        `
    },
    {
        name: "마이크로폰",
        category: "정보 수집 / 대형 맵 탐색",
        t1: "Tier 1: 20m / 넓은 방향성 / 같은 층",
        t2: "Tier 2: 30m / 넓은 방향성 / 소리 크기 표시",
        t3: "Tier 3: 30m / 거리·방향 표시 / 위·아래층 소리 감지",
        isDetailed: true,
        detailedHtml: `
            <div class="dict-section-title">1. 핵심 수치</div>
            <div style="overflow-x:auto; margin-bottom:12px;">
                <table style="width:100%; border-collapse:collapse; font-size:0.88rem; color:#d4d4d8; text-align:left;">
                    <thead><tr style="border-bottom:1.5px solid var(--accent-vibrant); color:var(--accent-light);">
                        <th style="padding:6px 8px;">구분</th><th style="padding:6px 8px;">Tier I</th><th style="padding:6px 8px;">Tier II</th><th style="padding:6px 8px;">Tier III</th>
                    </tr></thead>
                    <tbody><tr>
                        <td style="padding:6px 8px;font-weight:700;color:#fff;">스펙</td>
                        <td style="padding:6px 8px;">20m / 넓은 방향성 / 같은 층</td>
                        <td style="padding:6px 8px;">30m / 넓은 방향성 / 소리 크기 표시</td>
                        <td style="padding:6px 8px;">30m / 거리·방향 표시 / 위·아래층 소리 감지</td>
                    </tr></tbody>
                </table>
            </div>
            <div class="dict-section-title">2. 사용법 & 실전 메커니즘</div>
            <p class="dict-text">약한 유령의 초자연적 소리를 증폭해 들을 수 있고 벽을 통과하는 소리도 감지합니다. 전방 약 110°의 소리를 중심으로 수집합니다. 밴시 고유 비명, 모로이의 저주, 마이링의 높은 초자연적 소리 빈도 등 유령 특수 판별에 사용할 수 있습니다.</p>
            <div class="dict-section-title">3. 실전 판별 포인트</div>
            <p class="dict-text">• <strong>티어 차이는 단순한 상위호환이 아닙니다.</strong> 같은 장비라도 전자기기 여부, 감지 방식, 설치 방식이 달라 실제 조사법이 달라질 수 있습니다.<br>• 수치가 적용되는 범위는 장비의 <strong>티어·유령 상태·난이도</strong>에 따라 달라질 수 있으므로, 특정 유령의 특수 능력과 함께 확인하세요.</p>
        `
    },
    {
        name: "모션 센서",
        category: "정보 수집 / 동선 감지",
        t1: "Tier 1: 직선형 감지 / 벽 또는 바닥 설치 / 빛 표시",
        t2: "Tier 2: 직선 + 좁은 원뿔형 / 소리 표시 추가",
        t3: "Tier 3: 1.5m 구형 감지 / 유령 전용 / 감지 방향 회전",
        isDetailed: true,
        detailedHtml: `
            <div class="dict-section-title">1. 핵심 수치</div>
            <div style="overflow-x:auto; margin-bottom:12px;">
                <table style="width:100%; border-collapse:collapse; font-size:0.88rem; color:#d4d4d8; text-align:left;">
                    <thead><tr style="border-bottom:1.5px solid var(--accent-vibrant); color:var(--accent-light);">
                        <th style="padding:6px 8px;">구분</th><th style="padding:6px 8px;">Tier I</th><th style="padding:6px 8px;">Tier II</th><th style="padding:6px 8px;">Tier III</th>
                    </tr></thead>
                    <tbody><tr>
                        <td style="padding:6px 8px;font-weight:700;color:#fff;">스펙</td>
                        <td style="padding:6px 8px;">직선형 감지 / 벽 또는 바닥 설치 / 빛 표시</td>
                        <td style="padding:6px 8px;">직선 + 좁은 원뿔형 / 소리 표시 추가</td>
                        <td style="padding:6px 8px;">1.5m 구형 감지 / 유령 전용 / 감지 방향 회전</td>
                    </tr></tbody>
                </table>
            </div>
            <div class="dict-section-title">2. 사용법 & 실전 메커니즘</div>
            <p class="dict-text">T1은 플레이어·유령 등 여러 대상이 빔을 통과하면 반응합니다. T2는 직선과 원뿔형을 전환할 수 있습니다. T3는 바닥에만 설치하며 유령이 범위에 들어오거나 나갈 때 방향을 가리킵니다. 트럭 지도에서 감지 상태를 추적할 수 있습니다.</p>
            <div class="dict-section-title">3. 실전 판별 포인트</div>
            <p class="dict-text">• <strong>티어 차이는 단순한 상위호환이 아닙니다.</strong> 같은 장비라도 전자기기 여부, 감지 방식, 설치 방식이 달라 실제 조사법이 달라질 수 있습니다.<br>• 수치가 적용되는 범위는 장비의 <strong>티어·유령 상태·난이도</strong>에 따라 달라질 수 있으므로, 특정 유령의 특수 능력과 함께 확인하세요.</p>
        `
    },
    {
        name: "사운드 센서",
        category: "정보 수집 / 소리 감지",
        t1: "Tier 1: 5m 또는 10m / 구형 범위",
        t2: "Tier 2: 5m·10m·15m / 범위 선택",
        t3: "Tier 3: 5m·10m·15m / 방향에 따른 원뿔·측면·구형 형태",
        isDetailed: true,
        detailedHtml: `
            <div class="dict-section-title">1. 핵심 수치</div>
            <div style="overflow-x:auto; margin-bottom:12px;">
                <table style="width:100%; border-collapse:collapse; font-size:0.88rem; color:#d4d4d8; text-align:left;">
                    <thead><tr style="border-bottom:1.5px solid var(--accent-vibrant); color:var(--accent-light);">
                        <th style="padding:6px 8px;">구분</th><th style="padding:6px 8px;">Tier I</th><th style="padding:6px 8px;">Tier II</th><th style="padding:6px 8px;">Tier III</th>
                    </tr></thead>
                    <tbody><tr>
                        <td style="padding:6px 8px;font-weight:700;color:#fff;">스펙</td>
                        <td style="padding:6px 8px;">5m 또는 10m / 구형 범위</td>
                        <td style="padding:6px 8px;">5m·10m·15m / 범위 선택</td>
                        <td style="padding:6px 8px;">5m·10m·15m / 방향에 따른 원뿔·측면·구형 형태</td>
                    </tr></tbody>
                </table>
            </div>
            <div class="dict-section-title">2. 사용법 & 실전 메커니즘</div>
            <p class="dict-text">설치 후 트럭의 Sound Monitor에서 범위 안의 소리를 확인합니다. 화면 수치는 감지된 소리의 총 음량이며 약 1초마다 갱신됩니다. 유령 활동 위치를 좁히거나 고스트 라이팅 소리를 원격으로 감시하는 데 유용합니다.</p>
            <div class="dict-section-title">3. 실전 판별 포인트</div>
            <p class="dict-text">• <strong>티어 차이는 단순한 상위호환이 아닙니다.</strong> 같은 장비라도 전자기기 여부, 감지 방식, 설치 방식이 달라 실제 조사법이 달라질 수 있습니다.<br>• 수치가 적용되는 범위는 장비의 <strong>티어·유령 상태·난이도</strong>에 따라 달라질 수 있으므로, 특정 유령의 특수 능력과 함께 확인하세요.</p>
        `
    },
    {
        name: "사운드 레코더",
        category: "정보 수집 / 음성 녹음",
        t1: "Tier 1: 3m / 기본 녹음",
        t2: "Tier 2: 5m / 화면 표시 / 정확도 향상",
        t3: "Tier 3: 5m / 거리·방향 표시",
        isDetailed: true,
        detailedHtml: `
            <div class="dict-section-title">1. 핵심 수치</div>
            <div style="overflow-x:auto; margin-bottom:12px;">
                <table style="width:100%; border-collapse:collapse; font-size:0.88rem; color:#d4d4d8; text-align:left;">
                    <thead><tr style="border-bottom:1.5px solid var(--accent-vibrant); color:var(--accent-light);">
                        <th style="padding:6px 8px;">구분</th><th style="padding:6px 8px;">Tier I</th><th style="padding:6px 8px;">Tier II</th><th style="padding:6px 8px;">Tier III</th>
                    </tr></thead>
                    <tbody><tr>
                        <td style="padding:6px 8px;font-weight:700;color:#fff;">스펙</td>
                        <td style="padding:6px 8px;">3m / 기본 녹음</td>
                        <td style="padding:6px 8px;">5m / 화면 표시 / 정확도 향상</td>
                        <td style="padding:6px 8px;">5m / 거리·방향 표시</td>
                    </tr></tbody>
                </table>
            </div>
            <div class="dict-section-title">2. 사용법 & 실전 메커니즘</div>
            <p class="dict-text">유령의 초자연적 소리, 이벤트, 주파수 측정기 응답, 라이팅, EMF 5 등의 소리를 녹음할 수 있습니다. 계약당 최대 3개의 오디오 클립을 저장할 수 있습니다. 모로이는 성공적인 녹음으로 플레이어를 저주할 수 있고, 밴시는 고유 비명을 낼 확률이 있습니다.</p>
            <div class="dict-section-title">3. 실전 판별 포인트</div>
            <p class="dict-text">• <strong>티어 차이는 단순한 상위호환이 아닙니다.</strong> 같은 장비라도 전자기기 여부, 감지 방식, 설치 방식이 달라 실제 조사법이 달라질 수 있습니다.<br>• 수치가 적용되는 범위는 장비의 <strong>티어·유령 상태·난이도</strong>에 따라 달라질 수 있으므로, 특정 유령의 특수 능력과 함께 확인하세요.</p>
        `
    },
    {
        name: "헤드기어",
        category: "생존 / 편의성 장비",
        t1: "Tier 1: 머리 장착 카메라 / 트럭에서 시야 공유 / 전자기기",
        t2: "Tier 2: 헤드 램프 / 중간 광량 / 전자기기",
        t3: "Tier 3: 야간 투시경 / 강한 초자연 간섭 / 전자기기",
        isDetailed: true,
        detailedHtml: `
            <div class="dict-section-title">1. 핵심 수치</div>
            <div style="overflow-x:auto; margin-bottom:12px;">
                <table style="width:100%; border-collapse:collapse; font-size:0.88rem; color:#d4d4d8; text-align:left;">
                    <thead><tr style="border-bottom:1.5px solid var(--accent-vibrant); color:var(--accent-light);">
                        <th style="padding:6px 8px;">구분</th><th style="padding:6px 8px;">Tier I</th><th style="padding:6px 8px;">Tier II</th><th style="padding:6px 8px;">Tier III</th>
                    </tr></thead>
                    <tbody><tr>
                        <td style="padding:6px 8px;font-weight:700;color:#fff;">스펙</td>
                        <td style="padding:6px 8px;">머리 장착 카메라 / 트럭에서 시야 공유 / 전자기기</td>
                        <td style="padding:6px 8px;">헤드 램프 / 중간 광량 / 전자기기</td>
                        <td style="padding:6px 8px;">야간 투시경 / 강한 초자연 간섭 / 전자기기</td>
                    </tr></tbody>
                </table>
            </div>
            <div class="dict-section-title">2. 사용법 & 실전 메커니즘</div>
            <p class="dict-text">T1은 착용자의 영상을 트럭에서 볼 수 있어 혼자 Spirit Box를 사용하는 플레이어를 보조하기 좋습니다. T2는 인벤토리 슬롯을 차지하지 않는 머리 조명입니다. T3는 어두운 곳을 볼 수 있지만 유령 근처에서는 화면 왜곡이 커집니다. T3도 안전한 장비가 아니라 전자기기입니다.</p>
            <div class="dict-section-title">3. 실전 판별 포인트</div>
            <p class="dict-text">• <strong>티어 차이는 단순한 상위호환이 아닙니다.</strong> 같은 장비라도 전자기기 여부, 감지 방식, 설치 방식이 달라 실제 조사법이 달라질 수 있습니다.<br>• 수치가 적용되는 범위는 장비의 <strong>티어·유령 상태·난이도</strong>에 따라 달라질 수 있으므로, 특정 유령의 특수 능력과 함께 확인하세요.</p>
        `
    },
    {
        name: "삼각대",
        category: "보조 / 카메라 거치",
        t1: "Tier 1: 낮은 안정성 / 비디오 카메라 거치",
        t2: "Tier 2: 중간 안정성 / 트럭에서 회전 조작",
        t3: "Tier 3: 높은 안정성 / 회전 조작",
        isDetailed: true,
        detailedHtml: `
            <div class="dict-section-title">1. 핵심 수치</div>
            <div style="overflow-x:auto; margin-bottom:12px;">
                <table style="width:100%; border-collapse:collapse; font-size:0.88rem; color:#d4d4d8; text-align:left;">
                    <thead><tr style="border-bottom:1.5px solid var(--accent-vibrant); color:var(--accent-light);">
                        <th style="padding:6px 8px;">구분</th><th style="padding:6px 8px;">Tier I</th><th style="padding:6px 8px;">Tier II</th><th style="padding:6px 8px;">Tier III</th>
                    </tr></thead>
                    <tbody><tr>
                        <td style="padding:6px 8px;font-weight:700;color:#fff;">스펙</td>
                        <td style="padding:6px 8px;">낮은 안정성 / 비디오 카메라 거치</td>
                        <td style="padding:6px 8px;">중간 안정성 / 트럭에서 회전 조작</td>
                        <td style="padding:6px 8px;">높은 안정성 / 회전 조작</td>
                    </tr></tbody>
                </table>
            </div>
            <div class="dict-section-title">2. 사용법 & 실전 메커니즘</div>
            <p class="dict-text">비디오 카메라를 장착해 좋은 위치에 설치할 수 있습니다. T2·T3는 트럭의 카메라 화면에서 삼각대 방향을 회전시킬 수 있습니다. 유령은 카메라를 넘어뜨릴 수 있으며 티어가 높을수록 안정성이 좋아집니다.</p>
            <div class="dict-section-title">3. 실전 판별 포인트</div>
            <p class="dict-text">• <strong>티어 차이는 단순한 상위호환이 아닙니다.</strong> 같은 장비라도 전자기기 여부, 감지 방식, 설치 방식이 달라 실제 조사법이 달라질 수 있습니다.<br>• 수치가 적용되는 범위는 장비의 <strong>티어·유령 상태·난이도</strong>에 따라 달라질 수 있으므로, 특정 유령의 특수 능력과 함께 확인하세요.</p>
        `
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
            <p class="dict-text" style="text-align:right; margin-top:10px;">번역: 흠먐먀</p>
        `
    },
];
