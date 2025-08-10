import React, { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ResponseMetrics } from "@/components/response-metrics";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { 
  Box, 
  Code2, 
  FileText, 
  Database, 
  Settings, 
  Send, 
  Loader2,
  Wifi,
  WifiOff,
  Globe,
  BookOpen,
  History,
  Zap,
  BarChart3,
  Activity,
  Target,
  Lightbulb,
  Sparkles,
  Brain,
  Cpu
} from "lucide-react";
import { Link } from "wouter";
import { subjectThemes, type SubjectCategory } from "@shared/schema";

interface EnhancedSidebarProps {
  config: {
    endpoint: string;
    timeout: number;
    enable3D: boolean;
  };
  onConfigChange: (config: any) => void;
  prompt: string;
  onPromptChange: (prompt: string) => void;
  onSendPrompt: () => void;
  onFillExample: (type: string) => void;
  isLoading: boolean;
  canSend: boolean;
  selectedSubject?: SubjectCategory | null;
  response?: any;
  responseStatus: 'success' | 'error' | 'loading' | 'idle';
}

export function EnhancedSidebar({
  config,
  onConfigChange,
  prompt,
  onPromptChange,
  onSendPrompt,
  onFillExample,
  isLoading,
  canSend,
  selectedSubject,
  response,
  responseStatus
}: EnhancedSidebarProps) {
  const [expandedSections, setExpandedSections] = useState({
    config: false,
    examples: false,
    metrics: true
  });

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.ctrlKey && e.key === "Enter") {
      onSendPrompt();
    }
  };

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const getSmartSuggestions = () => {
    const suggestions = [];
    
    if (selectedSubject) {
      const theme = subjectThemes[selectedSubject as keyof typeof subjectThemes];
      suggestions.push({
        icon: <Brain className="w-4 h-4" />,
        text: `إنشاء محاكاة ${theme.name} تفاعلية`,
        type: '3d'
      });
      suggestions.push({
        icon: <Code2 className="w-4 h-4" />,
        text: `كتابة كود تطبيقي في ${theme.name}`,
        type: 'code'
      });
    } else {
      suggestions.push({
        icon: <Sparkles className="w-4 h-4" />,
        text: 'إنشاء تجربة تفاعلية ثلاثية الأبعاد',
        type: '3d'
      });
      suggestions.push({
        icon: <Lightbulb className="w-4 h-4" />,
        text: 'توليد محتوى تعليمي تفاعلي',
        type: 'html'
      });
    }

    return suggestions;
  };

  return (
    <div className="w-80 bg-slate-900 border-r border-slate-700 flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-slate-700">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Box className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-100">
              N8N Engine
            </h1>
            <p className="text-xs text-slate-400">
              محرك التوليد الذكي
            </p>
          </div>
        </div>
        
        {/* Subject Display */}
        {selectedSubject && selectedSubject in subjectThemes ? (
          <div className="p-3 rounded-lg border" style={{
            background: `linear-gradient(135deg, ${subjectThemes[selectedSubject as SubjectCategory].colors.primary}15, ${subjectThemes[selectedSubject as SubjectCategory].colors.secondary}10)`,
            borderColor: `${subjectThemes[selectedSubject as SubjectCategory].colors.primary}30`
          }}>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-lg">{subjectThemes[selectedSubject as SubjectCategory].icon}</span>
              <Badge variant="secondary" style={{
                background: `${subjectThemes[selectedSubject as SubjectCategory].colors.primary}25`,
                color: subjectThemes[selectedSubject as SubjectCategory].colors.primary,
                border: `1px solid ${subjectThemes[selectedSubject as SubjectCategory].colors.primary}40`
              }}>
                {subjectThemes[selectedSubject as SubjectCategory].name}
              </Badge>
            </div>
            <p className="text-xs text-slate-400">
              {subjectThemes[selectedSubject as SubjectCategory].description}
            </p>
          </div>
        ) : null}

        {/* Quick Navigation */}
        <div className="mt-3 grid grid-cols-2 gap-2">
          <Link href="/subjects">
            <Button 
              variant="ghost" 
              size="sm" 
              className="w-full text-xs bg-blue-500/5 hover:bg-blue-500/15 text-blue-400 border border-blue-500/20"
            >
              <BookOpen className="w-3 h-3 mr-1" />
              المواضيع
            </Button>
          </Link>
          <Link href="/history">
            <Button 
              variant="ghost" 
              size="sm" 
              className="w-full text-xs bg-purple-500/5 hover:bg-purple-500/15 text-purple-400 border border-purple-500/20"
            >
              <History className="w-3 h-3 mr-1" />
              التاريخ
            </Button>
          </Link>
        </div>
      </div>

      {/* Content Sections */}
      <div className="flex-1 overflow-y-auto">
        {/* Prompt Input Section */}
        <div className="p-4 border-b border-slate-700">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-sm font-medium text-slate-200">
                الطلب (Prompt)
              </Label>
              <div className="text-xs text-slate-400">
                {prompt.length} / 1000
              </div>
            </div>
            
            <div className="relative">
              <Textarea
                placeholder="اكتب طلبك هنا... (مثال: أنشئ مكعب ثلاثي الأبعاد مع فيزياء)"
                value={prompt}
                onChange={(e) => onPromptChange(e.target.value)}
                onKeyDown={handleKeyDown}
                rows={4}
                maxLength={1000}
                className="bg-slate-800 border-slate-600 text-slate-50 placeholder-slate-500 resize-none text-sm"
              />
              <div className="absolute top-2 right-2">
                <Badge 
                  variant="outline" 
                  className="bg-slate-700/50 border-slate-600 text-slate-400 text-xs px-1.5 py-0.5"
                >
                  Ctrl+Enter
                </Badge>
              </div>
            </div>

            {/* Smart suggestions */}
            <div className="space-y-2">
              <div className="text-xs font-medium text-slate-300 flex items-center gap-1">
                <Cpu className="w-3 h-3" />
                اقتراحات ذكية
              </div>
              <div className="space-y-1">
                {getSmartSuggestions().map((suggestion, index) => (
                  <Button
                    key={index}
                    variant="ghost"
                    size="sm"
                    onClick={() => onFillExample(suggestion.type)}
                    className="w-full text-xs h-auto p-2 bg-slate-800/50 hover:bg-slate-700/50 text-slate-300 justify-start"
                  >
                    <div className="flex items-center gap-2">
                      {suggestion.icon}
                      <span className="text-right flex-1">{suggestion.text}</span>
                    </div>
                  </Button>
                ))}
              </div>
            </div>

            {/* Send Button */}
            <Button
              onClick={onSendPrompt}
              disabled={!canSend || isLoading}
              className="w-full bg-primary hover:bg-primary/90 disabled:bg-slate-600"
            >
              {isLoading ? (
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

        {/* Response Metrics */}
        {(response || isLoading) && (
          <div className="p-4 border-b border-slate-700">
            <div className="flex items-center justify-between mb-3 cursor-pointer" onClick={() => toggleSection('metrics')}>
              <h3 className="text-sm font-medium text-slate-200 flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-primary" />
                إحصائيات الاستجابة
              </h3>
              <div className="text-xs text-slate-400">
                {expandedSections.metrics ? '−' : '+'}
              </div>
            </div>
            {expandedSections.metrics && (
              <ResponseMetrics 
                response={response}
                duration={response?.duration}
                status={responseStatus}
              />
            )}
          </div>
        )}

        {/* Configuration Section */}
        <div className="p-4 border-b border-slate-700">
          <div className="flex items-center justify-between mb-3 cursor-pointer" onClick={() => toggleSection('config')}>
            <h3 className="text-sm font-medium text-slate-200 flex items-center gap-2">
              <Settings className="w-4 h-4 text-slate-400" />
              الإعدادات
            </h3>
            <div className="text-xs text-slate-400">
              {expandedSections.config ? '−' : '+'}
            </div>
          </div>
          
          {expandedSections.config && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="endpoint" className="text-xs text-slate-300">
                  رابط N8N API
                </Label>
                <Input
                  id="endpoint"
                  type="url"
                  placeholder="https://your-n8n-instance.com/webhook/..."
                  value={config.endpoint}
                  onChange={(e) => onConfigChange({ ...config, endpoint: e.target.value })}
                  className="mt-1 bg-slate-800 border-slate-600 text-slate-50 placeholder-slate-500 text-xs"
                />
              </div>
              
              <div>
                <Label htmlFor="timeout" className="text-xs text-slate-300">
                  مهلة الاستجابة (ثانية)
                </Label>
                <Input
                  id="timeout"
                  type="number"
                  min="30"
                  max="600"
                  value={Math.floor(config.timeout / 1000) || 120}
                  onChange={(e) => onConfigChange({ ...config, timeout: (parseInt(e.target.value) || 120) * 1000 })}
                  className="mt-1 bg-slate-800 border-slate-600 text-slate-50 text-xs"
                />
              </div>

              <div className="flex items-center justify-between">
                <Label htmlFor="enable3d" className="text-xs text-slate-300">
                  تمكين العرض ثلاثي الأبعاد
                </Label>
                <Switch
                  id="enable3d"
                  checked={config.enable3D}
                  onCheckedChange={(checked) => onConfigChange({ ...config, enable3D: checked })}
                />
              </div>
            </div>
          )}
        </div>

        {/* Response Types Info */}
        <div className="p-4">
          <h3 className="text-sm font-medium text-slate-200 mb-3 flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-400" />
            أنواع الاستجابة المدعومة
          </h3>
          <div className="space-y-2">
            {[
              { icon: <Code2 className="text-emerald-400" size={12} />, name: "كود برمجي", desc: "مع تمييز الصيغة" },
              { icon: <Box className="text-blue-400" size={12} />, name: "مشاهد 3D", desc: "فيزياء + Three.js" },
              { icon: <Globe className="text-cyan-400" size={12} />, name: "HTML تفاعلي", desc: "تطبيقات ويب حية" },
              { icon: <FileText className="text-purple-400" size={12} />, name: "نصوص غنية", desc: "محتوى منسق" },
              { icon: <Database className="text-orange-400" size={12} />, name: "بيانات JSON", desc: "هياكل بيانات" }
            ].map((type, index) => (
              <Card key={index} className="p-2 bg-slate-800/50 border-slate-700">
                <div className="flex items-center gap-2">
                  {type.icon}
                  <div className="flex-1">
                    <div className="text-xs font-medium text-slate-200">{type.name}</div>
                    <div className="text-xs text-slate-400">{type.desc}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Connection Status Footer */}
      <div className="p-4 border-t border-slate-700 bg-slate-800/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {config.endpoint ? (
              <>
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-xs text-slate-300">متصل</span>
              </>
            ) : (
              <>
                <div className="w-2 h-2 bg-red-400 rounded-full" />
                <span className="text-xs text-slate-400">غير متصل</span>
              </>
            )}
          </div>
          <div className="flex items-center gap-1">
            {config.endpoint ? (
              <Wifi className="w-3 h-3 text-green-400" />
            ) : (
              <WifiOff className="w-3 h-3 text-red-400" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}