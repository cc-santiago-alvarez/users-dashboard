import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { CheckCircle, XCircle, Loader2, TestTube } from 'lucide-react';

const WEBHOOK_URL = 'http://localhost:5678/webhook-test/c3ca668f-6b06-4650-89ed-a94f2517623e';

export const WebhookTest: React.FC = () => {
  const [isTesting, setIsTesting] = useState(false);
  const [testResult, setTestResult] = useState<{
    success: boolean;
    message: string;
    details?: any;
  } | null>(null);

  const testWebhook = async () => {
    setIsTesting(true);
    setTestResult(null);

    try {
      const testPayload = {
        message: "Test message from dashboard",
        timestamp: new Date().toISOString(),
        context: 'dashboard-analytics',
        source: 'users-dashboard',
        sessionId: `test-session-${Date.now()}`,
        conversationHistory: []
      };

      console.log('Testing webhook with payload:', testPayload);

      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(testPayload)
      });

      console.log('Test response status:', response.status);
      console.log('Test response headers:', Object.fromEntries(response.headers.entries()));

      const responseText = await response.text();
      console.log('Test raw response:', responseText);

      if (!response.ok) {
        setTestResult({
          success: false,
          message: `HTTP Error: ${response.status}`,
          details: responseText
        });
        return;
      }

      let parsedResponse;
      try {
        parsedResponse = JSON.parse(responseText);
      } catch {
        parsedResponse = { response: responseText };
      }

      setTestResult({
        success: true,
        message: 'Webhook responded successfully!',
        details: parsedResponse
      });

    } catch (error) {
      console.error('Webhook test error:', error);
      setTestResult({
        success: false,
        message: `Connection Error: ${error instanceof Error ? error.message : 'Unknown error'}`,
        details: error
      });
    } finally {
      setIsTesting(false);
    }
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <TestTube className="h-5 w-5" />
          <span>Test Webhook</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-sm text-gray-600 dark:text-gray-400">
          <p><strong>URL:</strong> {WEBHOOK_URL}</p>
          <p>Test the webhook connection to diagnose chat issues.</p>
        </div>

        <Button 
          onClick={testWebhook} 
          disabled={isTesting}
          className="w-full"
          variant="outline"
        >
          {isTesting ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Testing...
            </>
          ) : (
            <>
              <TestTube className="h-4 w-4 mr-2" />
              Test Connection
            </>
          )}
        </Button>

        {testResult && (
          <Alert variant={testResult.success ? "default" : "destructive"}>
            <div className="flex items-center space-x-2">
              {testResult.success ? (
                <CheckCircle className="h-4 w-4 text-green-600" />
              ) : (
                <XCircle className="h-4 w-4 text-red-600" />
              )}
              <AlertDescription>
                <div>
                  <p className="font-medium">{testResult.message}</p>
                  {testResult.details && (
                    <details className="mt-2">
                      <summary className="cursor-pointer text-sm">View Details</summary>
                      <pre className="mt-2 text-xs bg-gray-100 dark:bg-gray-800 p-2 rounded overflow-auto">
                        {JSON.stringify(testResult.details, null, 2)}
                      </pre>
                    </details>
                  )}
                </div>
              </AlertDescription>
            </div>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
};
