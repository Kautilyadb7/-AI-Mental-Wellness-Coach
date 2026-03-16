const affirmations = [
  "You are worthy of love and kindness, especially from yourself.",
  "Every breath you take is a fresh start.",
  "You have survived 100% of your worst days. You're stronger than you know.",
  "It's okay to take things one step at a time.",
  "Your feelings are valid, and it's okay to feel them.",
  "You are not your thoughts. You are the observer of your thoughts.",
  "Progress, not perfection, is what matters.",
  "You deserve rest without guilt.",
  "Today, you choose peace over worry.",
  "You are doing the best you can, and that is enough.",
  "Difficult roads often lead to beautiful destinations.",
  "Your mental health is a priority. Your happiness is essential.",
  "You are allowed to set boundaries and say no.",
  "Every day is a new opportunity to grow and heal.",
  "You are resilient, capable, and full of potential.",
  "It's okay to ask for help. Strength comes in many forms.",
  "You are more than your productivity.",
  "This moment of calm is a gift you give yourself.",
  "You have the power to create positive change in your life.",
  "Be gentle with yourself. You're doing something brave by showing up.",
  "Your journey is unique, and comparison steals your joy.",
  "Peace begins the moment you choose not to allow another person or event to control your emotions.",
  "You are not behind. You are exactly where you need to be.",
  "Healing is not linear, and that's perfectly okay.",
  "You bring something special to this world that no one else can.",
  "Let go of what you can't control and focus on what you can.",
  "Your calm mind is the ultimate weapon against your challenges.",
  "You are learning and growing every single day.",
  "Self-care is not selfish. It's necessary.",
  "You have already overcome so much. Trust yourself.",
  "Today, choose to respond rather than react.",
  "Your value doesn't decrease based on someone's inability to see your worth.",
  "Breathe deeply. You are safe in this moment.",
  "Small steps still move you forward.",
  "You are allowed to outgrow who you were yesterday.",
];

const wellnessTips = [
  "Try the 5-4-3-2-1 grounding technique: Name 5 things you see, 4 you touch, 3 you hear, 2 you smell, 1 you taste.",
  "Drink a glass of water. Dehydration can affect your mood more than you think.",
  "Step outside for 5 minutes. Natural light helps regulate your circadian rhythm.",
  "Write down three things you're grateful for today.",
  "Take 3 deep belly breaths right now. Inhale for 4, hold for 4, exhale for 6.",
  "Put your phone on silent for 30 minutes and notice how you feel.",
  "Stretch your body for 2 minutes. Release the tension you're holding.",
  "Call or text someone you care about. Connection is medicine.",
  "Listen to a song that makes you feel calm or happy.",
  "Close your eyes and do a body scan from head to toe.",
  "Set one small, achievable goal for today.",
  "Practice saying 'no' to one thing that drains your energy.",
  "Eat a meal mindfully — no screens, just the experience of eating.",
  "Write a letter to your future self about how you want to feel.",
  "Spend 5 minutes decluttering one small area of your space.",
  "Try progressive muscle relaxation: tense and release each muscle group.",
  "Replace 'I have to' with 'I get to' and notice the shift.",
  "Take a warm shower or bath. Let the water wash away your stress.",
  "Do something creative for 10 minutes — draw, write, sing, or build.",
  "Before bed, write down your worries and set them aside for tomorrow.",
];

export function getDailyAffirmation(): string {
  const dayIndex = Math.floor(Date.now() / 86400000) % affirmations.length;
  return affirmations[dayIndex];
}

export function getRandomAffirmation(): string {
  return affirmations[Math.floor(Math.random() * affirmations.length)];
}

export function getRandomTip(): string {
  return wellnessTips[Math.floor(Math.random() * wellnessTips.length)];
}

export function getDailyTip(): string {
  const dayIndex = Math.floor(Date.now() / 86400000) % wellnessTips.length;
  return wellnessTips[dayIndex];
}
