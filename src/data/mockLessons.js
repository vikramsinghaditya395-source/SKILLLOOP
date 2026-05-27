export const mockLessons = [
  // AI
  { 
    id: 1, 
    skill: "AI", 
    title: "Zero-Shot Prompting", 
    hook: "Stop giving ChatGPT examples if you want faster results.", 
    content: "Zero-shot prompting is asking an AI to do something without giving it examples. It relies entirely on its pre-existing knowledge.", 
    example: "Instead of showing 5 examples of a sarcastic tone, just write: 'Reply to this email using a sarcastic tone.'",
    codeSnippet: `Prompt: "Summarize this text in 3 bullet points."` 
  },
  { 
    id: 2, 
    skill: "AI", 
    title: "Temperature in LLMs", 
    hook: "Why does your AI sound so boring and repetitive?", 
    content: "Temperature controls the 'creativity' of an AI. A low temperature (e.g. 0.1) makes it focused and predictable, while a high temperature (e.g. 0.9) makes it creative and random.", 
    example: "Use Temp 0.1 for coding or math. Use Temp 0.9 for brainstorming marketing taglines.",
    codeSnippet: `API config: { temperature: 0.7 }` 
  },
  { 
    id: 3, 
    skill: "AI", 
    title: "RAG (Retrieval-Augmented Generation)", 
    hook: "How to stop an AI from hallucinating fake facts.", 
    content: "RAG connects an AI to a custom database. Instead of guessing, the AI first searches your database for facts, then generates an answer based on what it found.", 
    example: "An AI customer service bot reads your company's actual PDF manuals before answering a user's question about a return policy.",
    codeSnippet: null 
  },
  
  // Finance
  { 
    id: 4, 
    skill: "Finance", 
    title: "The 50/30/20 Rule", 
    hook: "You earn decent money, but where does it all go?", 
    content: "A simple budgeting rule: Allocate 50% of your income to needs (rent, groceries), 30% to wants (hobbies, dining out), and 20% to savings or paying off debt.", 
    example: "If you make $4,000/month: $2,000 goes to rent/bills, $1,200 for fun/eating out, and $800 straight into savings.",
    codeSnippet: null 
  },
  { 
    id: 5, 
    skill: "Finance", 
    title: "Compound Interest", 
    hook: "The mathematical cheat code to building massive wealth.", 
    content: "Compound interest is earning interest on your interest. If you invest $100 at 10%, you get $10. Next year, you earn 10% on $110, not just the original $100.", 
    example: "Investing $300 a month from age 25 to 65 at an 8% return results in over $1 million, even though you only put in $144,000.",
    codeSnippet: null 
  },
  { 
    id: 6, 
    skill: "Finance", 
    title: "Emergency Fund", 
    hook: "One flat tire shouldn't ruin your financial life.", 
    content: "An emergency fund is 3 to 6 months of living expenses saved in a high-yield savings account (HYSA). It turns a crisis into a minor inconvenience.", 
    example: "If your monthly expenses are $2,500, keep $7,500 to $15,000 in a separate, easily accessible bank account.",
    codeSnippet: null 
  },

  // Coding
  { 
    id: 7, 
    skill: "Python", 
    title: "List Comprehensions", 
    hook: "Stop using clunky 4-line for-loops in Python.", 
    content: "List comprehensions let you map and filter a list in a single, readable line of code. It's faster and more 'Pythonic'.", 
    example: "Instead of creating an empty list and appending to it in a loop, just write: [x for x in list if condition]",
    codeSnippet: `squares = [x**2 for x in range(10) if x % 2 == 0]` 
  },
  { 
    id: 8, 
    skill: "JavaScript", 
    title: "Destructuring", 
    hook: "Tired of writing 'user.name' and 'user.age' everywhere?", 
    content: "Destructuring lets you extract multiple properties from an object and assign them to variables in one line.", 
    example: "Instead of const name = user.name, you can just unpack the object directly.",
    codeSnippet: `const { name, age } = user;` 
  },
  { 
    id: 9, 
    skill: "React", 
    title: "Custom Hooks", 
    hook: "Stop copy-pasting the same useEffect logic across components.", 
    content: "You can extract stateful logic into reusable functions called Custom Hooks. They always start with 'use' (e.g., useFetch, useTheme).", 
    example: "If 5 components need to track window size, create a 'useWindowSize' hook and import it everywhere.",
    codeSnippet: `const [data] = useFetch('/api/users');` 
  },
  { 
    id: 10, 
    skill: "SQL", 
    title: "Indexes", 
    hook: "Why is your database query taking 10 seconds to load?", 
    content: "An index is like a book's table of contents for your database. It allows the database to find rows instantly without scanning the entire table.", 
    example: "If you frequently search for users by their email, adding an index on the 'email' column makes the search lightning fast.",
    codeSnippet: `CREATE INDEX idx_user_email ON users(email);` 
  },

  // Communication
  { 
    id: 11, 
    skill: "Communication", 
    title: "The BLUF Method", 
    hook: "People stop reading your emails after the first sentence.", 
    content: "BLUF stands for 'Bottom Line Up Front'. State the conclusion, decision, or action required in the very first sentence, then provide the context.", 
    example: "'Please approve the $500 budget for the new software.' followed by the 3 paragraphs explaining why it is needed.",
    codeSnippet: null 
  },
  { 
    id: 12, 
    skill: "Communication", 
    title: "Active Listening", 
    hook: "You're just waiting for your turn to speak, aren't you?", 
    content: "Active listening means fully concentrating on what is being said, summarizing it back to them, and asking open-ended questions rather than just preparing your reply.", 
    example: "Instead of 'Yeah, same thing happened to me...', try 'It sounds like you felt really frustrated when that happened. What did you do next?'",
    codeSnippet: null 
  },
  { 
    id: 13, 
    skill: "Communication", 
    title: "Saying 'No' Gracefully", 
    hook: "How to reject a request without burning a bridge.", 
    content: "Use the 'Positive No'. 1) Acknowledge the request warmly. 2) Say no and briefly state your conflicting priority. 3) Offer an alternative or partial help.", 
    example: "'I’d love to help with the design project, but I’m fully booked with the Q3 launch. I can review your drafts next Friday if that helps.'",
    codeSnippet: null 
  },

  // Productivity
  { 
    id: 14, 
    skill: "Freelancing", 
    title: "Value-Based Pricing", 
    hook: "Stop charging by the hour. You're punishing your own efficiency.", 
    content: "Instead of billing for time, bill for the value you create. If your $5,000 website makes the client $50,000, it shouldn't matter if it took you 5 hours or 50.", 
    example: "A mechanic charging $100 to hit an engine with a hammer: $1 for the swing, $99 for knowing exactly where to hit.",
    codeSnippet: null 
  },
  { 
    id: 15, 
    skill: "Productivity", 
    title: "The 2-Minute Rule", 
    hook: "Why does your to-do list have 50 items on it?", 
    content: "If a task takes less than two minutes to complete (e.g., replying to a quick email, paying a bill), do it immediately. Don't add it to a list.", 
    example: "Instead of writing down 'Take out the trash' on a sticky note, just stand up and take it out.",
    codeSnippet: null 
  },
  { 
    id: 16, 
    skill: "Productivity", 
    title: "Parkinson's Law", 
    hook: "Why does a 1-hour task magically take you all day?", 
    content: "Parkinson's Law states that 'work expands to fill the time available for its completion.' Set artificial, tight deadlines to force yourself to focus and execute faster.", 
    example: "Give yourself exactly 30 minutes to clean your entire room before guests arrive. You'll move 10x faster than if you had all Sunday.",
    codeSnippet: null 
  }
];
