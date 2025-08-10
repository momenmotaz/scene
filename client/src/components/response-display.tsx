import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ThreeScene } from "@/components/three-scene";
import { 
  Copy, 
  Download, 
  Trash2, 
  Bot, 
  Loader2, 
  AlertTriangle,
  RefreshCw,
  Code,
  FileText,
  Box,
  Database,
  Globe,
  Maximize
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { subjectThemes, type SubjectCategory } from "@shared/schema";

interface ResponseDisplayProps {
  response: any;
  isLoading: boolean;
  error: Error | null;
  enable3D: boolean;
  selectedSubject?: string;
  showSubjectPreview?: boolean;
}

export function ResponseDisplay({ response, isLoading, error, enable3D, selectedSubject, showSubjectPreview }: ResponseDisplayProps) {
  const { toast } = useToast();
  const [loadingTime, setLoadingTime] = useState(0);
  
  // Debug: Log response data when it changes
  React.useEffect(() => {
    if (response) {
      console.log('Response Debug:', {
        responseType: response.responseType,
        hasResponse: !!response.response,
        responseLength: typeof response.response === 'string' ? response.response.length : 'not-string',
        responsePreview: typeof response.response === 'string' ? response.response.substring(0, 200) : response.response
      });
    }
  }, [response]);

  // Loading timer effect
  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isLoading) {
      interval = setInterval(() => {
        setLoadingTime(prev => prev + 1);
      }, 1000);
    } else {
      setLoadingTime(0);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  const copyResponse = async () => {
    try {
      let textToCopy = "";
      if (response?.response) {
        if (response.responseType === "code") {
          textToCopy = response.response.code || "";
        } else if (response.responseType === "json") {
          textToCopy = JSON.stringify(response.response, null, 2);
        } else if (response.responseType === "text") {
          textToCopy = response.response.text || "";
        } else if (response.responseType === "html") {
          textToCopy = response.response || "";
        } else {
          textToCopy = JSON.stringify(response.response, null, 2);
        }
      }
      
      await navigator.clipboard.writeText(textToCopy);
      toast({
        title: "Copied",
        description: "Response copied to clipboard",
      });
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to copy response",
        variant: "destructive",
      });
    }
  };

  const downloadResponse = () => {
    if (!response?.response) return;
    
    let content = "";
    let filename = "n8n-response";
    let mimeType = "text/plain";

    if (response.responseType === "code") {
      content = response.response.code || "";
      filename = `n8n-response.${response.response.language || "txt"}`;
      mimeType = "text/plain";
    } else if (response.responseType === "json") {
      content = JSON.stringify(response.response, null, 2);
      filename = "n8n-response.json";
      mimeType = "application/json";
    } else if (response.responseType === "text") {
      content = response.response.text || "";
      filename = "n8n-response.txt";
      mimeType = "text/plain";
    } else if (response.responseType === "html") {
      content = response.response || "";
      filename = "n8n-response.html";
      mimeType = "text/html";
    } else {
      content = JSON.stringify(response.response, null, 2);
      filename = "n8n-response.json";
      mimeType = "application/json";
    }

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const getResponseIcon = (type: string) => {
    switch (type) {
      case "code": return <Code className="w-4 h-4 text-emerald-400" />;
      case "3d": return <Box className="w-4 h-4 text-blue-400" />;
      case "text": return <FileText className="w-4 h-4 text-purple-400" />;
      case "json": return <Database className="w-4 h-4 text-orange-400" />;
      case "html": return <Globe className="w-4 h-4 text-cyan-400" />;
      default: return <FileText className="w-4 h-4 text-slate-400" />;
    }
  };

  // Render subject preview when selected but no response yet
  const renderSubjectPreview = () => {
    if (!selectedSubject || !(selectedSubject in subjectThemes)) return null;
    
    const theme = subjectThemes[selectedSubject as SubjectCategory];
    
    return (
      <div 
        className="h-full w-full flex items-center justify-center relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${theme.colors.primary}05, ${theme.colors.secondary}03)`
        }}
      >
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div 
            className="absolute -top-1/2 -left-1/2 w-full h-full rounded-full opacity-20 animate-pulse"
            style={{
              background: `radial-gradient(circle, ${theme.colors.primary}15, transparent 70%)`
            }}
          />
          <div 
            className="absolute -bottom-1/2 -right-1/2 w-full h-full rounded-full opacity-15 animate-pulse"
            style={{
              background: `radial-gradient(circle, ${theme.colors.secondary}10, transparent 70%)`,
              animationDelay: '1s'
            }}
          />
        </div>
        
        <div className="max-w-2xl mx-auto text-center p-8 relative z-10">
          {/* Subject Header */}
          <div className="mb-8">
            <div 
              className="w-24 h-24 mx-auto rounded-full flex items-center justify-center text-4xl mb-4 border-4 animate-bounce"
              style={{
                background: `linear-gradient(135deg, ${theme.colors.primary}25, ${theme.colors.secondary}20)`,
                borderColor: `${theme.colors.primary}50`,
                boxShadow: `0 0 30px ${theme.colors.primary}30`
              }}
            >
              {theme.icon}
            </div>
            
            <h2 
              className="text-3xl font-bold mb-3"
              style={{ color: theme.colors.primary }}
            >
              {theme.name}
            </h2>
            
            <p className="text-lg text-slate-300 mb-6">
              {theme.description}
            </p>
          </div>

          {/* Preview Content */}
          <div 
            className="rounded-xl p-6 border-2 backdrop-blur-sm mb-6 animate-fade-in"
            style={{
              background: `linear-gradient(135deg, ${theme.colors.primary}12, ${theme.colors.secondary}08)`,
              borderColor: `${theme.colors.primary}40`,
              boxShadow: `0 8px 32px ${theme.colors.primary}15`
            }}
          >
            <h3 className="text-xl font-semibold text-slate-200 mb-4">
              معاينة البيئة التعليمية
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ background: theme.colors.primary }}
                  />
                  <span className="text-slate-300">اللون الأساسي</span>
                </div>
                <div className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full"
                    style={{ background: theme.colors.secondary }}
                  />
                  <span className="text-slate-300">اللون الثانوي</span>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Box className="w-4 h-4 text-blue-400" />
                  <span className="text-slate-300">دعم المحاكاة ثلاثية الأبعاد</span>
                </div>
                <div className="flex items-center gap-2">
                  <Code className="w-4 h-4 text-emerald-400" />
                  <span className="text-slate-300">تمييز الكود المتخصص</span>
                </div>
              </div>
            </div>
          </div>

          {/* Instructions */}
          <div 
            className="rounded-lg p-4 border animate-pulse"
            style={{
              background: `linear-gradient(135deg, ${theme.colors.primary}08, ${theme.colors.secondary}05)`,
              borderColor: `${theme.colors.primary}30`
            }}
          >
            <p className="text-slate-300 text-sm font-medium">
              🎯 <strong style={{ color: theme.colors.primary }}>البيئة التعليمية نشطة!</strong>
            </p>
            <p className="text-slate-400 text-sm mt-2">
              اكتب طلبك في منطقة الإدخال لبدء تجربة تعليمية تفاعلية مخصصة لموضوع <strong style={{ color: theme.colors.primary }}>{theme.name}</strong>
            </p>
            
            {/* Interactive Elements */}
            <div className="mt-4 grid grid-cols-3 gap-2">
              <div 
                className="p-2 rounded text-xs text-center"
                style={{ 
                  background: `${theme.colors.primary}15`,
                  color: theme.colors.primary 
                }}
              >
                ✨ مُحسن بالذكي الاصطناعي
              </div>
              <div 
                className="p-2 rounded text-xs text-center"
                style={{ 
                  background: `${theme.colors.secondary}15`,
                  color: theme.colors.secondary 
                }}
              >
                🎮 تفاعلي ومرئي
              </div>
              <div 
                className="p-2 rounded text-xs text-center"
                style={{ 
                  background: `${theme.colors.primary}15`,
                  color: theme.colors.primary 
                }}
              >
                📚 تعليمي متخصص
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Default State (No Response) - Show subject preview if available
  if (!response && !isLoading && !error) {
    // Show subject preview if a subject is selected
    if (selectedSubject && showSubjectPreview) {
      return renderSubjectPreview();
    }
    
    // Default empty state
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center">
          <Bot className="w-16 h-16 text-slate-600 mx-auto mb-4" />
          <h3 className="text-xl font-medium text-slate-400 mb-2">
            جاهز لاستقبال طلبك
          </h3>
          <p className="text-slate-500 max-w-md">
            أرسل طلبك إلى N8N وشاهد السحر يحدث. يدعم النصوص والكود والتجارب ثلاثية الأبعاد.
          </p>
        </div>
      </div>
    );
  }

  // Loading State
  if (isLoading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-primary mx-auto mb-4 animate-spin" />
          <h3 className="text-lg font-medium text-slate-300 mb-2">
            Processing Your Request
          </h3>
          <p className="text-slate-400 mb-2">
            Sending to N8N and waiting for response...
          </p>
          <div className="text-xs text-slate-500 mb-3">
            {loadingTime}s elapsed
          </div>
          <div className="text-xs text-slate-400 max-w-md mx-auto">
            <div className="mb-1">• N8N is processing your request</div>
            <div className="mb-1">• Complex AI prompts may take 2-10 minutes</div>
            <div className="mb-1">• The request will timeout after your configured limit</div>
            <div>• Please be patient, AI generation takes time ⏳</div>
          </div>
        </div>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center max-w-md">
          <AlertTriangle className="w-12 h-12 text-red-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-red-400 mb-2">
            Request Failed
          </h3>
          <p className="text-slate-400 mb-4">
            {error.message}
          </p>
          <Button
            variant="destructive"
            onClick={() => window.location.reload()}
            className="bg-red-600 hover:bg-red-700"
          >
            <RefreshCw className="mr-2 h-4 w-4" />
            Try Again
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Response Header */}
      <div className="bg-slate-800 px-6 py-3 border-b border-slate-700 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h3 className="font-medium text-slate-200">Response</h3>
          <Badge variant="secondary" className="bg-slate-700 text-slate-300">
            {getResponseIcon(response?.responseType || "")}
            <span className="ml-1">{response?.responseType?.toUpperCase() || "UNKNOWN"}</span>
          </Badge>
        </div>
        
        <div className="flex items-center gap-2">
          {response?.duration && (
            <span className="text-xs text-slate-400">
              Completed in {response.duration}
            </span>
          )}
          
          <Button
            variant="ghost"
            size="icon"
            onClick={copyResponse}
            className="h-8 w-8 text-slate-400 hover:text-slate-200"
          >
            <Copy className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={downloadResponse}
            className="h-8 w-8 text-slate-400 hover:text-slate-200"
          >
            <Download className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Dynamic Content Area */}
      <ScrollArea className="flex-1">
        <div className="h-full">
          {response?.responseType === "text" && (
            <div className="p-6">
              <div className="max-w-4xl mx-auto">
                <Card className="bg-slate-800 border-slate-700 p-6">
                  <h4 className="text-lg font-medium text-slate-200 mb-3">
                    Text Response
                  </h4>
                  <div className="text-slate-300 leading-relaxed whitespace-pre-wrap">
                    {response.response?.text || "No text content available"}
                  </div>
                </Card>
              </div>
            </div>
          )}

          {response?.responseType === "code" && (
            <div className="p-6">
              <div className="max-w-6xl mx-auto">
                <Card className="bg-slate-800 border-slate-700 overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-2 bg-slate-700 border-b border-slate-600">
                    <div className="flex items-center gap-2">
                      <Code className="text-emerald-400" size={16} />
                      <span className="text-sm font-medium text-slate-200">
                        Code Response
                      </span>
                      <Badge variant="secondary" className="bg-slate-600 text-slate-300">
                        {response.response?.language || "Unknown"}
                      </Badge>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={copyResponse}
                      className="text-slate-400 hover:text-slate-200"
                    >
                      <Copy className="mr-1 h-3 w-3" />
                      Copy
                    </Button>
                  </div>
                  <ScrollArea className="max-h-96">
                    <pre className="p-4 text-sm text-slate-300 overflow-x-auto">
                      <code>{response.response?.code || "No code content available"}</code>
                    </pre>
                  </ScrollArea>
                </Card>
              </div>
            </div>
          )}

          {response?.responseType === "3d" && enable3D && (
            <div className="h-full relative">
              <ThreeScene sceneData={response.response} />
            </div>
          )}

          {response?.responseType === "html" && (
            <div className="h-full relative flex flex-col">
              <div className="absolute top-4 left-4 z-10">
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={copyResponse}
                    className="bg-slate-800/90 backdrop-blur-sm border-slate-700 text-slate-300 hover:text-white hover:bg-slate-700"
                  >
                    <Copy className="mr-1 h-3 w-3" />
                    Copy HTML
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={downloadResponse}
                    className="bg-slate-800/90 backdrop-blur-sm border-slate-700 text-slate-300 hover:text-white hover:bg-slate-700"
                  >
                    <Download className="mr-1 h-3 w-3" />
                    Download
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      const iframe = document.querySelector('iframe[title="Interactive HTML Content"]') as HTMLIFrameElement;
                      if (iframe && iframe.requestFullscreen) {
                        iframe.requestFullscreen();
                      }
                    }}
                    className="bg-slate-800/90 backdrop-blur-sm border-slate-700 text-slate-300 hover:text-white hover:bg-slate-700"
                  >
                    <Maximize className="mr-1 h-3 w-3" />
                    Fullscreen
                  </Button>
                </div>
              </div>
              <iframe
                srcDoc={response.response || ""}
                className="w-full flex-1 border-0 rounded-lg min-h-[70vh]"
                title="Interactive HTML Content"
                sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-modals"
                loading="lazy"
                allowFullScreen
              />
            </div>
          )}

          {response?.responseType === "json" && (
            <div className="p-6">
              <div className="max-w-4xl mx-auto">
                <Card className="bg-slate-800 border-slate-700 overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-2 bg-slate-700 border-b border-slate-600">
                    <div className="flex items-center gap-2">
                      <Database className="text-orange-400" size={16} />
                      <span className="text-sm font-medium text-slate-200">
                        JSON Response
                      </span>
                      <Badge variant="secondary" className="bg-slate-600 text-slate-300">
                        {((JSON.stringify(response.response).length) / 1024).toFixed(1)} KB
                      </Badge>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={copyResponse}
                        className="text-slate-400 hover:text-slate-200"
                      >
                        <Copy className="mr-1 h-3 w-3" />
                        Copy
                      </Button>
                    </div>
                  </div>
                  <ScrollArea className="max-h-96">
                    <pre className="p-4 text-sm text-slate-300 overflow-x-auto">
                      <code>{JSON.stringify(response.response, null, 2)}</code>
                    </pre>
                  </ScrollArea>
                </Card>
              </div>
            </div>
          )}

          {response?.responseType === "error" && (
            <div className="p-6">
              <div className="max-w-4xl mx-auto">
                <Card className="bg-red-900 border-red-700 p-6">
                  <h4 className="text-lg font-medium text-red-200 mb-3 flex items-center gap-2">
                    <AlertTriangle size={20} />
                    Error Response
                  </h4>
                  <div className="text-red-300">
                    {response.response?.error || "An unknown error occurred"}
                  </div>
                </Card>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
