// Mixed Messages — Daily Adventure Hook Generator
// Run with: node message-generator.js

const heroes = [
  'a retired acrobat',
  'an overworked librarian',
  'a sleep-deprived chef',
  'a mistrustful cartographer',
  'a surprisingly fast accountant',
  'a philosophically confused knight',
  'an extremely literal genie',
  'a paranoid botanist',
];

const settings = [
  'a city where everyone whispers',
  'a mountain made entirely of misplaced keys',
  'a library that rearranges itself at midnight',
  'a seaside town where the tide runs backwards',
  'an underground market that only sells secrets',
  'a floating island with terrible Wi-Fi',
  'a desert where shadows point the wrong way',
  'a village perpetually stuck in Tuesday',
];

const challenges = [
  'recover a stolen Tuesday',
  'negotiate with a very opinionated door',
  'translate a map written in feelings',
  'outrun a rumour that is technically true',
  'convince gravity to take a short break',
  'return a borrowed cloud to its rightful owner',
  'solve a mystery with no crime and no witnesses',
  'deliver a message that keeps changing its mind',
];

const twists = [
  'the villain turns out to be their own reflection',
  'success requires failing spectacularly first',
  'the real treasure was the enemies they made along the way',
  'time is moving sideways and no one has noticed yet',
  'the solution involves a very specific type of cheese',
  'everything depends on a coin flip the hero already lost',
  'the map they need only appears when read upside down',
  'help arrives in the form of an unsolicited life coach',
];

function pick(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function generateMessage() {
  const hero      = pick(heroes);
  const setting   = pick(settings);
  const challenge = pick(challenges);
  const twist     = pick(twists);

  return (
    `Today's Adventure:\n` +
    `  ${hero[0].toUpperCase() + hero.slice(1)} finds themselves in ${setting}.\n` +
    `  Their mission: ${challenge}.\n` +
    `  The catch: ${twist}.`
  );
}

console.log(generateMessage());
