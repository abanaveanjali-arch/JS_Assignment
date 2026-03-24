// Q1
const student = { fullname: "anjali abanave", grade: "A", section: "C" };
console.log(student.grade);

// Q2
const doubleScore = (score) => {
  return score * 2;
};
console.log(doubleScore(25));

// Q3

const arr = [10, 60, 30];
const increseByFive = arr.map((arr) => {
  return arr * 2;
});
console.log(increseByFive);

// Q4
const filterPassingMarls = arr.filter((arr) => {
  return arr >= 40;
});
console.log(filterPassingMarls);

// Q5
// map
const score = [80, 90, 85, 10];
const convert = score.map((score) => {
  return score * 10;
});
console.log(convert);

// filter
const above = score.filter((score) => {
  return score >= 50;
});
console.log(above);

// reduce
const sum = score.reduce((total, score) => {
  return (total = total + score);
});
console.log(sum);

// Q6
const highscore = [10, 20, 80, 60];
function maxScore() {
  return Math.max(...highscore);
}
console.log(maxScore());

// Q7
const movie = [
  { name: "abc", rating: 4.5 },
  { name: "xyz", rating: 5.5 },
  { name: "pqr", rating: 3.5 },
];
const filterMovie = movie.filter((movie) => {
  return movie.rating >= 4;
});
console.log(filterMovie);

// Q8
const production = [
  { name: "abc", bugdet: 12 },
  { name: "xyz", bugdet: 10 },
  { name: "saf", bugdet: 10 },
];
const t = production.reduce((total, production) => {
  return (total += production.bugdet);
}, 0);
console.log(t);

// Q9

function annouseWinner(playerName) {
  if (playerName) {
    console.log(playerName + "is winner");
  } else {
    console.log("unknown player");
  }
}
annouseWinner("Anjali ");

// Q10
const baseball = ["asdg", "aeg", "ge"];
const football = ["EF", "FH", "RHYER"];
console.log(baseball + football);

const d = [...baseball];
const e = [...football] + d;
console.log(e);

// Q11
const name = "avengers";
console.log(`name:${name} has a rating of 9.5 and a budget  of $250 million`);

// Q12
const student1 = [
  { name: "anjali", marks: 85 },
  { name: "disha", marks: 70 },
  { name: "pranali", marks: 84 },
];
const highMarks = student1.filter((student1) => {
  return student1.marks >= 80;
});
console.log(highMarks);

// Q13
const temperature = [12, 18, 24, 30, 3];
const averageTemperature = temperature.map((temperature) => {
  return temperature / 6;
});
console.log(averageTemperature);

// Q14
const goals = [85, 56, 98, 45, 28];
const totalGoals = goals.reduce((total, goals) => {
  return (total = total + goals);
});
console.log(totalGoals);

// Q15
const book = ["one", "two", "three", "four"];
const [b1, b2, b3, b4] = book;
console.log(b1, b2);

const librarian = {
  librarianName: "abc",
  branch: "mumbai",
  location: "borivali",
  emialId: "abc@gmail.com",
};
const { librarianName, branch, location, emialId } = librarian;
console.log(librarianName, branch);

// Q16
class Book {
  title;
  author;
  price;
  constructor(title, author, price) {
    this.title = title;
    this.author = author;
    this.price = price;
  }
  showDetails() {
    console.log(this.title + " " + this.author + " " + this.price);
  }
}
const b = new Book("abc", "xyz", 1250);
b.showDetails();

// Q17
function app(seats) {
  return new Promise((resolve, reject) => {
    if (seats > 0) {
      resolve("success");
    } else {
      reject("error occurred");
    }
  });
}
app(56)
  .then((result) => {
    console.log(result);
  })
  .catch((err) => {
    console.log(err);
  });

// Q18
function hotel(book) {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (book) {
        resolve("register successfully");
      } else {
        console.log("error occured");
      }
    }, 2000);
  });
}
async function final() {
  try {
    let data = await hotel(true);
    console.log(data);
  } catch (error) {
    console.log(error.name + " " + error.message);
  }
}
final();

// Q19
function system(memberId) {
  try {
    if (memberId) {
      console.log("member id is valid");
    } else {
      console.log("the member id is invalid");
    }
  } catch (error) {
    console.log(error.name + " " + error.message);
  }
}
system();

// Q20
function confirmBookingh() {
  console.log(ticket);
}
function checkPayment() {
  confirmBookingh();
}
function confirmPayment() {
  try {
    checkPayment();
  } catch (error) {
    console.log(error.name + " " + error.message);
  }
}
confirmPayment();

// Q21
function library() {
  try {
    console.log("connected to databs");
  } catch (error) {
    console.log("error occurred");
  } finally {
    console.log("closing database connection");
  }
}
library();

// Q22
class InvalidBookError extends Error {
  constructor(message) {
    super(message);
    this.name = "invalid price";
  }
}
function isValid(price) {
  if (price <= 0) {
    try {
      throw new InvalidBookError();
    } catch (error) {
      console.log(error.name + " " + error.message);
    }
  } else {
    console.log("ticket book successfully");
  }
}
isValid(-1200);

// Q23
function validateDestination(city) {
  if (!city) {
    try {
      throw new "invalid destination name"
    } catch (error) {
      console.log(error.name+" "+error.message);
    }
  } else {
    console.log("valid destination name");
  }
}
validateDestination()

