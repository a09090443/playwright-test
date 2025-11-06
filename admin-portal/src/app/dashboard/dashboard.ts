import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {
  username: string | null = '';

  stats = [
    { title: '總用戶數', value: '1,234', icon: '👥', color: '#667eea' },
    { title: '今日訪問', value: '567', icon: '📊', color: '#f093fb' },
    { title: '系統狀態', value: '正常', icon: '✅', color: '#4facfe' },
    { title: '待處理', value: '12', icon: '📋', color: '#43e97b' }
  ];

  recentActivities = [
    { action: '用戶 John 登入系統', time: '5 分鐘前' },
    { action: '新增資料記錄', time: '15 分鐘前' },
    { action: '系統更新完成', time: '1 小時前' },
    { action: '備份任務執行', time: '2 小時前' }
  ];

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.username = this.authService.getUsername();
  }

  logout(): void {
    this.authService.logout();
  }
}
