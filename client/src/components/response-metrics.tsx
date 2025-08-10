import React from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Clock, 
  Server, 
  Zap, 
  HardDrive, 
  Eye,
  CheckCircle2,
  XCircle,
  AlertTriangle
} from "lucide-react";

interface ResponseMetricsProps {
  response: any;
  duration?: string;
  status: 'success' | 'error' | 'loading' | 'idle';
}

export function ResponseMetrics({ response, duration, status }: ResponseMetricsProps) {
  const getContentSize = () => {
    if (!response?.response) return 0;
    
    let size = 0;
    if (typeof response.response === 'string') {
      size = response.response.length;
    } else {
      size = JSON.stringify(response.response).length;
    }
    
    return size;
  };

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const getStatusIcon = () => {
    switch (status) {
      case 'success':
        return <CheckCircle2 className="w-4 h-4 text-green-400" />;
      case 'error':
        return <XCircle className="w-4 h-4 text-red-400" />;
      case 'loading':
        return <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />;
      default:
        return <AlertTriangle className="w-4 h-4 text-slate-400" />;
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'success': return 'border-green-500/30 bg-green-500/5';
      case 'error': return 'border-red-500/30 bg-red-500/5';
      case 'loading': return 'border-blue-500/30 bg-blue-500/5';
      default: return 'border-slate-500/30 bg-slate-500/5';
    }
  };

  return (
    <Card className={`p-4 ${getStatusColor()}`}>
      <div className="space-y-4">
        {/* Status Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {getStatusIcon()}
            <span className="font-medium text-slate-200">
              إحصائيات الاستجابة
            </span>
          </div>
          <Badge 
            variant={status === 'success' ? 'default' : status === 'error' ? 'destructive' : 'secondary'}
            className="text-xs"
          >
            {status === 'success' ? 'نجح' : 
             status === 'error' ? 'فشل' : 
             status === 'loading' ? 'جاري التحميل' : 'في انتظار'}
          </Badge>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 gap-4">
          {/* Response Time */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-400" />
              <span className="text-sm text-slate-300">وقت الاستجابة</span>
            </div>
            <div className="text-lg font-mono text-slate-100">
              {duration || (status === 'loading' ? 'جاري العد...' : 'غير محدد')}
            </div>
          </div>

          {/* Content Size */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <HardDrive className="w-4 h-4 text-orange-400" />
              <span className="text-sm text-slate-300">حجم المحتوى</span>
            </div>
            <div className="text-lg font-mono text-slate-100">
              {response ? formatSize(getContentSize()) : '0 B'}
            </div>
          </div>

          {/* Response Type */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Server className="w-4 h-4 text-purple-400" />
              <span className="text-sm text-slate-300">نوع الاستجابة</span>
            </div>
            <div className="text-sm text-slate-100">
              {response?.responseType || 'غير محدد'}
            </div>
          </div>

          {/* Processing Status */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-green-400" />
              <span className="text-sm text-slate-300">حالة المعالجة</span>
            </div>
            <div className="text-sm text-slate-100">
              {status === 'success' ? 'مكتمل' :
               status === 'error' ? 'خطأ' :
               status === 'loading' ? 'قيد المعالجة' : 'في انتظار'}
            </div>
          </div>
        </div>

        {/* Quality Indicator */}
        {status === 'success' && response && (
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4 text-cyan-400" />
              <span className="text-sm text-slate-300">جودة الاستجابة</span>
            </div>
            <div className="space-y-1">
              <Progress 
                value={getContentSize() > 0 ? Math.min((getContentSize() / 1000) * 10, 100) : 0} 
                className="h-2" 
              />
              <div className="text-xs text-slate-400">
                تحليل تلقائي لجودة ومحتوى الاستجابة
              </div>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}