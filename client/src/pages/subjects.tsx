import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { subjectThemes, type SubjectCategory } from "@shared/schema";
import { Link } from "wouter";
import { ArrowLeft, BookOpen, Sparkles, Eye } from "lucide-react";

export default function SubjectsPage() {
  const subjects = Object.entries(subjectThemes) as [SubjectCategory, typeof subjectThemes[SubjectCategory]][];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-900/90 to-slate-800/90 border-b border-slate-700/50">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-800/50 to-slate-700/50 animate-pulse"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center gap-4 mb-6">
            <Link href="/">
              <Button 
                variant="outline" 
                size="sm" 
                className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                data-testid="button-back-home"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                العودة للرئيسية
              </Button>
            </Link>
          </div>
          
          <div className="flex items-center gap-3 mb-4">
            <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-xl border border-blue-500/30">
              <BookOpen className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white" data-testid="text-page-title">
                الخلفيات التعليمية
              </h1>
              <p className="text-slate-300 text-lg" data-testid="text-page-description">
                اختر الموضوع المناسب لتجربة تعليمية مخصصة
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Subjects Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {subjects.map(([key, theme]) => (
            <Card 
              key={key}
              className="group relative overflow-hidden border-slate-700/50 bg-slate-800/50 backdrop-blur-sm hover:border-slate-600/50 transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              data-testid={`card-subject-${key}`}
            >
              {/* Background Gradient */}
              <div 
                className="absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity"
                style={{ background: theme.colors.background }}
              />
              
              {/* Content */}
              <CardHeader className="relative z-10 pb-3">
                <div className="flex items-center justify-between mb-3">
                  <div 
                    className="flex items-center justify-center w-12 h-12 rounded-xl text-2xl shadow-lg"
                    style={{ 
                      background: `linear-gradient(135deg, ${theme.colors.primary}20, ${theme.colors.secondary}20)`,
                      border: `1px solid ${theme.colors.primary}30`
                    }}
                    data-testid={`icon-subject-${key}`}
                  >
                    {theme.icon}
                  </div>
                  <Badge 
                    variant="secondary" 
                    className="bg-white/10 text-white border-white/20 text-xs"
                    data-testid={`badge-subject-${key}`}
                  >
                    {theme.nameEn}
                  </Badge>
                </div>
                
                <CardTitle 
                  className="text-white text-xl font-bold group-hover:text-white/90 transition-colors"
                  data-testid={`title-subject-${key}`}
                >
                  {theme.name}
                </CardTitle>
              </CardHeader>
              
              <CardContent className="relative z-10 pt-0">
                <CardDescription 
                  className="text-slate-300 text-sm leading-relaxed mb-4"
                  data-testid={`description-subject-${key}`}
                >
                  {theme.description}
                </CardDescription>
                
                <div className="space-y-2">
                  <Link href={`/?subject=${key}`}>
                    <Button 
                      className="w-full text-white border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
                      style={{ 
                        background: `linear-gradient(135deg, ${theme.colors.primary}, ${theme.colors.secondary})`,
                      }}
                      data-testid={`button-select-${key}`}
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      معاينة وتجربة
                    </Button>
                  </Link>
                  
                  <Link href={`/?subject=${key}`}>
                    <Button 
                      variant="outline"
                      size="sm"
                      className="w-full bg-slate-700/30 border-slate-600/50 text-slate-300 hover:bg-slate-600/50 hover:text-white text-xs"
                      data-testid={`button-preview-${key}`}
                    >
                      <Sparkles className="w-3 h-3 mr-1" />
                      اختيار كخلفية افتراضية
                    </Button>
                  </Link>
                </div>
              </CardContent>
              
              {/* Hover Effect */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </Card>
          ))}
        </div>

        {/* Statistics */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-full">
            <Sparkles className="w-5 h-5 text-blue-400" />
            <span className="text-slate-300" data-testid="text-subjects-count">
              {subjects.length} موضوع تعليمي متاح
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}