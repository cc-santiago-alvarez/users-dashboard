import { useState, useCallback, useMemo } from 'react';

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

const WEBHOOK_URL = 'http://localhost:5678/webhook/c3ca668f-6b06-4650-89ed-a94f2517623e';
//const WEBHOOK_URL = 'http://localhost:5678/webhook-test/c3ca668f-6b06-4650-89ed-a94f2517623e';

// Generate a persistent session ID for the user session
const getSessionId = (): string => {
  const existingSessionId = localStorage.getItem('chat-session-id');
  if (existingSessionId) {
    return existingSessionId;
  }
  
  const newSessionId = `dashboard-chat-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  localStorage.setItem('chat-session-id', newSessionId);
  return newSessionId;
};

export const useChat = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: '¡Hola! Soy tu asistente de análisis inteligente. Tengo acceso a toda la información de usuarios y agencias almacenada en la base de datos. Puedo ayudarte a consultar datos específicos, generar reportes y analizar tendencias. ¿En qué puedo asistirte?',
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const sessionId = useMemo(() => getSessionId(), []);

  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: text.trim(),
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const payload = {
        message: userMessage.text,
        timestamp: userMessage.timestamp.toISOString(),
        context: 'dashboard-analytics',
        source: 'users-dashboard',
        sessionId: sessionId,
        conversationHistory: messages.slice(-10) // Send last 10 messages for context
      };

      console.log('Sending to webhook:', payload);

      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });

      console.log('Response status:', response.status);
      console.log('Response headers:', Object.fromEntries(response.headers.entries()));

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Error response:', errorText);
        throw new Error(`HTTP error! status: ${response.status}, message: ${errorText}`);
      }

      const responseText = await response.text();
      console.log('Raw response:', responseText);
      
      let data;
      try {
        data = JSON.parse(responseText);
        console.log('Parsed JSON response:', data);
      } catch (parseError) {
        console.error('JSON parse error:', parseError);
        console.log('Treating as plain text response');
        data = { response: responseText };
      }
      
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: data.response || data.message || data.reply || data.output || data.text || responseText || 'Lo siento, no pude procesar tu consulta en este momento.',
        sender: 'ai',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: 'Lo siento, hubo un problema conectando con el asistente. Por favor, verifica que el webhook esté funcionando e intenta de nuevo.',
        sender: 'ai',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading]);

  const clearMessages = useCallback(() => {
    // Generate a new session ID for new conversation
    const newSessionId = `dashboard-chat-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem('chat-session-id', newSessionId);
    
    setMessages([
      {
        id: '1',
        text: '¡Hola! Soy tu asistente de análisis inteligente. Tengo acceso a toda la información de usuarios y agencias almacenada en la base de datos. Puedo ayudarte a consultar datos específicos, generar reportes y analizar tendencias. ¿En qué puedo asistirte?',
        sender: 'ai',
        timestamp: new Date()
      }
    ]);
  }, []);

  return {
    messages,
    isLoading,
    sendMessage,
    clearMessages
  };
};
