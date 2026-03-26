// IT/SW 직종 찾기 미니게임

const quizData = {
    questions: [
        {
            id: 1,
            question: "새로운 프로젝트를 시작할 때 당신의 스타일은?",
            options: [
                { text: "전체 구조를 먼저 설계하고 체계적으로 진행한다", scores: { backend: 2, architect: 2 } },
                { text: "눈에 보이는 결과물을 먼저 만들어본다", scores: { frontend: 2, designer: 1 } },
                { text: "데이터를 수집하고 분석하며 방향을 정한다", scores: { data: 2, ml: 1 } },
                { text: "팀원들과 아이디어를 나누며 함께 결정한다", scores: { pm: 2, devops: 1 } }
            ]
        },
        {
            id: 2,
            question: "가장 흥미롭게 느껴지는 작업은?",
            options: [
                { text: "복잡한 알고리즘 문제를 해결하는 것", scores: { backend: 2, ml: 2 } },
                { text: "아름답고 사용하기 편한 인터페이스 만들기", scores: { frontend: 2, designer: 2 } },
                { text: "대용량 데이터에서 인사이트 발견하기", scores: { data: 2, ml: 1 } },
                { text: "시스템을 자동화하고 최적화하기", scores: { devops: 2, backend: 1 } }
            ]
        },
        {
            id: 3,
            question: "문제가 발생했을 때 당신의 접근 방식은?",
            options: [
                { text: "로그를 분석하고 디버깅으로 원인을 찾는다", scores: { backend: 2, devops: 1 } },
                { text: "사용자 관점에서 문제를 재현해본다", scores: { frontend: 1, designer: 2 } },
                { text: "데이터를 시각화해서 패턴을 찾는다", scores: { data: 2, ml: 1 } },
                { text: "팀과 논의하며 다양한 의견을 수렴한다", scores: { pm: 2, architect: 1 } }
            ]
        },
        {
            id: 4,
            question: "어떤 기술 스택에 가장 끌리나요?",
            options: [
                { text: "Python, Java, Database, API 설계", scores: { backend: 2, data: 1 } },
                { text: "React, Vue, HTML/CSS, 애니메이션", scores: { frontend: 2, designer: 1 } },
                { text: "TensorFlow, PyTorch, Jupyter Notebook", scores: { ml: 2, data: 1 } },
                { text: "Docker, Kubernetes, AWS, CI/CD", scores: { devops: 2, architect: 1 } }
            ]
        },
        {
            id: 5,
            question: "이상적인 업무 환경은?",
            options: [
                { text: "조용히 집중해서 코드를 작성하는 환경", scores: { backend: 2, ml: 1 } },
                { text: "디자이너와 협업하며 창의적으로 일하는 환경", scores: { frontend: 2, designer: 2 } },
                { text: "데이터와 차트에 둘러싸여 분석하는 환경", scores: { data: 2, ml: 1 } },
                { text: "여러 팀과 소통하며 조율하는 환경", scores: { pm: 2, devops: 1 } }
            ]
        },
        {
            id: 6,
            question: "가장 배우고 싶은 분야는?",
            options: [
                { text: "시스템 아키텍처와 대규모 서비스 설계", scores: { architect: 2, backend: 1 } },
                { text: "UX/UI 디자인과 인터랙션", scores: { designer: 2, frontend: 1 } },
                { text: "인공지능과 딥러닝 기술", scores: { ml: 2, data: 1 } },
                { text: "클라우드와 인프라 관리", scores: { devops: 2, architect: 1 } }
            ]
        },
        {
            id: 7,
            question: "프로젝트에서 가장 보람 있는 순간은?",
            options: [
                { text: "복잡한 기능이 에러 없이 동작할 때", scores: { backend: 2, architect: 1 } },
                { text: "사용자가 UI를 직관적으로 이해할 때", scores: { frontend: 2, designer: 2 } },
                { text: "예측 모델의 정확도가 높아졌을 때", scores: { ml: 2, data: 1 } },
                { text: "팀이 목표를 성공적으로 달성했을 때", scores: { pm: 2, devops: 1 } }
            ]
        },
        {
            id: 8,
            question: "여가 시간에 주로 하는 활동은?",
            options: [
                { text: "알고리즘 문제 풀기나 사이드 프로젝트", scores: { backend: 2, ml: 1 } },
                { text: "웹사이트나 앱 디자인 구경하기", scores: { frontend: 1, designer: 2 } },
                { text: "데이터 관련 기사나 연구 읽기", scores: { data: 2, ml: 1 } },
                { text: "새로운 도구나 서비스 체험해보기", scores: { devops: 1, pm: 2 } }
            ]
        },
        {
            id: 9,
            question: "동료들이 당신에게 자주 요청하는 것은?",
            options: [
                { text: "복잡한 로직이나 버그 해결 도움", scores: { backend: 2, architect: 1 } },
                { text: "화면 레이아웃이나 디자인 피드백", scores: { frontend: 1, designer: 2 } },
                { text: "데이터 분석이나 통계 관련 질문", scores: { data: 2, ml: 1 } },
                { text: "일정 조율이나 의사결정 조언", scores: { pm: 2, devops: 1 } }
            ]
        },
        {
            id: 10,
            question: "5년 후 당신의 이상적인 모습은?",
            options: [
                { text: "핵심 시스템을 설계하는 시니어 개발자", scores: { backend: 2, architect: 2 } },
                { text: "사용자 경험을 이끄는 프론트엔드/UX 전문가", scores: { frontend: 2, designer: 2 } },
                { text: "AI/ML 분야의 연구원 또는 데이터 사이언티스트", scores: { ml: 2, data: 2 } },
                { text: "프로젝트를 성공으로 이끄는 PM 또는 CTO", scores: { pm: 2, devops: 1, architect: 1 } }
            ]
        },
        {
            id: 11,
            question: "학교 과제를 할 때 당신의 스타일은?",
            options: [
                { text: "효율적인 코드 구조와 성능 최적화에 집중한다", scores: { backend: 2, architect: 1 } },
                { text: "결과물의 시각적 완성도를 높이는 데 공을 들인다", scores: { frontend: 2, designer: 2 } },
                { text: "데이터를 수집하고 분석 결과를 도출하는 것을 좋아한다", scores: { data: 2, ml: 1 } },
                { text: "팀원들의 역할을 배분하고 일정을 관리한다", scores: { pm: 2, devops: 1 } }
            ]
        },
        {
            id: 12,
            question: "새로운 기술을 배울 때 선호하는 방식은?",
            options: [
                { text: "공식 문서를 꼼꼼히 읽고 원리를 이해한다", scores: { backend: 2, architect: 1 } },
                { text: "튜토리얼을 따라 하며 바로 결과물을 만들어본다", scores: { frontend: 2, designer: 1 } },
                { text: "관련 논문이나 연구 자료를 찾아본다", scores: { ml: 2, data: 1 } },
                { text: "실제 프로젝트에 적용해보며 배운다", scores: { devops: 2, pm: 1 } }
            ]
        },
        {
            id: 13,
            question: "가장 관심 있는 IT 트렌드는?",
            options: [
                { text: "마이크로서비스, 서버리스 아키텍처", scores: { backend: 2, architect: 2 } },
                { text: "새로운 프레임워크와 UI/UX 트렌드", scores: { frontend: 2, designer: 1 } },
                { text: "생성형 AI, LLM, 자율주행 기술", scores: { ml: 2, data: 1 } },
                { text: "클라우드 네이티브, 컨테이너 오케스트레이션", scores: { devops: 2, architect: 1 } }
            ]
        },
        {
            id: 14,
            question: "팀 프로젝트에서 맡고 싶은 역할은?",
            options: [
                { text: "핵심 기능의 로직을 설계하고 구현하는 역할", scores: { backend: 2, ml: 1 } },
                { text: "사용자가 보는 화면을 구현하는 역할", scores: { frontend: 2, designer: 1 } },
                { text: "데이터를 수집/분석하고 인사이트를 도출하는 역할", scores: { data: 2, ml: 1 } },
                { text: "전체 일정과 방향을 조율하는 역할", scores: { pm: 2, architect: 1 } }
            ]
        },
        {
            id: 15,
            question: "스트레스를 받을 때 나타나는 모습은?",
            options: [
                { text: "혼자 조용히 문제를 분석하고 해결책을 찾는다", scores: { backend: 2, ml: 1 } },
                { text: "일단 손을 움직여 무언가를 만들어본다", scores: { frontend: 2, designer: 1 } },
                { text: "상황을 객관적으로 데이터화해서 정리한다", scores: { data: 2, architect: 1 } },
                { text: "동료들과 대화하며 해결 방안을 모색한다", scores: { pm: 2, devops: 1 } }
            ]
        }
    ],
    results: {
        backend: {
            title: "백엔드 개발자",
            icon: "⚙️",
            description: "당신은 논리적이고 체계적인 사고를 가진 백엔드 개발자 유형입니다! 서버, 데이터베이스, API 설계 등 시스템의 핵심을 담당하는 역할이 잘 어울립니다.",
            traits: ["논리적 사고", "문제 해결 능력", "시스템 설계", "안정성 추구", "꼼꼼함"]
        },
        frontend: {
            title: "프론트엔드 개발자",
            icon: "🎨",
            description: "당신은 창의적이고 사용자 중심적인 프론트엔드 개발자 유형입니다! 사용자가 직접 보고 상호작용하는 인터페이스를 만드는 역할이 잘 어울립니다.",
            traits: ["창의성", "디테일 감각", "사용자 중심", "최신 트렌드", "시각적 감각"]
        },
        data: {
            title: "데이터 분석가/사이언티스트",
            icon: "📊",
            description: "당신은 분석적이고 통찰력 있는 데이터 전문가 유형입니다! 데이터에서 의미 있는 인사이트를 도출하고 비즈니스 의사결정을 돕는 역할이 잘 어울립니다.",
            traits: ["분석적 사고", "통계 지식", "호기심", "스토리텔링", "비즈니스 감각"]
        },
        ml: {
            title: "AI/ML 엔지니어",
            icon: "🤖",
            description: "당신은 혁신적이고 연구 지향적인 AI/ML 엔지니어 유형입니다! 인공지능과 머신러닝 기술로 새로운 가치를 창출하는 역할이 잘 어울립니다.",
            traits: ["연구 지향", "수학적 사고", "혁신 추구", "실험 정신", "끈기"]
        },
        devops: {
            title: "DevOps/인프라 엔지니어",
            icon: "🔧",
            description: "당신은 효율적이고 자동화를 추구하는 DevOps 엔지니어 유형입니다! 개발과 운영을 연결하고 인프라를 관리하는 역할이 잘 어울립니다.",
            traits: ["자동화 추구", "시스템 사고", "문제 예방", "효율성", "안정성"]
        },
        designer: {
            title: "UX/UI 디자이너",
            icon: "✨",
            description: "당신은 공감 능력이 뛰어나고 심미적인 UX/UI 디자이너 유형입니다! 사용자 경험을 설계하고 아름다운 인터페이스를 만드는 역할이 잘 어울립니다.",
            traits: ["공감 능력", "심미적 감각", "사용자 리서치", "프로토타이핑", "커뮤니케이션"]
        },
        architect: {
            title: "소프트웨어 아키텍트",
            icon: "🏗️",
            description: "당신은 큰 그림을 보는 전략적인 소프트웨어 아키텍트 유형입니다! 전체 시스템 구조를 설계하고 기술적 의사결정을 이끄는 역할이 잘 어울립니다.",
            traits: ["전략적 사고", "기술 리더십", "의사결정", "경험", "넓은 시야"]
        },
        pm: {
            title: "프로덕트 매니저(PM)",
            icon: "📋",
            description: "당신은 소통 능력이 뛰어나고 조율을 잘하는 프로덕트 매니저 유형입니다! 제품의 방향을 정하고 팀을 이끌어 목표를 달성하는 역할이 잘 어울립니다.",
            traits: ["커뮤니케이션", "리더십", "우선순위 결정", "비전 제시", "팀 빌딩"]
        }
    }
};

class Quiz {
    constructor() {
        this.currentQuestion = 0;
        this.scores = {
            backend: 0,
            frontend: 0,
            data: 0,
            ml: 0,
            devops: 0,
            designer: 0,
            architect: 0,
            pm: 0
        };
        
        this.init();
    }

    init() {
        const startBtn = document.getElementById('start-quiz');
        const restartBtn = document.getElementById('restart-quiz');

        if (startBtn) {
            startBtn.addEventListener('click', () => this.startQuiz());
        }
        if (restartBtn) {
            restartBtn.addEventListener('click', () => this.restartQuiz());
        }
    }

    startQuiz() {
        document.getElementById('quiz-intro').classList.add('hidden');
        document.getElementById('quiz-progress').classList.remove('hidden');
        document.getElementById('quiz-question').classList.remove('hidden');
        this.showQuestion();
    }

    showQuestion() {
        const question = quizData.questions[this.currentQuestion];
        const questionText = document.getElementById('question-text');
        const optionsContainer = document.getElementById('quiz-options');
        const progressFill = document.getElementById('progress-fill');
        const progressText = document.getElementById('progress-text');

        // 진행 상황 업데이트
        const progress = ((this.currentQuestion + 1) / quizData.questions.length) * 100;
        progressFill.style.width = `${progress}%`;
        progressText.textContent = `${this.currentQuestion + 1} / ${quizData.questions.length}`;

        // 질문 표시
        questionText.textContent = `Q${this.currentQuestion + 1}. ${question.question}`;

        // 옵션 표시
        optionsContainer.innerHTML = '';
        question.options.forEach((option, index) => {
            const button = document.createElement('button');
            button.className = 'quiz-option';
            button.textContent = option.text;
            button.addEventListener('click', () => this.selectOption(index));
            optionsContainer.appendChild(button);
        });
    }

    selectOption(optionIndex) {
        const question = quizData.questions[this.currentQuestion];
        const selectedOption = question.options[optionIndex];

        // 점수 추가
        for (const [key, value] of Object.entries(selectedOption.scores)) {
            this.scores[key] += value;
        }

        // 선택 효과
        const options = document.querySelectorAll('.quiz-option');
        options[optionIndex].classList.add('selected');

        // 다음 질문 또는 결과
        setTimeout(() => {
            this.currentQuestion++;
            if (this.currentQuestion < quizData.questions.length) {
                this.showQuestion();
            } else {
                this.showResult();
            }
        }, 300);
    }

    showResult() {
        document.getElementById('quiz-progress').classList.add('hidden');
        document.getElementById('quiz-question').classList.add('hidden');
        document.getElementById('quiz-result').classList.remove('hidden');

        // 최고 점수 직종 찾기
        let maxScore = 0;
        let resultType = 'backend';
        
        for (const [key, value] of Object.entries(this.scores)) {
            if (value > maxScore) {
                maxScore = value;
                resultType = key;
            }
        }

        const result = quizData.results[resultType];
        
        document.getElementById('result-icon').textContent = result.icon;
        document.getElementById('result-title').textContent = result.title;
        document.getElementById('result-description').textContent = result.description;

        const traitsList = document.getElementById('result-traits-list');
        traitsList.innerHTML = '';
        result.traits.forEach(trait => {
            const li = document.createElement('li');
            li.textContent = trait;
            traitsList.appendChild(li);
        });
    }

    restartQuiz() {
        this.currentQuestion = 0;
        this.scores = {
            backend: 0,
            frontend: 0,
            data: 0,
            ml: 0,
            devops: 0,
            designer: 0,
            architect: 0,
            pm: 0
        };

        document.getElementById('quiz-result').classList.add('hidden');
        document.getElementById('quiz-intro').classList.remove('hidden');
    }
}

// 퀴즈 초기화
document.addEventListener('DOMContentLoaded', () => {
    new Quiz();
});
