import { getUserDataCache, getAccessToken } from '../utils/storage';

const DEVICE_CHAT_WEBHOOK_URL = "https://workflow.qualitybrain.tech/webhook/475a616f-2e25-4096-b6f5-144f492c65f6/chat";

// Generate or retrieve session ID for device chat
const getDeviceSessionId = (deviceId: string): string => {
  const sessionKey = `device_chat_session_${deviceId}`;
  let sessionId = sessionStorage.getItem(sessionKey);
  if (!sessionId) {
    sessionId = crypto.randomUUID();
    sessionStorage.setItem(sessionKey, sessionId);
  }
  return sessionId;
};

export interface DeviceChatResponse {
  output?: string;
  message?: string;
  response?: string;
  text?: string;
  error?: string;
}

export const sendMessageToDeviceChat = async (chatInput: string, deviceId: string): Promise<string> => {
  try {
    const sessionId = getDeviceSessionId(deviceId);
    
    // Get user data from cache
    const userDataCache = getUserDataCache();
    const user_name = userDataCache?.user?.username || '';
    const user_id = userDataCache?.user?.user_id || '';
    
    // Get access token
    const token = getAccessToken();
    
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    
    // Add authorization header if token exists
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    
    const payload = {
      user_id,
      user_name,
      sessionId,
      action: 'sendMessage',
      chatInput,
      token: token || '',
      device_id: deviceId,
    };

    console.log('Device Chat Payload:', payload);
    
    const response = await fetch(DEVICE_CHAT_WEBHOOK_URL, {
      method: 'POST',
      headers,
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: DeviceChatResponse = await response.json();

    // Handle different response formats from N8N
    const aiResponse = data.output || data.message || data.response || data.text || '';
    
    if (!aiResponse) {
      console.warn('Empty response from device chat API:', data);
      return 'ขออภัยครับ ไม่สามารถประมวลผลได้ในขณะนี้ กรุณาลองใหม่อีกครั้ง';
    }
    
    return aiResponse;
    
  } catch (error) {
    console.error('Device Chat API Error:', error);
    
    if (error instanceof TypeError && error.message.includes('fetch')) {
      return 'ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ได้ กรุณาตรวจสอบการเชื่อมต่ออินเทอร์เน็ต';
    }
    
    return 'เกิดข้อผิดพลาดในการเชื่อมต่อ กรุณาลองใหม่อีกครั้ง';
  }
};
