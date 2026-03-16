interface ResponseCategory {
  keywords: string[];
  responses: string[];
}

const categories: ResponseCategory[] = [
  {
    keywords: ["anxious", "anxiety", "worried", "worry", "nervous", "panic", "stress", "stressed", "overwhelm", "overthink"],
    responses: [
      "I hear you — anxiety can feel really overwhelming. Let's take a moment together. Try placing your hand on your chest and taking three slow breaths. You're safe right now.",
      "It sounds like your mind is racing. That's your body's way of trying to protect you, even when there's no real danger. Can you name one thing you can see right now? Grounding yourself in the present can help.",
      "Stress and worry are so draining. Remember: you don't have to solve everything right now. What's the smallest step you could take to feel a little more in control?",
      "When anxiety shows up, it can help to ask yourself: 'Will this matter in 5 years?' If not, try to give yourself permission to let it go for now.",
      "You're not alone in feeling this way. Anxiety is incredibly common, and reaching out like this takes courage. Would you like to try a breathing exercise together?",
      "I notice you're feeling anxious. Your feelings are completely valid. Sometimes just naming the feeling — 'I'm feeling anxious' — can take away some of its power.",
    ],
  },
  {
    keywords: ["sad", "depressed", "depression", "lonely", "alone", "hopeless", "crying", "cry", "grief", "loss", "miss"],
    responses: [
      "I'm sorry you're feeling this way. Sadness is a natural part of being human, and it's okay to sit with it for a while. You don't have to rush through it.",
      "It takes a lot of strength to acknowledge when you're hurting. I'm here for you. Would you like to talk about what's weighing on your heart?",
      "Loneliness can feel so heavy. But reaching out — even to me — shows that a part of you is looking for connection. That's something to be proud of.",
      "When things feel hopeless, remember: feelings are temporary visitors, not permanent residents. This darkness will lift, even if it doesn't feel like it right now.",
      "I hear your pain, and I want you to know that it matters. You matter. Is there one small thing that has brought you comfort in the past that you could try right now?",
      "Grief and sadness take time to process. Be gentle with yourself. There's no timeline for healing, and it's okay to take things moment by moment.",
    ],
  },
  {
    keywords: ["angry", "anger", "frustrated", "furious", "irritated", "mad", "rage", "annoyed", "upset"],
    responses: [
      "It sounds like you're carrying a lot of frustration right now. Anger is a valid emotion — it often signals that a boundary has been crossed. What happened?",
      "When anger rises, try the pause technique: Stop, breathe slowly for 10 seconds, then ask yourself what you really need right now. Often anger masks a deeper feeling.",
      "I understand feeling frustrated. Sometimes writing down what's bothering you can help get it out of your head and onto paper, where it feels more manageable.",
      "Anger can feel consuming, but you have the power to choose how you respond. What would your wisest, calmest self say about this situation?",
      "It's completely okay to feel angry. Your emotions are giving you important information. Would it help to talk through what triggered this feeling?",
    ],
  },
  {
    keywords: ["sleep", "insomnia", "tired", "exhausted", "fatigue", "rest", "can't sleep", "awake"],
    responses: [
      "Sleep struggles are so frustrating. A few things that can help: avoid screens 30 minutes before bed, keep your room cool, and try the 4-7-8 breathing technique.",
      "Being exhausted affects everything — your mood, focus, and resilience. Listen to your body. Can you carve out even 20 minutes of rest today?",
      "If racing thoughts keep you awake, try writing them down before bed. Think of it as parking your worries in a notebook so your mind can let go.",
      "Your body is telling you something important. Rest is not laziness — it's essential maintenance. What's one thing you could change about your bedtime routine tonight?",
      "Try a body scan meditation when you lie down. Starting from your toes, slowly relax each part of your body. It can signal to your brain that it's time to wind down.",
    ],
  },
  {
    keywords: ["happy", "grateful", "thankful", "good", "great", "amazing", "wonderful", "blessed", "joy", "excited", "positive"],
    responses: [
      "That's wonderful to hear! Savoring positive moments is actually a powerful wellness practice. Take a moment to really soak in this feeling.",
      "I'm so glad you're feeling good! What contributed to this positive feeling? Identifying what lifts you up can help you create more of those moments.",
      "Your positive energy is beautiful. Consider writing this down in your journal — on harder days, you can look back and remember that good feelings always return.",
      "Gratitude is one of the most powerful tools for mental wellness. What are three specific things you're grateful for right now?",
      "It makes me happy to hear you're doing well! Celebrate this moment. You deserve to feel good.",
    ],
  },
  {
    keywords: ["work", "job", "boss", "career", "burnout", "overwork", "deadline", "pressure", "coworker"],
    responses: [
      "Work stress can seep into every part of life. Remember: you are more than your job. What's one boundary you could set this week to protect your peace?",
      "Burnout is real and serious. The most productive thing you can do when you're burning out is rest. Can you identify one task to delegate or postpone?",
      "It sounds like work is taking a toll. Try the Pomodoro technique — 25 minutes of focus, then a 5-minute break. It can help you feel more in control.",
      "Workplace pressure can be intense. Remember to take micro-breaks throughout the day — even 60 seconds of deep breathing between meetings can help reset your nervous system.",
    ],
  },
  {
    keywords: ["relationship", "partner", "breakup", "dating", "love", "marriage", "family", "friend", "conflict"],
    responses: [
      "Relationships can be our greatest source of joy and our deepest source of pain. Whatever you're going through, your feelings about it are completely valid.",
      "Conflict in relationships is normal, but it's how we handle it that matters. Have you been able to express how you're feeling to the other person?",
      "It sounds like your relationships are on your mind. Remember: you can only control your own actions and responses. Focus on what you need, and communicate it clearly.",
      "Healthy relationships require boundaries. It's okay to love someone and still need space. What would healthy boundaries look like for you in this situation?",
    ],
  },
  {
    keywords: ["help", "support", "crisis", "emergency", "suicide", "harm", "hurt myself", "end it"],
    responses: [
      "I'm really glad you reached out. What you're feeling sounds very intense, and you deserve support. Please consider contacting the 988 Suicide & Crisis Lifeline by calling or texting 988. They have trained counselors available 24/7.",
      "Your life matters, and there are people who want to help. If you're in crisis, please reach out to the 988 Suicide & Crisis Lifeline (call or text 988) or go to your nearest emergency room. You don't have to face this alone.",
      "I hear you, and I want you to know that what you're feeling right now is temporary, even though it may not feel that way. Please talk to a professional — text HOME to 741741 for the Crisis Text Line, or call 988 for immediate support.",
    ],
  },
];

const generalResponses = [
  "Thank you for sharing that with me. Can you tell me more about how you're feeling right now?",
  "I appreciate you opening up. What's been on your mind the most today?",
  "I'm here to listen. Sometimes just putting your thoughts into words can bring clarity. What feels most important to talk about?",
  "That's really interesting. How does that make you feel when you think about it?",
  "I hear you. Remember, every feeling you have is valid and worth exploring. What would feel most supportive for you right now?",
  "Thank you for trusting me with that. Would you like to explore this further, or would you prefer to try a calming exercise like breathing or journaling?",
  "Sometimes it helps to step back and look at the bigger picture. What would you tell a close friend who was going through the same thing?",
  "You're doing a great job being self-aware. That's actually a really important skill for mental wellness. How can I best support you right now?",
];

const greetingResponses = [
  "Welcome! I'm your wellness companion. How are you feeling today? I'm here to listen, help you reflect, or guide you through some calming exercises.",
  "Hi there! I'm glad you're here. Whether you want to talk about how you're feeling, try a breathing exercise, or just vent — I'm ready when you are. How's your day going?",
  "Hello! Taking a moment for your mental wellness is a wonderful choice. What's on your mind today?",
];

export function generateResponse(userMessage: string): string {
  const lower = userMessage.toLowerCase().trim();

  // Check for greetings
  if (/^(hi|hello|hey|good morning|good evening|good afternoon|howdy|what's up|sup)\b/.test(lower)) {
    return greetingResponses[Math.floor(Math.random() * greetingResponses.length)];
  }

  // Score each category
  let bestCategory: ResponseCategory | null = null;
  let bestScore = 0;

  for (const category of categories) {
    let score = 0;
    for (const keyword of category.keywords) {
      if (lower.includes(keyword)) {
        score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestCategory = category;
    }
  }

  if (bestCategory && bestScore > 0) {
    return bestCategory.responses[Math.floor(Math.random() * bestCategory.responses.length)];
  }

  return generalResponses[Math.floor(Math.random() * generalResponses.length)];
}
