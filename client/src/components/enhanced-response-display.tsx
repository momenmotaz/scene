import React, { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ThreeScene } from "@/components/three-scene";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Copy, 
  Download, 
  Bot, 
  Loader2, 
  AlertTriangle,
  RefreshCw,
  Code2,
  FileText,
  Box,
  Database,
  Globe,
  Maximize2,
  Monitor,
  Eye,
  RotateCcw,
  ZoomIn,
  Play,
  Pause,
  VolumeX,
  Volume2
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface EnhancedResponseDisplayProps {
  response: any;
  isLoading: boolean;
  error: Error | null;
  enable3D: boolean;
  selectedSubject?: string;
}

export function EnhancedResponseDisplay({ response, isLoading, error, enable3D, selectedSubject }: EnhancedResponseDisplayProps) {
  const { toast } = useToast();
  const [loadingTime, setLoadingTime] = useState(0);
  const [activeTab, setActiveTab] = useState("preview");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [iframeKey, setIframeKey] = useState(0);
  
  // Debug: Log response data when it changes
  useEffect(() => {
    if (response) {
      console.log('Enhanced Response Debug:', {
        responseType: response.responseType,
        hasResponse: !!response.response,
        responseLength: typeof response.response === 'string' ? response.response.length : 'not-string',
        responsePreview: typeof response.response === 'string' ? response.response.substring(0, 200) : response.response
      });
      // Reset to preview tab when new response arrives
      setActiveTab("preview");
    }
  }, [response]);

  // Loading timer effect
  useEffect(() => {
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
        title: "تم النسخ ✓",
        description: "تم نسخ المحتوى إلى الحافظة",
      });
    } catch (err) {
      toast({
        title: "خطأ",
        description: "فشل في نسخ المحتوى",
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

  const refreshIframe = () => {
    setIframeKey(prev => prev + 1);
    toast({
      title: "تم التحديث",
      description: "تم إعادة تحميل المحتوى",
    });
  };

  const getResponseIcon = (type: string) => {
    switch (type) {
      case "code": return <Code2 className="w-5 h-5 text-emerald-400" />;
      case "3d": return <Box className="w-5 h-5 text-blue-400" />;
      case "text": return <FileText className="w-5 h-5 text-purple-400" />;
      case "json": return <Database className="w-5 h-5 text-orange-400" />;
      case "html": return <Globe className="w-5 h-5 text-cyan-400" />;
      default: return <FileText className="w-5 h-5 text-slate-400" />;
    }
  };

  const getResponseTypeLabel = (type: string) => {
    switch (type) {
      case "code": return "كود برمجي";
      case "3d": return "مشهد ثلاثي الأبعاد";
      case "text": return "نص";
      case "json": return "بيانات JSON";
      case "html": return "محتوى تفاعلي";
      default: return "غير محدد";
    }
  };

  // Default State (No Response)
  if (!response && !isLoading && !error) {
    return (
      <div className="h-full flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="text-center max-w-md">
          <div className="mb-6 relative">
            <div className="w-20 h-20 bg-primary/10 rounded-full mx-auto flex items-center justify-center">
              <Bot className="w-10 h-10 text-primary" />
            </div>
            <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-slate-100 mb-3">
            جاهز لاستقبال طلبك
          </h3>
          <p className="text-slate-400 leading-relaxed">
            أرسل prompt إلى N8N واستمتع بالنتائج المذهلة. 
            يدعم النصوص، الكود، والتجارب ثلاثية الأبعاد.
          </p>
          <div className="mt-6 flex gap-2 justify-center">
            <Badge variant="outline" className="bg-blue-500/10 border-blue-500/30 text-blue-300">
              <Code2 className="w-3 h-3 mr-1" />
              كود
            </Badge>
            <Badge variant="outline" className="bg-purple-500/10 border-purple-500/30 text-purple-300">
              <Globe className="w-3 h-3 mr-1" />
              HTML
            </Badge>
            <Badge variant="outline" className="bg-emerald-500/10 border-emerald-500/30 text-emerald-300">
              <Box className="w-3 h-3 mr-1" />
              3D
            </Badge>
          </div>
        </div>
      </div>
    );
  }

  // Loading State
  if (isLoading) {
    return (
      <div className="h-full flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="text-center">
          <div className="relative mb-6">
            <Loader2 className="w-16 h-16 text-primary mx-auto animate-spin" />
            <div className="absolute inset-0 w-16 h-16 border-2 border-primary/20 rounded-full mx-auto animate-pulse" />
          </div>
          <h3 className="text-xl font-semibold text-slate-100 mb-2">
            جاري المعالجة...
          </h3>
          <p className="text-slate-400 mb-4">
            جاري إرسال الطلب إلى N8N وانتظار الاستجابة
          </p>
          <div className="bg-slate-800/50 rounded-lg p-4 inline-block">
            <div className="text-2xl font-mono text-primary mb-2">
              {loadingTime}s
            </div>
            <div className="text-xs text-slate-400 space-y-1">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                N8N يعالج طلبك
              </div>
              <div className="text-slate-500">
                الطلبات المعقدة قد تستغرق 2-10 دقائق
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="h-full flex items-center justify-center bg-gradient-to-br from-red-900/20 to-slate-900">
        <div className="text-center max-w-md">
          <div className="mb-6">
            <div className="w-16 h-16 bg-red-500/10 rounded-full mx-auto flex items-center justify-center">
              <AlertTriangle className="w-8 h-8 text-red-400" />
            </div>
          </div>
          <h3 className="text-xl font-semibold text-red-400 mb-3">
            فشل الطلب
          </h3>
          <p className="text-slate-400 mb-6 bg-slate-800/50 p-3 rounded-lg">
            {error.message}
          </p>
          <Button
            variant="destructive"
            onClick={() => window.location.reload()}
            className="bg-red-600 hover:bg-red-700"
          >
            <RefreshCw className="mr-2 h-4 w-4" />
            إعادة المحاولة
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-slate-900">
      {/* Enhanced Header */}
      <div className="bg-slate-800 border-b border-slate-700 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              {getResponseIcon(response?.responseType || "")}
              <div>
                <h3 className="font-semibold text-slate-100">
                  {getResponseTypeLabel(response?.responseType || "")}
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="secondary" className="bg-slate-700 text-slate-300 text-xs">
                    {response?.responseType?.toUpperCase() || "UNKNOWN"}
                  </Badge>
                  {selectedSubject && (
                    <Badge variant="outline" className="border-primary/30 text-primary text-xs">
                      {selectedSubject}
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {response?.duration && (
              <div className="text-right">
                <div className="text-xs text-slate-400">وقت الاستجابة</div>
                <div className="text-sm font-mono text-slate-200">
                  {response.duration}
                </div>
              </div>
            )}
            
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={copyResponse}
                className="h-8 w-8 text-slate-400 hover:text-slate-200 hover:bg-slate-700"
                title="نسخ المحتوى"
              >
                <Copy className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={downloadResponse}
                className="h-8 w-8 text-slate-400 hover:text-slate-200 hover:bg-slate-700"
                title="تحميل الملف"
              >
                <Download className="h-4 w-4" />
              </Button>
              {response?.responseType === "html" && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={refreshIframe}
                  className="h-8 w-8 text-slate-400 hover:text-slate-200 hover:bg-slate-700"
                  title="إعادة تحميل"
                >
                  <RotateCcw className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Content Area with Tabs */}
      <div className="flex-1 overflow-hidden">
        {response?.responseType === "html" ? (
          <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
            <TabsList className="grid w-full grid-cols-3 bg-slate-800 border-b border-slate-700">
              <TabsTrigger value="preview" className="flex items-center gap-2">
                <Monitor className="w-4 h-4" />
                معاينة
              </TabsTrigger>
              <TabsTrigger value="source" className="flex items-center gap-2">
                <Code2 className="w-4 h-4" />
                الكود المصدري
              </TabsTrigger>
              <TabsTrigger value="fullscreen" className="flex items-center gap-2">
                <Maximize2 className="w-4 h-4" />
                شاشة كاملة
              </TabsTrigger>
            </TabsList>

            <TabsContent value="preview" className="flex-1 m-0">
              <div className="h-full relative">
                <iframe
                  key={iframeKey}
                  srcDoc={response.response || ""}
                  className="w-full h-full border-0"
                  title="معاينة المحتوى التفاعلي"
                  sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-modals"
                  loading="lazy"
                  allowFullScreen
                />
              </div>
            </TabsContent>

            <TabsContent value="source" className="flex-1 m-0">
              <ScrollArea className="h-full">
                <div className="p-4">
                  <Card className="bg-slate-800 border-slate-700">
                    <div className="p-4">
                      <pre className="text-sm text-slate-300 whitespace-pre-wrap">
                        <code>{response.response || ""}</code>
                      </pre>
                    </div>
                  </Card>
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="fullscreen" className="flex-1 m-0">
              <div className="h-full flex items-center justify-center bg-slate-800">
                <div className="text-center">
                  <Maximize2 className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                  <p className="text-slate-400 mb-4">انقر على الزر أدناه لفتح المحتوى في شاشة كاملة</p>
                  <Button
                    onClick={() => {
                      const newWindow = window.open('', '_blank');
                      if (newWindow) {
                        newWindow.document.write(response.response || '');
                        newWindow.document.close();
                      }
                    }}
                    className="bg-primary hover:bg-primary/90"
                  >
                    <Maximize2 className="mr-2 h-4 w-4" />
                    فتح في نافذة جديدة
                  </Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        ) : response?.responseType === "text" ? (
          <ScrollArea className="flex-1">
            <div className="p-6">
              <Card className="bg-slate-800 border-slate-700 max-w-4xl mx-auto">
                <div className="p-6">
                  <div className="text-slate-100 leading-relaxed whitespace-pre-wrap text-lg">
                    {response.response?.text || "لا يوجد محتوى نصي"}
                  </div>
                </div>
              </Card>
            </div>
          </ScrollArea>
        ) : response?.responseType === "code" ? (
          <div className="flex-1">
            <Card className="h-full bg-slate-800 border-slate-700 rounded-none">
              <div className="flex items-center justify-between px-4 py-3 bg-slate-700 border-b border-slate-600">
                <div className="flex items-center gap-3">
                  <Code2 className="text-emerald-400" size={16} />
                  <span className="font-medium text-slate-200">كود برمجي</span>
                  <Badge variant="secondary" className="bg-slate-600 text-slate-300">
                    {response.response?.language || "غير محدد"}
                  </Badge>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={copyResponse}
                  className="text-slate-400 hover:text-slate-200"
                >
                  <Copy className="mr-1 h-3 w-3" />
                  نسخ
                </Button>
              </div>
              <ScrollArea className="h-full">
                <pre className="p-4 text-sm text-slate-300 overflow-x-auto">
                  <code>{response.response?.code || "لا يوجد كود متاح"}</code>
                </pre>
              </ScrollArea>
            </Card>
          </div>
        ) : response?.responseType === "3d" && enable3D ? (
          <div className="h-full relative">
            <ThreeScene sceneData={response.response} />
          </div>
        ) : response?.responseType === "json" ? (
          <ScrollArea className="flex-1">
            <div className="p-6">
              <Card className="bg-slate-800 border-slate-700">
                <div className="flex items-center justify-between px-4 py-3 bg-slate-700 border-b border-slate-600">
                  <div className="flex items-center gap-3">
                    <Database className="text-orange-400" size={16} />
                    <span className="font-medium text-slate-200">بيانات JSON</span>
                    <Badge variant="secondary" className="bg-slate-600 text-slate-300">
                      {((JSON.stringify(response.response).length) / 1024).toFixed(1)} KB
                    </Badge>
                  </div>
                </div>
                <ScrollArea className="max-h-96">
                  <pre className="p-4 text-sm text-slate-300 whitespace-pre-wrap">
                    <code>{JSON.stringify(response.response, null, 2)}</code>
                  </pre>
                </ScrollArea>
              </Card>
            </div>
          </ScrollArea>
        ) : (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <AlertTriangle className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-yellow-400 mb-2">
                نوع استجابة غير مدعوم
              </h3>
              <p className="text-slate-400">
                نوع الاستجابة "{response?.responseType}" غير مدعوم حاليًا
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}