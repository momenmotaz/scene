import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { ResponseDisplay } from "@/components/response-display";
import { Badge } from "@/components/ui/badge";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { subjectThemes, type SubjectCategory } from "@shared/schema";
import { 
  Box, 
  Code, 
  FileText, 
  Database, 
  Settings, 
  Send, 
  Loader2,
  Wifi,
  WifiOff,
  Globe,
  BookOpen,
  History
} from "lucide-react";
import { Link } from "wouter";
import { historyStorage } from "@shared/history-storage";

interface N8nConfig {
  endpoint: string;
  timeout: number;
  enable3D: boolean;
}

interface PromptRequest {
  content: string;
  subject?: string;
  config: N8nConfig;
}

interface N8nExperienceProps {
  selectedSubject?: SubjectCategory | null;
}

export function N8nExperience({ selectedSubject }: N8nExperienceProps) {
  const { toast } = useToast();
  const [config, setConfig] = useState<N8nConfig>({
    endpoint: import.meta.env.VITE_N8N_ENDPOINT || "",
    timeout: 120000,
    enable3D: true,
  });
  const [prompt, setPrompt] = useState("");
  const [response, setResponse] = useState<any>(null);

  const sendPromptMutation = useMutation({
    mutationFn: async (data: PromptRequest) => {
      const res = await apiRequest("POST", "/api/prompts", data);
      return await res.json();
    },
    onSuccess: async (data) => {
      setResponse(data);
      
      // Save to history
      try {
        const historyEntry = await historyStorage.saveEntry({
          prompt,
          subject: selectedSubject as SubjectCategory || undefined,
          response: data,
          tags: [],
          favorite: false,
          notes: "",
        });
        console.log("Saved to history:", historyEntry);
      } catch (error) {
        console.error("Failed to save to history:", error);
      }
      
      toast({
        title: "Success",
        description: `Response received in ${data.duration}`,
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleSendPrompt = () => {
    if (!prompt.trim()) {
      toast({
        title: "Error",
        description: "Please enter a prompt",
        variant: "destructive",
      });
      return;
    }

    if (!config.endpoint) {
      toast({
        title: "Error",
        description: "Please configure N8N endpoint first",
        variant: "destructive",
      });
      return;
    }

    sendPromptMutation.mutate({ 
      content: prompt, 
      subject: selectedSubject || undefined,
      config 
    });
  };

  const fillExamplePrompt = (type: string) => {
    let examplePrompt = "";
    switch (type) {
      case "3d":
        examplePrompt = "أنشئ مشهداً ثلاثي الأبعاد مع مكعب دوار له محاكاة فيزيائية ويتفاعل مع الماوس";
        break;
      case "code":
        examplePrompt = "أنشئ مكون React يعرض بطاقة ملف شخصي للمستخدم مع صورة واسم ومعلومات اتصال";
        break;
      case "text":
        examplePrompt = "حلل المشاعر والموضوعات الرئيسية في بيانات تعليقات العملاء";
        break;
    }
    setPrompt(examplePrompt);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.ctrlKey && e.key === "Enter") {
      handleSendPrompt();
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Enhanced Sidebar */}
      <div className="w-80 bg-slate-900 border-r border-slate-700 flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-slate-700">
          <h1 className="text-xl font-semibold text-slate-50 flex items-center gap-3">
            <Box className="text-primary text-2xl" />
            محرك N8N المحسن
          </h1>
          <p className="text-sm text-slate-400 mt-2">
            توليد محتوى ديناميكي وتجارب ثلاثية الأبعاد
          </p>
          
          {/* Subject Indicator */}
          {selectedSubject && selectedSubject in subjectThemes ? (
            <div className="mt-3 p-3 rounded-lg border" style={{
              background: `linear-gradient(135deg, ${subjectThemes[selectedSubject as SubjectCategory].colors.primary}10, ${subjectThemes[selectedSubject as SubjectCategory].colors.secondary}10)`,
              borderColor: `${subjectThemes[selectedSubject as SubjectCategory].colors.primary}30`
            }}>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg">{subjectThemes[selectedSubject as SubjectCategory].icon}</span>
                <Badge variant="secondary" style={{
                  background: `${subjectThemes[selectedSubject as SubjectCategory].colors.primary}20`,
                  color: subjectThemes[selectedSubject as SubjectCategory].colors.primary,
                  border: `1px solid ${subjectThemes[selectedSubject as SubjectCategory].colors.primary}30`
                }}>
                  {subjectThemes[selectedSubject as SubjectCategory].name}
                </Badge>
              </div>
              <p className="text-xs text-slate-400">
                {subjectThemes[selectedSubject as SubjectCategory].description}
              </p>
            </div>
          ) : null}
          
          {/* Navigation Buttons */}
          <div className="mt-3 space-y-2">
            <Link href="/subjects">
              <Button 
                variant="outline" 
                size="sm" 
                className="w-full bg-blue-500/10 border-blue-500/30 text-blue-400 hover:bg-blue-500/20"
              >
                <BookOpen className="w-4 h-4 mr-2" />
                اختر موضوع تعليمي
              </Button>
            </Link>
            
            <Link href="/history">
              <Button 
                variant="outline" 
                size="sm" 
                className="w-full bg-purple-500/10 border-purple-500/30 text-purple-400 hover:bg-purple-500/20"
              >
                <History className="w-4 h-4 mr-2" />
                سجل التجارب
              </Button>
            </Link>
          </div>
        </div>

        {/* Configuration Section */}
        <div className="p-6 border-b border-slate-700">
          <h3 className="text-sm font-medium text-slate-300 mb-4 uppercase tracking-wide">
            الإعدادات
          </h3>
          
          <div className="space-y-4">
            <div>
              <Label htmlFor="endpoint" className="text-slate-300">
                رابط N8N API
              </Label>
              <Input
                id="endpoint"
                type="url"
                placeholder="https://your-n8n-instance.com/webhook/..."
                value={config.endpoint}
                onChange={(e) => setConfig({ ...config, endpoint: e.target.value })}
                className="mt-2 bg-slate-800 border-slate-600 text-slate-50 placeholder-slate-400"
              />
            </div>
            
            <div>
              <Label htmlFor="timeout" className="text-slate-300">
                مهلة الاستجابة (ثانية)
              </Label>
              <Input
                id="timeout"
                type="number"
                min="30"
                max="600"
                value={Math.floor(config.timeout / 1000) || 120}
                onChange={(e) => setConfig({ ...config, timeout: (parseInt(e.target.value) || 120) * 1000 })}
                className="mt-2 bg-slate-800 border-slate-600 text-slate-50"
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="enable3d" className="text-slate-300">
                تمكين العرض ثلاثي الأبعاد
              </Label>
              <Switch
                id="enable3d"
                checked={config.enable3D}
                onCheckedChange={(checked) => setConfig({ ...config, enable3D: checked })}
              />
            </div>
          </div>
        </div>

        {/* Connection Status */}
        <div className="p-6 border-t border-slate-700 mt-auto">
          <div className="flex items-center gap-2">
            {config.endpoint ? (
              <>
                <Wifi className="w-4 h-4 text-emerald-400" />
                <span className="text-xs text-slate-400">تم تكوين الرابط</span>
              </>
            ) : (
              <>
                <WifiOff className="w-4 h-4 text-red-400" />
                <span className="text-xs text-slate-400">لم يتم تكوين الرابط</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Enhanced Input Section */}
        <div className="bg-slate-800 border-b border-slate-700 p-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-lg font-medium text-slate-200 mb-3">
              إرسال طلب إلى N8N
            </h2>
            
            <div className="space-y-3">
              <div className="relative">
                <Textarea
                  placeholder="أدخل طلبك هنا... (مثال: 'أنشئ مكعباً ثلاثي الأبعاد دوار مع فيزياء'، 'أنشئ مكون React'، 'اشرح الحوسبة الكمية')"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  onKeyDown={handleKeyDown}
                  rows={3}
                  maxLength={1000}
                  className="bg-slate-900 border-slate-600 text-slate-50 placeholder-slate-400 resize-none"
                />
                <div className="absolute bottom-2 right-2 text-xs text-slate-400">
                  {prompt.length} / 1000
                </div>
              </div>

              {/* Quick Actions - Enhanced */}
              <div className="flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => fillExamplePrompt("3d")}
                  className="bg-blue-500/10 border-blue-500/30 text-blue-400 hover:bg-blue-500/20"
                >
                  <Box className="w-4 h-4 mr-1" />
                  مثال 3D
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => fillExamplePrompt("code")}
                  className="bg-emerald-500/10 border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20"
                >
                  <Code className="w-4 h-4 mr-1" />
                  توليد كود
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => fillExamplePrompt("text")}
                  className="bg-purple-500/10 border-purple-500/30 text-purple-400 hover:bg-purple-500/20"
                >
                  <FileText className="w-4 h-4 mr-1" />
                  تحليل نص
                </Button>
              </div>

              {/* Send Button - Enhanced */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <Settings size={16} />
                  اضغط Ctrl+Enter للإرسال
                </div>
                
                <Button
                  onClick={handleSendPrompt}
                  disabled={sendPromptMutation.isPending || !prompt.trim() || !config.endpoint}
                  className="bg-primary hover:bg-blue-600 disabled:bg-slate-600 px-6"
                >
                  {sendPromptMutation.isPending ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      جاري المعالجة...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" />
                      إرسال إلى N8N
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Response Display Area */}
        <div className="flex-1 overflow-hidden min-h-0">
          <ResponseDisplay 
            response={response} 
            isLoading={sendPromptMutation.isPending}
            error={sendPromptMutation.error}
            enable3D={config.enable3D}
            selectedSubject={selectedSubject}
            showSubjectPreview={true}
          />
        </div>
      </div>
    </div>
  );
}
