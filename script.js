const questions = [
  {
    question: "Apa hasil utama Konferensi Meja Bundar bagi Indonesia?",
    choices: [
      "Belanda mengakui kedaulatan kepada Republik Indonesia Serikat",
      "Indonesia kembali menjadi koloni Belanda",
      "Irian Barat langsung menjadi bagian Indonesia",
      "UUD 1945 langsung berlaku kembali"
    ],
    answer: 0,
    explanation:
      "KMB membuka jalan bagi penyerahan kedaulatan Belanda kepada RIS pada 27 Desember 1949."
  },
  {
    question: "Mengapa bentuk federal RIS ditolak di banyak daerah?",
    choices: [
      "Dianggap sebagai cara Belanda mempertahankan pengaruh",
      "RIS tidak memiliki presiden",
      "RIS tidak diakui oleh Belanda",
      "Daerah dilarang memiliki pemerintahan"
    ],
    answer: 0,
    explanation:
      "Banyak rakyat menganggap federalisme RIS sebagai cara Belanda memecah persatuan Indonesia."
  },
  {
    question: "Siapa yang mengajukan Mosi Integral pada 3 April 1950?",
    choices: [
      "Mohammad Natsir",
      "Sutan Sjahrir",
      "Amir Sjarifuddin",
      "Sudirman"
    ],
    answer: 0,
    explanation:
      "Mohammad Natsir mengajukan Mosi Integral untuk menyatukan negara-negara bagian."
  },
  {
    question: "Apa tujuan utama Mosi Integral Natsir?",
    choices: [
      "Menyatukan negara-negara bagian menjadi negara kesatuan",
      "Mempertahankan bentuk federal RIS",
      "Mengembalikan kekuasaan Belanda",
      "Memindahkan ibu kota Indonesia"
    ],
    answer: 0,
    explanation:
      "Mosi Integral menawarkan jalan konstitusional menuju Negara Kesatuan Republik Indonesia."
  },
  {
    question: "Kapan Belanda menyerahkan kedaulatan kepada RIS?",
    choices: [
      "27 Desember 1949",
      "17 Agustus 1945",
      "3 April 1950",
      "17 Agustus 1950"
    ],
    answer: 0,
    explanation:
      "Penyerahan kedaulatan kepada RIS dilakukan pada 27 Desember 1949."
  },
  {
    question: "Konstitusi apa yang berlaku ketika Indonesia kembali menjadi negara kesatuan?",
    choices: [
      "UUDS 1950",
      "Konstitusi RIS",
      "UUD 1945 hasil amandemen",
      "Piagam Jakarta"
    ],
    answer: 0,
    explanation:
      "Indonesia menggunakan Undang-Undang Dasar Sementara 1950 setelah kembali menjadi negara kesatuan."
  },
  {
    question: "Kapan RIS berakhir dan Indonesia kembali menjadi NKRI?",
    choices: [
      "17 Agustus 1950",
      "27 Desember 1949",
      "3 April 1950",
      "5 Juli 1959"
    ],
    answer: 0,
    explanation:
      "RIS berakhir dan Indonesia kembali menjadi NKRI pada 17 Agustus 1950."
  },
  {
    question: "Siapa Presiden Republik Indonesia Serikat?",
    choices: [
      "Soekarno",
      "Mohammad Hatta",
      "Assaat",
      "Mohammad Natsir"
    ],
    answer: 0,
    explanation:
      "Soekarno menjadi Presiden RIS, sedangkan Mohammad Hatta menjadi Perdana Menteri RIS."
  },
  {
    question: "Siapa yang menjadi Perdana Menteri RIS?",
    choices: [
      "Mohammad Hatta",
      "Mohammad Natsir",
      "Soekarno",
      "Sultan Hamengkubuwono IX"
    ],
    answer: 0,
    explanation:
      "Mohammad Hatta menjabat sebagai Perdana Menteri Republik Indonesia Serikat."
  },
  {
    question: "Apa bentuk negara Republik Indonesia Serikat?",
    choices: [
      "Federasi",
      "Kesatuan",
      "Monarki",
      "Koloni"
    ],
    answer: 0,
    explanation:
      "RIS berbentuk federasi yang terdiri atas sejumlah negara bagian."
  },
  {
    question: "Bagaimana negara-negara bagian bergabung menuju NKRI?",
    choices: [
      "Melalui proses politik dan perundingan",
      "Melalui perang antardaerah",
      "Dibubarkan oleh Perserikatan Bangsa-Bangsa",
      "Dijual kepada Republik Indonesia"
    ],
    answer: 0,
    explanation:
      "Dorongan rakyat dan perundingan mempercepat peleburan negara-negara bagian."
  },
  {
    question: "Nilai utama yang tercermin dalam peralihan RIS menuju NKRI adalah ...",
    choices: [
      "Persatuan nasional",
      "Persaingan antardaerah",
      "Kolonialisme",
      "Isolasi internasional"
    ],
    answer: 0,
    explanation:
      "Peralihan menuju NKRI menunjukkan kuatnya keinginan rakyat untuk bersatu."
  }
];

/*
  Tangga: angka kecil menuju angka besar.
  Ular: angka besar menuju angka kecil.
*/

const jumps = {
  4: 14,
  9: 31,
  17: 38,
  28: 53,
  40: 59,
  51: 72,
  63: 81,
  71: 92,

  20: 7,
  36: 16,
  48: 26,
  62: 43,
  75: 54,
  88: 66,
  95: 73,
  99: 78
};

/*
  Petak yang menampilkan tonggak sejarah.
*/

const milestones = {
  1: "Proklamasi 1945",
  12: "Konferensi Malino",
  24: "Perjanjian Renville",
  35: "Konferensi Inter-Indonesia",
  46: "KMB 1949",
  58: "RIS Berdiri",
  69: "Mosi Integral",
  82: "Peleburan Negara Bagian",
  91: "UUDS 1950",
  100: "Kembali ke NKRI"
};

/*
  Variabel permainan.
*/

let playerPosition = 1;
let score = 0;
let pendingMove = null;
let currentQuestion = null;
let answerLocked = false;
let gameFinished = false;

/*
  Mengambil elemen HTML.
*/

const boardElement =
  document.getElementById("board");

const positionElement =
  document.getElementById("position");

const scoreElement =
  document.getElementById("score");

const progressBar =
  document.getElementById("progress-bar");

const statusText =
  document.getElementById("status-text");

const rollButton =
  document.getElementById("roll-button");

const rollText =
  document.getElementById("roll-text");

const diceElement =
  document.getElementById("dice");

const questionElement =
  document.getElementById("question");

const answersElement =
  document.getElementById("answers");

const feedbackElement =
  document.getElementById("feedback");

const resetButton =
  document.getElementById("reset-button");

const helpButton =
  document.getElementById("help-button");

const helpModal =
  document.getElementById("help-modal");

const closeModal =
  document.getElementById("close-modal");

const startButton =
  document.getElementById("start-button");

/*
  Membuat urutan papan seperti ular tangga.
  Baris pertama dari 1–10, kemudian berbalik
  20–11, lalu 21–30, dan seterusnya.
*/

function createBoardNumbers() {
  const numbers = [];

  for (let row = 9; row >= 0; row--) {
    const firstNumber = row * 10 + 1;

    const rowNumbers = Array.from(
      { length: 10 },
      function (_, index) {
        return firstNumber + index;
      }
    );

    if (row % 2 === 1) {
      rowNumbers.reverse();
    }

    numbers.push(...rowNumbers);
  }

  return numbers;
}

/*
  Menampilkan papan.
*/

function renderBoard() {
  const boardNumbers = createBoardNumbers();

  boardElement.innerHTML = "";

  boardNumbers.forEach(function (number) {
    const cell = document.createElement("div");

    cell.className =
      "cell color-" + (number % 3);

    if (milestones[number]) {
      cell.classList.add("milestone");
    }

    if (playerPosition === number) {
      cell.classList.add("active-cell");
    }

    /*
      Nomor petak.
    */

    const numberElement =
      document.createElement("span");

    numberElement.textContent = number;

    cell.appendChild(numberElement);

    /*
      Tonggak sejarah.
    */

    if (milestones[number]) {
      const milestoneElement =
        document.createElement("span");

      milestoneElement.className =
        "milestone-label";

      milestoneElement.textContent =
        milestones[number];

      cell.appendChild(milestoneElement);
    }

    /*
      Simbol ular atau tangga.
    */

    if (jumps[number]) {
      const specialElement =
        document.createElement("span");

      specialElement.className =
        "special-icon";

      if (jumps[number] > number) {
        specialElement.classList.add(
          "ladder-icon"
        );

        specialElement.textContent = "↗";
        specialElement.title =
          "Tangga menuju petak " + jumps[number];
      } else {
        specialElement.classList.add(
          "snake-icon"
        );

        specialElement.textContent = "〰";
        specialElement.title =
          "Ular menuju petak " + jumps[number];
      }

      cell.appendChild(specialElement);
    }

    /*
      Pion pemain.
    */

    if (playerPosition === number) {
      const pawn =
        document.createElement("span");

      pawn.className = "pawn";
      pawn.textContent = "♟";

      cell.appendChild(pawn);
    }

    boardElement.appendChild(cell);
  });

  updatePlayerInformation();
}

/*
  Memperbarui petak, skor, dan progress.
*/

function updatePlayerInformation() {
  positionElement.textContent =
    playerPosition;

  scoreElement.textContent =
    score;

  const progress =
    ((playerPosition - 1) / 99) * 100;

  progressBar.style.width =
    progress + "%";

  statusText.textContent =
    Math.round(progress) +
    "% perjalanan menuju NKRI";
}

/*
  Mengocok dadu.
*/

function rollDice() {
  if (
    pendingMove !== null ||
    gameFinished
  ) {
    return;
  }

  rollButton.disabled = true;
  answerLocked = false;

  rollText.textContent =
    "MENGOCOK...";

  feedbackElement.textContent =
    "Dadu sedang dikocok.";

  let animationCount = 0;

  const diceAnimation =
    setInterval(function () {
      const temporaryDice =
        Math.floor(Math.random() * 6) + 1;

      diceElement.textContent =
        getDiceSymbol(temporaryDice);

      animationCount++;

      if (animationCount >= 10) {
        clearInterval(diceAnimation);

        finishDiceRoll();
      }
    }, 80);
}

/*
  Menyelesaikan proses pengocokan.
*/

function finishDiceRoll() {
  pendingMove =
    Math.floor(Math.random() * 6) + 1;

  diceElement.textContent =
    getDiceSymbol(pendingMove);

  rollText.textContent =
    "DADU: " + pendingMove;

  selectQuestion();

  feedbackElement.textContent =
    "Jawab dengan benar agar pion maju " +
    pendingMove +
    " petak.";
}

/*
  Mengubah angka menjadi simbol dadu.
*/

function getDiceSymbol(number) {
  const diceSymbols = {
    1: "⚀",
    2: "⚁",
    3: "⚂",
    4: "⚃",
    5: "⚄",
    6: "⚅"
  };

  return diceSymbols[number];
}

/*
  Memilih pertanyaan berdasarkan posisi.
*/

function selectQuestion() {
  const questionIndex =
    (
      playerPosition +
      pendingMove +
      score / 20
    ) % questions.length;

  currentQuestion =
    questions[questionIndex];

  showQuestion();
}

/*
  Menampilkan pertanyaan dan pilihan.
*/

function showQuestion() {
  questionElement.textContent =
    currentQuestion.question;

  answersElement.innerHTML = "";

  currentQuestion.choices.forEach(
    function (choice, index) {
      const button =
        document.createElement("button");

      button.className =
        "answer-button";

      button.innerHTML =
        "<strong>" +
        String.fromCharCode(65 + index) +
        ".</strong> " +
        choice;

      button.addEventListener(
        "click",
        function () {
          checkAnswer(index, button);
        }
      );

      answersElement.appendChild(button);
    }
  );
}

/*
  Memeriksa jawaban pemain.
*/

function checkAnswer(
  selectedAnswer,
  selectedButton
) {
  if (answerLocked) {
    return;
  }

  answerLocked = true;

  const answerButtons =
    document.querySelectorAll(
      ".answer-button"
    );

  answerButtons.forEach(function (button) {
    button.disabled = true;
  });

  /*
    Tandai jawaban benar.
  */

  answerButtons[
    currentQuestion.answer
  ].classList.add("correct");

  if (
    selectedAnswer ===
    currentQuestion.answer
  ) {
    handleCorrectAnswer();
  } else {
    selectedButton.classList.add("wrong");

    feedbackElement.textContent =
      "Belum tepat. " +
      currentQuestion.explanation;

    setTimeout(
      finishTurn,
      2800
    );
  }
}

/*
  Menangani jawaban benar.
*/

function handleCorrectAnswer() {
  score += 20;

  const targetPosition =
    playerPosition + pendingMove;

  /*
    Pemain harus mendapat angka yang tepat
    untuk mencapai petak 100.
  */

  if (targetPosition > 100) {
    scoreElement.textContent = score;

    feedbackElement.textContent =
      "Jawaban benar! Namun, kamu memerlukan " +
      "angka yang tepat untuk mencapai petak 100.";

    setTimeout(
      finishTurn,
      2500
    );

    return;
  }

  /*
    Pindahkan pion.
  */

  playerPosition = targetPosition;

  let specialMessage = "";

  /*
    Periksa ular atau tangga.
  */

  if (jumps[playerPosition]) {
    const oldPosition =
      playerPosition;

    playerPosition =
      jumps[playerPosition];

    if (playerPosition > oldPosition) {
      specialMessage =
        " Naik tangga dari petak " +
        oldPosition +
        " ke petak " +
        playerPosition +
        "!";
    } else {
      specialMessage =
        " Terkena ular dari petak " +
        oldPosition +
        " dan turun ke petak " +
        playerPosition +
        ".";
    }
  }

  renderBoard();

  feedbackElement.textContent =
    "Benar! " +
    currentQuestion.explanation +
    specialMessage;

  /*
    Periksa kemenangan.
  */

  if (playerPosition === 100) {
    finishGame();
    return;
  }

  setTimeout(
    finishTurn,
    3200
  );
}

/*
  Mengakhiri satu giliran.
*/

function finishTurn() {
  pendingMove = null;
  answerLocked = false;

  rollButton.disabled = false;

  rollText.textContent =
    "KOCOK DADU";

  diceElement.textContent =
    "🎲";

  questionElement.textContent =
    "Kocok dadu untuk mendapatkan pertanyaan.";

  answersElement.innerHTML = "";

  feedbackElement.textContent =
    "Silakan lanjutkan perjalanan.";
}

/*
  Menangani kemenangan.
*/

function finishGame() {
  gameFinished = true;
  pendingMove = null;

  rollButton.disabled = true;

  rollText.textContent =
    "PERJALANAN SELESAI";

  diceElement.textContent =
    "🏆";

  questionElement.textContent =
    "Selamat! Kamu berhasil mengawal " +
    "Indonesia kembali menjadi NKRI.";

  answersElement.innerHTML = "";

  feedbackElement.textContent =
    "Skor akhir kamu: " +
    score +
    " poin. Klik Mulai Ulang untuk bermain lagi.";

  statusText.textContent =
    "Perjalanan menuju NKRI berhasil diselesaikan!";
}

/*
  Mengulang permainan.
*/

function resetGame() {
  playerPosition = 1;
  score = 0;
  pendingMove = null;
  currentQuestion = null;
  answerLocked = false;
  gameFinished = false;

  rollButton.disabled = false;

  rollText.textContent =
    "KOCOK DADU";

  diceElement.textContent =
    "🎲";

  questionElement.textContent =
    "Kocok dadu untuk mendapatkan pertanyaan.";

  answersElement.innerHTML = "";

  feedbackElement.textContent = "";

  statusText.textContent =
    "Mulailah perjalanan menuju NKRI.";

  renderBoard();
}

/*
  Membuka dan menutup petunjuk.
*/

function openHelp() {
  helpModal.classList.remove("hidden");
}

function closeHelp() {
  helpModal.classList.add("hidden");
}

/*
  Event tombol.
*/

rollButton.addEventListener(
  "click",
  rollDice
);

resetButton.addEventListener(
  "click",
  resetGame
);

helpButton.addEventListener(
  "click",
  openHelp
);

closeModal.addEventListener(
  "click",
  closeHelp
);

startButton.addEventListener(
  "click",
  closeHelp
);

helpModal.addEventListener(
  "click",
  function (event) {
    if (event.target === helpModal) {
      closeHelp();
    }
  }
);

/*
  Menampilkan papan ketika website dibuka.
*/

renderBoard();
