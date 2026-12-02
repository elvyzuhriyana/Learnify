const quizBank = {
  q1: {
    answer: 'b',
    answerText: 'Sistem saraf menyempitkan pembuluh darah agar jari punya daya cengkeram lebih kuat',
    explanation: 'Sesuai prinsip respons saraf otonom, penyempitan pembuluh darah di ujung jari membuat permukaan kulit berlipat seperti alur ban sehingga tidak licin saat memegang benda basah.'
  },
  q2: {
    answer: 'a',
    answerText: 'Menurunkan suhu otak dengan menarik udara lebih sejuk agar tetap waspada',
    explanation: 'Menguap meningkatkan aliran darah ke wajah sekaligus menarik udara sejuk masuk untuk mendinginkan suhu otak (termoregulasi).'
  },
  q3: {
    answer: 'b',
    answerText: 'Rangsangan kuat pada saraf optik memicu sinyal silang ke saraf hidung (trigeminal)',
    explanation: 'Fenomena Photic Sneeze Reflex terjadi karena jalur saraf optik dan saraf trigeminal di wajah berdekatan sehingga cahaya terang memicu refleks bersin.'
  },
  q4: {
    answer: 'b',
    answerText: 'Kontraksi otot kecil di pangkal rambut untuk memerangkap lapisan udara hangat',
    explanation: 'Otot arrector pili di pangkal rambut berkontraksi secara otomatis untuk menahan lapisan udara hangat di dekat permukaan kulit.'
  },
  q5: {
    answer: 'b',
    answerText: 'Suhu dingin di langit-langit mulut memicu penyempitan dan pelebaran mendadak pembuluh darah yang merangsang saraf wajah',
    explanation: 'Saraf trigeminal yang berada di dekat langit-langit mulut mengirimkan sinyal nyeri alih ke area dahi saat terjadi perubahan suhu mendadak.'
  },
  q6: {
    answer: 'b',
    answerText: 'Gelombang cahaya biru yang pendek paling banyak dihamburkan oleh gas atmosfer (Hamburan Rayleigh)',
    explanation: 'Karena memiliki panjang gelombang pendek, cahaya biru menyebar ke seluruh penjuru langit saat menabrak molekul nitrogen dan oksigen di atmosfer.'
  },
  q7: {
    answer: 'a',
    answerText: 'Struktur kristal es membuat jarak antar molekul merenggang sehingga massa jenisnya lebih kecil dari air',
    explanation: 'Anomali massa jenis air membuat volume es mengembang sekitar 9% dibanding air cair sehingga massa jenisnya lebih ringan dan mengapung.'
  },
  q8: {
    answer: 'b',
    answerText: 'Senyawa geosmin dari bakteri tanah dan minyak tumbuhan yang terangkat ke udara oleh percikan air',
    explanation: 'Tetesan air hujan memerangkap gelembung udara kecil di pori tanah yang lalu pecah dan melepaskan senyawa volatil geosmin (Petrichor).'
  },
  q9: {
    answer: 'a',
    answerText: 'Gas volatil bawang bereaksi dengan air mata membentuk asam ringan sehingga mata membilasnya',
    explanation: 'Saat sel bawang terpotong, senyawa syn-propanethial-S-oxide menguap ke mata dan memicu kelenjar air mata membilas zat iritan tersebut.'
  },
  q10: {
    answer: 'c',
    answerText: 'Sumbu depan dan belakang (kedalaman)',
    explanation: 'Cermin datar membalik arah datangnya cahaya tegak lurus terhadap permukaan cermin (depan-belakang), lalu otak kita menafsirkannya seolah-olah kiri dan kanan tertukar.'
  }
};

const form = document.getElementById('quiz-form');
const counter = document.getElementById('progress-counter');
const resultBox = document.getElementById('result-box');
const keys = Object.keys(quizBank);
const totalSoal = keys.length;

form.addEventListener('change', () => {
  let terjawab = 0;
  keys.forEach((q) => {
    if (form.querySelector(`input[name="${q}"]:checked`)) terjawab++;
  });
  counter.textContent = `Terjawab: ${terjawab} / ${totalSoal}`;
});

document.getElementById('submit-btn').addEventListener('click', () => {
  let benar = 0;
  let kosong = 0;

  keys.forEach((q) => {
    const pilihan = form.querySelector(`input[name="${q}"]:checked`);
    if (!pilihan) kosong++;
    else if (pilihan.value === quizBank[q].answer) benar++;
  });

  resultBox.classList.remove('hidden');

  if (kosong > 0) {
    resultBox.style.backgroundColor = '#FEF3C7';
    resultBox.style.color = '#0B2545';
    resultBox.style.border = '2.5px dashed #B45309';
    resultBox.innerHTML = `⚠ Masih ada <strong>${kosong} soal</strong> yang belum dijawab. Lengkapi seluruh ${totalSoal} soal terlebih dahulu untuk melihat koreksi dan pembahasan!`;
    return;
  }

  keys.forEach((q) => {
    const item = quizBank[q];
    const pilihan = form.querySelector(`input[name="${q}"]:checked`);
    const card = form.querySelector(`.question[data-q="${q}"]`);
    const fbBox = document.getElementById(`fb-${q}`);

    card.classList.remove('correct-card', 'wrong-card');
    fbBox.classList.remove('hidden', 'fb-correct', 'fb-wrong');

    if (pilihan.value === item.answer) {
      card.classList.add('correct-card');
      fbBox.classList.add('fb-correct');
      fbBox.innerHTML = `<span class="fb-tag">✔ JAWABAN BENAR</span><br><strong>Penjelasan:</strong> ${item.explanation}`;
    } else {
      card.classList.add('wrong-card');
      fbBox.classList.add('fb-wrong');
      fbBox.innerHTML = `<span class="fb-tag">✖ KURANG TEPAT</span><br><strong>Jawaban yang benar:</strong> ${item.answerText}<br><strong>Penjelasan:</strong> ${item.explanation}`;
    }
  });

  const skor = Math.round((benar / totalSoal) * 100);
  resultBox.style.backgroundColor = '#E0F2FE';
  resultBox.style.color = '#0B2545';
  resultBox.style.border = '2.5px solid #0077B6';
  resultBox.innerHTML = `✔ <strong>Hasil Kuis Learnify: Skor ${skor}/100</strong> (Benar ${benar} dari ${totalSoal} soal). Gulir ke atas untuk melihat koreksi jawaban dan penjelasan pada setiap soal.`;
});

document.getElementById('reset-btn').addEventListener('click', () => {
  form.reset();
  counter.textContent = `Terjawab: 0 / ${totalSoal}`;
  resultBox.classList.add('hidden');
  keys.forEach((q) => {
    const card = form.querySelector(`.question[data-q="${q}"]`);
    const fbBox = document.getElementById(`fb-${q}`);
    card.classList.remove('correct-card', 'wrong-card');
    fbBox.classList.add('hidden');
  });
});