/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'client' | 'store' | 'driver' | 'admin';

export interface UserRoleDetail {
  id: UserRole;
  name: string;
  englishName: string;
  description: string;
  borderColor: string;
  bgColor: string;
  textColor: string;
  badgeBg: string;
  badgeText: string;
  screens: string[];
  permissions: string[];
}

export interface DatabaseTable {
  name: string;
  description: string;
  columns: {
    name: string;
    type: string;
    constraints?: string;
    description: string;
  }[];
}

export interface ApiEndpoint {
  method: 'POST' | 'GET' | 'PATCH' | 'PUT' | 'DELETE';
  path: string;
  description: string;
  requestBody?: string;
  responseBody: string;
  role: UserRole | 'all';
}

export interface UserJourneyStep {
  id: number;
  title: string;
  actor: string;
  description: string;
  action: string;
  involvedTables: string[];
  involvedApis: string[];
}
