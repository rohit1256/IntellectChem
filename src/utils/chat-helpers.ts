import React from 'react';
import {
  MessageOutlined,
  FileTextOutlined,
  SolutionOutlined,
  UserOutlined,
  RobotOutlined,
  SettingOutlined,
  SearchOutlined,
  EditOutlined,
  BookOutlined,
  BulbOutlined
} from '@ant-design/icons';
import { ActionType, MessageRole } from '../types/chat';

/**
 * Get icon component for action type
 */
export const getActionTypeIcon = (actionType: ActionType): React.ReactNode => {
  switch (actionType) {
    case ActionType.CHAT:
      return React.createElement(MessageOutlined);
    case ActionType.PROPOSAL:
      return React.createElement(FileTextOutlined);
    case ActionType.SUMMARIZE:
      return React.createElement(BookOutlined);
    case ActionType.RESUME_PARSER:
      return React.createElement(SolutionOutlined);
    case ActionType.OTHER:
      return React.createElement(BulbOutlined);
    default:
      return React.createElement(MessageOutlined);
  }
};

/**
 * Get icon for message role
 */
export const getRoleIcon = (role: MessageRole): React.ReactNode => {
  switch (role) {
    case MessageRole.USER:
      return React.createElement(UserOutlined);
    case MessageRole.ASSISTANT:
      return React.createElement(RobotOutlined);
    case MessageRole.SYSTEM:
      return React.createElement(SettingOutlined);
    default:
      return React.createElement(UserOutlined);
  }
};

/**
 * Format time for display
 */
export const formatTime = (date: Date | string): string => {
  const d = new Date(date);
  const now = new Date();
  const diff = now.getTime() - d.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  
  return d.toLocaleDateString();
};

/**
 * Get action type display name
 */
export const getActionTypeLabel = (actionType: ActionType): string => {
  switch (actionType) {
    case ActionType.CHAT:
      return 'Chat';
    case ActionType.PROPOSAL:
      return 'Proposal';
    case ActionType.SUMMARIZE:
      return 'Summarize';
    case ActionType.RESUME_PARSER:
      return 'Resume Parser';
    case ActionType.OTHER:
      return 'Other';
    default:
      return 'Chat';
  }
};

/**
 * Truncate text for session names
 */
export const truncateText = (text: string, maxLength: number = 50): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + '...';
};

/**
 * Generate session name from first message or action type
 */
export const generateSessionName = (
  firstMessage?: string, 
  actionType: ActionType = ActionType.CHAT
): string => {
  if (firstMessage && firstMessage.trim()) {
    return truncateText(firstMessage.trim(), 40);
  }
  
  const timestamp = new Date().toLocaleTimeString([], { 
    hour: '2-digit', 
    minute: '2-digit' 
  });
  
  return `${getActionTypeLabel(actionType)} ${timestamp}`;
};
