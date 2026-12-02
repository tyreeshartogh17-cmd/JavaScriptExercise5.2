// TODO: Create a multiline string using template literals
const banner = `My Team
-------
Members`;

// TODO: Create a function that uses template literals for HTML generation
// TODO: Convert regular functions to arrow functions
const makeCard = (person) => `<p>${person.name} - ${person.role}</p>`;

// Sample data
const people = [
  { name: "Sam", role: "Dev", active: true },
  { name: "Lee", role: "QA", active: false },
  { name: "Pat", role: "Dev", active: true }
];

// TODO: Use arrow functions with array methods
const html = people
  .filter((p) => p.active)
  .map((p) => makeCard(p))
  .join("");

console.log(`${banner}\n${html}`);
