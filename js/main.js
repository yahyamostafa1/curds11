 //26

 
function smash(words) {
  return words.join(" ");
}

console.log(smash(["hello", "world"])); 
 

// 27

function switchItUp(number) {
  const words = [
    "Zero", "One", "Two", "Three", "Four",
    "Five", "Six", "Seven", "Eight", "Nine"
  ];

  return words[number];
}

switchItUp(3); 
switchItUp(0);  

// 28
function bonusTime(salary, bonus) {
  if (bonus) {
    return (salary * 10);
  } else {
    return salary;
  }
}
bonusTime(10000, true);  
bonusTime(10000, false);

//29

function removeExclamationMarks(str) {
  let result = "";

  for (let i = 0; i < str.length; i++) {
    if (str[i] !== "!") {
      result += str[i];
    }
  }

  return result;
}



//30

function areYouPlayingBanjo(name) {
  if (name.charAt(0).toLowerCase() === 'r') {
    return name + " plays banjo";
  } else {
    return name + " does not play banjo";
  }
}
areYouPlayingBanjo("Rami");  
areYouPlayingBanjo("Ali");





///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////






