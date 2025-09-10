import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

const Settings = () => {
  const [settings, setSettings] = useState({
    siteName: "知识打工平台",
    siteDescription: "一个通过完成学习任务获得收益的知识平台",
    adminEmail: "admin@knowledgework.com",
    enableUserRegistration: true,
    enableTaskReview: true,
    rewardRate: 0.8,
    maintenanceMode: false,
    customCss: ""
  });

  const handleSaveSettings = () => {
    // In a real application, this would send the settings to the backend
    console.log("Saving settings:", settings);
    alert("设置已保存！");
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">系统设置</h1>
      
      <Card>
        <CardHeader>
          <CardTitle>基本设置</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="siteName" className="text-right">
              网站名称
            </Label>
            <Input
              id="siteName"
              value={settings.siteName}
              onChange={(e) => setSettings({...settings, siteName: e.target.value})}
              className="col-span-3"
            />
          </div>
          
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="siteDescription" className="text-right">
              网站描述
            </Label>
            <Textarea
              id="siteDescription"
              value={settings.siteDescription}
              onChange={(e) => setSettings({...settings, siteDescription: e.target.value})}
              className="col-span-3"
            />
          </div>
          
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="adminEmail" className="text-right">
              管理员邮箱
            </Label>
            <Input
              id="adminEmail"
              type="email"
              value={settings.adminEmail}
              onChange={(e) => setSettings({...settings, adminEmail: e.target.value})}
              className="col-span-3"
            />
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>功能设置</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label>用户注册</Label>
              <p className="text-sm text-muted-foreground">允许新用户注册账户</p>
            </div>
            <Switch
              checked={settings.enableUserRegistration}
              onCheckedChange={(checked) => setSettings({...settings, enableUserRegistration: checked})}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <Label>任务审核</Label>
              <p className="text-sm text-muted-foreground">任务完成需要管理员审核</p>
            </div>
            <Switch
              checked={settings.enableTaskReview}
              onCheckedChange={(checked) => setSettings({...settings, enableTaskReview: checked})}
            />
          </div>
          
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="rewardRate" className="text-right">
              奖励比例
            </Label>
            <Input
              id="rewardRate"
              type="number"
              step="0.01"
              min="0"
              max="1"
              value={settings.rewardRate}
              onChange={(e) => setSettings({...settings, rewardRate: parseFloat(e.target.value) || 0})}
              className="col-span-3"
            />
            <p className="text-sm text-muted-foreground col-start-2 col-span-3">
              用户完成任务后获得的奖励占任务金额的比例
            </p>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>维护设置</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label>维护模式</Label>
              <p className="text-sm text-muted-foreground">启用后网站将对普通用户不可用</p>
            </div>
            <Switch
              checked={settings.maintenanceMode}
              onCheckedChange={(checked) => setSettings({...settings, maintenanceMode: checked})}
            />
          </div>
          
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="customCss" className="text-right">
              自定义CSS
            </Label>
            <Textarea
              id="customCss"
              value={settings.customCss}
              onChange={(e) => setSettings({...settings, customCss: e.target.value})}
              className="col-span-3"
              rows={6}
              placeholder="在此添加自定义CSS样式"
            />
          </div>
        </CardContent>
      </Card>
      
      <div className="flex justify-end">
        <Button onClick={handleSaveSettings}>保存设置</Button>
      </div>
    </div>
  );
};

export default Settings;