const inputBox = document.getElementById('inputBox');
const outputBox = document.getElementById('outputBox');

// বিজয় ৫২ কিবোর্ড ম্যাপিং
const bijoyMap = {
    // ব্যঞ্জনবর্ণ
    'j': 'ক', 'J': 'খ',
    'o': 'গ', 'O': 'ঘ',
    'q': 'ঙ', 'Q': 'ং',
    'y': 'চ', 'Y': 'ছ',
    'u': 'জ', 'U': 'ঝ',
    'I': 'ঞ',
    't': 'ট', 'T': 'ঠ',
    'e': 'ড', 'E': 'ঢ',
    'B': 'ণ',
    'k': 'ত', 'K': 'থ',
    'l': 'দ', 'L': 'ধ',
    'b': 'ন',
    'r': 'প', 'R': 'ফ',
    'h': 'ব', 'H': 'ভ',
    'm': 'ম',
    'w': 'য', 'W': 'য়',
    'v': 'র', 'V': 'ল',
    'M': 'শ', 'N': 'ষ',
    'n': 'স', 'i': 'হ',
    'p': 'ড়', 'P': 'ঢ়',
    'z': '্র', // র-ফলা
    'Z': '্য', // য-ফলা
    'A': 'র্', // রেফ

    // স্বরবর্ণ ও কার
    'F': 'অ',
    'f': 'া',
    'd': 'ি', 'D': 'ী',
    's': 'ু', 'S': 'ূ',
    'a': 'ৃ',
    'c': 'ে', 'C': 'ৈ',
    'x': 'ো', 'X': 'ৌ',

    // অন্যান্য চিহ্ন ও সংখ্যা
    'g': '্', // হসন্ত (যুক্তবর্ণের জন্য)
    'G': '।', // দাঁড়ি
    '\\': 'ৎ', '|': 'ঃ',
    '&': 'ঁ',
    '0': '০', '1': '১', '2': '২', '3': '৩', '4': '৪',
    '5': '৫', '6': '৬', '7': '৭', '8': '৮', '9': '৯'
};

// সরাসরি স্বরবর্ণ লেখার নিয়ম (g + কার)
const independentVowels = {
    '্া': 'আ',
    '্ি': 'ই',
    '্ী': 'ঈ',
    '্ু': 'উ',
    '্ূ': 'ঊ',
    '্ৃ': 'ঋ',
    '্ে': 'এ',
    '্ৈ': 'ঐ',
    '্ো': 'ও',
    '্ৌ': 'ঔ'
};

function convertToBijoy(text) {
    let converted = '';

    // ধাপ ১: প্রতিটি ইংরেজি অক্ষরকে বাংলায় রূপান্তর
    for (let i = 0; i < text.length; i++) {
        let char = text[i];
        converted += bijoyMap[char] !== undefined ? bijoyMap[char] : char;
    }

    // ধাপ ২: g + কার চাপলে পূর্ণ স্বরবর্ণে রূপান্তর (যেমন: gf -> আ, gd -> ই)
    for (let key in independentVowels) {
        converted = converted.split(key).join(independentVowels[key]);
    }

    // ধাপ ৩: বিজয়ের নিয়ম অনুযায়ী আগে বসা কার (ি, ে, ৈ) কে ব্যঞ্জনবর্ণ বা যুক্তবর্ণের পরে নিয়ে যাওয়া
    // যেমন: 'ি' + 'ক' -> 'কি' এবং 'ি' + 'ক্ক' -> 'ক্কি'
    converted = converted.replace(/([িেৈ])([ক-হড়-য়](?:্[ক-হড়-য়])*)/g, '$2$1');

    // ধাপ ৪: ও-কার (x) এবং ঔ-কার (X) এর সঠিক বিন্যাস
    // ইউনিকোডে ো এবং ৌ সরাসরি ব্যঞ্জনবর্ণের পরেই বসে, তাই আলাদা জটিলতা নেই

    // ধাপ ৫: রেফ (র্) কে ব্যঞ্জনবর্ণের আগে নিয়ে যাওয়া (যেমন: ক + র্ -> র্ক)
    converted = converted.replace(/([ক-হড়-য়](?:্[ক-হড়-য়])*)(র্)/g, '$2$1');

    return converted;
}

// নিচের বক্সে টাইপ করার সাথে সাথে উপরের বক্স আপডেট হবে
inputBox.addEventListener('input', function () {
    outputBox.textContent = convertToBijoy(this.value);
});





// ডার্ক ও লাইট মোড পরিবর্তন করার কোড
const themeToggle = document.getElementById('themeBtn');

// ১. পেজ লোড বা রিফ্রেশ হলে আগের সেভ করা মোড চেক করবে
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark');
    themeToggle.textContent = 'Switch to Light Mode';
}

// ২. বাটনে ক্লিক করলে মোড পরিবর্তন করবে এবং ব্রাউজারে সেভ রাখবে
themeToggle.addEventListener('click', function () {
    document.body.classList.toggle('dark');

    if (document.body.classList.contains('dark')) {
        themeToggle.textContent = 'Switch to Light Mode';
        localStorage.setItem('theme', 'dark'); // ডার্ক মোড সেভ রাখবে
    } else {
        themeToggle.textContent = 'Switch to Dark Mode';
        localStorage.setItem('theme', 'light'); // লাইট মোড সেভ রাখবে
    }
});





inputBox.addEventListener('input', function () {
    outputBox.textContent = convertToBijoy(this.value);
    
    // এই লাইনটি স্ক্রলবারকে স্বয়ংক্রিয়ভাবে একদম নিচে রাখবে
    outputBox.scrollTop = outputBox.scrollHeight;
});




let enterIndices = []; // কোন কোন জায়গায় এন্টার চাপা হয়েছে তার অবস্থান জমা থাকবে

// ১. এন্টার (Enter) চাপলে নিচের বক্সের লেখা না মুছে উপরের বক্সে নতুন লাইন যোগ করবে
inputBox.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        event.preventDefault(); // পেজ রিফ্রেশ হওয়া এবং নিচের বক্সে পরিবর্তন হওয়া আটকাবে

        // নিচের বক্সের ঠিক কোন অক্ষরের পর এন্টার চাপা হয়েছে তা মনে রাখবে
        enterIndices.push(this.selectionStart);

        // উপরের বক্স আপডেট করবে
        updateOutput();
    }
});

// ২. নিচের বক্সে টাইপ করলে বা লেখা মুছলে উপরের বক্স আপডেট করবে
inputBox.addEventListener('input', function () {
    // নিচের বক্সের লেখা মুছে ফেললে এন্টারের পুরনো হিসাবও পরিষ্কার হবে
    if (this.value.length === 0) {
        enterIndices = [];
    } else {
        // ব্যাকস্পেস দিয়ে লেখা ছোট করলে বাড়তি এন্টার অবস্থান বাদ দেবে
        enterIndices = enterIndices.filter(index => index <= this.value.length);
    }

    updateOutput();
});

// ৩. নিচের বক্সের লেখার মাঝে এন্টারগুলো বসিয়ে উপরের বক্সে দেখানোর ফাংশন
function updateOutput() {
    let rawText = inputBox.value;
    let finalOutput = "";
    let lastPos = 0;

    // এন্টারের অবস্থানগুলো ছোট থেকে বড় সাজিয়ে নেওয়া
    let sortedIndices = [...enterIndices].sort((a, b) => a - b);

    // প্রতিটি এন্টারের আগের অংশটুকু আলাদাভাবে বিজয়ে কনভার্ট করে সাথে নতুন লাইন (\n) যোগ করা
    for (let index of sortedIndices) {
        let part = rawText.slice(lastPos, index);
        finalOutput += convertToBijoy(part) + "\n";
        lastPos = index;
    }

    // শেষ এন্টারের পরের অংশটুকু কনভার্ট করে যুক্ত করা
    finalOutput += convertToBijoy(rawText.slice(lastPos));

    outputBox.textContent = finalOutput;
    outputBox.scrollTop = outputBox.scrollHeight;
}




function copyBijoyText() {
  // নিচের "outputBox" এর বদলে আপনার উপরের বক্সটির সঠিক ID লিখুন
  const outputBox = document.getElementById("outputBox"); 
  const copyBtn = document.getElementById("copyBtn");

  // বক্সটি যদি <textarea> বা <input> হয় তবে .value, আর যদি <div> হয় তবে .innerText কাজ করবে
  const textToCopy = outputBox.value !== undefined ? outputBox.value : outputBox.innerText;

  if (!textToCopy.trim()) {
    alert("কপি করার মতো কোনো লেখা নেই!");
    return;
  }

  navigator.clipboard.writeText(textToCopy).then(() => {
    // কপি সফল হলে বাটনের লেখা পরিবর্তন হবে
    copyBtn.innerText = "Copied! ✓";
    
    // ২ সেকেন্ড পর আবার আগের লেখায় ফিরে যাবে
    setTimeout(() => {
      copyBtn.innerText = "Copy Text";
    }, 2000);
  }).catch(err => {
    alert("কপি করতে সমস্যা হয়েছে, দয়া করে ম্যানুয়ালি কপি করুন।");
  });
}
