import React from 'react';
import { 
  Sidebar, 
  SidebarContent, 
  SidebarGroup, 
  SidebarGroupContent, 
  SidebarGroupLabel, 
  SidebarMenu, 
  SidebarMenuButton, 
  SidebarMenuItem 
} from "@/components/ui/sidebar";
import { 
  Home, 
  BookOpen, 
  Users, 
  ClipboardList, 
  BarChart3, 
  Settings 
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const AppSidebar = () => {
  const location = useLocation();
  
  const navItems = [
    {
      title: "仪表板",
      url: "/dashboard",
      icon: Home,
    },
    {
      title: "知识管理",
      url: "/content",
      icon: BookOpen,
    },
    {
      title: "用户管理",
      url: "/users",
      icon: Users,
    },
    {
      title: "任务管理",
      url: "/tasks",
      icon: ClipboardList,
    },
    {
      title: "数据分析",
      url: "/analytics",
      icon: BarChart3,
    },
    {
      title: "系统设置",
      url: "/settings",
      icon: Settings,
    },
  ];

  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>知识打工平台</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={location.pathname === item.url}>
                    <Link to={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
};

export { AppSidebar };