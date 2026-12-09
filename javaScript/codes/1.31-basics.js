/* Returns true if word is a palindrome (case-insensitive), otherwise false. */
const isPalindrome = (word) => {
  const requiredTerm = word.split("");
  let result = false;
  const n1 = [];
  for (let i = 0; i < requiredTerm.length; i++) {
    n1.push(requiredTerm[requiredTerm.length - 1 - i]);
  }
  const n2 = n1.join("");
  if (word.toLowerCase() === n2.toLowerCase()) {
    return true;
  } else {
    return false;
  }
};

/* Returns indices of non-palindrome words in words, or [] if empty. */
const findPalindromeBreaks = (words) => {
  const req = [];
  if (words.length === 0) {
    return [];
  } else {
    for (let i = 0; i < words.length; i++) {
      if (!isPalindrome(words[i])) {
        req.push(i);
      } else {
        continue;
      }
    }
  }
  return req;
};

/* Returns sorted start indices of repeated phrases of phraseLength, including overlaps. */
const findRepeatedPhrases = (words, phraseLength) => {
  if (phraseLength >= words.length) {
    return [];
  }

  const repeatedIndices = [];
  const limit = words.length - phraseLength;

  for (let i = 0; i <= limit; i++) {
    const phraseA = words.slice(i, i + phraseLength).join(" ");
    let count = 0;

    for (let j = 0; j <= limit; j++) {
      const phraseB = words.slice(j, j + phraseLength).join(" ");
      if (phraseA === phraseB) {
        count++;
      }
    }

    if (count > 1) {
      for (let j = 0; j <= limit; j++) {
        const phraseB = words.slice(j, j + phraseLength).join(" ");
        if (phraseA === phraseB && !repeatedIndices.includes(j)) {
          repeatedIndices.push(j);
        }
      }
    }
  }

  return repeatedIndices.sort((a, b) => a - b);
};

/* Returns an array of { repeatedPhrases, palindromeBreaks } objects for each text. */
const analyzeTexts = (texts, phraseLength) => {
  if (texts.length === 0) {
    return [];
  }

  const results = [];
  for (let i = 0; i < texts.length; i++) {
    results.push({
      repeatedPhrases: findRepeatedPhrases(texts[i], phraseLength),
      palindromeBreaks: findPalindromeBreaks(texts[i]),
    });
  }
  return results;
};
