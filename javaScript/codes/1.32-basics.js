const shuffledFragments = [
  { id: 15, text: "and, after a time, passed the place where the Hare was sleeping." },
  { id: 12, text: "he lay down beside the course to take a nap" },
  ,
  { id: 11, text: "and to make the Tortoise feel very deeply how ridiculous it was for him to try a race with a Hare," },
  { id: 7, text: "but for the fun of the thing he agreed." },
  { id: 19, text: "The Hare now ran his swiftest," },
  ,
  { id: 1, text: "A Hare was making fun of the Tortoise one day for being so slow." },
  { id: 14, text: "The Tortoise meanwhile kept going slowly but steadily," },
  { id: 9, text: "marked the distance and started the runners off." },
  ,
  { id: 5, text: "I'll run you a race and prove it.\"" },
  { id: 17, text: "and when at last he did wake up," },
  { id: 2, text: '"Do you ever get anywhere?" he asked with a mocking laugh.' },
  { id: 12, text: "he lay down beside the course to take a nap" },
  ,
  { id: 8, text: "So the Fox, who had consented to act as judge," },
  { id: 20, text: "but he could not overtake the Tortoise in time." },
  { id: 5, text: "I'll run you a race and prove it.\"" },
  { id: 6, text: "The Hare was much amused at the idea of running a race with the Tortoise," },
  ,
  { id: 13, text: "until the Tortoise should catch up." },
  { id: 10, text: "The Hare was soon far out of sight," },
  { id: 12, text: "he lay down beside the course to take a nap" },
  { id: 18, text: "the Tortoise was near the goal." },
];

/* Returns a new array with undefined elements and empty slots removed; logs [COMPACTED] if any were removed. */
const compactFragments = (fragments) => {
  const result = [];
  let removedCount = 0;

  for (let i = 0; i < fragments.length; i++) {
    if (i in fragments && fragments[i] !== undefined) {
      result.push(fragments[i]);
    } else {
      removedCount++;
    }
  }

  if (removedCount > 0) {
    console.log(`[COMPACTED] Removed ${removedCount} undefined/empty fragment(s).`);
  }

  return result;
};

/* Compacted version of shuffledFragments without mutating the original array. */
const compactedShuffledFragments = compactFragments(shuffledFragments);

/* Returns a new array sorted ascending by id without mutating input or using Array.prototype.sort. */
const sortFragments = (fragments) => {
  const sorted = [];

  for (let i = 0; i < fragments.length; i++) {
    sorted.push(fragments[i]);
  }

  for (let i = 0; i < sorted.length; i++) {
    for (let j = 0; j < sorted.length - 1 - i; j++) {
      if (sorted[j].id > sorted[j + 1].id) {
        const temp = sorted[j];
        sorted[j] = sorted[j + 1];
        sorted[j + 1] = temp;
      }
    }
  }

  return sorted;
};

/* Sorted version of compactedShuffledFragments. */
const sortedFragments = sortFragments(compactedShuffledFragments);

/* Returns a new array keeping the first fragment per id; logs [DEDUPED] for each duplicate id. */
const dedupeFragments = (fragments) => {
  const deduped = [];
  const seenIds = [];
  const loggedDupIds = [];

  for (let i = 0; i < fragments.length; i++) {
    const current = fragments[i];
    if (!seenIds.includes(current.id)) {
      seenIds.push(current.id);
      deduped.push(current);
    } else if (!loggedDupIds.includes(current.id)) {
      loggedDupIds.push(current.id);
      console.log(`[DEDUPED] Removed duplicate fragment(s) with id ${current.id}.`);
    }
  }

  return deduped;
};

/* Deduplicated version of sortedFragments. */
const dedupedFragments = dedupeFragments(sortedFragments);

/* Returns a new array filling id gaps between min and max id with { id, text: "[...]" } and logs [FILLED]. */
const fillMissingFragments = (fragments) => {
  if (fragments.length === 0) {
    return [];
  }

  const filled = [];
  let minId = fragments[0].id;
  let maxId = fragments[0].id;

  for (let i = 1; i < fragments.length; i++) {
    if (fragments[i].id < minId) {
      minId = fragments[i].id;
    }
    if (fragments[i].id > maxId) {
      maxId = fragments[i].id;
    }
  }

  for (let id = minId; id <= maxId; id++) {
    let found = null;
    for (let i = 0; i < fragments.length; i++) {
      if (fragments[i].id === id) {
        found = fragments[i];
        break;
      }
    }

    if (found) {
      filled.push(found);
    } else {
      filled.push({ id: id, text: "[...]" });
      console.log(`[FILLED] Added placeholder fragment for missing id ${id}.`);
    }
  }

  return filled;
};

/* Gap-filled version of dedupedFragments. */
const filledFragments = fillMissingFragments(dedupedFragments);

/* Joins all fragment text values in order with newline characters without mutating input. */
const assembleStory = (fragments) => {
  const lines = [];
  for (let i = 0; i < fragments.length; i++) {
    lines.push(fragments[i].text);
  }
  return lines.join("\n");
};

/* Logs the assembled story to the console. */
console.log(assembleStory(filledFragments));
