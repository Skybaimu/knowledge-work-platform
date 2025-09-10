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

const TaskManagement = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Mock data for tasks
  const [taskList, setTaskList] = useState([
    {
      id: 1,
      title: "学习React Hooks",
      category: "前端开发",
      difficulty: "中级",
      reward: 10,
      createdAt: "2023-05-15",
      status: "进行中"
    },
    {
      id: 2,
      title: "Spring Boot微服务架构",
      category: "后端开发",
      difficulty: "高级",
      reward: 25,
      createdAt: "2023-06-22",
      status: "待审核"
    },
    {
      id: 3,
      title: "UI/UX设计原则",
      category: "设计",
      difficulty: "初级",
      reward: 5,
      createdAt: "2023-07-10",
      status: "已发布"
    }
  ]);
  
  const [currentTask, setCurrentTask] = useState({
    id: 0,
    title: '',
    category: '',
    difficulty: '',
    description: '',
    reward: 0
  });

  const handleCreateTask = () => {
    setCurrentTask({
      id: 0,
      title: '',
      category: '',
      difficulty: '',
      description: '',
      reward: 0
    });
    setIsDialogOpen(true);
  };

  const handleEditTask = (task: any) => {
    setCurrentTask(task);
    setIsDialogOpen(true);
  };

  const handleSaveTask = () => {
    if (currentTask.id === 0) {
      // Create new task
      setTaskList([
        ...taskList,
        {
          ...currentTask,
          id: taskList.length + 1,
          createdAt: new Date().toISOString().split('T')[0],
          status: "草稿"
        }
      ]);
    } else {
      // Update existing task
      setTaskList(
        taskList.map(item => 
          item.id === currentTask.id ? currentTask : item
        )
      );
    }
    setIsDialogOpen(false);
  };

  const handleDeleteTask = (id: number) => {
    setTaskList(taskList.filter(item => item.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">任务管理</h1>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={handleCreateTask}>
              <Plus className="mr-2 h-4 w-4" /> 创建任务
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {currentTask.id === 0 ? '创建新任务' : '编辑任务'}
              </DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="title" className="text-right">
                  任务标题
                </Label>
                <Input
                  id="title"
                  value={currentTask.title}
                  onChange={(e) => setCurrentTask({...currentTask, title: e.target.value})}
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="category" className="text-right">
                  分类
                </Label>
                <Input
                  id="category"
                  value={currentTask.category}
                  onChange={(e) => setCurrentTask({...currentTask, category: e.target.value})}
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="difficulty" className="text-right">
                  难度
                </Label>
                <Input
                  id="difficulty"
                  value={currentTask.difficulty}
                  onChange={(e) => setCurrentTask({...currentTask, difficulty: e.target.value})}
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="reward" className="text-right">
                  奖励金额
                </Label>
                <Input
                  id="reward"
                  type="number"
                  value={currentTask.reward}
                  onChange={(e) => setCurrentTask({...currentTask, reward: parseInt(e.target.value) || 0})}
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="description" className="text-right">
                  描述
                </Label>
                <Textarea
                  id="description"
                  value={currentTask.description}
                  onChange={(e) => setCurrentTask({...currentTask, description: e.target.value})}
                  className="col-span-3"
                  rows={4}
                />
              </div>
            </div>
            <div className="flex justify-end">
              <Button onClick={handleSaveTask}>保存</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>任务列表</CardTitle>
          <div className="flex items-center py-2">
            <Search className="mr-2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="搜索任务..."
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
                <TableHead>任务标题</TableHead>
                <TableHead>分类</TableHead>
                <TableHead>难度</TableHead>
                <TableHead>奖励</TableHead>
                <TableHead>创建时间</TableHead>
                <TableHead>状态</TableHead>
                <TableHead className="text-right">操作</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {taskList.map((task) => (
                <TableRow key={task.id}>
                  <TableCell className="font-medium">{task.title}</TableCell>
                  <TableCell>{task.category}</TableCell>
                  <TableCell>{task.difficulty}</TableCell>
                  <TableCell>¥{task.reward}</TableCell>
                  <TableCell>{task.createdAt}</TableCell>
                  <TableCell>{task.status}</TableCell>
                  <TableCell className="text-right">
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => handleEditTask(task)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => handleDeleteTask(task.id)}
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

export default TaskManagement;