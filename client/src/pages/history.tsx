import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { 
  Search, 
  Star, 
  Download, 
  Upload, 
  Trash2, 
  ArrowLeft,
  Calendar,
  Tag,
  BarChart3,
  Eye,
  Edit,
  Save,
  X
} from "lucide-react";
import { historyStorage } from "@shared/history-storage";
import { HistoryEntry, HistoryStats, subjectThemes, type SubjectCategory } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { ResponseDisplay } from "@/components/response-display";

export default function HistoryPage() {
  const { toast } = useToast();
  const [entries, setEntries] = useState<HistoryEntry[]>([]);
  const [stats, setStats] = useState<HistoryStats | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubject, setSelectedSubject] = useState<string>("all");
  const [showFavorites, setShowFavorites] = useState(false);
  const [editingEntry, setEditingEntry] = useState<HistoryEntry | null>(null);
  const [editNotes, setEditNotes] = useState("");
  const [editTags, setEditTags] = useState("");
  const [viewingEntry, setViewingEntry] = useState<HistoryEntry | null>(null);

  useEffect(() => {
    console.log("History page mounted, loading data...");
    loadHistory();
    loadStats();
  }, []);

  const loadHistory = async () => {
    try {
      const historyEntries = await historyStorage.getEntries(100);
      console.log("Loaded history entries:", historyEntries.length);
      setEntries(historyEntries);
    } catch (error) {
      console.error("Failed to load history:", error);
      toast({
        title: "خطأ",
        description: "فشل في تحميل السجل",
        variant: "destructive",
      });
    }
  };

  const loadStats = async () => {
    try {
      const historyStats = await historyStorage.getStats();
      setStats(historyStats);
    } catch (error) {
      console.error("Failed to load stats:", error);
    }
  };

  const filteredEntries = entries.filter((entry: HistoryEntry) => {
    if (showFavorites && !entry.favorite) return false;
    if (selectedSubject !== "all" && entry.subject !== selectedSubject) return false;
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return entry.prompt.toLowerCase().includes(query) || 
             entry.notes.toLowerCase().includes(query) ||
             entry.tags.some((tag: string) => tag.toLowerCase().includes(query));
    }
    return true;
  });

  const toggleFavorite = async (entry: HistoryEntry) => {
    try {
      await historyStorage.updateEntry(entry.id, { favorite: !entry.favorite });
      await loadHistory();
      toast({
        title: entry.favorite ? "تم إزالة من المفضلة" : "تم إضافة للمفضلة",
        description: entry.prompt.slice(0, 50) + "...",
      });
    } catch (error) {
      toast({
        title: "خطأ",
        description: "فشل في تحديث المفضلة",
        variant: "destructive",
      });
    }
  };

  const deleteEntry = async (entryId: string) => {
    try {
      await historyStorage.deleteEntry(entryId);
      await loadHistory();
      await loadStats();
      toast({
        title: "تم الحذف",
        description: "تم حذف الإدخال من السجل",
      });
    } catch (error) {
      toast({
        title: "خطأ",
        description: "فشل في حذف الإدخال",
        variant: "destructive",
      });
    }
  };

  const saveEditedEntry = async () => {
    if (!editingEntry) return;
    
    try {
      const tags = editTags.split(",").map(tag => tag.trim()).filter(tag => tag);
      await historyStorage.updateEntry(editingEntry.id, {
        notes: editNotes,
        tags: tags,
      });
      await loadHistory();
      setEditingEntry(null);
      toast({
        title: "تم الحفظ",
        description: "تم تحديث الملاحظات والعلامات",
      });
    } catch (error) {
      toast({
        title: "خطأ",
        description: "فشل في حفظ التغييرات",
        variant: "destructive",
      });
    }
  };

  const exportHistory = async () => {
    try {
      const data = await historyStorage.exportHistory();
      const blob = new Blob([data], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `n8n-history-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      toast({
        title: "تم التصدير",
        description: "تم تصدير السجل بنجاح",
      });
    } catch (error) {
      toast({
        title: "خطأ",
        description: "فشل في تصدير السجل",
        variant: "destructive",
      });
    }
  };

  const clearHistory = async () => {
    if (confirm("هل أنت متأكد من حذف كامل السجل؟ هذا الإجراء لا يمكن التراجع عنه.")) {
      try {
        await historyStorage.clearHistory();
        await loadHistory();
        await loadStats();
        toast({
          title: "تم الحذف",
          description: "تم حذف كامل السجل",
        });
      } catch (error) {
        toast({
          title: "خطأ",
          description: "فشل في حذف السجل",
          variant: "destructive",
        });
      }
    }
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleString("ar", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getSubjectTheme = (subject?: string) => {
    if (!subject || !(subject in subjectThemes)) return subjectThemes.general;
    return subjectThemes[subject as SubjectCategory];
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="outline" size="sm" data-testid="button-back-home">
                <ArrowLeft className="w-4 h-4 mr-2" />
                العودة للرئيسية
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-foreground">سجل التجارب</h1>
              <p className="text-muted-foreground">اعرض وقارن تجاربك السابقة</p>
            </div>
          </div>
          
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              onClick={exportHistory}
              data-testid="button-export-history"
            >
              <Download className="w-4 h-4 mr-2" />
              تصدير
            </Button>
            <Button 
              variant="destructive" 
              onClick={clearHistory}
              data-testid="button-clear-history"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              حذف الكل
            </Button>
          </div>
        </div>

        <Tabs defaultValue="entries" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="entries">الإدخالات</TabsTrigger>
            <TabsTrigger value="stats">الإحصائيات</TabsTrigger>
          </TabsList>

          <TabsContent value="entries" className="space-y-4">
            {/* Filters */}
            <Card>
              <CardContent className="p-4">
                <div className="flex flex-wrap gap-4 items-center">
                  <div className="flex-1 min-w-60">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                      <Input
                        placeholder="البحث في الإدخالات..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                        data-testid="input-search-history"
                      />
                    </div>
                  </div>
                  
                  <select
                    value={selectedSubject}
                    onChange={(e) => setSelectedSubject(e.target.value)}
                    className="bg-background border border-input rounded-md px-3 py-2 text-sm"
                    data-testid="select-subject-filter"
                  >
                    <option value="all">كل المواضيع</option>
                    {Object.entries(subjectThemes).map(([key, theme]) => (
                      <option key={key} value={key}>
                        {theme.icon} {theme.name}
                      </option>
                    ))}
                  </select>
                  
                  <div className="flex items-center space-x-2">
                    <Switch
                      id="favorites"
                      checked={showFavorites}
                      onCheckedChange={setShowFavorites}
                      data-testid="switch-favorites-only"
                    />
                    <Label htmlFor="favorites" className="text-sm">المفضلة فقط</Label>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Debug Info */}
            <Card className="mb-4 bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
              <CardContent className="p-4">
                <p className="text-sm text-blue-700 dark:text-blue-300">
                  تم العثور على {entries.length} إدخال - مرشح: {filteredEntries.length}
                </p>
              </CardContent>
            </Card>

            {/* Entries List */}
            <div className="grid gap-4">
              {filteredEntries.length === 0 ? (
                <Card>
                  <CardContent className="p-8 text-center">
                    <p className="text-muted-foreground">
                      {entries.length === 0 
                        ? "لا توجد إدخالات في السجل - جرب إرسال بعض الاستعلامات أولاً" 
                        : "لا توجد إدخالات مطابقة للمرشحات المحددة"}
                    </p>
                    {entries.length > 0 && (
                      <p className="text-sm text-muted-foreground mt-2">
                        إجمالي الإدخالات: {entries.length}
                      </p>
                    )}
                  </CardContent>
                </Card>
              ) : (
                filteredEntries.map((entry) => {
                  const theme = getSubjectTheme(entry.subject);
                  return (
                    <Card key={entry.id} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              {entry.subject && (
                                <Badge 
                                  variant="secondary"
                                  style={{
                                    background: `${theme.colors.primary}20`,
                                    color: theme.colors.primary,
                                    border: `1px solid ${theme.colors.primary}30`
                                  }}
                                >
                                  {theme.icon} {theme.name}
                                </Badge>
                              )}
                              <Badge variant="outline" className="text-xs">
                                <Calendar className="w-3 h-3 mr-1" />
                                {formatDate(entry.timestamp)}
                              </Badge>
                              {entry.favorite && (
                                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                              )}
                            </div>
                            
                            <p className="font-medium mb-2" data-testid={`text-prompt-${entry.id}`}>
                              {String(entry.prompt)}
                            </p>
                            
                            {entry.notes && (
                              <p className="text-sm text-muted-foreground mb-2">
                                {String(entry.notes)}
                              </p>
                            )}
                            
                            {entry.tags.length > 0 && (
                              <div className="flex flex-wrap gap-1 mb-2">
                                {entry.tags.map((tag: string, index: number) => (
                                  <Badge key={index} variant="outline" className="text-xs">
                                    <Tag className="w-3 h-3 mr-1" />
                                    {tag}
                                  </Badge>
                                ))}
                              </div>
                            )}
                            
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <span>النوع: {String(entry.response?.type || 'غير محدد')}</span>
                              {entry.response?.duration && (
                                <span>• المدة: {String(entry.response.duration)}</span>
                              )}
                            </div>
                          </div>
                          
                          <div className="flex gap-2 ml-4">
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button 
                                  variant="outline" 
                                  size="sm"
                                  onClick={() => setViewingEntry(entry)}
                                  data-testid={`button-view-${entry.id}`}
                                >
                                  <Eye className="w-4 h-4" />
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-4xl max-h-[80vh] overflow-auto">
                                <DialogHeader>
                                  <DialogTitle>عرض التجربة</DialogTitle>
                                </DialogHeader>
                                {viewingEntry && (
                                  <div className="space-y-4">
                                    <div>
                                      <h3 className="font-medium mb-2">الإدخال:</h3>
                                      <p className="bg-muted p-3 rounded">{viewingEntry.prompt}</p>
                                    </div>
                                    <Separator />
                                    <div>
                                      <h3 className="font-medium mb-2">الاستجابة:</h3>
                                      <ResponseDisplay 
                                        response={viewingEntry.response} 
                                        isLoading={false}
                                        error={null}
                                        enable3D={true}
                                      />
                                    </div>
                                  </div>
                                )}
                              </DialogContent>
                            </Dialog>
                            
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button 
                                  variant="outline" 
                                  size="sm"
                                  onClick={() => {
                                    setEditingEntry(entry);
                                    setEditNotes(entry.notes);
                                    setEditTags(entry.tags.join(", "));
                                  }}
                                  data-testid={`button-edit-${entry.id}`}
                                >
                                  <Edit className="w-4 h-4" />
                                </Button>
                              </DialogTrigger>
                              <DialogContent>
                                <DialogHeader>
                                  <DialogTitle>تحرير الإدخال</DialogTitle>
                                </DialogHeader>
                                <div className="space-y-4">
                                  <div>
                                    <Label htmlFor="notes">الملاحظات:</Label>
                                    <Textarea
                                      id="notes"
                                      value={editNotes}
                                      onChange={(e) => setEditNotes(e.target.value)}
                                      placeholder="أضف ملاحظاتك هنا..."
                                      data-testid="textarea-edit-notes"
                                    />
                                  </div>
                                  <div>
                                    <Label htmlFor="tags">العلامات (مفصولة بفواصل):</Label>
                                    <Input
                                      id="tags"
                                      value={editTags}
                                      onChange={(e) => setEditTags(e.target.value)}
                                      placeholder="مهم, تجربة, رياضيات"
                                      data-testid="input-edit-tags"
                                    />
                                  </div>
                                  <div className="flex gap-2">
                                    <Button onClick={saveEditedEntry} data-testid="button-save-edit">
                                      <Save className="w-4 h-4 mr-2" />
                                      حفظ
                                    </Button>
                                    <Button 
                                      variant="outline" 
                                      onClick={() => setEditingEntry(null)}
                                      data-testid="button-cancel-edit"
                                    >
                                      <X className="w-4 h-4 mr-2" />
                                      إلغاء
                                    </Button>
                                  </div>
                                </div>
                              </DialogContent>
                            </Dialog>
                            
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => toggleFavorite(entry)}
                              data-testid={`button-favorite-${entry.id}`}
                            >
                              <Star className={`w-4 h-4 ${entry.favorite ? 'text-yellow-500 fill-current' : ''}`} />
                            </Button>
                            
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => deleteEntry(entry.id)}
                              data-testid={`button-delete-${entry.id}`}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })
              )}
            </div>
          </TabsContent>

          <TabsContent value="stats" className="space-y-4">
            {stats && (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">إجمالي الإدخالات</CardTitle>
                    <BarChart3 className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold" data-testid="stat-total-entries">
                      {stats.totalEntries}
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">المفضلة</CardTitle>
                    <Star className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold" data-testid="stat-favorite-count">
                      {stats.favoriteCount}
                    </div>
                  </CardContent>
                </Card>
                
                <Card className="md:col-span-2 lg:col-span-1">
                  <CardHeader>
                    <CardTitle className="text-sm font-medium">المواضيع</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ScrollArea className="h-40">
                      <div className="space-y-2">
                        {Object.entries(stats.subjectBreakdown).map(([subject, count]) => {
                          const theme = getSubjectTheme(subject);
                          return (
                            <div key={subject} className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <span>{theme.icon}</span>
                                <span className="text-sm">{theme.name}</span>
                              </div>
                              <span className="font-medium">{count}</span>
                            </div>
                          );
                        })}
                      </div>
                    </ScrollArea>
                  </CardContent>
                </Card>
                
                <Card className="md:col-span-2">
                  <CardHeader>
                    <CardTitle className="text-sm font-medium">النشاط الأخير (7 أيام)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-end space-x-1 h-20">
                      {stats.recentActivity.map((count, index) => (
                        <div
                          key={index}
                          className="flex-1 bg-primary rounded-t"
                          style={{
                            height: `${Math.max((count / Math.max(...stats.recentActivity)) * 100, 5)}%`
                          }}
                          title={`اليوم ${index + 1}: ${count} إدخال`}
                        />
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}