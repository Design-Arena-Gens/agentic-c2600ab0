import { NextRequest, NextResponse } from 'next/server'

interface Resource {
  type: 'youtube' | 'tool'
  title: string
  url: string
  description: string
  usage?: string[]
}

interface TopicData {
  description: string
  resources: Resource[]
}

const aiToolsDatabase: Record<string, TopicData> = {
  health: {
    description: "AI is revolutionizing healthcare and personal wellness. Here are powerful AI tools that can help you track fitness, analyze nutrition, diagnose symptoms, and maintain mental health.",
    resources: [
      {
        type: 'tool',
        title: 'Ada Health',
        url: 'https://ada.com',
        description: 'AI-powered symptom checker that helps you understand your health conditions',
        usage: [
          'Download the Ada app or visit ada.com',
          'Create a free account',
          'Answer questions about your symptoms',
          'Get personalized health assessments',
          'Consult with doctors if needed'
        ]
      },
      {
        type: 'tool',
        title: 'MyFitnessPal',
        url: 'https://www.myfitnesspal.com',
        description: 'AI-powered nutrition tracking and meal planning assistant',
        usage: [
          'Sign up for a free account',
          'Set your health and fitness goals',
          'Log your meals (use barcode scanner or search)',
          'Track your exercise and water intake',
          'Review AI-generated insights and recommendations'
        ]
      },
      {
        type: 'youtube',
        title: 'How AI is Transforming Healthcare',
        url: 'https://www.youtube.com/results?search_query=AI+in+healthcare+tutorial',
        description: 'Comprehensive guide on AI tools for health monitoring and wellness'
      }
    ]
  },
  money: {
    description: "AI tools are transforming personal finance by helping you budget, invest, and manage money smarter. These tools use machine learning to analyze spending patterns and provide personalized financial advice.",
    resources: [
      {
        type: 'tool',
        title: 'Mint',
        url: 'https://mint.intuit.com',
        description: 'AI-powered budgeting and expense tracking tool',
        usage: [
          'Create a free account at mint.com',
          'Link your bank accounts and credit cards securely',
          'Review your categorized transactions',
          'Set budget goals for different categories',
          'Get AI-powered insights on spending patterns',
          'Receive alerts for unusual spending or bills'
        ]
      },
      {
        type: 'tool',
        title: 'Wally',
        url: 'https://wally.me',
        description: 'Smart personal finance assistant with AI insights',
        usage: [
          'Download Wally app from App Store or Google Play',
          'Manually add transactions or link accounts',
          'View spending analytics and trends',
          'Set savings goals and track progress',
          'Get personalized money-saving tips'
        ]
      },
      {
        type: 'youtube',
        title: 'Best AI Tools for Personal Finance',
        url: 'https://www.youtube.com/results?search_query=AI+tools+for+personal+finance+management',
        description: 'Tutorial on using AI for budgeting, investing, and financial planning'
      }
    ]
  },
  development: {
    description: "AI is revolutionizing software development with tools that help you code faster, debug smarter, and learn more efficiently. These AI assistants can generate code, explain complex concepts, and catch bugs before they reach production.",
    resources: [
      {
        type: 'tool',
        title: 'GitHub Copilot',
        url: 'https://github.com/features/copilot',
        description: 'AI pair programmer that suggests code and entire functions',
        usage: [
          'Sign up for GitHub Copilot (free for students)',
          'Install the extension in VS Code, JetBrains, or Neovim',
          'Open a code file and start typing',
          'Accept suggestions with Tab key',
          'Use comments to describe what you want to build',
          'Copilot will generate the code for you'
        ]
      },
      {
        type: 'tool',
        title: 'ChatGPT',
        url: 'https://chat.openai.com',
        description: 'AI assistant for code generation, debugging, and learning',
        usage: [
          'Visit chat.openai.com and create an account',
          'Ask coding questions in plain English',
          'Request code examples in any programming language',
          'Paste error messages to get debugging help',
          'Ask for code reviews and optimization suggestions'
        ]
      },
      {
        type: 'tool',
        title: 'Replit AI',
        url: 'https://replit.com',
        description: 'AI-powered online IDE with code generation capabilities',
        usage: [
          'Create free account at replit.com',
          'Start a new repl in your preferred language',
          'Use AI chat to ask for code help',
          'Enable Ghostwriter for AI code completion',
          'Deploy your projects with one click'
        ]
      },
      {
        type: 'youtube',
        title: 'AI Tools Every Developer Should Know',
        url: 'https://www.youtube.com/results?search_query=AI+tools+for+developers+2024',
        description: 'Complete guide to AI coding assistants and productivity tools'
      }
    ]
  },
  content: {
    description: "AI is empowering creators to produce stunning content faster. From writing articles to generating images and videos, these tools help bring your creative vision to life.",
    resources: [
      {
        type: 'tool',
        title: 'Canva AI',
        url: 'https://www.canva.com',
        description: 'AI-powered design tool for graphics, presentations, and videos',
        usage: [
          'Sign up for free at canva.com',
          'Choose a template or start from scratch',
          'Use Magic Write for AI text generation',
          'Use Text to Image to generate graphics',
          'Use Magic Eraser to remove unwanted objects',
          'Download and share your designs'
        ]
      },
      {
        type: 'tool',
        title: 'Midjourney',
        url: 'https://www.midjourney.com',
        description: 'AI art generator that creates stunning images from text descriptions',
        usage: [
          'Join the Midjourney Discord server',
          'Go to a newbies channel',
          'Type /imagine followed by your prompt',
          'Wait for AI to generate 4 variations',
          'Upscale your favorite or create variations',
          'Download your AI-generated artwork'
        ]
      },
      {
        type: 'youtube',
        title: 'AI Content Creation Tools Tutorial',
        url: 'https://www.youtube.com/results?search_query=AI+content+creation+tools+tutorial',
        description: 'Learn how to create amazing content with AI tools'
      }
    ]
  },
  education: {
    description: "AI-powered educational tools are making learning more personalized and effective. These tools adapt to your learning style and provide instant help when you're stuck.",
    resources: [
      {
        type: 'tool',
        title: 'Khan Academy Khanmigo',
        url: 'https://www.khanacademy.org',
        description: 'AI tutor that provides personalized learning assistance',
        usage: [
          'Visit khanacademy.org and create free account',
          'Choose your subject and grade level',
          'Access Khanmigo AI tutor (Khan Labs)',
          'Ask questions and get explanations',
          'Practice with interactive exercises',
          'Track your learning progress'
        ]
      },
      {
        type: 'tool',
        title: 'Quizlet AI',
        url: 'https://quizlet.com',
        description: 'AI-powered study tool that creates personalized flashcards and tests',
        usage: [
          'Sign up at quizlet.com',
          'Search existing study sets or create your own',
          'Use Q-Chat AI tutor for help',
          'Let AI generate practice questions',
          'Study with multiple modes (flashcards, games, tests)',
          'Track your learning progress'
        ]
      },
      {
        type: 'youtube',
        title: 'AI Learning Tools for Students',
        url: 'https://www.youtube.com/results?search_query=best+AI+tools+for+students+and+learning',
        description: 'Guide to using AI for studying and learning effectively'
      }
    ]
  }
}

function findRelevantTopic(message: string): TopicData {
  const lowercaseMessage = message.toLowerCase()

  const keywords: Record<string, string[]> = {
    health: ['health', 'fitness', 'medical', 'wellness', 'exercise', 'nutrition', 'diet', 'doctor', 'symptoms', 'mental health'],
    money: ['money', 'finance', 'budget', 'invest', 'savings', 'expense', 'income', 'wealth', 'financial', 'banking'],
    development: ['code', 'coding', 'programming', 'development', 'developer', 'software', 'app', 'website', 'debug', 'github'],
    content: ['content', 'design', 'creative', 'art', 'video', 'image', 'graphics', 'writing', 'blog', 'social media'],
    education: ['education', 'learning', 'study', 'student', 'school', 'tutorial', 'teach', 'course', 'homework', 'exam']
  }

  let bestMatch = 'general'
  let maxScore = 0

  for (const [topic, topicKeywords] of Object.entries(keywords)) {
    const score = topicKeywords.filter(keyword => lowercaseMessage.includes(keyword)).length
    if (score > maxScore) {
      maxScore = score
      bestMatch = topic
    }
  }

  if (bestMatch !== 'general' && aiToolsDatabase[bestMatch]) {
    return aiToolsDatabase[bestMatch]
  }

  return {
    description: "I can help you discover AI tools for various topics! Try asking me about: Health & Fitness, Money & Finance, Software Development, Content Creation, or Education & Learning. What interests you?",
    resources: [
      {
        type: 'tool',
        title: 'ChatGPT',
        url: 'https://chat.openai.com',
        description: 'General-purpose AI assistant for any question or task',
        usage: [
          'Visit chat.openai.com',
          'Create a free account',
          'Start chatting with the AI',
          'Ask questions, request help, or have conversations'
        ]
      },
      {
        type: 'youtube',
        title: 'Introduction to AI Tools',
        url: 'https://www.youtube.com/results?search_query=introduction+to+AI+tools+2024',
        description: 'Beginner\'s guide to understanding and using AI technology'
      }
    ]
  }
}

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json()

    const response = findRelevantTopic(message)

    return NextResponse.json(response)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    )
  }
}
