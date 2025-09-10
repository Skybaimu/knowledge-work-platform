import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { Plus, Search, Edit, Trash2 } from 'lucide-react';

const ContentManagement = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Mock data for knowledge content
  const [contentList, setContentList] = useState([
    {
      id: 1,
      title: "React Hooks 深入理解",
      category: "前端开发",
      difficulty: "中级",
      createdAt: "2023-05-15",
      status: "已发布"
    },
    {
      id: 2,
      title: "Spring Boot 微服务架构",
      category: "后端开发",
      difficulty: "高级",
      createdAt: "2023-06-22",
      status: "草稿"
    },
    {
      id: 3,
      title: "UI/UX 设计原则",
      category: "设计",
      difficulty: "初级",
      createdAt: "2023-07-10",
      status: "已发布"
    }
  ]);
  
  const [currentContent, setCurrentContent] = useState({
    id: 0,
    title: '',
    category: '',
    difficulty: '',
    content: '',
    tags: ''
  });

  const handleCreateContent = () => {
    setCurrentContent({
      id: 0,
      title: '',
      category: '',
      difficulty: '',
      content: '',
      tags: ''
    });
    setIsDialogOpen(true);
  };

  const handleEditContent = (content: any) => {
    setCurrentContent(content);
    setIsDialogOpen(true);
  };

  const handleSaveContent = () => {
    if (currentContent.id === 0) {
      // Create new content
      setContentList([
        ...contentList,
        {
          ...currentContent,
          id: contentList.length + 1,
          createdAt: new Date().toISOString().split('T')[0],
          status: "草稿"
        }
      ]);
    } else {
      // Update existing content
      setContentList(
        contentList.map(item => 
          item.id === currentContent.id ? currentContent : item
        )
      );
    }
    setIsDialogOpen(false);
  };

  const handleDeleteContent = (id: number) => {
    setContentList(contentList.filter(item => item.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">知识管理</h1>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleCreateContent}>
              <Plus className="mr-2 h-4 w-4" /> 新建知识
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {currentContent.id === 0 ? '创建知识内容' : '编辑知识内容'}
              </DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="title" className="text-right">
                  标题
                </Label>
                <Input
                  id="title"
                  value={currentContent.title}
                  onChange={(e) => setCurrentContent({...currentContent, title: e.target.value})}
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="category" className="text-right">
                  分类
                </Label>
                <Input
                  id="category"
                  value={currentContent.category}
                  onChange={(e) => setCurrentContent({...currentContent, category: e.target.value})}
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="difficulty" className="text-right">
                  难度
                </Label>
                <Input
                  id="difficulty"
                  value={currentContent.difficulty}
                  onChange={(e) => setCurrentContent({...currentContent, difficulty: e.target.value})}
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="tags" className="text-right">
                  标签
                </Label>
                <Input
                  id="tags"
                  value={currentContent.tags}
                  onChange={(e) => setCurrentContent({...currentContent, tags: e.target.value})}
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="content" className="text-right">
                  内容
                </Label>
                <Textarea
                  id="content"
                  value={currentContent.content}
                  onChange={(e) => setCurrentContent({...currentContent, content: e.target.value})}
                  className="col-span-3"
                  rows={8}
                />
              </div>
            </div>
            <div className="flex justify-end">
              <Button onClick={handleSaveContent}>保存</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>知识内容列表</CardTitle>
          <div className="flex items-center py-2">
            <Search className="mr-2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="搜索知识内容..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-sm"
            />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>标题</TableHead>
                <TableHead>分类</TableHead>
                <TableHead>难度</TableHead>
                <TableHead>创建时间</TableHead>
                <TableHead>状态</TableHead>
                <TableHead className="text-right">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {contentList.map((content) => (
                <TableRow key={content.id}>
                  <TableCell className="font-medium">{content.title}</TableCell>
                  <TableCell>{content.category}</TableCell>
                  <TableCell>{content.difficulty}</TableCell>
                  <TableCell>{content.createdAt}</TableCell>
                  <TableCell>{content.status}</TableCell>
                  <TableCell className="text-right">
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => handleEditContent(content)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => handleDeleteContent(content.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default ContentManagement;