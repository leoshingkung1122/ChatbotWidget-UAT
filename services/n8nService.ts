import { getUserDataCache, getAccessToken } from '../utils/storage';

const N8N_WEBHOOK_URL = "https://workflow.qualitybrain.tech/webhook/a889d2ae-2159-402f-b326-5f61e90f602e/chat";

// Generate or retrieve session ID for the current user
const getSessionId = (): string => {
  let sessionId = sessionStorage.getItem('chat_session_id');
  if (!sessionId) {
    sessionId = crypto.randomUUID();
    sessionStorage.setItem('chat_session_id', sessionId);
  }
  return sessionId;
};

export interface N8NChatResponse {
  output?: string;
  message?: string;
  response?: string;
  text?: string;
  error?: string;
}

export const sendMessageToN8N = async (chatInput: string): Promise<string> => {
  try {
    const sessionId = getSessionId();
    
    // Get user data from cache
    const userDataCache = getUserDataCache();
    const username = userDataCache?.user?.username || '';
    const user_id = userDataCache?.user?.user_id || '';
    
    // Get access token
    const accessToken = getAccessToken();
    
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    
    // Add authorization header if token exists
    if (accessToken) {
      headers['Authorization'] = `Bearer ${accessToken}`;
    }
    
    const response = await fetch(N8N_WEBHOOK_URL, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        sessionId,
        action: 'sendMessage',
        chatInput,
        username,
        user_id,
        token: accessToken || '',
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: N8NChatResponse = await response.json();
    
    // Handle different response formats from N8N
    const aiResponse = data.output || data.response
    
    if (aiResponse) {
      return aiResponse;
    }
    
    if (data.error) {
      console.error("N8N Error:", data.error);
      return "เกิดข้อผิดพลาดในการประมวลผล กรุณาลองใหม่อีกครั้ง";
    }

    return "ขอโทษครับ ไม่สามารถตอบกลับได้ในขณะนี้";
  } catch (error) {
    console.error("N8N Service Error:", error);
    return "เกิดข้อผิดพลาดในการเชื่อมต่อ กรุณาลองใหม่อีกครั้ง";
  }
};

// Reset session (useful for starting new conversation)
export const resetSession = (): void => {
  sessionStorage.removeItem('chat_session_id');
};
