// =========================================================
// 개인화 정보 및 초기 접속 환영 메시지 출력
// =========================================================
// TODO: 본인 학번과 이름으로 값 수정
const studentId = "20253284";
const studentName = "오준영";

// TODO: 템플릿 리터럴로 `[학번] 본인이름의 인터랙티브 웹페이지에 오신 것을 환영합니다.` 생성 후 console.log 및 #welcome-msg 출력
const welcomeMessage = `${studentId} ${studentName}의 인터랙티브 웹페이지에 오신 것을 환영합니다.`;

console.log(welcomeMessage);

document.querySelector("#welcome-msg").textContent = welcomeMessage;


// =========================================================
// [필수 1] 다크 모드(테마 전환) 기능
// =========================================================
const themeBtn = document.querySelector("#theme-btn");

// TODO: 함수명에 본인 이름 포함 (예: function toggleTheme_홍길동())
// document.body.classList.toggle("dark-mode") 및 버튼 텍스트 변경 구현
function toggleTheme_오준영() {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeBtn.textContent = "라이트 모드";
    } else {
        themeBtn.textContent = "다크 모드";
    }
}

themeBtn.addEventListener("click", toggleTheme_오준영);

// =========================================================
// [필수 3] 라이트박스(Lightbox) 이미지 확대 모달
// =========================================================
const cardImages = document.querySelectorAll(".travel-card img, .travel-card1 img");
const lightbox = document.querySelector("#lightbox");
const lightboxImg = document.querySelector("#lightbox-img");

// TODO: cardImages에 클릭 이벤트 연결 -> 클릭한 이미지 src를 lightboxImg.src에 넣고 lightbox 표시
// TODO: lightbox 클릭 시 display = "none"으로 닫기
cardImages.forEach((img) => {
    img.addEventListener("click", function () {
        lightboxImg.src = this.src;
        lightbox.style.display = "flex";
    });
});

lightbox.addEventListener("click", function () {
    lightbox.style.display = "none";
});

// =========================================================
// [필수 4] 달력 날짜 클릭 분기 및 셀 메모 추가·수정·삭제
// =========================================================
// TODO: #calendar-본인학번 으로 선택자 수정
const dateCells = document.querySelectorAll("#calendar-20253284 td");
const dateInfo = document.querySelector("#date-info");
const memoBar = document.querySelector("#cell-memo-bar");
const memoTargetLabel = document.querySelector("#memo-target-label");
const memoInput = document.querySelector("#cell-memo-input");
const saveMemoBtn = document.querySelector("#save-memo-btn");
const deleteMemoBtn = document.querySelector("#delete-memo-btn");

let selectedCell = null;
let selectedDay = null;

// TODO: 날짜 클릭 시 #birthday / #today / 일반일 if~else 분기 및 메모 바 연동 구현
dateCells.forEach(function (cell) {
  cell.addEventListener("click", function () {
    // 셀 안의 첫 숫자를 날짜로 사용 (예: "9음10.1" → 9)
    const day = parseInt(cell.textContent.trim(), 10);

    // 날짜가 없는 빈 칸(30일 이후 등)은 무시
    if (isNaN(day)) return;

    // 이전 선택 해제 → 새 셀 선택 표시
    if (selectedCell) selectedCell.classList.remove("selected");
    selectedCell = cell;
    selectedDay = day;
    cell.classList.add("selected");

    // ---- 생일 / 오늘 / 일반일 분기 ----
    if (cell.id === "birthday") {
      dateInfo.textContent =
        "🎂 선택한 날짜: 11월 " + day + "일 — 홍길동님의 생일을 진심으로 축하합니다!";
    } else if (cell.id === "today") {
      dateInfo.textContent =
        "📌 선택한 날짜: 11월 " + day + "일 — 오늘(기준일)입니다! 계획한 목표를 실천해 보세요.";
    } else {
      dateInfo.textContent = "📅 선택한 날짜: 11월 " + day + "일";
    }

    // ---- 메모 바 연동 ----
    memoBar.style.display = "flex";
    memoTargetLabel.textContent = "11월 " + day + "일 메모:";

    // 기존 메모가 있으면 입력창에 불러오기 (수정 가능)
    const existing = cell.querySelector(".cell-memo");
    memoInput.value = existing ? existing.textContent : "";
    memoInput.focus();
  });
});

// TODO: 셀 메모 저장(createElement("div"), className = "cell-memo", appendChild) 함수 구현
function saveMemo() {
  if (!selectedCell) {
    alert("먼저 날짜를 선택하세요.");
    return;
  }

  const text = memoInput.value.trim();
  if (text === "") {
    alert("메모 내용을 입력하세요.");
    return;
  }

  let memo = selectedCell.querySelector(".cell-memo");
  if (memo) {
    // 이미 있으면 내용만 수정
    memo.textContent = text;
  } else {
    // 없으면 새로 생성해서 셀에 추가
    memo = document.createElement("div");
    memo.className = "cell-memo";
    memo.textContent = text;
    selectedCell.appendChild(memo);
  }
}

// TODO: 셀 메모 삭제(.cell-memo 찾아서 remove()) 함수 구현
function deleteMemo() {
  if (!selectedCell) {
    alert("먼저 날짜를 선택하세요.");
    return;
  }

  const memo = selectedCell.querySelector(".cell-memo");
  if (memo) memo.remove();
  memoInput.value = "";
}

saveMemoBtn.addEventListener("click", saveMemo);
deleteMemoBtn.addEventListener("click", deleteMemo);
