import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const Analytics = () => {
  // Mock data for charts
  const userGrowthData = [
    { month: 'Jan', users: 400 },
    { month: 'Feb', users: 300 },
    { month: 'Mar', users: 200 },
    { month: 'Apr', users: 278 },
    { month: 'May', users: 189 },
    { month: 'Jun', users: 239 },
    { month: 'Jul', users: 349 },
  ];

  const taskCompletionData = [
    { day: 'Mon', completed: 40, inProgress: 24 },
    { day: 'Tue', completed: 30, inProgress: 13 },
    { day: 'Wed', completed: 20, inProgress: 38 },
    { day: 'Thu', completed: 27, inProgress: 39 },
    { day: 'Fri', completed: 18, inProgress: 48 },
    { day: 'Sat', completed: 23, inProgress: 33 },
    { day: 'Sun', completed: 34, inProgress: 21 },
  ];

  const categoryDistributionData = [
    { name: '前端开发', value: 400 },
    { name: '后端开发', value: 300 },
    { name: '移动开发', value: 300 },
    { name: '数据分析', value: 200 },
    { name: '人工智能', value: 278 },
    { name: '设计', value: 189 },
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82ca9d'];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">数据分析</h1>
      
      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>用户增长趋势</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={userGrowthData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="users" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>任务完成情况</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={taskCompletionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="completed" stroke="#8884d8" activeDot={{ r: 8 }} />
                <Line type="monotone" dataKey="inProgress" stroke="#82ca9d" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>知识分类分布</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryDistributionData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {categoryDistributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>平台关键指标</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-muted rounded-lg">
                <span>总用户数</span>
                <span className="text-2xl font-bold">12,458</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-muted rounded-lg">
                <span>总任务数</span>
                <span className="text-2xl font-bold">1,236</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-muted rounded-lg">
                <span>已完成任务</span>
                <span className="text-2xl font-bold">8,765</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-muted rounded-lg">
                <span>平台总收入</span>
                <span className="text-2xl font-bold">¥24,231.89</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Analytics;