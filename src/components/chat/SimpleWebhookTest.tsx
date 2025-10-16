import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle, XCircle, Loader2 } from 'lucide-react';

const WEBHOOK_URL = 'http://localhost:5678/webhook-test/c3ca668f-6b06-4650-89ed-a94f2517623e';

export const SimpleWebhookTest: React.FC = () => {
  const [isTesting, setIsTesting] = useState(false);
  const [result, setResult] = useState<string>('');

  const testWebhook = async () => {
    setIsTesting(true);
    setResult('');

    try {
      console.log('Testing webhook...');
      
      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: 'Hola, ¿funcionas?',
          sessionId: 'test-session-123',
          timestamp: new Date().toISOString(),
          context: 'dashboard-analytics',
          source: 'users-dashboard',
          conversationHistory: []
        })
      });

      console.log('Response status:', response.status);
      console.log('Response headers:', Object.fromEntries(response.headers.entries()));

      const responseText = await response.text();
      console.log('Raw response:', responseText);

      if (response.ok) {
        setResult(`✅ SUCCESS: Status ${response.status}\nResponse: ${responseText || 'Empty response'}`);
      } else {
        setResult(`❌ ERROR: Status ${response.status}\nResponse: ${responseText}`);
      }

    } catch (error) {
      console.error('Test error:', error);
      setResult(`❌ CONNECTION ERROR: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setIsTesting(false);
    }
  };

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>Webhook Test</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-sm text-gray-600 dark:text-gray-400">
          <p><strong>URL:</strong> {WEBHOOK_URL}</p>
        </div>

        <Button 
          onClick={testWebhook} 
          disabled={isTesting}
          className="w-full"
        >
          {isTesting ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Testing...
            </>
          ) : (
            'Test Webhook'
          )}
        </Button>

        {result && (
          <Alert>
            <pre className="whitespace-pre-wrap text-sm">{result}</pre>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
};
