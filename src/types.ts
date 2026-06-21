/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Reservation {
  id: string;
  robloxNickname: string;
  discordNickname: string;
  emailAddress: string;
  additionalMemo?: string;
  googleEmail?: string;
  googleName?: string;
  googlePhoto?: string;
  reservedAt: string;
}

export interface BattlefieldMap {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  stats?: string;
  flavor?: string;
}

export interface WhyCard {
  icon: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface GameStat {
  label: string;
  count: number;
  suffix?: string;
}
