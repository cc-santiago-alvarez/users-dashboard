import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle, XCircle, Loader2, Server } from 'lucide-react';

const LOCAL_WEBHOOK_URL = 'http://localhost:3001/webhook/test';

export const LocalWebhookTest: React.FC = () => {
  const [isTesting, setIsTesting] = useState(false);
  const [result, setResult] = useState<string>('');

  const testLocalWebhook = async () => {
    setIsTesting(true);
    setResult('');

    try {
      console.log('Testing local webhook...');
      
      const response = await fetch(LOCAL_WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: 'Test desde el dashboard',
          sessionId: 'local-test-123',
          timestamp: new Date().toISOString(),
          context: 'dashboard-analytics',
          source: 'users-dashboard',
          conversationHistory: []
        })
      });

      console.log('Local response status:', response.status);
      const responseText = await response.text();
      console.log('Local response:', responseText);

      if (response.ok) {
        setResult(`✅ LOCAL SUCCESS: Status ${response.status}\nResponse: ${responseText}`);
      } else {
        setResult(`❌ LOCAL ERROR: Status ${response.status}\nResponse: ${responseText}`);
      }

    } catch (error) {
      console.error('Local test error:', error);
      setResult(`❌ LOCAL CONNECTION ERROR: ${error instanceof Error ? error.message : 'Unknown error'}\n\n💡 Para probar el servidor local, ejecuta: node test-webhook.js`);
    } finally {
      setIsTesting(false);
    }
  };

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Server className="h-5 w-5" />
          <span>Local Webhook Test</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-sm text-gray-600 dark:text-gray-400">
          <p><strong>URL:</strong> {LOCAL_WEBHOOK_URL}</p>
          <p className="text-xs mt-1">Servidor de prueba local para verificar la conectividad del frontend</p>
        </div>

        <Button 
          onClick={testLocalWebhook} 
          disabled={isTesting}
          className="w-full"
          variant="outline"
        >
          {isTesting ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Testing Local...
            </>
          ) : (
            <>
              <Server className="h-4 w-4 mr-2" />
              Test Local Webhook
            </>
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

