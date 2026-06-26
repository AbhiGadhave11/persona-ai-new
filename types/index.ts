export interface Persona {
  id: string;
  name: string;
  avatar: string;
  description: string;
  role: string;
  systemPrompt: string;
  accentColor: string;
  bgGradient: string;
  tags: string[];
}

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export interface ChatSession {
  personaId: string;
  messages: Message[];
  createdAt: Date;
}

export interface UsageData {
  count: number;
  date: string;
  limit: number;
}

export interface ApiChatRequest {
  personaId: string;
  message: string;
  history: Array<{
    role: "user" | "assistant";
    content: string;
  }>;
}

export interface ApiChatResponse {
  message: string;
  usage?: UsageData;
}

export interface ApiUsageResponse {
  usage: UsageData;
}
