document.addEventListener("DOMContentLoaded", () => {
  let currentQuestionIndex = 0;
  let score = 0;
  let timer;
  let selectedSubject = "";
  let questions = [];
  let age;

  const questionText = document.getElementById("question-text");
  const optionsDiv = document.getElementById("options");
  const explanationText = document.getElementById("explanation");
  const timerSpan = document.getElementById("timer");
  const scoreSpan = document.getElementById("score");

  function showLogin() {
    document.getElementById("front-page").classList.add("hidden");
    document.getElementById("login-page").classList.remove("hidden");
    switchAuth("login");
  }

  function switchAuth(mode) {
    const signupMode = mode === "signup";
    document.getElementById("login-form").classList.toggle("hidden", signupMode);
    document.getElementById("signup-form").classList.toggle("hidden", !signupMode);
    document.getElementById("login-tab").classList.toggle("active", !signupMode);
    document.getElementById("signup-tab").classList.toggle("active", signupMode);
    document.getElementById("auth-heading").textContent =
      signupMode ? "Create your account" : "Welcome back!";
    document.getElementById("auth-subtitle").textContent =
      signupMode
        ? "Sign up and get ready to explore and learn."
        : "Log in to continue your learning adventure.";
    document.getElementById("login-error").textContent = "";
    document.getElementById("signup-error").textContent = "";
  }

  function checkPasswordRules() {
    const password = document.getElementById("signup-password").value;
    const checks = [
      ["rule-length", password.length >= 8, "At least 8 characters"],
      ["rule-upper", /[A-Z]/.test(password), "One uppercase letter (A–Z)"],
      ["rule-lower", /[a-z]/.test(password), "One lowercase letter (a–z)"],
      ["rule-special", /[^A-Za-z0-9]/.test(password), "One special character (!@#$...)"]
    ];

    checks.forEach(([id, passed, label]) => {
      const item = document.getElementById(id);
      item.textContent = (passed ? "✓ " : "○ ") + label;
      item.classList.toggle("passed", passed);
    });

    return checks.every(([, passed]) => passed);
  }

  function signupUser(event) {
    event.preventDefault();

    const name = document.getElementById("signup-name").value.trim();
    const password = document.getElementById("signup-password").value;
    const error = document.getElementById("signup-error");

    if (!name) {
      error.textContent = "Please enter your name.";
      document.getElementById("signup-name").focus();
      return;
    }

    if (!checkPasswordRules()) {
      error.textContent = "Your password must meet all four requirements.";
      document.getElementById("signup-password").focus();
      return;
    }

    try {
      localStorage.setItem("brainyExplorerUser", JSON.stringify({ name, password }));
      error.textContent = "";
      showAgeSelection();
    } catch (storageError) {
      error.textContent = "Unable to save your account in this browser. Please enable local storage.";
    }
  }

  function loginUser(event) {
    event.preventDefault();

    const name = document.getElementById("login-name").value.trim();
    const password = document.getElementById("login-password").value;
    const error = document.getElementById("login-error");

    if (!name || !password) {
      error.textContent = "Please enter both your name and password.";
      return;
    }

    let savedUser;
    try {
      savedUser = localStorage.getItem("brainyExplorerUser");
    } catch (storageError) {
      error.textContent = "Your browser is blocking local storage. Please enable it and try again.";
      return;
    }

    if (!savedUser) {
      error.textContent = "Account not found. Please sign up first.";
      return;
    }

    try {
      const user = JSON.parse(savedUser);
      if (
        user.name.toLocaleLowerCase() !== name.toLocaleLowerCase() ||
        user.password !== password
      ) {
        error.textContent = "Incorrect name or password. Please try again.";
        return;
      }
      error.textContent = "";
      showAgeSelection();
    } catch (parseError) {
      error.textContent = "Saved account data is invalid. Please sign up again.";
    }
  }

  function showAgeSelection() {
    document.getElementById("login-page").classList.add("hidden");
    document.getElementById("age-category").classList.remove("hidden");
  }

  function selectAge(inputAge) {
    age = inputAge;
    document.getElementById("age-category").classList.add("hidden");
    document.getElementById("subject-selection").classList.remove("hidden");
  }

  function startQuiz(level) {
    questions = getQuestions(level);
    document.getElementById("level-selection").classList.add("hidden");
    document.getElementById("quiz-container").classList.remove("hidden");
    document.getElementById("quit-quiz").classList.remove("hidden");
    document.getElementById("quit-quiz").style.display = "block";
    document.getElementById("quiz-container").style.display = "inline-block";
    document.getElementById("subject-selection").classList.add("marginTop");
    loadQuestion();
  }

  function getQuestions(level) {
    const quizData = {
      maths: [
        {
          q: "1) 2 + 2 =",
          options: ["3", "4", "5"],
          answer: 1,
          explanation: "2+2 is 4",
          age: 5,
          level: "easy",
        },
        {
          q: "2) 5 - 2 =",
          options: ["3", "2", "4"],
          answer: 0,
          explanation: "5-2 is 3",
          age: 5,
          level: "easy",
        },
        {
          q: "3) How many fingers do you have on one hand?",
          options: ["10", "7", "5"],
          answer: 2,
          explanation: "We have 5 fingers in one hand.",
          age: 5,
          level: "easy",
        },
        {
          q: "4) Which number comes before 9?",
          options: ["7", "8", "6"],
          answer: 1,
          explanation: "Counting in order: 7, 8, 9, 10.",
          age: 5,
          level: "easy",
        },
        {
          q: "5) What is 1 more than 7?",
          options: ["1", "7", "8"],
          answer: 2,
          explanation: "When we add 1 to 7, we get 8.",
          age: 5,
          level: "easy",
        },
        {
          q: "6) What is 5 + 2?",
          options: ["4", "6", "7"],
          answer: 2,
          explanation: "Adding 2 to 5 gives 7.",
          age: 5,
          level: "easy",
        },
        {
          q: "7) What number is bigger, 3 or 6? ",
          options: ["3", "6"],
          answer: 1,
          explanation: "6 is bigger than 3.",
          age: 5,
          level: "easy",
        },
        {
          q: "8) What number comes before 10?",
          options: ["9", "7", "8"],
          answer: 0,
          explanation: "Counting backwards, we get 10, 9, 8,",
          age: 5,
          level: "easy",
        },
        {
          q: "9) What number comes between 5 and 7?",
          options: ["6", "4", "8"],
          answer: 0,
          explanation: "Counting in order, after 5 comes 6, then 7.",
          age: 5,
          level: "easy",
        },
        {
          q: "10) How many eyes do you have?",
          options: ["2", "4", "8"],
          answer: 0,
          explanation: "Humans have 2 eyes.",
          age: 5,
          level: "easy",
        },
        {
          q: "1) What is 5 + 3?",
          options: ["6", "8", "7"],
          answer: 1,
          explanation: "When you add 5 and 3, the total is 8.",
          age: 8,
          level: "easy",
        },
        {
          q: "2) Which number comes after 99?",
          options: ["100", "101", "98"],
          answer: 0,
          explanation: "100 comes right after 99 when counting.",
          age: 8,
          level: "easy",
        },
        {
          q: "3) Which of these is an even number?",
          options: ["12", "1", "9"],
          answer: 0,
          explanation: "Even numbers end in 0, 2, 4, 6, or 8.",
          age: 8,
          level: "easy",
        },
        {
          q: "4) If you have 1 ten and 5 ones, what number do you have?",
          options: ["10", "51", "15"],
          answer: 2,
          explanation: "1 ten is 10, and adding 5 ones makes 15.",
          age: 8,
          level: "easy",
        },
        {
          q: "5) How many minutes are in one hour?",
          options: ["55", "60", "65"],
          answer: 1,
          explanation: "One hour has 60 minutes.",
          age: 8,
          level: "easy",
        },
        {
          q: "6) What is the shape with three sides called?",
          options: ["Rectangle", "Square", "Triangle"],
          answer: 2,
          explanation: "A triangle has three sides and three corners.",
          age: 8,
          level: "easy",
        },
        {
          q: "7) What is 2 × 4?",
          options: ["7", "8", "9"],
          answer: 1,
          explanation: "2×4=8 is a basic multiplication fact.",
          age: 8,
          level: "easy",
        },
        {
          q: "8) What is half of 20?",
          options: ["10", "15", "30"],
          answer: 0,
          explanation: "Half of a number is dividing by 2. 20/2=10",
          age: 8,
          level: "easy",
        },
        {
          q: "9) Which number is greater: 15 or 25?",
          options: ["25", "15", "Both are equal"],
          answer: 0,
          explanation: "25 is larger than 15.",
          age: 8,
          level: "easy",
        },
        {
          q: "10) What comes next in the pattern? 2, 4, 6, 8, __?",
          options: ["15", "20", "10"],
          answer: 2,
          explanation:
            "The pattern adds 2 each time. After 8, the next number is 10.",
          age: 8,
          level: "easy",
        },
        {
          q: "1) How many legs does a spider have?",
          options: ["10", "6", "8"],
          answer: 2,
          explanation: "A spider has 8 legs, while insects have 6.",
          age: 5,
          level: "medium",
        },
        {
          q: "2) Which clock shows the time for bedtime?",
          options: ["3:00 AM", "10:00 AM", "10:00 PM"],
          answer: 2,
          explanation: "Most children go to bed around 10 PM at night.",
          age: 5,
          level: "medium",
        },
        {
          q: "3) What is 234 + 567?",
          options: ["801", "791", "802"],
          answer: 0,
          explanation: "Add the numbers step by step: 234 + 567 = 801",
          age: 5,
          level: "medium",
        },
        {
          q: "4) What is half of 18?",
          options: ["9", "7", "8"],
          answer: 0,
          explanation: "Half of a number means dividing it by 2: 18 ÷ 2 = 9",
          age: 5,
          level: "medium",
        },
        {
          q: "5) 12 × 5 = ?",
          options: ["60", "55", "50"],
          answer: 0,
          explanation:
            "Multiplication is repeated addition: 12 × 5 = 12 + 12 + 12 + 12 + 12 = 60",
          age: 5,
          level: "medium",
        },
        {
          q: "6) A rectangle has how many sides?",
          options: ["4", "3", "6"],
          answer: 0,
          explanation: "A rectangle has 4 sides (2 long, 2 short).",
          age: 5,
          level: "medium",
        },
        {
          q: "7) What is half of 50?",
          options: ["30", "25", "35"],
          answer: 1,
          explanation: "Half means dividing by 2. 50 ÷ 2 = 25",
          age: 5,
          level: "medium",
        },
        {
          q: "8) If a triangle has 3 sides, how many sides does a hexagon have?",
          options: ["1", "6", "8"],
          answer: 1,
          explanation: "A hexagon has 6 sides (hexa means six).",
          age: 5,
          level: "medium",
        },
        {
          q: "9) Which number is the smallest?",
          options: ["5", "3", "8"],
          answer: 1,
          explanation: "3 is smaller than 5 and 8",
          age: 5,
          level: "medium",
        },
        {
          q: "10) Which number is missing: 1, 3, 5, __, 9?",
          options: ["5", "7", "11"],
          answer: 1,
          explanation: "The pattern adds 2 each time (1, 3, 5, 7, 9).",
          age: 5,
          level: "medium",
        },
        {
          q: "1) What is 7 × 6?",
          options: ["42", "40", "36"],
          answer: 0,
          explanation: "7×6=42 is a multiplication fact.",
          age: 8,
          level: "medium",
        },
        {
          q: "2) Which fraction is equal to ½?",
          options: ["3/4", "2/4", "2/3"],
          answer: 1,
          explanation: "2/4 is the same as ½ when simplified.",
          age: 8,
          level: "medium",
        },
        {
          q: "3) What is the place value of 4 in 4,582?",
          options: ["Hundreds", "Units", "Thousands"],
          answer: 2,
          explanation: "4 is in the thousand’s place.",
          age: 8,
          level: "medium",
        },
        {
          q: "4) What is 3³ (3 to the power of 3)?",
          options: ["9", "27", "6"],
          answer: 1,
          explanation: "3³=3×3×3=27.",
          age: 8,
          level: "medium",
        },
        {
          q: "5) A triangle has how many degrees in total?",
          options: ["180°", "360°", "90°"],
          answer: 0,
          explanation: "The sum of all angles in a triangle is 180°.",
          age: 8,
          level: "medium",
        },
        {
          q: "6) If a pizza is cut into 8 slices and you eat 3, how many are left?",
          options: ["4", "5", "3"],
          answer: 1,
          explanation: "8 - 3 = 5 slices left.",
          age: 8,
          level: "medium",
        },
        {
          q: "7) What is 20% of 50?",
          options: ["20", "15", "10"],
          answer: 2,
          explanation: "20% means 50×0.2=10.",
          age: 8,
          level: "medium",
        },
        {
          q: "8) If a square has a side of 5 cm, what is its perimeter?",
          options: ["30 cm", "15 cm", "20 cm"],
          answer: 2,
          explanation: "A square has 4 equal sides, so 5×4=205×4=20 cm.",
          age: 8,
          level: "medium",
        },
        {
          q: "9) Which fraction is greater?",
          options: ["⅗", "½", "⅖"],
          answer: 0,
          explanation:
            "⅗ is larger than ½ because 3 parts out of 5 is more than 2 parts out of 4.",
          age: 8,
          level: "medium",
        },
        {
          q: "10) How many wheels does a bicycle have?",
          options: ["3", "4", "2"],
          answer: 2,
          explanation: "A bicycle has two wheels. Bi- means two!.",
          age: 8,
          level: "medium",
        },
        {
          q: "1) What is double of 4?",
          options: ["6", "8", "9"],
          answer: 1,
          explanation: "Doubling means multiplying by 2, so 4 × 2 = 8.",
          age: 5,
          level: "hard",
        },
        {
          q: "2) If a clock shows 3:45 PM, what time will it be in 30 minutes?",
          options: ["4:45 PM", "5:00 PM", "4:15 PM"],
          answer: 2,
          explanation: "Adding 30 minutes to 3:45 PM:",
          age: 5,
          level: "hard",
        },
        {
          q: "3) What is the next number in the pattern? 5, 10, 15, 20, ?",
          options: ["25", "32", "40"],
          answer: 0,
          explanation:
            "Each number increases by 5:  5 → 10 → 15 → 20 → (20 + 5) = 25",
          age: 5,
          level: "hard",
        },
        {
          q: "4) How many faces does a cube have?",
          options: ["4", "6", "5"],
          answer: 1,
          explanation: "A cube has 6 flat surfaces (faces).",
          age: 5,
          level: "hard",
        },
        {
          q: "5) There are 36 pencils. Each box contains 6 pencils. How many boxes are there?",
          options: ["8", "5", "6"],
          answer: 2,
          explanation:
            "Divide the pencils into groups of 6: 36 ÷ 6 = 6 So, there are 6 boxes.",
          age: 5,
          level: "hard",
        },
        {
          q: "6) A shop has 640 toys. It sells 215 toys. How many are left?",
          options: ["455", "465", "425"],
          answer: 2,
          explanation: "640 - 215 = 425",
          age: 5,
          level: "hard",
        },
        {
          q: "7) If a hen lays 2 eggs each day, how many eggs will it lay in 3 days?",
          options: ["4", "5", "6"],
          answer: 2,
          explanation: "2 × 3 = 6 eggs.",
          age: 5,
          level: "hard",
        },
        {
          q: "8) A farmer has 6 baskets. Each basket holds 3 apples. How many apples does he have?",
          options: ["15", "16", "18"],
          answer: 2,
          explanation: "6 × 3 = 18 apples.",
          age: 5,
          level: "hard",
        },
        {
          q: "9) How many legs do 2 cats have in total?",
          options: ["4", "6", "8"],
          answer: 2,
          explanation:
            " One cat has 4 legs, so 2 cats have 8 legs (4 × 2 = 8)..",
          age: 5,
          level: "hard",
        },
        {
          q: "10) Sara has 3 toy boxes. Each box has 4 toys. How many toys does she have in total?",
          options: ["8", "12", "10"],
          answer: 1,
          explanation: "3 × 4 = 12 toys in total.",
          age: 5,
          level: "hard",
        },
        {
          q: "1) What is 0.75 as a fraction?",
          options: ["½", "¾", "⅗"],
          answer: 1,
          explanation: "0.75 is equal to ¾ in fraction form.",
          age: 8,
          level: "hard",
        },
        {
          q: "2) If a book costs $5.50 and you buy 3, how much do you pay?",
          options: ["$16.50", "$15.50", "$15"],
          answer: 0,
          explanation: "5.50×3=16.50.",
          age: 8,
          level: "hard",
        },
        {
          q: "3) If a train travels 80 km in 2 hours, what is its speed per hour?",
          options: ["60 km/h", "40 km/h", "20 km/h"],
          answer: 1,
          explanation: "80÷2=40 km/h.",
          age: 8,
          level: "hard",
        },
        {
          q: "4) Which number is a prime number?",
          options: ["15", "18", "23"],
          answer: 2,
          explanation: "23 is only divisible by 1 and itself.",
          age: 8,
          level: "hard",
        },
        {
          q: "5) A triangle with all sides equal is called?",
          options: ["Equilateral", "Right triangle", "Scalene"],
          answer: 0,
          explanation: "Equilateral triangles have all sides equal.",
          age: 8,
          level: "hard",
        },
        {
          q: "6) What is the square root of 49?",
          options: ["8", "7", "6"],
          answer: 1,
          explanation: "Root of 49 is 7",
          age: 8,
          level: "hard",
        },
        {
          q: "7) Which is larger, 0.5 or 0.55?",
          options: ["0.55", "0.5"],
          answer: 0,
          explanation: "0.55 is greater than 0.5.",
          age: 8,
          level: "hard",
        },
        {
          q: "8) What is the square root of 144?",
          options: ["10", "13", "12"],
          answer: 2,
          explanation: "Root of 144 is 12.",
          age: 8,
          level: "hard",
        },
        {
          q: "9) A rope is 3.6 meters long. How many centimeters is it?",
          options: ["36 cm", "360 cm", "3600 cm"],
          answer: 1,
          explanation: "1 meter = 100 cm, so 3.6×100=360 cm.",
          age: 8,
          level: "hard",
        },
        {
          q: "10) If a train is moving at 60 km per hour, how far will it travel in 2.5 hours?",
          options: ["100 km", "180 km", "150 km"],
          answer: 2,
          explanation: "60×2.5=150 km.",
          age: 8,
          level: "hard",
        },
      ],
      gk: [
        {
          q: "1) Capital of India?",
          options: ["Mumbai", "Delhi", "Chennai"],
          answer: 1,
          explanation:
            "Delhi is the capital city of India where the President and Prime Minister live.",
          age: 5,
          level: "easy",
        },
        {
          q: "2) National Animal of India?",
          options: ["Tiger", "Lion", "Elephant"],
          answer: 0,
          explanation: "The Bengal Tiger is the national animal of India.",
          age: 5,
          level: "easy",
        },
        {
          q: "3) Which is the national bird of India?",
          options: ["Parrot", "Peacock", "Sparrow"],
          answer: 1,
          explanation:
            "The peacock is India’s national bird because of its beautiful feathers and dance.",
          age: 5,
          level: "easy",
        },
        {
          q: "4) Which festival is known as the Festival of Lights?",
          options: ["Diwali", "Holi", "Makar Sankranti"],
          answer: 0,
          explanation:
            "Diwali is celebrated as the Festival of Lights, where people light lamps and burst fireworks.",
          age: 5,
          level: "easy",
        },
        {
          q: "5) What is the name of the national flower of India?",
          options: ["Rose", "Lotus", "Lily"],
          answer: 1,
          explanation:
            "The lotus is the national flower because it symbolizes purity.",
          age: 5,
          level: "easy",
        },
        {
          q: "6) How many colors are there in the Indian flag?",
          options: ["2", "1", "3"],
          answer: 2,
          explanation:
            "The Indian flag has three colors—saffron, white, and green.",
          age: 5,
          level: "easy",
        },
        {
          q: "7) What do we celebrate on 15th August?",
          options: ["Children’s Day", "Independence Day", "Republic Day"],
          answer: 1,
          explanation:
            "On 15th August, India got freedom from British rule in 1947.",
          age: 5,
          level: "easy",
        },
        {
          q: "8) What is the national sport of India?",
          options: ["Cricket", "Kabaddi", "Hockey"],
          answer: 2,
          explanation:
            "Hockey is the national sport of India, and India has won many Olympic gold medals in it.",
          age: 5,
          level: "easy",
        },
        {
          q: "9) What is the shape of a full moon?",
          options: ["Square", "Circle", "Star"],
          answer: 1,
          explanation:
            "The full moon looks like a big, round circle in the sky.",
          age: 5,
          level: "easy",
        },
        {
          q: "10) How many states are there in India?",
          options: ["28", "29", "25"],
          answer: 0,
          explanation: "India has 28 states and 8 Union Territories.",
          age: 5,
          level: "easy",
        },
        {
          q: "1) Which monument is known as the 'Symbol of Love'?",
          options: ["India Gate", "Taj Mahal", "Charminar"],
          answer: 1,
          explanation:
            "The Taj Mahal was built by Emperor Shah Jahan for his wife Mumtaz.",
          age: 8,
          level: "easy",
        },
        {
          q: "2) Who is called the Iron Man of India?",
          options: [
            "Sardar Vallabhbhai Patel",
            "Mahatma Gandhi",
            "Bhagat Singh",
          ],
          answer: 0,
          explanation:
            "Sardar Patel helped unite India and is known as the Iron Man.",
          age: 8,
          level: "easy",
        },
        {
          q: "3) Which animal is found on the Indian currency notes?",
          options: ["Peacock", "Elephant", "All of these"],
          answer: 2,
          explanation:
            "Indian currency notes have images of elephant and peacock to represent wildlife conservation.",
          age: 8,
          level: "easy",
        },
        {
          q: "4) Which is the largest state in India by population?",
          options: ["Uttar Pradesh", "Maharashtra", "West Bengal"],
          answer: 0,
          explanation:
            "Indian currency notes have images of elephant and peacock to represent wildlife conservation.",
          age: 8,
          level: "easy",
        },
        {
          q: "5) Which Indian festival is celebrated by flying kites?",
          options: ["Holi", "Makar Sankranti", "Pongal"],
          answer: 1,
          explanation:
            "Makar Sankranti is famous for kite flying in many parts of India.",
          age: 8,
          level: "easy",
        },
        {
          q: "6) Which is the smallest state in India by area?",
          options: ["Mizoram", "Tripura", "Goa"],
          answer: 2,
          explanation: "Goa is the smallest Indian state in terms of area.",
          age: 8,
          level: "easy",
        },
        {
          q: "7) What is the currency of India?",
          options: ["Pound", "Dollar", "Rupee"],
          answer: 2,
          explanation:
            "The official currency of India is the Indian Rupee (₹).",
          age: 8,
          level: "easy",
        },
        {
          q: "8) Which is the national tree of India?",
          options: ["Banyan Tree", "Coconut Tree", "Mango Tree"],
          answer: 0,
          explanation:
            "The Banyan tree is India's national tree because of its longevity and huge canopy.",
          age: 8,
          level: "easy",
        },
        {
          q: "9) What is the name of India's national song?",
          options: ["Mera Bharat Mahan", "Vande Mataram", "Jana Gana Mana"],
          answer: 1,
          explanation:
            "Vande Mataram, written by Bankim Chandra Chatterjee, is India's national song.",
          age: 8,
          level: "easy",
        },
        {
          q: "10) Which Indian festival is celebrated by sisters tying a rakhi on their brothers' wrists?",
          options: ["Holi", "Eid", "Raksha Bandhan"],
          answer: 2,
          explanation:
            "Raksha Bandhan is a festival that celebrates the bond between brothers and sisters.",
          age: 8,
          level: "easy",
        },
        {
          q: "1) Who is called the Father of the Nation in India?",
          options: ["Jawaharlal Nehru", "Dr. B.R. Ambedkar", "Mahatma Gandhi"],
          answer: 2,
          explanation:
            "Mahatma Gandhi fought for India’s independence using non-violence.",
          age: 5,
          level: "medium",
        },
        {
          q: "2) Which is the largest planet in our Solar System?",
          options: ["Earth", "Jupiter", "Saturn"],
          answer: 1,
          explanation:
            "Jupiter is the largest planet in our Solar System. It is a gas giant and has a big red storm called the Great Red Spot.",
          age: 5,
          level: "medium",
        },
        {
          q: "3) How many continents are there on Earth?",
          options: ["7", "5", "6"],
          answer: 0,
          explanation:
            "There are seven continents on Earth: Asia, Africa, North America, South America, Antarctica, Europe, and Australia.",
          age: 5,
          level: "medium",
        },
        {
          q: "4) Which is the fastest land animal?",
          options: ["Lion", "Horse", "Cheetah"],
          answer: 2,
          explanation:
            "The cheetah is the fastest land animal and can run up to 120 km/h (75 mph) for short distances.",
          age: 5,
          level: "medium",
        },
        {
          q: "5) Which is the longest river in India?",
          options: ["Brahmaputra", "Krishna", "Ganga"],
          answer: 2,
          explanation: "he Ganga is the longest river in India and is sacred.",
          age: 5,
          level: "medium",
        },
        {
          q: "6) Who invented the light bulb?",
          options: ["Thomas Edison", "Nikola Tesla", "Albert Einstein"],
          answer: 0,
          explanation:
            "Thomas Edison is credited with inventing the modern electric light bulb in 1879.",
          age: 5,
          level: "medium",
        },
        {
          q: "7) Which temple is known as the richest temple in India?",
          options: ["Badrinath", "Tirupati Balaji", "Konark Sun Temple"],
          answer: 1,
          explanation:
            "Tirupati Balaji Temple in Andhra Pradesh is the wealthiest temple in India.",
          age: 5,
          level: "medium",
        },
        {
          q: "8) Which is the smallest country in the world?",
          options: ["Vatican City", "Singapore", "Monaco"],
          answer: 0,
          explanation:
            "Vatican City is the smallest country, covering only 0.49 km² and located inside Rome, Italy.",
          age: 5,
          level: "medium",
        },
        {
          q: "9) What is the main source of energy for Earth?",
          options: ["Wind", "The Moon", "The Sun"],
          answer: 2,
          explanation:
            "The Sun is the primary source of energy for all living things. It provides heat and light.",
          age: 5,
          level: "medium",
        },
        {
          q: "10) Which Indian city is famous for its tea gardens?",
          options: ["Mysore", "Darjeeling", "Shimla"],
          answer: 1,
          explanation:
            "Darjeeling in West Bengal is famous for its high-quality tea.",
          age: 5,
          level: "medium",
        },
        {
          q: "1) Which city is called the Pink City of India?",
          options: ["Jodhpur", "Agra", "Jaipur"],
          answer: 2,
          explanation:
            "Jaipur is called the Pink City due to its pink-colored buildings.",
          age: 8,
          level: "medium",
        },
        {
          q: "2) Who wrote the Indian national anthem 'Jana Gana Mana'?",
          options: [
            "Rabindranath Tagore",
            "Bankim Chandra Chatterjee",
            "Subhash Chandra Bose",
          ],
          answer: 0,
          explanation: "Rabindranath Tagore wrote 'Jana Gana Mana' in Bengali.",
          age: 8,
          level: "medium",
        },
        {
          q: "3) Which state is famous for its tea gardens?",
          options: ["Gujarat", "Punjab", "Assam"],
          answer: 2,
          explanation: "Assam is well known for producing high-quality tea.",
          age: 8,
          level: "medium",
        },
        {
          q: "4) Who is known as the Missile Man of India?",
          options: ["Vikram Sarabhai", "Dr. APJ Abdul Kalam", "Homi Bhabha"],
          answer: 1,
          explanation:
            "Dr. Kalam contributed to India's missile and space programs.",
          age: 8,
          level: "medium",
        },
        {
          q: "5) What is the name of India's space agency?",
          options: ["ISRO", "DRDO", "NASA"],
          answer: 0,
          explanation:
            "The Indian Space Research Organisation (ISRO) develops satellites and rockets.",
          age: 8,
          level: "medium",
        },
        {
          q: "6) Which Indian state is known as the Land of Five Rivers?",
          options: ["Bihar", "Punjab", "Haryana"],
          answer: 1,
          explanation: "Punjab means Five Rivers (Panj = Five, Aab = Water).",
          age: 8,
          level: "medium",
        },
        {
          q: "7) Who built the Red Fort in Delhi?",
          options: ["Shah Jahan", "Aurangzeb", "Babur"],
          answer: 0,
          explanation: "Mughal emperor Shah Jahan built the Red Fort in 1648.",
          age: 8,
          level: "medium",
        },
        {
          q: "8) Which Indian scientist won a Nobel Prize for Physics?",
          options: [
            "Srinivasa Ramanujan",
            "Jagadish Chandra Bose",
            "C.V. Raman",
          ],
          answer: 2,
          explanation:
            "C.V. Raman won the Nobel Prize for discovering the Raman Effect.",
          age: 8,
          level: "medium",
        },
        {
          q: "9) Which Indian state is the largest by area?",
          options: ["Rajasthan", "Uttar Pradesh", "Maharashtra"],
          answer: 0,
          explanation: "Rajasthan is the largest state in India by area.",
          age: 8,
          level: "medium",
        },
        {
          q: "10) Who was the first woman Prime Minister of India?",
          options: ["Sarojini Naidu", "Pratibha Patil", "Indira Gandhi"],
          answer: 2,
          explanation:
            "Indira Gandhi became India's first woman Prime Minister in 1966.",
          age: 8,
          level: "medium",
        },
        {
          q: "1) Which is the largest ocean on Earth?",
          options: ["Pacific Ocean", "Atlantic Ocean", "Indian Ocean"],
          answer: 0,
          explanation:
            "The Pacific Ocean is the largest, covering about 63 million square miles, which is more than twice the size of the Atlantic Ocean.",
          age: 5,
          level: "hard",
        },
        {
          q: "2) Which part of the plant makes food??",
          options: ["Leaves", "Roots", "Flowers"],
          answer: 0,
          explanation:
            "Leaves use sunlight to make food for the plant through photosynthesis.",
          age: 5,
          level: "hard",
        },
        {
          q: "3) What is the smallest planet in the solar system?",
          options: ["Mars", "Venus", "Mercury"],
          answer: 2,
          explanation:
            "Mercury is the smallest planet and the closest to the Sun.",
          age: 5,
          level: "hard",
        },
        {
          q: "4) What is the hardest natural substance on Earth?",
          options: ["Iron", "Silver", "Diamond"],
          answer: 2,
          explanation:
            "Diamonds are the hardest natural material and are used in jewelry.",
          age: 5,
          level: "hard",
        },
        {
          q: "5) Which animal can sleep while standing?",
          options: ["Dog", "Horse", "Rabbit"],
          answer: 1,
          explanation:
            "Horses can sleep while standing because their legs lock in place.",
          age: 5,
          level: "hard",
        },
        {
          q: "6) What is the main gas in the air we breathe?",
          options: ["Nitrogen", "Oxygen", "Carbon dioxide"],
          answer: 0,
          explanation:
            "Nitrogen makes up most of the air, while oxygen is needed for breathing.",
          age: 5,
          level: "hard",
        },
        {
          q: "7) What is the longest river in the world?",
          options: ["Yangtze River", "Amazon River", "Nile River"],
          answer: 2,
          explanation:
            "The Nile River in Africa is the longest river, stretching about 6,650 km.",
          age: 5,
          level: "hard",
        },
        {
          q: "8) How many legs does a butterfly have?",
          options: ["1", "4", "6"],
          answer: 2,
          explanation: "Butterflies are insects, and all insects have 6 legs.",
          age: 5,
          level: "hard",
        },
        {
          q: "9) What is the name of the natural satellite of Earth?",
          options: ["Mars", "Moon", "Jupiter"],
          answer: 1,
          explanation:
            "The Moon is Earth's natural satellite and it shines at night.",
          age: 5,
          level: "hard",
        },
        {
          q: "10) Which country is known as the ‘Land of the Rising Sun’?",
          options: ["Japan", "China", "Australia"],
          answer: 0,
          explanation:
            "Japan is called the 'Land of the Rising Sun' because the sun rises first there compared to most countries.",
          age: 5,
          level: "hard",
        },
        {
          q: "1) Which is the longest railway platform in the world?",
          options: ["Gorakhpur (India)", "Moscow (Russia)", "New York (USA)"],
          answer: 0,
          explanation:
            "Gorakhpur Railway Station in India has the longest platform at 1,366 meters.",
          age: 8,
          level: "hard",
        },
        {
          q: "2) Which country has the most time zones?",
          options: ["China", "USA", "Russia"],
          answer: 2,
          explanation: "Russia has 11 time zones, the most of any country.",
          age: 8,
          level: "hard",
        },
        {
          q: "3) Which is the deepest ocean trench in the world?",
          options: ["Puerto Rico Trench", "Mariana Trench", "Sunda Trench"],
          answer: 1,
          explanation:
            "The Mariana Trench is the deepest part of the ocean, at over 11,000 meters.",
          age: 8,
          level: "hard",
        },
        {
          q: "4) Which gas is used in balloons to make them float?",
          options: ["Helium", "Nitrogen", "Oxygen"],
          answer: 0,
          explanation: "Helium is lighter than air and is used in balloons.",
          age: 8,
          level: "hard",
        },
        {
          q: "5) Which city is called the City of Canals?",
          options: ["Paris", "Amsterdam", "Venice"],
          answer: 2,
          explanation: "Venice is famous for its canals instead of roads.",
          age: 8,
          level: "hard",
        },
        {
          q: "6) Which Indian festival is known as the Harvest Festival?",
          options: ["Pongal", "Holi", "Diwali"],
          answer: 0,
          explanation:
            "Pongal is a harvest festival celebrated in Tamil Nadu, marking the harvest season.",
          age: 8,
          level: "hard",
        },
        {
          q: "7) Which is the only planet in our solar system that rotates on its side?",
          options: ["Venus", "Uranus", "Neptune"],
          answer: 1,
          explanation:
            "Uranus is tilted at about 98 degrees, making it appear to roll on its side as it orbits the Sun.",
          age: 8,
          level: "hard",
        },
        {
          q: "8) Which is the longest wall in the world?",
          options: ["Hadrian’s Wall", "Wall of Babylon", "Great Wall of China"],
          answer: 2,
          explanation:
            "The Great Wall of China is over 21,000 km long, making it the longest wall in the world.",
          age: 8,
          level: "hard",
        },
        {
          q: "9) Which blood type is known as the universal donor?",
          options: ["O-negative", "AB-positive", "B"],
          answer: 0,
          explanation:
            "People with O-negative blood can donate to anyone, making them universal donors.",
          age: 8,
          level: "hard",
        },
        {
          q: "10) Which famous scientist developed the Theory of Relativity?",
          options: ["Isaac Newton", "Stephen Hawking", "Albert Einstein"],
          answer: 2,
          explanation:
            "Albert Einstein proposed the Theory of Relativity, which revolutionized physics.",
          age: 8,
          level: "hard",
        },
      ],
      sports: [
        {
          q: "1) What sport is played with a bat and a ball?",
          options: ["Tennis", "Swimming", "Cricket"],
          answer: 2,
          explanation:
            "Cricket is played with a bat and a ball between two teams.",
          age: 5,
          level: "easy",
        },
        {
          q: "2) What is the name of the popular cricket league in India?",
          options: ["IPL", "PKL", "ISL"],
          answer: 0,
          explanation:
            "The Indian Premier League (IPL) is a professional T20 cricket league in India.",
          age: 5,
          level: "easy",
        },
        {
          q: "3) Which sport uses a racquet to hit a shuttlecock?",
          options: ["Basketball", "Golf", "Badminton"],
          answer: 2,
          explanation: "Badminton is played with racquets and a shuttlecock.",
          age: 5,
          level: "easy",
        },
        {
          q: "4) Who was India’s first cricket World Cup-winning captain?",
          options: ["Sunil Gavaskar", "Kapil Dev", "MS Dhoni"],
          answer: 1,
          explanation:
            "Kapil Dev led India to victory in the 1983 Cricket World Cup.",
          age: 5,
          level: "easy",
        },
        {
          q: "5) What do you wear on your feet when running?",
          options: ["Slippers", "Running Shoes", "Boots"],
          answer: 1,
          explanation:
            "Running shoes help protect feet and provide comfort while running.",
          age: 5,
          level: "easy",
        },
        {
          q: "6) Which Indian cricketer is called the 'Master Blaster'?",
          options: ["Sachin Tendulkar", "Virat Kohli", "Rohit Sharma"],
          answer: 0,
          explanation:
            "Sachin Tendulkar is known as the 'sMaster Blaster' for his great batting skills.",
          age: 5,
          level: "easy",
        },
        {
          q: "7) What do swimmers wear to protect their eyes underwater?",
          options: ["Helmet", "Hat", "Goggles"],
          answer: 2,
          explanation:
            "Goggles help swimmers see clearly underwater and protect their eyes.",
          age: 5,
          level: "easy",
        },
        {
          q: "8) Which sport is played on ice?",
          options: ["Badminton", "Ice Hockey", "Swimming"],
          answer: 1,
          explanation: "Ice hockey is played on ice with skates.",
          age: 5,
          level: "easy",
        },
        {
          q: "9) In which sport is the 'Pro Kabaddi League' held in India?",
          options: ["Chess", "Hockey", "Kabaddi"],
          answer: 2,
          explanation:
            "The Pro Kabaddi League (PKL) is a professional Kabaddi tournament in India.",
          age: 5,
          level: "easy",
        },
        {
          q: "10) How many players are in a basketball team?",
          options: ["5", "6", "11"],
          answer: 0,
          explanation:
            "A basketball team has 5 players on the court at a time.",
          age: 5,
          level: "easy",
        },
        {
          q: "1) What is the color of the Olympic flag's rings?",
          options: [
            "Red, blue, black, yellow, green",
            "Blue, green, yellow, white, red",
            "Green, black, brown, yellow, blue",
          ],
          answer: 2,
          explanation:
            "The Olympic rings represent the five continents and are colored blue, black, red, yellow, and green.",
          age: 8,
          level: "easy",
        },
        {
          q: "2) Which sport is known as 'The Gentleman's Game'?",
          options: ["Cricket", "Baseball", "Tennis"],
          answer: 0,
          explanation:
            "Cricket is called “The Gentleman's Game” because of its fair play and discipline.",
          age: 8,
          level: "easy",
        },
        {
          q: "3) In which sport do you use a racquet?",
          options: ["Football", "Tennis", "Boxing"],
          answer: 1,
          explanation:
            "Tennis players use racquets to hit the ball across the net.",
          age: 8,
          level: "easy",
        },
        {
          q: "4) Which country is famous for baseball?",
          options: ["USA", "Australia", "France"],
          answer: 0,
          explanation: "Baseball is one of the most popular sports in the USA.",
          age: 8,
          level: "easy",
        },
        {
          q: "5) Who won India's first-ever gold medal in athletics at the Olympics?",
          options: ["Neeraj Chopra", "Abhinav Bindra", "Milkha Singh"],
          answer: 0,
          explanation:
            "Neeraj Chopra won India's first Olympic gold medal in athletics for javelin throw in 2021.",
          age: 8,
          level: "easy",
        },
        {
          q: "6) Which Indian city hosted the 2010 Commonwealth Games?",
          options: ["Mumbai", "Chennai", "Delhi"],
          answer: 2,
          explanation:
            "Delhi hosted the 2010 Commonwealth Games, a major multi-sport event.",
          age: 8,
          level: "easy",
        },
        {
          q: "7) Which Indian footballer is the captain of the national team?",
          options: ["I. M. Vijayan", "Sunil Chhetri", "Gurpreet Singh Sandhu"],
          answer: 1,
          explanation:
            "Sunil Chhetri is India's all-time top goal scorer and national team captain.",
          age: 8,
          level: "easy",
        },
        {
          q: "8) Which Indian cricketer is famous for hitting six sixes in an over?",
          options: ["Yuvraj Singh", "Kapil Dev", "Virat Kohli"],
          answer: 0,
          explanation:
            "Yuvraj Singh hit six sixes in an over against England in the 2007 T20 World Cup.",
          age: 8,
          level: "easy",
        },
        {
          q: "9) Which city has the famous cricket stadium Eden Gardens?",
          options: ["Bangalore", "Mumbai", "Kolkata"],
          answer: 2,
          explanation:
            "Eden Gardens, one of the biggest cricket stadiums in India, is located in Kolkata.",
          age: 8,
          level: "easy",
        },
        {
          q: "10) What color jersey does the Indian cricket team wear?",
          options: ["Red", "Blue", "Yellow"],
          answer: 1,
          explanation:
            "Eden Gardens, one of the biggest cricket stadiums in India, is located in Kolkata.",
          age: 8,
          level: "easy",
        },
        {
          q: "1) Which Indian athlete is known as the Flying Sikh?",
          options: ["Virat Kohli", "Milkha Singh", "Neeraj Chopra"],
          answer: 1,
          explanation:
            "Milkha Singh was a famous Indian sprinter, known as the Flying Sikh.",
          age: 5,
          level: "medium",
        },
        {
          q: "2) Which sport uses the term goalkeeper?",
          options: ["Football", "Swimming", "Cricket"],
          answer: 0,
          explanation:
            "In football, the goalkeeper stops the ball from entering the goal.",
          age: 5,
          level: "medium",
        },
        {
          q: "3) Which Indian woman won an Olympic medal in Badminton?",
          options: ["Mithali Raj", "PV Sindhu", "Mary Kom"],
          answer: 1,
          explanation: "PV Sindhu won Olympic medals for India in badminton.",
          age: 5,
          level: "medium",
        },
        {
          q: "4) What do goalkeepers wear on their hands in football?",
          options: ["Knee pads", "Watch", "Gloves"],
          answer: 2,
          explanation:
            "Goalkeepers wear gloves to help them catch and block the ball.",
          age: 5,
          level: "medium",
        },
        {
          q: "5) Which sport has “love” as a term for zero points?",
          options: ["Tennis", "Football", "Golf"],
          answer: 0,
          explanation: "In tennis, 'love' means zero points.",
          age: 5,
          level: "medium",
        },
        {
          q: "6) Which sport involves jumping over a bar without touching it?",
          options: ["Running", "Long Jump", "High Jump"],
          answer: 2,
          explanation:
            "In high jump, athletes jump over a bar without knocking it down.",
          age: 5,
          level: "medium",
        },
        {
          q: "7) Which Indian woman is a six-time world boxing champion?",
          options: ["Sania Mirza", "Mary Kom", "PV Sindhu"],
          answer: 1,
          explanation:
            "Mary Kom is a six-time world boxing champion from India.",
          age: 5,
          level: "medium",
        },
        {
          q: "8) Which Indian javelin thrower won a gold medal in the 2020 Tokyo Olympics?",
          options: ["Neeraj Chopra", "Dipa Karmakar", "Abhinav Bindra"],
          answer: 0,
          explanation:
            "Neeraj Chopra won India’s first-ever Olympic gold medal in javelin throw.",
          age: 5,
          level: "medium",
        },
        {
          q: "9) What is the highest award given to Indian sports players?",
          options: ["Dronacharya Award", "Arjuna Award", "Khel Ratna Award"],
          answer: 2,
          explanation:
            "The Khel Ratna Award is the highest sports honor in India.",
          age: 5,
          level: "medium",
        },
        {
          q: "10) Which Indian chess player became the youngest Grandmaster?",
          options: [
            "Vidit Gujrathi",
            "R Praggnanandhaa",
            "Pentala Harikrishna",
          ],
          answer: 1,
          explanation:
            "R Praggnanandhaa became India’s youngest chess Grandmaster.",
          age: 5,
          level: "medium",
        },
        {
          q: "1) What does a referee do in a game?",
          options: ["Scores goals", "Carries equipment", "Judges the rules"],
          answer: 2,
          explanation:
            "A referee ensures that players follow the rules of the game.",
          age: 8,
          level: "medium",
        },
        {
          q: "2) Which Indian team sport is played with a curved stick and a small ball?",
          options: ["Cricket", "Hockey", "Polo"],
          answer: 1,
          explanation:
            "Field hockey, one of India's most successful sports, is played with curved sticks and a hard ball.",
          age: 8,
          level: "medium",
        },
        {
          q: "3) In which Indian city is the famous M. Chinnaswamy cricket stadium located?",
          options: ["Hyderabad", "Bengaluru", "Chennai"],
          answer: 1,
          explanation:
            "M. Chinnaswamy Stadium is a major cricket venue located in Bengaluru, Karnataka.",
          age: 8,
          level: "medium",
        },
        {
          q: "4) What sport is Lakshya Sen associated with?",
          options: ["Badminton", "Wrestling", "Tennis"],
          answer: 0,
          explanation:
            "Lakshya Sen is an Indian badminton player who has won medals at major international events.",
          age: 8,
          level: "medium",
        },
        {
          q: "5) In which sport did India win its first-ever Olympic gold medal?",
          options: ["Hockey", "Shooting", "Athletics"],
          answer: 0,
          explanation:
            "India won its first Olympic gold in hockey at the 1928 Amsterdam Games.",
          age: 8,
          level: "medium",
        },
        {
          q: "6) In which country did the sport of baseball originate?",
          options: ["Canada", "England", "United States"],
          answer: 2,
          explanation:
            "Baseball became popular in the United States in the 19th century and is often considered America’s pastime.",
          age: 8,
          level: "medium",
        },
        {
          q: "7) What are the four strokes used in competitive swimming?",
          options: [
            "Leap, crawl, twist, roll",
            "Freestyle, Butterfly, Backstroke, Breaststroke",
            "Slide, kick, paddle, stroke",
          ],
          answer: 1,
          explanation:
            "These are the four main swimming styles used in Olympic competitions.",
          age: 8,
          level: "medium",
        },
        {
          q: "8) Which Indian women’s team sport captain led India to a historic final in the 2020 T20 World Cup?",
          options: ["Jhulan Goswami", "Smriti Mandhana", "Harmanpreet Kaur"],
          answer: 2,
          explanation:
            "Harmanpreet Kaur captained the Indian women's cricket team to the final of the T20 World Cup in 2020.",
          age: 8,
          level: "medium",
        },
        {
          q: "9) What is the traditional Indian wrestling arena called?",
          options: ["Akhada", "Pit", "Dojo"],
          answer: 0,
          explanation:
            "An Akhada is a traditional Indian wrestling training ground, often made of mud.",
          age: 8,
          level: "medium",
        },
        {
          q: "10) What do you call the start of a swimming race?",
          options: ["Kick-off", "Dive-start", "Splash"],
          answer: 1,
          explanation:
            "Competitive swimming races begin with a dive from a starting block.",
          age: 8,
          level: "medium",
        },
        {
          q: "1) Which country has won the most FIFA World Cups?",
          options: ["Brazil", "Italy", "Argentina"],
          answer: 0,
          explanation: "Brazil has won the most FIFA World Cups.",
          age: 5,
          level: "hard",
        },
        {
          q: "2) What is the length of a marathon race?",
          options: ["42.195 km", "50 km", "21 km"],
          answer: 0,
          explanation: "A marathon is 42.195 km long.",
          age: 5,
          level: "hard",
        },
        {
          q: "3) Which Indian cricketer scored a double century in One Day Internationals (ODI) for the first time?",
          options: ["Virat Kohli", "Rohit Sharma", "Sachin Tendulkar"],
          answer: 2,
          explanation:
            "Sachin Tendulkar was the first cricketer to score 200 runs in an ODI match in 2010.",
          age: 5,
          level: "hard",
        },
        {
          q: "4) Which Indian athlete won back-to-back Olympic medals in Wrestling?",
          options: ["Bajrang Punia", "Sushil Kumar", "Deepak Punia"],
          answer: 1,
          explanation:
            "Sushil Kumar won a silver medal in the 2012 Olympics and a bronze medal in 2008.",
          age: 5,
          level: "hard",
        },
        {
          q: "5) Which sport is played at Wimbledon?",
          options: ["Tennis", "Badminton", "Cricket"],
          answer: 0,
          explanation:
            "Wimbledon is the most famous tennis tournament in the world.",
          age: 5,
          level: "hard",
        },
        {
          q: "6) How many players are there in a standard rugby team?",
          options: ["18", "15", "11"],
          answer: 1,
          explanation: "A rugby union team has 15 players on the field.",
          age: 5,
          level: "hard",
        },
        {
          q: "7) Which Indian shooter won India’s first individual Olympic gold medal?",
          options: ["Jaspal Rana", "Rajyavardhan Rathore", "Abhinav Bindra"],
          answer: 2,
          explanation:
            "Abhinav Bindra won India’s first individual Olympic gold in 2008 (10m air rifle shooting).",
          age: 5,
          level: "hard",
        },
        {
          q: "8) Which Indian weightlifter won a silver medal at the Tokyo Olympics 2020?",
          options: ["Punam Yadav", "Mirabai Chanu", "Satish Sivalingam"],
          answer: 1,
          explanation:
            "Mirabai Chanu won India’s first medal at the Tokyo 2020 Olympics, a silver in weightlifting (49kg category).",
          age: 5,
          level: "hard",
        },
        {
          q: "9) Which Indian cricketer has the most centuries in international cricket?",
          options: ["Virat Kohli", "Sachin Tendulkar", "MS Dhoni"],
          answer: 0,
          explanation:
            "Virat Kohli surpassed Sachin Tendulkar to become the batsman with the most international centuries in 2023.",
          age: 5,
          level: "hard",
        },
        {
          q: "10) Which athlete is known as the Fastest Man Alive?",
          options: ["Carl Lewis", "Jesse Owens", "Usain Bolt"],
          answer: 2,
          explanation:
            "Usain Bolt, a Jamaican sprinter, holds the world record in the 100m and 200m races.",
          age: 5,
          level: "hard",
        },
        {
          q: "1) What is the total number of players on the field during a rugby union match (both teams)?",
          options: ["30", "24", "18"],
          answer: 0,
          explanation:
            "Rugby union is played with 15 players on each team, so 30 players are on the field at once.",
          age: 8,
          level: "hard",
        },
        {
          q: "2) Who among the following is associated with para-badminton and won gold at the Tokyo Paralympics?",
          options: ["Manish Narwal", "Pramod Bhagat", "Mariyappan Thangavelu"],
          answer: 1,
          explanation:
            "Pramod Bhagat won gold in the men’s singles SL3 category in para-badminton at Tokyo 2020.",
          age: 8,
          level: "hard",
        },
        {
          q: "3) In which sport is the Thomas Cup awarded?",
          options: ["Tennis", "Table Tennis", "Badminton"],
          answer: 2,
          explanation:
            "The Thomas Cup is the world championship for men’s badminton teams.",
          age: 8,
          level: "hard",
        },
        {
          q: "4) The Indian traditional game “Kho Kho” is governed by which federation?",
          options: [
            "National Physical Education Union",
            "Kho Kho Federation of India",
            "All India Rural Sports Association",
          ],
          answer: 1,
          explanation:
            "Kho Kho is officially managed by the Kho Kho Federation of India, which organizes competitions at national and international levels.",
          age: 8,
          level: "hard",
        },
        {
          q: "5) What is the term for scoring three goals by the same player in one football match?",
          options: ["Hat-Trick", "Triple Play", "Header"],
          answer: 0,
          explanation:
            "A hat-trick is when one player scores three goals in a single match — it’s a big achievement in football!",
          age: 8,
          level: "hard",
        },
        {
          q: "6) Who was the first Indian woman to win a wrestling medal at the Olympics?",
          options: ["Vinesh Phogat", "Sakshi Malik", "Babita Phogat"],
          answer: 1,
          explanation:
            "Sakshi Malik won bronze at the 2016 Rio Olympics, becoming the first Indian woman wrestler to win an Olympic medal.",
          age: 8,
          level: "hard",
        },
        {
          q: "7) In which country did the sport of judo originate?",
          options: ["Thailand", "China", "Japan"],
          answer: 2,
          explanation:
            "Judo was developed in Japan by Jigoro Kano and is now an Olympic sport.",
          age: 8,
          level: "hard",
        },
        {
          q: "8) What is the name of the wrestling league founded in India in 2015?",
          options: [
            "Indian Wrestling Cup",
            "Dangal Wrestling Series",
            "Pro Wrestling League",
          ],
          answer: 2,
          explanation:
            "The Pro Wrestling League was started to promote wrestling with Indian and international wrestlers competing.",
          age: 8,
          level: "hard",
        },
        {
          q: "9) What’s the name of the object thrown in the sport of discus throw?",
          options: ["Discus", "Saucer", "Spinner"],
          answer: 0,
          explanation:
            "The discus is a heavy, flat, circular object that athletes throw as far as possible in track and field competitions.",
          age: 8,
          level: "hard",
        },
        {
          q: "10) Who was the first cricketer to score a triple century (300+ runs) in Test cricket for India?",
          options: ["Rahul Dravid", "Virender Sehwag", "Sachin Tendulkar"],
          answer: 1,
          explanation:
            "Virender Sehwag was the first Indian to score a triple century in Test matches, making 309 against Pakistan in 2004.",
          age: 8,
          level: "hard",
        },
      ],
    };
    const isSmallerAge = age <= 6;
    Object.keys(quizData).forEach((item) => {
      quizData[item] = quizData[item]
        .filter((subItem) => subItem.level == level)
        .filter(Boolean);
    });
    Object.keys(quizData).forEach((item) => {
      quizData[item] = quizData[item]
        .filter((subItem) => {
          if (isSmallerAge) {
            if (subItem.age < 7) {
              return subItem;
            }
            return null;
          } else {
            if (subItem.age > 6) {
              return subItem;
            }
            return null;
          }
        })
        .filter(Boolean);
    });

    console.log(quizData);
    return quizData[selectedSubject];
  }

  function loadQuestion() {
    if (currentQuestionIndex >= questions.length) {
      endQuiz();
      return;
    }

    clearTimeout(timer);
    let qData = questions[currentQuestionIndex];

    questionText.textContent = qData.q;
    optionsDiv.innerHTML = "";
    explanationText.textContent = "";

    qData.options.forEach((option, index) => {
      let btn = document.createElement("button");
      btn.textContent = option;
      btn.onclick = () => checkAnswer(index, qData);
      optionsDiv.appendChild(btn);
    });

    let timeLeft = 15;
    timerSpan.textContent = timeLeft;
    timer = setInterval(() => {
      timeLeft--;
      timerSpan.textContent = timeLeft;
      if (timeLeft <= 0) {
        clearInterval(timer);
        nextQuestion();
      }
    }, 1000);
  }

  function checkAnswer(selectedIndex, qData) {
    clearInterval(timer);

    if (selectedIndex === qData.answer) {
      score++;
      optionsDiv.children[selectedIndex].classList.add("correct");
    } else {
      optionsDiv.children[selectedIndex].classList.add("wrong");
      optionsDiv.children[qData.answer].classList.add("correct");
      explanationText.textContent = qData.explanation;
    }

    setTimeout(nextQuestion, 2000);
  }

  function nextQuestion() {
    currentQuestionIndex++;
    loadQuestion();
  }

  function endQuiz() {
    document.getElementById("quiz-container").classList.add("hidden");
    document.getElementById("scoreboard").classList.remove("hidden");
    scoreSpan.textContent = score + " / " + questions.length;
  }

  function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    document.getElementById("scoreboard").classList.add("hidden");
    document.getElementById("age-category").classList.remove("hidden");
    document.getElementById("quiz-container").style.display = 'none';
    document.getElementById("quit-quiz").classList.add("hidden")
    document.getElementById("quit-quiz").style.display = "none";
  }

  const quitQuiz = () => {
    endQuiz();
  };

  const showLevel = (subject) => {
    document.getElementById("subject-selection").classList.add("hidden");
    document.getElementById("level-selection").classList.remove("hidden");
    selectedSubject = subject;
  };

  window.showLogin = showLogin;
  window.switchAuth = switchAuth;
  window.checkPasswordRules = checkPasswordRules;
  window.signupUser = signupUser;
  window.loginUser = loginUser;
  window.showAgeSelection = showAgeSelection;
  window.selectAge = selectAge;
  window.startQuiz = startQuiz;
  window.restartQuiz = restartQuiz;
  window.quitQuiz = quitQuiz;
  window.showLevel = showLevel;
});
